import { useMemo, useState } from "react";
import { ComposableMap, Geographies, Geography, Marker, ZoomableGroup } from "react-simple-maps";
import { Box, IconButton, Paper } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import "../india-map.css";

const INDIA_GEOJSON_URL = "https://cdn.jsdelivr.net/gh/udit-001/india-maps-data@ef25ebc/geojson/india.geojson";

type GeoFeature = {
  rsmKey: string;
  properties?: Record<string, unknown>;
};

type MapState = {
  name: string;
  coordinates: [number, number];
  count: number;
};

type IndiaMapProps = {
  stateCounts: MapState[];
};

const stateNameAlias: Record<string, string> = {
  odisa: "odisha",
  orissa: "odisha",
  pondicherry: "puducherry",
  "jammu & kashmir": "jammu and kashmir",
  "andaman and nicobar": "andaman and nicobar islands"
};

function normalizeStateKey(name: string) {
  const normalized = name.toLowerCase().trim();
  return stateNameAlias[normalized] ?? normalized;
}

const getStateName = (geo: GeoFeature) => {
  const props = geo?.properties ?? {};
  const candidate =
    props.st_nm ??
    props.state_name ??
    props.name ??
    props.NAME_1 ??
    props.NAME ??
    "Unknown";
  return String(candidate);
};

const markerSize = (count: number) => Math.max(3, Math.min(11, 3 + count / 9));
const pinScale = (count: number) => Math.max(0.5, Math.min(1.15, 0.48 + count / 120));

function IndiaMap({ stateCounts }: IndiaMapProps) {
  const [position, setPosition] = useState<{ coordinates: [number, number]; zoom: number }>({
    coordinates: [0, 0],
    zoom: 1
  });
  const [activeState, setActiveState] = useState<{
    name: string;
    count: number;
    coordinates: [number, number];
  } | null>(null);

  const stateCountMap = useMemo(() => new Map(stateCounts.map((state) => [normalizeStateKey(state.name), state.count])), [stateCounts]);
  const stateCoordinateMap = useMemo(
    () => new Map(stateCounts.map((state) => [normalizeStateKey(state.name), state.coordinates])),
    [stateCounts]
  );

  const getStateCount = (stateName: string) => {
    const aliasResolved = normalizeStateKey(stateName);
    return stateCountMap.get(aliasResolved) ?? 0;
  };

  const handleMoveEnd = (nextPosition: { coordinates: [number, number]; zoom: number }) => {
    setPosition(nextPosition);
  };

  const zoomIn = () => {
    setPosition((prev) => ({
      ...prev,
      zoom: Math.min(prev.zoom * 1.25, 6)
    }));
  };

  const zoomOut = () => {
    setPosition((prev) => ({
      ...prev,
      zoom: Math.max(prev.zoom / 1.25, 1)
    }));
  };

  const onStateTouchOrHover = (stateName: string) => {
    const aliasResolved = normalizeStateKey(stateName);
    const fallbackCoordinates: [number, number] = [82.8, 22.6];
    setActiveState({
      name: stateName,
      count: getStateCount(stateName),
      coordinates: stateCoordinateMap.get(aliasResolved) ?? fallbackCoordinates
    });
  };

  return (
    <Paper
      elevation={0}
      sx={{
        pt: 1,
        px: 2,
        py: 2,
        pb: 3,
        pl: 2,
        height: "70vh",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        position: "relative",
        borderRadius: 0.3,
        boxShadow: "0 2px 10px rgba(0,0,0,0.06)"
      }}
    >
      <Box className="map-controls" aria-label="India map zoom controls">
        <IconButton size="small" onClick={zoomIn} aria-label="Zoom in">
          <AddIcon fontSize="small" />
        </IconButton>
        <IconButton size="small" onClick={zoomOut} aria-label="Zoom out">
          <RemoveIcon fontSize="small" />
        </IconButton>
      </Box>
      <section className="map-shell" aria-label="India political map">
        <ComposableMap projection="geoMercator" projectionConfig={{ center: [82.8, 22.6], scale: 1000 }} width={900} height={980}>
          <ZoomableGroup zoom={position.zoom} center={position.coordinates} minZoom={1} maxZoom={6} onMoveEnd={handleMoveEnd}>
            <Geographies geography={INDIA_GEOJSON_URL}>
              {({ geographies }) => (
                <>
                  {geographies.map((geo) => {
                    const feature = geo as GeoFeature;
                    const stateName = getStateName(feature);
                    const count = getStateCount(stateName);
                    return (
                      <Geography
                        key={feature.rsmKey}
                        geography={feature}
                        fill="#d1d5db"
                        stroke="#c1cad5"
                        strokeWidth={0.7}
                        onMouseEnter={() => onStateTouchOrHover(stateName)}
                        onTouchStart={() => onStateTouchOrHover(stateName)}
                        onFocus={() => onStateTouchOrHover(stateName)}
                        style={{
                          default: { outline: "none" },
                          hover: { fill: "#d1d5db", outline: "none" },
                          pressed: { fill: "#d1d5db", outline: "none" }
                        }}
                      >
                        <title>{`${stateName}: ${count}`}</title>
                      </Geography>
                    );
                  })}

                  {stateCounts.map((state) => (
                    <Marker key={state.name} coordinates={state.coordinates}>
                      <g transform={`scale(${pinScale(state.count)})`} pointerEvents="none">
                        <path
                          d="M0 -12 C-6 -12 -10 -8 -10 -2 C-10 5 -3 11 0 16 C3 11 10 5 10 -2 C10 -8 6 -12 0 -12 Z"
                          fill="#2563eb"
                          fillOpacity={0.82}
                        />
                        <circle r={markerSize(state.count) / 2.2} cy={-3.5} fill="#2563eb" />
                      </g>
                    </Marker>
                  ))}

                  {activeState ? (
                    <Marker coordinates={activeState.coordinates}>
                      <g pointerEvents="none" transform="translate(0,-18)">
                        <text
                          textAnchor="middle"
                          y={-2}
                          style={{
                            fontSize: "10px",
                            fill: "#1d4ed8",
                            fontFamily: "Segoe UI, sans-serif",
                            fontWeight: 600
                          }}
                        >
                          {`${activeState.name}: ${activeState.count}`}
                        </text>
                      </g>
                    </Marker>
                  ) : null}
                </>
              )}
            </Geographies>
          </ZoomableGroup>
        </ComposableMap>
      </section>
    </Paper>
  );
}

export default IndiaMap;

import { useEffect, useMemo, useState } from "react";
import { NavLink, Navigate, Route, Routes } from "react-router-dom";
import {
  Area,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ComposedChart,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Sankey,
  Scatter,
  ScatterChart,
  Tooltip,
  Treemap,
  XAxis,
  YAxis
} from "recharts";
import IndiaMap from "./components/IndiaMap";
import { failureCategories, monthlyTrends, nsqRecords, scheduleMClauses, sections, topProducts } from "./data";

const nav = [
  { path: "/", label: "Overview" },
  { path: "/schedule-m-explorer", label: "Schedule M Explorer" },
  { path: "/nc-analysis", label: "NC Analysis" },
  { path: "/mapping-gap", label: "Mapping & Gap" },
  { path: "/trends-alerts", label: "Trends & Alerts" }
];

const colors = ["#0f766e", "#ea580c", "#1d4ed8", "#9f1239", "#4d7c0f", "#0e7490", "#ca8a04"];
const indiaStateCoordinates = [
  { name: "Maharashtra", coordinates: [75.7139, 19.7515] as [number, number] },
  { name: "Gujarat", coordinates: [71.1924, 22.2587] as [number, number] },
  { name: "Karnataka", coordinates: [75.7139, 15.3173] as [number, number] },
  { name: "Tamil Nadu", coordinates: [78.6569, 11.1271] as [number, number] },
  { name: "Telangana", coordinates: [79.0193, 18.1124] as [number, number] },
  { name: "Andhra Pradesh", coordinates: [79.74, 15.9129] as [number, number] },
  { name: "Kerala", coordinates: [76.2711, 10.8505] as [number, number] },
  { name: "Rajasthan", coordinates: [73.2176, 27.0238] as [number, number] },
  { name: "Madhya Pradesh", coordinates: [78.6569, 22.9734] as [number, number] },
  { name: "Uttar Pradesh", coordinates: [80.9462, 26.8467] as [number, number] },
  { name: "Punjab", coordinates: [75.3412, 31.1471] as [number, number] },
  { name: "Haryana", coordinates: [76.0856, 29.0588] as [number, number] },
  { name: "West Bengal", coordinates: [87.855, 22.9868] as [number, number] },
  { name: "Delhi", coordinates: [77.1025, 28.7041] as [number, number] },
  { name: "Odisha", coordinates: [85.0985, 20.9517] as [number, number] },
  { name: "Bihar", coordinates: [85.3131, 25.0961] as [number, number] },
  { name: "Assam", coordinates: [92.9376, 26.2006] as [number, number] },
  { name: "Chhattisgarh", coordinates: [81.8661, 21.2787] as [number, number] },
  { name: "Jharkhand", coordinates: [85.2799, 23.6102] as [number, number] },
  { name: "Uttarakhand", coordinates: [79.0193, 30.0668] as [number, number] },
  { name: "Himachal Pradesh", coordinates: [77.1734, 31.1048] as [number, number] },
  { name: "Jammu and Kashmir", coordinates: [75.3412, 33.7782] as [number, number] },
  { name: "Goa", coordinates: [74.124, 15.2993] as [number, number] },
  { name: "Tripura", coordinates: [91.9882, 23.9408] as [number, number] },
  { name: "Meghalaya", coordinates: [91.3662, 25.467] as [number, number] },
  { name: "Nagaland", coordinates: [94.5624, 26.1584] as [number, number] },
  { name: "Manipur", coordinates: [93.9063, 24.6637] as [number, number] },
  { name: "Mizoram", coordinates: [92.9376, 23.1645] as [number, number] },
  { name: "Sikkim", coordinates: [88.5122, 27.533] as [number, number] },
  { name: "Andaman and Nicobar Islands", coordinates: [92.6586, 11.7401] as [number, number] },
  { name: "Lakshadweep", coordinates: [72.6417, 10.5667] as [number, number] }
];
const stateNameAlias: Record<string, string> = {
  odisa: "odisha",
  orissa: "odisha",
  pondicherry: "puducherry",
  "jammu & kashmir": "jammu and kashmir",
  "andaman and nicobar": "andaman and nicobar islands"
};

function pct(v: number) {
  return `${v.toFixed(2)}%`;
}

function yearInRange(year: number, minY: number, maxY: number) {
  return year >= minY && year <= maxY;
}

function normalizeStateKey(name: string) {
  const normalized = name.toLowerCase().replace(/[^a-z\s]/g, "").replace(/\s+/g, " ").trim();
  return stateNameAlias[normalized] ?? normalized;
}

export function App() {
  const [yearRange, setYearRange] = useState<[number, number]>([2023, 2026]);
  const [labFilter, setLabFilter] = useState<"All" | "Central" | "State">("All");
  const [dosageFilter, setDosageFilter] = useState<string>("All");
  const [categoryFilter, setCategoryFilter] = useState<string>("All");
  const [search, setSearch] = useState("");

  const filteredTrends = useMemo(
    () => monthlyTrends.filter((r) => yearInRange(Number(r.alertMonth.slice(0, 4)), yearRange[0], yearRange[1])),
    [yearRange]
  );

  const filteredRecords = useMemo(
    () =>
      nsqRecords.filter((r) => {
        const yearOk = yearInRange(r.year, yearRange[0], yearRange[1]);
        const labOk = labFilter === "All" || r.labType === labFilter;
        const dosageOk = dosageFilter === "All" || r.dosageForm === dosageFilter;
        const categoryOk = categoryFilter === "All" || r.failureParameter === categoryFilter;
        const searchOk =
          !search ||
          `${r.productName} ${r.batchNo} ${r.molecule} ${r.manufacturerState}`.toLowerCase().includes(search.toLowerCase());
        return yearOk && labOk && dosageOk && categoryOk && searchOk;
      }),
    [yearRange, labFilter, dosageFilter, categoryFilter, search]
  );

  const totalNSQ = filteredTrends.reduce((s, r) => s + r.totalNSQ, 0);
  const totalSpurious = filteredTrends.reduce((s, r) => s + r.totalSpurious, 0);
  const latestPct = filteredTrends[filteredTrends.length - 1]?.pctNSQ ?? 0;
  const dosageForms = useMemo(() => ["All", ...new Set(nsqRecords.map((r) => r.dosageForm))], []);
  const categories = useMemo(() => ["All", ...new Set(nsqRecords.map((r) => r.failureParameter))], []);
  const topFailures = useMemo(
    () =>
      Object.entries(
        filteredRecords.reduce<Record<string, number>>((acc, r) => {
          acc[r.failureParameter] = (acc[r.failureParameter] ?? 0) + 1;
          return acc;
        }, {})
      )
        .map(([k, v]) => ({ name: k, value: v }))
        .sort((a, b) => b.value - a.value)
        .slice(0, 5),
    [filteredRecords]
  );
  const topPrinciples = useMemo(() => [...sections].sort((a, b) => b.linkedNCCount - a.linkedNCCount).slice(0, 5), []);
  const recentSummary = [...filteredRecords].sort((a, b) => b.alertMonth.localeCompare(a.alertMonth)).slice(0, 8);

  return (
    <div className="layout">
      <aside className="sidebar">
        <h1>Pharma Quality Intelligence</h1>
        <p>NSQ, Spurious and Schedule M linkage insights</p>
        <nav>
          {nav.map((item) => (
            <NavLink key={item.path} className={({ isActive }) => (isActive ? "nav-btn active" : "nav-btn")} to={item.path} end={item.path === "/"}>
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="panel">
          <h3>Global Filters</h3>
          <label>From Year</label>
          <select value={yearRange[0]} onChange={(e) => setYearRange([Number(e.target.value), yearRange[1]])}>
            {[2023, 2024, 2025, 2026].map((y) => (
              <option key={y}>{y}</option>
            ))}
          </select>
          <label>To Year</label>
          <select value={yearRange[1]} onChange={(e) => setYearRange([yearRange[0], Number(e.target.value)])}>
            {[2023, 2024, 2025, 2026].map((y) => (
              <option key={y}>{y}</option>
            ))}
          </select>
          <label>Lab Type</label>
          <select value={labFilter} onChange={(e) => setLabFilter(e.target.value as "All" | "Central" | "State")}>
            <option>All</option>
            <option>Central</option>
            <option>State</option>
          </select>
          <label>Dosage Form</label>
          <select value={dosageFilter} onChange={(e) => setDosageFilter(e.target.value)}>
            {dosageForms.map((d) => (
              <option key={d}>{d}</option>
            ))}
          </select>
          <label>Failure Category</label>
          <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
            {categories.map((d) => (
              <option key={d}>{d}</option>
            ))}
          </select>
        </div>
      </aside>

      <main className="content">
        <Routes>
          <Route
            path="/"
            element={
              <OverviewPage
                filteredTrends={filteredTrends}
                topFailures={topFailures}
                topPrinciples={topPrinciples}
                recentSummary={recentSummary}
                totalNSQ={totalNSQ}
                totalSpurious={totalSpurious}
                latestPct={latestPct}
              />
            }
          />
          <Route path="/schedule-m-explorer" element={<ScheduleMExplorer />} />
          <Route
            path="/nc-analysis"
            element={<AnalysisPage filteredRecords={filteredRecords} filteredTrends={filteredTrends} search={search} setSearch={setSearch} />}
          />
          <Route path="/mapping-gap" element={<MappingPage />} />
          <Route path="/trends-alerts" element={<TrendsPage filteredTrends={filteredTrends} recentSummary={recentSummary} />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
}

function OverviewPage({
  filteredTrends,
  topFailures,
  topPrinciples,
  recentSummary,
  totalNSQ,
  totalSpurious,
  latestPct
}: {
  filteredTrends: typeof monthlyTrends;
  topFailures: { name: string; value: number }[];
  topPrinciples: typeof sections;
  recentSummary: typeof nsqRecords;
  totalNSQ: number;
  totalSpurious: number;
  latestPct: number;
}) {
  return (
    <>
      <section className="kpi-grid">
        <article className="kpi-card">
          <h3>Total NSQ cases</h3>
          <h2>{totalNSQ.toLocaleString()}</h2>
          <p>{totalSpurious.toLocaleString()} flagged as spurious</p>
        </article>
        <article className="kpi-card">
          <h3>% NSQ Trend Snapshot</h3>
          <h2>{pct(latestPct)}</h2>
          <p>2023-24: 2.81% | 2024-25: 2.67% | 2025 partial: ~1.5-2.0%</p>
        </article>
        <article className="kpi-card">
          <h3>Active Records</h3>
          <h2>{recentSummary.length}</h2>
          <p>Filtered across selected dimensions</p>
        </article>
      </section>
      <section className="grid-2">
        <div className="card">
          <h3>Top 5 Failure Categories</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart layout="vertical" data={topFailures}>
              <XAxis type="number" />
              <YAxis dataKey="name" type="category" width={120} />
              <Tooltip />
              <Bar dataKey="value" fill="#ea580c" radius={[0, 6, 6, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="card">
          <h3>Top Problematic Schedule M Sections</h3>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie data={topPrinciples} dataKey="linkedNCCount" nameKey="principleTitle" outerRadius={90}>
                {topPrinciples.map((_, i) => (
                  <Cell key={i} fill={colors[i % colors.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </section>
      <section className="card">
        <h3>Recent NSQ Alert Summary</h3>
        <table>
          <thead>
            <tr>
              <th>Month</th>
              <th>Product</th>
              <th>Failure</th>
              <th>Lab</th>
            </tr>
          </thead>
          <tbody>
            {recentSummary.map((r) => (
              <tr key={`${r.batchNo}${r.alertMonth}`}>
                <td>{r.alertMonth}</td>
                <td>{r.productName}</td>
                <td>{r.failureParameter}</td>
                <td>{r.labType}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </>
  );
}

function AnalysisPage({
  filteredRecords,
  filteredTrends,
  search,
  setSearch
}: {
  filteredRecords: typeof nsqRecords;
  filteredTrends: typeof monthlyTrends;
  search: string;
  setSearch: (v: string) => void;
}) {
  const indiaMapStateCounts = useMemo(
    () =>
      filteredRecords.reduce<Record<string, number>>((acc, r) => {
        const state = normalizeStateKey(r.manufacturerState);
        acc[state] = (acc[state] ?? 0) + 1;
        return acc;
      }, {}),
    [filteredRecords]
  );
  const mapStates = useMemo(
    () =>
      indiaStateCoordinates.map((state) => ({
        ...state,
        count: indiaMapStateCounts[normalizeStateKey(state.name)] ?? 0
      })),
    [indiaMapStateCounts]
  );

  return (
    <>
      <section className="card">
        <h3>NSQ Count Over Time (Monthly)</h3>
        <ResponsiveContainer width="100%" height={290}>
          <ComposedChart data={filteredTrends}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="alertMonth" />
            <YAxis yAxisId="a" />
            <YAxis yAxisId="b" orientation="right" unit="%" />
            <Tooltip />
            <Legend />
            <Area yAxisId="a" type="monotone" dataKey="totalNSQ" fill="#0f766e44" stroke="#0f766e" />
            <Line yAxisId="b" type="monotone" dataKey="pctNSQ" stroke="#ea580c" />
          </ComposedChart>
        </ResponsiveContainer>
      </section>
      <section className="grid-2">
        <div className="card">
          <h3>Top Failure Categories</h3>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie data={failureCategories} dataKey="countAbsolute" nameKey="failureParameter" outerRadius={95}>
                {failureCategories.map((_, i) => (
                  <Cell key={i} fill={colors[i % colors.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="card">
          <h3>Top Products / Molecules Failing</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart layout="vertical" data={topProducts.slice(0, 8)}>
              <XAxis type="number" />
              <YAxis width={170} dataKey="productName" type="category" />
              <Tooltip />
              <Bar dataKey="totalNSQLast3Yrs" fill="#1d4ed8" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>
      <section className="grid-2">
        <div className="card">
          <h3>Heatmap: Category x Schedule M Section</h3>
          <div className="heat-grid">
            {failureCategories.slice(0, 6).map((c, r) =>
              sections.slice(0, 6).map((s, col) => {
                const value = Math.round((c.countAbsolute * s.linkedNCCount) / 300);
                return (
                  <div
                    key={`${c.failureParameter}${s.principleTitle}`}
                    className="heat-cell"
                    style={{ background: `rgba(15,118,110,${Math.min(0.1 + value / 150, 0.9)})` }}
                    title={`${c.failureParameter} x ${s.principleTitle}: ${value}`}
                  >
                    {r === 0 ? <span className="axis top">{s.principleTitle.slice(0, 12)}.</span> : null}
                    {col === 0 ? <span className="axis left">{c.failureParameter}</span> : null}
                    <strong>{value}</strong>
                  </div>
                );
              })
            )}
          </div>
        </div>
        <div className="card">
          <h3>NSQ by Lab / Zone</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart
              data={[
                { name: "Central", value: filteredRecords.filter((r) => r.labType === "Central").length },
                { name: "State", value: filteredRecords.filter((r) => r.labType === "State").length }
              ]}
            >
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" fill="#9f1239" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>
      <section className="card">
        <h3>Detailed NSQ List</h3>
        <input className="search" placeholder="Search by product, batch, manufacturer..." value={search} onChange={(e) => setSearch(e.target.value)} />
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Month</th>
                <th>Product</th>
                <th>Batch</th>
                <th>Manufacturer State</th>
                <th>Failure Reason</th>
                <th>Lab</th>
                <th>Schedule M Principle</th>
              </tr>
            </thead>
            <tbody>
              {filteredRecords.slice(0, 60).map((r, i) => (
                <tr key={`${r.batchNo}${i}`}>
                  <td>{r.alertMonth}</td>
                  <td>{r.productName}</td>
                  <td>{r.batchNo}</td>
                  <td>{r.manufacturerState}</td>
                  <td>{r.failureParameter}</td>
                  <td>{r.labType}</td>
                  <td>{r.linkedPrinciple}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <section className="card">
        <h3>India State NSQ Count Map</h3>
        <IndiaMap stateCounts={mapStates} />
      </section>
    </>
  );
}

function MappingPage() {
  return (
    <>
      <section className="card">
        <h3>Sankey: Failure Category to Schedule M Principle to NC Volume</h3>
        <ResponsiveContainer width="100%" height={330}>
          <Sankey
            data={{
              nodes: [
                ...failureCategories.slice(0, 5).map((f) => ({ name: f.failureParameter })),
                ...sections.slice(0, 5).map((s) => ({ name: s.principleTitle })),
                { name: "Critical" },
                { name: "Major" },
                { name: "Minor" }
              ],
              links: [
                ...failureCategories.slice(0, 5).map((f, i) => ({
                  source: i,
                  target: 5 + (i % 5),
                  value: Math.round(f.countAbsolute / 4)
                })),
                ...sections.slice(0, 5).map((s, i) => ({
                  source: 5 + i,
                  target: 10 + (i % 3),
                  value: Math.round(s.linkedNCCount / 5)
                }))
              ]
            }}
            nodePadding={20}
            nodeWidth={18}
            linkCurvature={0.5}
          />
        </ResponsiveContainer>
      </section>
      <section className="grid-2">
        <div className="card">
          <h3>Principle Mapping Table</h3>
          <table>
            <thead>
              <tr>
                <th>Principle</th>
                <th>Clause Count</th>
                <th>Linked NC</th>
                <th>% NC</th>
              </tr>
            </thead>
            <tbody>
              {sections
                .slice()
                .sort((a, b) => b.linkedNCCount - a.linkedNCCount)
                .map((s) => (
                  <tr key={s.principleTitle}>
                    <td>{s.principleTitle}</td>
                    <td>{s.clauseCount}</td>
                    <td>{s.linkedNCCount}</td>
                    <td>{pct(s.pctOfTotalNCs)}</td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
        <div className="card">
          <h3>Top 10 Most Violated Clauses</h3>
          <table>
            <thead>
              <tr>
                <th>Clause ID</th>
                <th>Short Text</th>
                <th>Mapped NC Count</th>
              </tr>
            </thead>
            <tbody>
              {scheduleMClauses
                .slice(0, 5)
                .concat(scheduleMClauses.slice(0, 5))
                .map((c, i) => (
                  <tr key={`${c.clauseId}${i}`}>
                    <td>{c.clauseId}</td>
                    <td>{c.clauseText.slice(0, 60)}...</td>
                    <td>{58 - i * 4}</td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}

function TrendsPage({ filteredTrends, recentSummary }: { filteredTrends: typeof monthlyTrends; recentSummary: typeof nsqRecords }) {
  return (
    <>
      <section className="grid-2">
        {["Dissolution", "Assay", "Particulate Matter", "Sterility"].map((cat) => (
          <div key={cat} className="card">
            <h3>{cat} Trend</h3>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart
                data={filteredTrends.map((t, i) => ({
                  alertMonth: t.alertMonth,
                  value: Math.round((t.totalNSQ * ((i % 4) + 2)) / 16)
                }))}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="alertMonth" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="value" stroke="#0e7490" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        ))}
      </section>
      <section className="grid-2">
        <div className="card">
          <h3>Pre vs Post Schedule M Revision (Dec 2023)</h3>
          <ResponsiveContainer width="100%" height={260}>
            <ScatterChart>
              <CartesianGrid />
              <XAxis type="number" dataKey="x" name="Month Index" />
              <YAxis type="number" dataKey="y" name="%NSQ" unit="%" />
              <Tooltip cursor={{ strokeDasharray: "3 3" }} />
              <Scatter data={filteredTrends.map((t, i) => ({ x: i + 1, y: t.pctNSQ, phase: t.alertMonth < "2024-01" ? "Pre" : "Post" }))} fill="#ca8a04" />
            </ScatterChart>
          </ResponsiveContainer>
        </div>
        <div className="card">
          <h3>Recent Alert Ticker (Last 6 Months)</h3>
          <div className="ticker">
            {recentSummary.slice(0, 12).map((r, i) => (
              <div className="ticker-row" key={`${r.batchNo}${i}`}>
                <span>{r.alertMonth}</span>
                <span>{r.productName}</span>
                <span>{r.failureParameter}</span>
                <span>{r.linkedPrinciple}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function ScheduleMExplorer() {
  const [part, setPart] = useState("All");
  const [sectionSystem, setSectionSystem] = useState("All");
  const [hasLinks, setHasLinks] = useState<"All" | "Yes" | "No">("All");
  const [selectedClause, setSelectedClause] = useState(scheduleMClauses[0]);

  const partOptions = useMemo(
    () => [
      { value: "All", label: "All Parts" },
      ...Array.from(new Map(scheduleMClauses.map((c) => [c.part, { value: c.part, label: `${c.part}: ${c.partTitle}` }])).values())
    ],
    []
  );
  const sectionOptions = useMemo(
    () => [
      "All",
      ...new Set(
        scheduleMClauses
          .filter((c) => part === "All" || c.part === part)
          .map((c) => c.sectionSystem)
      )
    ],
    [part]
  );
  const filteredClauses = useMemo(
    () =>
      scheduleMClauses.filter((c) => {
        const partOk = part === "All" || c.part === part;
        const sectionOk = sectionSystem === "All" || c.sectionSystem === sectionSystem;
        const linkOk = hasLinks === "All" || (hasLinks === "Yes" ? c.typicalNCs.length > 0 : c.typicalNCs.length === 0);
        return partOk && sectionOk && linkOk;
      }),
    [part, sectionSystem, hasLinks]
  );
  useEffect(() => {
    setSectionSystem("All");
  }, [part]);
  useEffect(() => {
    if (!filteredClauses.some((c) => c.clauseId === selectedClause.clauseId)) {
      setSelectedClause(filteredClauses[0] ?? scheduleMClauses[0]);
    }
  }, [filteredClauses, selectedClause.clauseId]);

  return (
    <>
      <section className="grid-3">
        <div className="card">
          <h3>Filters</h3>
          <label>Part Number + Title</label>
          <select value={part} onChange={(e) => setPart(e.target.value)}>
            {partOptions.map((p) => (
              <option key={p.value} value={p.value}>
                {p.label}
              </option>
            ))}
          </select>
          <label>Sections / Systems</label>
          <select value={sectionSystem} onChange={(e) => setSectionSystem(e.target.value)}>
            {sectionOptions.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
          <label>Has Linked NCs?</label>
          <select value={hasLinks} onChange={(e) => setHasLinks(e.target.value as "All" | "Yes" | "No")}>
            <option>All</option>
            <option>Yes</option>
            <option>No</option>
          </select>
        </div>
        <div className="card col-span-2">
          <h3>Schedule M Clause Browser</h3>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Part</th>
                  <th>Section/System</th>
                  <th>Clause ID</th>
                  <th>Clause Text</th>
                  <th>Typical NCs</th>
                </tr>
              </thead>
              <tbody>
                {filteredClauses.map((c) => (
                  <tr key={c.clauseId} onClick={() => setSelectedClause(c)}>
                    <td>{c.part}</td>
                    <td>{c.sectionSystem}</td>
                    <td>{c.clauseId}</td>
                    <td>{c.clauseText.slice(0, 90)}...</td>
                    <td>{c.typicalNCs.join(", ")}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
      <section className="grid-2">
        <div className="card">
          <h3>Clause Text Word Focus</h3>
          <div className="word-cloud">
            {selectedClause.clauseText
              .toLowerCase()
              .replace(/[^a-z\s]/g, "")
              .split(/\s+/)
              .filter((w) => w.length > 4)
              .slice(0, 14)
              .map((w, i) => (
                <span key={`${w}${i}`} style={{ fontSize: `${14 + (i % 6) * 4}px` }}>
                  {w}
                </span>
              ))}
          </div>
        </div>
        <div className="card">
          <h3>Section Snapshot</h3>
          <p>
            <strong>{selectedClause.part}</strong>: {selectedClause.partTitle}
          </p>
          <p><strong>Section/System:</strong> {selectedClause.sectionSystem}</p>
          <p><strong>Context:</strong> {selectedClause.contextAbbr}</p>
        </div>
      </section>
      <section className="card">
        <h3>Right Panel: Clause Detail</h3>
        <p>
          <strong>{selectedClause.clauseId}</strong> | {selectedClause.part}: {selectedClause.partTitle}
        </p>
        <p><strong>Section/System:</strong> {selectedClause.sectionSystem}</p>
        <p>{selectedClause.clauseText}</p>
        <ul>
          {selectedClause.typicalNCs.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>
      </section>
    </>
  );
}

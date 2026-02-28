export type TrendRow = {
  alertMonth: string;
  totalNSQCentral: number;
  totalNSQState: number;
  totalNSQ: number;
  totalSpurious: number;
  totalTested: number;
  pctNSQ: number;
};

export type FailureCategory = {
  failureParameter: string;
  countPercent: number;
  countAbsolute: number;
  primaryPrinciple: string;
};

export type ProductFailure = {
  productName: string;
  totalNSQLast3Yrs: number;
  mostCommonFailure: string;
  topStates: string;
};

export type SectionLinkage = {
  part: string;
  principleTitle: string;
  clauseCount: number;
  linkedNCCount: number;
  pctOfTotalNCs: number;
  exampleNCPhrases: string;
};

export type NSQRecord = {
  alertMonth: string;
  year: number;
  quarter: string;
  fy: string;
  labType: "Central" | "State";
  productName: string;
  molecule: string;
  manufacturerState: string;
  dosageForm: "Tablet" | "Injection" | "Syrup" | "Capsule" | "Ointment" | "Cream" | "Suspension";
  batchNo: string;
  failureParameter: string;
  failureDetail: string;
  nsqCount: number;
  spuriousFlag: 0 | 1;
  testedSamplesThisMonth: number;
  linkedPrinciple: string;
};

export type ClauseRow = {
  part: string;
  partTitle: string;
  sectionSystem: string;
  principleTitle: string;
  contextAbbr: string;
  clauseId: string;
  clauseText: string;
  typicalNCs: string[];
};

type PartDefinition = {
  part: string;
  partTitle: string;
  sections: string[];
};

export const monthlyTrends: TrendRow[] = [
  { alertMonth: "2023-03", totalNSQCentral: 42, totalNSQState: 58, totalNSQ: 100, totalSpurious: 4, totalTested: 4500, pctNSQ: 2.22 },
  { alertMonth: "2023-06", totalNSQCentral: 51, totalNSQState: 72, totalNSQ: 123, totalSpurious: 5, totalTested: 5200, pctNSQ: 2.37 },
  { alertMonth: "2023-09", totalNSQCentral: 38, totalNSQState: 65, totalNSQ: 103, totalSpurious: 3, totalTested: 4800, pctNSQ: 2.15 },
  { alertMonth: "2023-12", totalNSQCentral: 47, totalNSQState: 81, totalNSQ: 128, totalSpurious: 6, totalTested: 5800, pctNSQ: 2.21 },
  { alertMonth: "2024-03", totalNSQCentral: 55, totalNSQState: 92, totalNSQ: 147, totalSpurious: 4, totalTested: 6400, pctNSQ: 2.3 },
  { alertMonth: "2024-06", totalNSQCentral: 62, totalNSQState: 108, totalNSQ: 170, totalSpurious: 5, totalTested: 7100, pctNSQ: 2.39 },
  { alertMonth: "2024-09", totalNSQCentral: 58, totalNSQState: 95, totalNSQ: 153, totalSpurious: 3, totalTested: 6700, pctNSQ: 2.28 },
  { alertMonth: "2024-11", totalNSQCentral: 64, totalNSQState: 141, totalNSQ: 205, totalSpurious: 3, totalTested: 8200, pctNSQ: 2.5 },
  { alertMonth: "2025-02", totalNSQCentral: 49, totalNSQState: 96, totalNSQ: 145, totalSpurious: 2, totalTested: 6200, pctNSQ: 2.34 },
  { alertMonth: "2025-05", totalNSQCentral: 49, totalNSQState: 137, totalNSQ: 186, totalSpurious: 4, totalTested: 7500, pctNSQ: 2.48 },
  { alertMonth: "2025-08", totalNSQCentral: 41, totalNSQState: 53, totalNSQ: 94, totalSpurious: 3, totalTested: 5200, pctNSQ: 1.81 },
  { alertMonth: "2025-10", totalNSQCentral: 38, totalNSQState: 74, totalNSQ: 112, totalSpurious: 2, totalTested: 5900, pctNSQ: 1.9 },
  { alertMonth: "2025-11", totalNSQCentral: 64, totalNSQState: 141, totalNSQ: 205, totalSpurious: 3, totalTested: 8600, pctNSQ: 2.38 },
  { alertMonth: "2025-12", totalNSQCentral: 74, totalNSQState: 93, totalNSQ: 167, totalSpurious: 8, totalTested: 7300, pctNSQ: 2.29 },
  { alertMonth: "2026-01", totalNSQCentral: 52, totalNSQState: 88, totalNSQ: 140, totalSpurious: 3, totalTested: 6600, pctNSQ: 2.12 }
];

export const failureCategories: FailureCategory[] = [
  { failureParameter: "Dissolution", countPercent: 28, countAbsolute: 420, primaryPrinciple: "Qualification and validation" },
  { failureParameter: "Assay", countPercent: 24, countAbsolute: 360, primaryPrinciple: "Good practices in quality control" },
  { failureParameter: "Particulate Matter", countPercent: 12, countAbsolute: 180, primaryPrinciple: "Premises and Equipment" },
  { failureParameter: "Sterility", countPercent: 9, countAbsolute: 135, primaryPrinciple: "Sanitation and hygiene" },
  { failureParameter: "Description", countPercent: 11, countAbsolute: 165, primaryPrinciple: "Sanitation and hygiene" },
  { failureParameter: "pH / Clarity", countPercent: 6, countAbsolute: 90, primaryPrinciple: "Good practices in quality control" },
  { failureParameter: "Related Substances", countPercent: 5, countAbsolute: 75, primaryPrinciple: "Qualification and validation" },
  { failureParameter: "Disintegration", countPercent: 3, countAbsolute: 45, primaryPrinciple: "Qualification and validation" },
  { failureParameter: "Uniformity of Content", countPercent: 2, countAbsolute: 30, primaryPrinciple: "Good practices in quality control" }
];

export const topProducts: ProductFailure[] = [
  { productName: "Telmisartan 40/80 mg Tablet", totalNSQLast3Yrs: 42, mostCommonFailure: "Dissolution", topStates: "Gujarat, Maharashtra" },
  { productName: "Pantoprazole 40 mg Capsule", totalNSQLast3Yrs: 35, mostCommonFailure: "Dissolution", topStates: "Maharashtra, Gujarat" },
  { productName: "Amikacin Injection", totalNSQLast3Yrs: 22, mostCommonFailure: "Sterility", topStates: "Tamil Nadu, Telangana" },
  { productName: "Paracetamol combinations", totalNSQLast3Yrs: 19, mostCommonFailure: "Assay / Description", topStates: "Multiple" },
  { productName: "Cefixime 200 mg Tablet", totalNSQLast3Yrs: 18, mostCommonFailure: "Dissolution", topStates: "Maharashtra, UP" },
  { productName: "Levocetirizine + Montelukast", totalNSQLast3Yrs: 16, mostCommonFailure: "Dissolution", topStates: "UP, Delhi" },
  { productName: "Domperidone 10 mg Tablet", totalNSQLast3Yrs: 14, mostCommonFailure: "Related Substances", topStates: "Gujarat" },
  { productName: "Metformin 500/1000 mg", totalNSQLast3Yrs: 13, mostCommonFailure: "Assay", topStates: "Himachal Pradesh, Gujarat" },
  { productName: "Heparin Sodium Injection", totalNSQLast3Yrs: 11, mostCommonFailure: "Sterility", topStates: "Gujarat" },
  { productName: "Adrenaline Injection", totalNSQLast3Yrs: 10, mostCommonFailure: "Particulate Matter", topStates: "Himachal Pradesh, Delhi" }
];

export const sections: SectionLinkage[] = [
  { part: "Part I", principleTitle: "Good practices in quality control", clauseCount: 23, linkedNCCount: 185, pctOfTotalNCs: 12.2, exampleNCPhrases: "OOS not investigated, assay failures, uniformity issues" },
  { part: "Part I", principleTitle: "Qualification and validation", clauseCount: 31, linkedNCCount: 172, pctOfTotalNCs: 11.4, exampleNCPhrases: "Dissolution failures, validation gaps, process inconsistencies" },
  { part: "Part I", principleTitle: "Sanitation and hygiene", clauseCount: 26, linkedNCCount: 148, pctOfTotalNCs: 9.8, exampleNCPhrases: "Contamination, visible particles, sterility events" },
  { part: "Part I", principleTitle: "Premises and Equipment", clauseCount: 19, linkedNCCount: 135, pctOfTotalNCs: 8.9, exampleNCPhrases: "Cross-contamination, equipment cleaning failures, particulate issues" },
  { part: "Part I", principleTitle: "Documentation", clauseCount: 18, linkedNCCount: 122, pctOfTotalNCs: 8.1, exampleNCPhrases: "Incomplete batch records, missing SOPs" },
  { part: "Part I", principleTitle: "Change control", clauseCount: 22, linkedNCCount: 110, pctOfTotalNCs: 7.3, exampleNCPhrases: "Uncontrolled changes causing quality drift" },
  { part: "Part I", principleTitle: "Pharmaceutical Quality System (PQS)", clauseCount: 9, linkedNCCount: 98, pctOfTotalNCs: 6.5, exampleNCPhrases: "Poor deviation handling, batch release errors" },
  { part: "Part I", principleTitle: "Quality Risk Management (QRM)", clauseCount: 12, linkedNCCount: 85, pctOfTotalNCs: 5.6, exampleNCPhrases: "Inadequate risk assessment for critical failures" },
  { part: "Part I", principleTitle: "Self-inspection, quality audits and suppliers audits and approval", clauseCount: 14, linkedNCCount: 72, pctOfTotalNCs: 4.8, exampleNCPhrases: "Missed audit findings, poor supplier qualification" },
  { part: "Part I", principleTitle: "Good practices in production", clauseCount: 17, linkedNCCount: 65, pctOfTotalNCs: 4.3, exampleNCPhrases: "In-process control lapses, blending errors" },
  { part: "Part I", principleTitle: "Materials", clauseCount: 20, linkedNCCount: 58, pctOfTotalNCs: 3.8, exampleNCPhrases: "Poor incoming material testing" },
  { part: "Part I", principleTitle: "Personnel", clauseCount: 15, linkedNCCount: 45, pctOfTotalNCs: 3.0, exampleNCPhrases: "Training deficiencies leading to errors" },
  { part: "Part I", principleTitle: "Computerised systems", clauseCount: 10, linkedNCCount: 32, pctOfTotalNCs: 2.1, exampleNCPhrases: "Data integrity issues" }
];

export const scheduleMParts: PartDefinition[] = [
  {
    part: "Part I",
    partTitle: "Good Manufacturing Practices for Pharmaceutical Products: Main Principles",
    sections: [
      "Pharmaceutical Quality System (PQS)",
      "Quality Risk Management (QRM)",
      "Good manufacturing practices for pharmaceutical products",
      "Sanitation and hygiene",
      "Qualification and validation",
      "Complaints and adverse reaction",
      "Product recalls",
      "Change control",
      "Production under loan licence or contract and contract analysis and other activities",
      "Self-inspection, quality audits and suppliers audits and approval",
      "Personnel",
      "Premises",
      "Equipment",
      "Materials",
      "Reference standards",
      "Waste materials",
      "Documentation",
      "Good practices in production",
      "Good practices in quality control",
      "Computerised systems"
    ]
  },
  {
    part: "Part II",
    partTitle: "Specific Requirements for Manufacture of Sterile Products and Parenteral Preparations",
    sections: [
      "General considerations",
      "Quality control",
      "Sanitation",
      "Manufacture of sterile preparations",
      "Processing",
      "Sterilisation",
      "6.11.1 Terminal sterilization",
      "6.11.2 Aseptic processing and sterilisation by filtration",
      "6.11.3 Isolator technology",
      "6.11.4 Blow, Fill-Seal technology",
      "Personnel",
      "Premises",
      "Equipment",
      "Finishing of sterile products"
    ]
  },
  {
    part: "Part III",
    partTitle: "Specific Requirements for Manufacturing of Products with Hazardous Substances",
    sections: [
      "Introduction",
      "Risk assessment",
      "Product protection",
      "Personal protection equipment and breathing air systems",
      "Environmental protection",
      "Facility layout",
      "Air-handling systems",
      "Air-Handling Units (AHU)",
      "Safe change filter housings",
      "Personnel decontamination systems",
      "Effluent treatment",
      "Maintenance",
      "Qualification and validation"
    ]
  },
  {
    part: "Part IV",
    partTitle: "Specific Requirements for Manufacture of Biological Products",
    sections: [
      "Principles and general considerations",
      "Pharmaceutical quality system and quality risk management",
      "Personnel",
      "Starting materials",
      "Seed lots and cell banks",
      "Premises and equipment",
      "Containment",
      "Clean rooms",
      "Production",
      "Campaign production",
      "Labelling",
      "Validation",
      "Quality control",
      "Documentation (batch processing records)",
      "Use of animals",
      "Complaints",
      "Product recalls"
    ]
  },
  {
    part: "Part V",
    partTitle: "Specific Requirements for Radiopharmaceutical Products",
    sections: ["Principles", "Personnel", "Premises and equipment", "Production", "Labelling", "Production and distribution records", "Quality assurance and quality control"]
  },
  {
    part: "Part VI",
    partTitle: "Specific Requirements for Phytopharmaceuticals",
    sections: [
      "General",
      "Quality assurance in manufacture of Phytopharmaceuticals",
      "Good manufacturing practice for Phytopharmaceuticals",
      "Sanitation and hygiene",
      "Qualification and validation",
      "Complaints",
      "Product recalls",
      "Contract production and analysis",
      "Self-inspection",
      "Personnel",
      "Training",
      "Personal hygiene",
      "Premises",
      "13.3 Storage areas",
      "13.4 Production areas",
      "Equipment",
      "Materials",
      "Reference samples and standards",
      "Documentation",
      "Specifications",
      "Finished phytopharmaceuticals",
      "Plant preparations",
      "Processing instructions",
      "Good practices in production",
      "22.3 General considerations",
      "22.4 Mixing of batches and blending",
      "Good practices in quality control",
      "23.1 General",
      "23.2 Sampling",
      "23.3 Testing",
      "23.4 Stability studies",
      "23.5 Packaging materials and labelling"
    ]
  },
  {
    part: "Part VII",
    partTitle: "Specific Requirements for Manufacture of Investigational Products for Clinical Trials",
    sections: [
      "General considerations",
      "Quality assurance",
      "Validation",
      "Complaints",
      "Recalls",
      "Personnel",
      "Premises and equipment",
      "Materials",
      "8.1 Starting materials",
      "Documentation",
      "9.4 Product specification files",
      "9.5 Specifications",
      "9.6 Master formulae and processing instructions",
      "9.7 Packaging instructions",
      "9.8 Labelling instructions",
      "9.9 Processing and packaging batch records",
      "9.10 Coding (or randomisation) systems",
      "Production",
      "10.2 Manufacturing operations",
      "10.3 Packaging and labelling",
      "10.4 Blinding operations",
      "Quality control",
      "Shipping, returns, and destruction",
      "12.2 Shipping",
      "12.3 Returns",
      "12.4 Destruction"
    ]
  },
  {
    part: "Part VIII",
    partTitle: "Specific Requirements for Manufacture of Oral Solid Dosage Forms",
    sections: ["General", "Sifting, mixing and granulation", "Compression (Tablets)", "Coating (Tablets)", "Filling of hard gelatin capsule", "Printing (Tablets and Capsules)", "Packaging (Strip and Blister)"]
  },
  {
    part: "Part IX",
    partTitle: "Specific Requirements for Manufacture of Oral Liquids",
    sections: ["Principle", "Building and Equipment", "Purified Water", "Manufacturing"]
  },
  {
    part: "Part X",
    partTitle: "Specific Requirements for Manufacture of Topical Products",
    sections: ["General requirements for external preparations"]
  },
  {
    part: "Part XI",
    partTitle: "Specific Requirements for Manufacture of Metered-Dose Inhalers (MDI)",
    sections: ["Principle", "General", "Building and civil works", "Environmental conditions", "Garments", "Sanitation", "Equipment", "Manufacture", "Documentation"]
  },
  {
    part: "Part XII",
    partTitle: "Specific Requirements for Manufacture of Active Pharmaceutical Ingredients",
    sections: [
      "1. Introduction",
      "1.1 General",
      "1.2 Scope",
      "2 Quality management",
      "2.1 Principles",
      "2.2 Responsibilities of the quality units",
      "2.3 Responsibility for production activities",
      "2.4 Internal audits (self-inspection)",
      "2.5 Product quality review",
      "3 Personnel",
      "3.1 Personnel qualifications",
      "3.2 Personnel hygiene",
      "3.3 Consultants",
      "4 Buildings and facilities",
      "4.1 Design and construction",
      "4.2 Utilities",
      "4.3 Water",
      "4.4 Containment",
      "4.5 Lighting",
      "4.6 Sewage and refuse",
      "4.7 Sanitation and maintenance",
      "5 Process equipment",
      "5.1 Design and construction",
      "5.2 Equipment maintenance and cleaning",
      "5.3 Calibration",
      "5.4 Computerised systems",
      "6 Documentation and records",
      "6.1 Documentation system and specifications",
      "6.2 Equipment cleaning and use record",
      "6.3 Records of raw materials, intermediates, API labelling and packaging materials",
      "6.4 Master production instructions",
      "6.5 Batch production records",
      "6.6 Laboratory control records",
      "6.7 Batch production record review",
      "7 Materials management",
      "7.1 General controls",
      "7.2 Receipt and quarantine",
      "7.3 Sampling and testing of incoming production materials",
      "7.4 Storage",
      "7.5 Re-evaluation",
      "8 Production and in-process controls",
      "8.1 Production operations",
      "8.2 Time limits",
      "8.3 In-process sampling and control",
      "8.4 Blending batches of intermediates or APIs",
      "8.5 Contamination control",
      "9 Packaging and identification labelling of APIs and intermediates",
      "9.1 General",
      "9.2 Packaging materials",
      "9.3 Label issuance and control",
      "9.4 Packaging and labelling operations",
      "10 Storage and distribution",
      "10.1 Warehousing procedures",
      "10.2 Distribution procedures",
      "11 Laboratory controls",
      "11.1 General controls",
      "11.2 Testing of intermediates and APIs",
      "11.3 Certificates of analysis",
      "11.4 Stability monitoring of APIs",
      "11.5 Expiry and retest dating",
      "11.6 Reserve or retention samples",
      "12 Validation",
      "12.1 Validation policy",
      "12.2 Validation documentation",
      "12.3 Qualification",
      "12.4 Approaches to process validation",
      "12.5 Process validation programme",
      "12.6 Periodic review of validated systems",
      "12.7 Cleaning validation",
      "12.8 Validation of analytical methods",
      "13 Change control",
      "14 Rejection and reuse of materials",
      "14.1 Rejection",
      "14.2 Reprocessing",
      "14.3 Reworking",
      "14.4 Recovery of materials and solvents",
      "14.5 Returns",
      "15 Complaints and recalls",
      "16 Contract manufacturers (including laboratories)",
      "17 Specific guidance for APIs by cell culture or fermentation",
      "17.1 General",
      "17.2 Cell bank maintenance and record keeping",
      "17.3 Cell culture or fermentation",
      "17.4 Harvesting, isolation and purification",
      "17.5 Viral removal or inactivation steps",
      "18 APIs for use in clinical trials",
      "18.1 General",
      "18.2 Quality",
      "18.3 Equipment and facilities",
      "18.4 Control of raw materials",
      "18.5 Production",
      "18.6 Validation",
      "18.7 Changes",
      "18.8 Laboratory controls",
      "18.9 Documentation"
    ]
  },
  {
    part: "Part XIII",
    partTitle: "Requirements of Plant and Equipment",
    sections: [
      "External preparations",
      "Oral liquid preparations",
      "Tablets",
      "3(a) Granulation-cum-Drying section",
      "3(b) Compression section",
      "3(c) Packaging section",
      "3(d) Coating section",
      "Powders",
      "Capsules",
      "Surgical dressing",
      "Ophthalmic preparations",
      "Pessaries and suppositories",
      "Inhalers and vitrallae",
      "Repacking of drugs and pharmaceutical chemicals",
      "Parenteral preparations",
      "11.1 Parenteral preparations in glass containers",
      "11.1.1 Water management area",
      "11.1.2 Containers and closures preparation area",
      "11.1.3 Solution preparation area",
      "11.1.4 Filling, capping and sealing area",
      "11.1.5 Sterilisation area",
      "11.1.6 Quarantine area",
      "11.1.7 Visual inspection area",
      "11.1.8 Packaging area",
      "11.2 Parenteral preparations in plastic containers by Form-Fill-Seal or Blow, Fill-Seal technology",
      "11.2.1 Water management area",
      "11.2.2 Solution preparation area",
      "11.2.3 Container moulding-cum-filling and sealing area",
      "11.2.4 Sterilisation area",
      "11.2.5 Quarantine area",
      "11.2.6 Visual inspection area",
      "11.2.7 Packaging area"
    ]
  }
];

const inferContext = (section: string): string => {
  const s = section.toLowerCase();
  if (s.includes("risk")) return "QRM";
  if (s.includes("quality") || s.includes("control")) return "PQS";
  if (s.includes("document")) return "GDP";
  if (s.includes("validation")) return "VAL";
  if (s.includes("computer")) return "CSV";
  return "GMP";
};

const partId = (part: string) => part.replace("Part ", "P").replace(/\s+/g, "");

export const scheduleMClauses: ClauseRow[] = scheduleMParts.flatMap((part) =>
  part.sections.map((section, idx) => ({
    part: part.part,
    partTitle: part.partTitle,
    sectionSystem: section,
    principleTitle: section,
    contextAbbr: inferContext(section),
    clauseId: `${partId(part.part)}-${idx + 1}`,
    clauseText: `${section} controls and procedures shall be defined, implemented, monitored and periodically reviewed to maintain compliance with Schedule M requirements for ${part.partTitle.toLowerCase()}.`,
    typicalNCs:
      idx % 4 === 0
        ? []
        : ["Procedure not followed", "Inadequate documentation", "CAPA effectiveness not demonstrated"]
  }))
);

const baseRecords: NSQRecord[] = [
  { alertMonth: "2024-09", year: 2024, quarter: "Q4", fy: "FY24-25", labType: "State", productName: "Zerodol-SP Tablet", molecule: "Aceclofenac+Paracetamol+Serratiopeptidase", manufacturerState: "Delhi", dosageForm: "Suspension", batchNo: "BATCH-86820", failureParameter: "Description", failureDetail: "Description detected", nsqCount: 1, spuriousFlag: 1, testedSamplesThisMonth: 666, linkedPrinciple: "Sanitation and hygiene" },
  { alertMonth: "2024-09", year: 2024, quarter: "Q4", fy: "FY24-25", labType: "Central", productName: "Adrenaline Injection", molecule: "Adrenaline", manufacturerState: "Himachal Pradesh", dosageForm: "Injection", batchNo: "BATCH-77221", failureParameter: "Particulate Matter", failureDetail: "Particulate Matter detected", nsqCount: 1, spuriousFlag: 1, testedSamplesThisMonth: 543, linkedPrinciple: "Premises and Equipment" },
  { alertMonth: "2025-10", year: 2025, quarter: "Q4", fy: "FY25-26", labType: "State", productName: "Telmisartan 40 mg Tablet", molecule: "Telmisartan", manufacturerState: "Maharashtra", dosageForm: "Tablet", batchNo: "BATCH-93104", failureParameter: "Dissolution", failureDetail: "Dissolution out of limit", nsqCount: 1, spuriousFlag: 1, testedSamplesThisMonth: 221, linkedPrinciple: "Qualification and validation" },
  { alertMonth: "2025-11", year: 2025, quarter: "Q4", fy: "FY25-26", labType: "State", productName: "Adrenaline Injection", molecule: "Adrenaline", manufacturerState: "Gujarat", dosageForm: "Injection", batchNo: "BATCH-28431", failureParameter: "Particulate Matter", failureDetail: "Particulate Matter detected", nsqCount: 1, spuriousFlag: 1, testedSamplesThisMonth: 1175, linkedPrinciple: "Premises and Equipment" },
  { alertMonth: "2026-01", year: 2026, quarter: "Q1", fy: "FY26-27", labType: "State", productName: "Adrenaline Injection", molecule: "Adrenaline", manufacturerState: "Delhi", dosageForm: "Injection", batchNo: "BATCH-76803", failureParameter: "Particulate Matter", failureDetail: "Particulate Matter detected", nsqCount: 1, spuriousFlag: 1, testedSamplesThisMonth: 1354, linkedPrinciple: "Premises and Equipment" },
  { alertMonth: "2024-03", year: 2024, quarter: "Q2", fy: "FY24-25", labType: "Central", productName: "Paracetamol 650 mg Tablet", molecule: "Paracetamol", manufacturerState: "Himachal Pradesh", dosageForm: "Tablet", batchNo: "BATCH-20627", failureParameter: "Assay", failureDetail: "Assay out of limit", nsqCount: 1, spuriousFlag: 1, testedSamplesThisMonth: 213, linkedPrinciple: "Good practices in quality control" },
  { alertMonth: "2023-06", year: 2023, quarter: "Q3", fy: "FY23-24", labType: "State", productName: "Levocetirizine + Montelukast Tablet", molecule: "Levocetirizine+Montelukast", manufacturerState: "Maharashtra", dosageForm: "Tablet", batchNo: "BATCH-33483", failureParameter: "Dissolution", failureDetail: "Dissolution out of limit", nsqCount: 1, spuriousFlag: 1, testedSamplesThisMonth: 708, linkedPrinciple: "Qualification and validation" },
  { alertMonth: "2024-11", year: 2024, quarter: "Q4", fy: "FY24-25", labType: "Central", productName: "Paracetamol 650 mg Tablet", molecule: "Paracetamol", manufacturerState: "Tamil Nadu", dosageForm: "Injection", batchNo: "BATCH-79479", failureParameter: "Assay", failureDetail: "Assay out of limit", nsqCount: 1, spuriousFlag: 1, testedSamplesThisMonth: 1221, linkedPrinciple: "Good practices in quality control" },
  { alertMonth: "2025-05", year: 2025, quarter: "Q1", fy: "FY25-26", labType: "Central", productName: "Pantoprazole 40 mg Capsule", molecule: "Pantoprazole", manufacturerState: "Gujarat", dosageForm: "Capsule", batchNo: "BATCH-45612", failureParameter: "Dissolution", failureDetail: "Dissolution out of limit", nsqCount: 1, spuriousFlag: 0, testedSamplesThisMonth: 890, linkedPrinciple: "Qualification and validation" },
  { alertMonth: "2025-08", year: 2025, quarter: "Q2", fy: "FY25-26", labType: "State", productName: "Amikacin 500 mg Injection", molecule: "Amikacin", manufacturerState: "Tamil Nadu", dosageForm: "Injection", batchNo: "BATCH-78901", failureParameter: "Sterility", failureDetail: "Sterility failed", nsqCount: 1, spuriousFlag: 0, testedSamplesThisMonth: 340, linkedPrinciple: "Sanitation and hygiene" },
  { alertMonth: "2025-12", year: 2025, quarter: "Q3", fy: "FY25-26", labType: "Central", productName: "Heparin Sodium Injection", molecule: "Heparin", manufacturerState: "Gujarat", dosageForm: "Injection", batchNo: "BATCH-11234", failureParameter: "Sterility", failureDetail: "Microbial growth", nsqCount: 1, spuriousFlag: 1, testedSamplesThisMonth: 610, linkedPrinciple: "Sanitation and hygiene" },
  { alertMonth: "2023-12", year: 2023, quarter: "Q3", fy: "FY23-24", labType: "State", productName: "Metformin 500 mg Tablet", molecule: "Metformin", manufacturerState: "Uttar Pradesh", dosageForm: "Tablet", batchNo: "BATCH-56789", failureParameter: "Assay", failureDetail: "Assay 93.2%", nsqCount: 1, spuriousFlag: 0, testedSamplesThisMonth: 980, linkedPrinciple: "Good practices in quality control" }
];

const states = ["Gujarat", "Maharashtra", "Telangana", "Uttar Pradesh", "Delhi", "Himachal Pradesh", "Tamil Nadu"];
const months = ["2023-03", "2023-06", "2023-09", "2023-12", "2024-03", "2024-06", "2024-09", "2024-11", "2025-02", "2025-05", "2025-08", "2025-10", "2025-11", "2025-12", "2026-01"];

export const nsqRecords: NSQRecord[] = Array.from({ length: 20 }).flatMap((_, i) =>
  baseRecords.map((record, idx) => {
    const month = months[(i + idx) % months.length];
    const year = Number(month.slice(0, 4));
    const quarter = Number(month.slice(5, 7)) <= 3 ? "Q1" : Number(month.slice(5, 7)) <= 6 ? "Q2" : Number(month.slice(5, 7)) <= 9 ? "Q3" : "Q4";
    const batchSuffix = `${(i + 1) * 100 + idx}`;
    return {
      ...record,
      alertMonth: month,
      year,
      quarter,
      manufacturerState: states[(i + idx) % states.length],
      batchNo: `BATCH-${batchSuffix}`,
      testedSamplesThisMonth: Math.max(180, record.testedSamplesThisMonth + i * 5 - idx * 3),
      spuriousFlag: ((idx + i) % 7 === 0 ? 1 : record.spuriousFlag) as 0 | 1
    };
  })
);

// Captured from main 36cae431 before the refresh; stale claims are corrected explicitly in this batch.
export const publishedEndpoints = [
  {
    method: "GET",
    path: "/api/v1/search",
    summary: "Search all legal content",
    description:
      "Full-text search across criminal charges, diversion programs, glossary, and more. Supports legal synonym expansion.",
    tag: "Search",
    parameters: [
      {
        name: "q",
        required: true,
        description: "Search query (2-100 characters)",
        example: "DUI first offense",
      },
      {
        name: "lang",
        required: false,
        description: "Language (en, es, or zh)",
        example: "en",
      },
      {
        name: "types",
        required: false,
        description: "Filter by types (comma-separated)",
        example: "charge,glossary",
      },
      {
        name: "limit",
        required: false,
        description: "Max results (1-50)",
        example: "20",
      },
    ],
    exampleResponse: {
      success: true,
      results: [
        {
          document: {
            id: "ca-dui-first-offense",
            type: "charge",
            title: "DUI - First Offense",
          },
          score: 85.5,
        },
      ],
      meta: { totalResults: 42, queryTime: 12 },
    },
  },
  {
    method: "GET",
    path: "/api/v1/charges",
    summary: "List criminal charges",
    description:
      "Browse 7,155 curated or synthesized criminal-charge entries across 57 jurisdiction codes (50 states, DC, Federal, and five territories). Verify statute details against official sources.",
    tag: "Data",
    parameters: [
      {
        name: "jurisdiction",
        required: false,
        description: "Two-letter state code",
        example: "CA",
      },
      {
        name: "category",
        required: false,
        description: "Charge category",
        example: "drug",
      },
      {
        name: "limit",
        required: false,
        description: "Max results (1-100)",
        example: "50",
      },
      {
        name: "offset",
        required: false,
        description: "Pagination offset",
        example: "0",
      },
    ],
    exampleResponse: {
      success: true,
      data: [
        {
          id: "ca-dui-first-offense",
          name: "DUI - First Offense",
          jurisdiction: "CA",
          severity: "misdemeanor",
        },
      ],
      meta: { total: 7155, limit: 50, offset: 0 },
    },
  },
  {
    method: "GET",
    path: "/api/v1/charges/:id",
    summary: "Get charge details",
    description:
      "Retrieve detailed information about a specific criminal charge including penalties and common defenses.",
    tag: "Data",
    parameters: [
      {
        name: "id",
        required: true,
        description: "Charge ID",
        example: "ca-dui-first-offense",
      },
      {
        name: "lang",
        required: false,
        description: "Language for translations (en, es, or zh)",
        example: "es",
      },
    ],
  },
  {
    method: "GET",
    path: "/api/v1/diversion-programs",
    summary: "List diversion programs",
    description:
      "Browse 73 pre-trial diversion and alternative sentencing programs across major U.S. metros.",
    tag: "Data",
    parameters: [
      {
        name: "state",
        required: false,
        description: "Filter by state",
        example: "CA",
      },
      {
        name: "county",
        required: false,
        description: "Filter by county",
        example: "Los Angeles",
      },
      {
        name: "type",
        required: false,
        description: "Program type",
        example: "drug_court",
      },
    ],
  },
  {
    method: "GET",
    path: "/api/v1/glossary",
    summary: "List legal terms",
    description:
      "Get legal terminology definitions written at a 6th-8th grade reading level. Trilingual support (English, Spanish, Chinese).",
    tag: "Data",
    parameters: [
      {
        name: "lang",
        required: false,
        description: "Language (en, es, or zh)",
        example: "en",
      },
    ],
  },
  {
    method: "GET",
    path: "/api/v1/expungement-rules",
    summary: "List expungement rules",
    description: "Record expungement eligibility rules by state.",
    tag: "Data",
    parameters: [
      {
        name: "state",
        required: false,
        description: "Filter by state",
        example: "CA",
      },
    ],
  },
  {
    method: "GET",
    path: "/api/v1/export/charges",
    summary: "Export all charges",
    description:
      "Bulk export of criminal charges in JSON or CSV format for data analysis.",
    tag: "Export",
    parameters: [
      {
        name: "format",
        required: false,
        description: "json or csv",
        example: "csv",
      },
      {
        name: "jurisdiction",
        required: false,
        description: "Filter by jurisdiction",
        example: "CA",
      },
    ],
  },
  {
    method: "GET",
    path: "/api/v1/export/diversion-programs",
    summary: "Export diversion programs",
    description: "Bulk export of diversion programs in JSON or CSV format.",
    tag: "Export",
    parameters: [
      {
        name: "format",
        required: false,
        description: "json or csv",
        example: "json",
      },
    ],
  },
  {
    method: "GET",
    path: "/api/v1/stats",
    summary: "Get index statistics",
    description: "Returns statistics about available data and search index.",
    tag: "Search",
  },
];

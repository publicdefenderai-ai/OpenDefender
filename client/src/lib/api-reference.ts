export interface ApiParameter {
  name: string;
  required: boolean;
  description: string;
  example: string;
  location?: "path" | "query";
}
export interface Endpoint {
  method: string;
  path: string;
  summary: string;
  description: string;
  tag: "Search" | "Data" | "Export";
  parameters?: ApiParameter[];
  exampleResponse?: unknown;
}
export const endpoints: Endpoint[] = [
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
        description: "Language (en or es; other values fall back to English)",
        example: "en",
      },
      {
        name: "types",
        required: false,
        description: "Filter by types (comma-separated)",
        example: "charge,glossary",
      },
      {
        name: "jurisdiction",
        required: false,
        description: "Filter by jurisdiction",
        example: "CA",
      },
      {
        name: "offset",
        required: false,
        description:
          "Non-negative integer offset; pagination applies to charge-only searches (types=charge)",
        example: "0",
      },
      {
        name: "limit",
        required: false,
        description:
          "Charge-only (types=charge): default 50, maximum 500. Mixed types: default 20, maximum 100; relevance grouping may return fewer results.",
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
      "Browse currently available criminal-charge entries. Authority-backed records may be withheld by publication checks. Verify statute details against official sources.",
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
        example: "traffic",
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
      meta: { total: 1, limit: 50, offset: 0 },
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
        location: "path",
        required: true,
        description:
          "ID returned by /charges. Unavailable or withheld records return 404. This endpoint returns the record as stored; it does not select a translation with lang.",
        example: "ca-dui-first-offense",
      },
    ],
  },
  {
    method: "GET",
    path: "/api/v1/diversion-programs",
    summary: "List diversion programs",
    description:
      "Browse pre-trial diversion and alternative sentencing programs across major U.S. metros.",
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
      "Get legal terminology definitions. English is the default; Spanish is returned where available. Other language values fall back to English.",
    tag: "Data",
    parameters: [
      {
        name: "lang",
        required: false,
        description: "Language (en or es; other values fall back to English)",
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

export function exampleRequest(endpoint: Endpoint, origin: string): string {
  let path = endpoint.path;
  const query = new URLSearchParams();
  for (const parameter of endpoint.parameters || []) {
    if (parameter.location === "path")
      path = path.replace(
        `:${parameter.name}`,
        encodeURIComponent(parameter.example),
      );
    else query.set(parameter.name, parameter.example);
  }
  return `curl "${origin}${path}${query.size ? `?${query.toString()}` : ""}"`;
}

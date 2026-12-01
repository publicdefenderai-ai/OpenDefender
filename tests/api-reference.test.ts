import { describe, it, expect } from "vitest";
import { endpoints, exampleRequest } from "../client/src/lib/api-reference";
import { publishedEndpoints } from "./fixtures/api-reference-published";
import { openApiSpec } from "../server/openapi";
describe("API reference contract", () => {
  it("retains published descriptions except the explicitly corrected coverage and language claims", () => {
    const corrected = new Set([
      "/api/v1/charges",
      "/api/v1/diversion-programs",
      "/api/v1/glossary",
    ]);
    for (const original of publishedEndpoints) {
      if (!corrected.has(original.path))
        expect(
          endpoints.find((e) => e.path === original.path)?.description,
        ).toBe(original.description);
    }
  });
  it("preserves every published endpoint and summary", () => {
    expect(
      endpoints.map(({ path, summary, tag }) => ({ path, summary, tag })),
    ).toEqual(
      publishedEndpoints.map(({ path, summary, tag }) => ({
        path,
        summary,
        tag,
      })),
    );
  });
  it("preserves the canonical domain in OpenAPI resource links and attribution", () => {
    expect(openApiSpec.info.description).toContain("https://opendefender.ai/disclaimers");
    expect(openApiSpec.info.description).toContain("Data provided by OpenDefender (opendefender.ai)");
    expect(openApiSpec.info.description).not.toContain("opendefender.net");
  });
  it("uses path parameters without inventing query parameters", () => {
    expect(
      exampleRequest(
        endpoints.find((e) => e.path.endsWith("/:id"))!,
        "https://example.test",
      ),
    ).toBe('curl "https://example.test/api/v1/charges/ca-dui-first-offense"');
  });
  it("aligns documented parameter names with the OpenAPI reference", () => {
    for (const endpoint of endpoints) {
      const path = endpoint.path.replace("/api/v1", "").replace(":id", "{id}");
      const operation = (openApiSpec.paths as any)[path].get;
      expect((endpoint.parameters || []).map((p) => p.name).sort()).toEqual(
        (operation.parameters || []).map((p: any) => p.name).sort(),
      );
    }
  });
});

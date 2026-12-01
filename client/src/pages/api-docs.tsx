import { useEffect, useRef, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { endpoints, exampleRequest, type Endpoint } from "@/lib/api-reference";
import { apiReferenceDesign } from "@/locales/api-reference-design";
import "./api-docs.css";

type Copy = typeof apiReferenceDesign.en;
function RequestExample({ text, copy }: { text: string; copy: Copy }) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef<ReturnType<typeof setTimeout>>();
  useEffect(() => () => clearTimeout(timer.current), []);
  async function copyRequest() {
    clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(text);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
    timer.current = setTimeout(() => setStatus("idle"), 4000);
  }
  return (
    <div className="api-reference-code">
      <pre lang="en">
        <code>{text}</code>
      </pre>
      <button type="button" onClick={copyRequest}>
        {copy.copy}
      </button>
      <span role="status">
        {status === "copied"
          ? copy.copied
          : status === "failed"
            ? copy.failed
            : ""}
      </span>
    </div>
  );
}

function EndpointReference({
  endpoint,
  origin,
  copy,
  language,
}: {
  endpoint: Endpoint;
  origin: string;
  copy: Copy;
  language: string;
}) {
  return (
    <details
      className="api-reference-endpoint"
      open={endpoint.path === "/api/v1/search"}
    >
      <summary lang="en">
        <span className="api-reference-method">{endpoint.method}</span>
        <span>
          <code>{endpoint.path}</code>
          <span className="api-reference-summary">{endpoint.summary}</span>
        </span>
      </summary>
      <div className="api-reference-body" lang="en">
        <p>{endpoint.description}</p>
        {!!endpoint.parameters?.length && (
          <table role="table">
            <caption>Parameters</caption>
            <thead role="rowgroup">
              <tr role="row">
                <th role="columnheader" scope="col">
                  Name
                </th>
                <th role="columnheader" scope="col">
                  Required
                </th>
                <th role="columnheader" scope="col">
                  Description
                </th>
              </tr>
            </thead>
            <tbody role="rowgroup">
              {endpoint.parameters.map((parameter) => (
                <tr role="row" key={parameter.name}>
                  <th role="rowheader" scope="row">
                    <code>{parameter.name}</code>
                  </th>
                  <td role="cell">
                    {parameter.required ? "Required" : "Optional"}
                  </td>
                  <td role="cell">{parameter.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
        <h3>Example request</h3>
        <div lang={language}>
          <RequestExample text={exampleRequest(endpoint, origin)} copy={copy} />
        </div>
        {endpoint.exampleResponse != null && (
          <>
            <h3>Example response (illustrative excerpt)</h3>
            <p>
              Example values are not current coverage counts or a guarantee that
              a record is available.
            </p>
            <div className="api-reference-code">
              <pre>
                <code>{JSON.stringify(endpoint.exampleResponse, null, 2)}</code>
              </pre>
            </div>
          </>
        )}
      </div>
    </details>
  );
}

export default function ApiDocs() {
  const { i18n } = useTranslation();
  const language = (i18n.resolvedLanguage || i18n.language || "en").split(
    "-",
  )[0];
  const copy =
    apiReferenceDesign[
      language === "es" || language === "zh" ? language : "en"
    ];
  const root = useRef<HTMLDivElement>(null);
  const origin = window.location.origin;
  const stats = useQuery<{ totalDocuments: number; jurisdictions: number }>({
    queryKey: ["/api/v1/stats"],
    retry: false,
    queryFn: async () => {
      const response = await fetch("/api/v1/stats");
      const data = await response.json();
      if (
        !response.ok ||
        data.success !== true ||
        !Number.isInteger(data.totalDocuments) ||
        data.totalDocuments < 0 ||
        !Number.isInteger(data.jurisdictions) ||
        data.jurisdictions < 0
      )
        throw new Error("Unavailable statistics");
      return data;
    },
  });
  useEffect(() => {
    let snapshot: Array<[HTMLDetailsElement, boolean]> | null = null;
    const before = () => {
      if (snapshot) return;
      snapshot = Array.from(
        root.current?.querySelectorAll("details") || [],
      ).map((element) => [element, element.open]);
      snapshot.forEach(([element]) => {
        element.open = true;
      });
    };
    const after = () => {
      snapshot?.forEach(([element, open]) => {
        element.open = open;
      });
      snapshot = null;
    };
    window.addEventListener("beforeprint", before);
    window.addEventListener("afterprint", after);
    return () => {
      after();
      window.removeEventListener("beforeprint", before);
      window.removeEventListener("afterprint", after);
    };
  }, []);
  const groups = [
    {
      tag: "Search",
      id: "api-search",
      title: copy.search,
      description:
        'Full-text search with legal synonym expansion. Searching "lawyer" also finds "attorney", "counsel", etc.',
    },
    {
      tag: "Data",
      id: "api-data",
      title: copy.data,
      description:
        "Access structured legal data including criminal charges, diversion programs, legal glossary, and expungement rules.",
    },
    {
      tag: "Export",
      id: "api-export",
      title: copy.export,
      description:
        "Bulk download datasets in JSON or CSV format for data analysis and integration.",
    },
  ];
  function jump(id: string) {
    window.history.replaceState(null, "", `#${id}`);
    const target = document.getElementById(id);
    target?.scrollIntoView({ block: "start" });
    target?.focus({ preventScroll: true });
  }
  return (
    <>
      <Header />
      <div className="api-reference" data-skip-content tabIndex={-1} ref={root}>
        <div className="api-reference-hero">
          <div>
            <p>{copy.title} · Open API v1</p>
            <h1>{copy.accent}</h1>
            <p>{copy.intro}</p>
            <div className="api-reference-links">
              <a
                href="/api/v1/openapi.json"
                target="_blank"
                rel="noopener noreferrer"
              >
                {copy.spec}
                <span className="sr-only"> ({copy.newTab})</span>
              </a>
              <a
                href="/api/v1/schemas"
                target="_blank"
                rel="noopener noreferrer"
              >
                {copy.schemas}
                <span className="sr-only"> ({copy.newTab})</span>
              </a>
            </div>
          </div>
          <section aria-label={copy.first}>
            <h2>{copy.first}</h2>
            <RequestExample
              text={`curl "${origin}/api/v1/search?q=DUI&lang=en"`}
              copy={copy}
            />
          </section>
        </div>
        <div className="api-reference-facts" lang="en">
          <span>
            <strong>GET</strong> · Read-only endpoints
          </span>
          <span>
            <strong>Public data</strong> · No API key
          </span>
          <span>
            <strong>60 / minute</strong> · Shared per-IP limit
          </span>
        </div>
        <div className="api-reference-stats">
          {stats.isPending ? (
            <p role="status">{copy.loading}</p>
          ) : stats.isError ? (
            <div role="status">
              {copy.unavailable}{" "}
              <button onClick={() => stats.refetch()}>{copy.retry}</button>
            </div>
          ) : (
            <p lang="en">
              Index statistics:{" "}
              <strong>
                {stats.data.totalDocuments.toLocaleString(language)}
              </strong>{" "}
              documents;{" "}
              <strong>
                {stats.data.jurisdictions.toLocaleString(language)}
              </strong>{" "}
              jurisdictions.
            </p>
          )}
          <p lang="en">
            Index totals are not the number of charge records currently
            available through the API. Publication checks can withhold records;
            use the list response’s meta.total for its filtered total.
          </p>
        </div>
        {language !== "en" && (
          <p className="api-reference-language">{copy.english}</p>
        )}
        <div className="api-reference-layout">
          <nav aria-label={copy.sections}>
            {[...groups, { id: "api-use", title: copy.usage }].map((group) => (
              <a
                key={group.id}
                href={`#${group.id}`}
                onClick={(event) => {
                  event.preventDefault();
                  jump(group.id);
                }}
              >
                {group.title}
              </a>
            ))}
            <a href="/data-sources">{copy.sources}</a>
          </nav>
          <div>
            {groups.map((group) => (
              <section
                key={group.id}
                id={group.id}
                tabIndex={-1}
                className="api-reference-group"
              >
                <h2>{group.title}</h2>
                <p lang="en">{group.description}</p>
                {endpoints
                  .filter((endpoint) => endpoint.tag === group.tag)
                  .map((endpoint) => (
                    <EndpointReference
                      key={endpoint.path}
                      endpoint={endpoint}
                      origin={origin}
                      copy={copy}
                      language={language}
                    />
                  ))}
              </section>
            ))}
          </div>
        </div>
        <section id="api-use" tabIndex={-1} className="api-reference-usage">
          <h2>{copy.usage}</h2>
          <div lang="en">
            <h3>Security & fair use</h3>
            <ul>
              <li>
                Public endpoints are read-only GET requests. No authentication
                is required for public data.
              </li>
              <li>
                All v1 endpoints share a limit of 60 requests per minute per IP.
                A rate-limited request returns HTTP 429.
              </li>
              <li>CORS supports cross-origin requests.</li>
              <li>
                AI-powered guidance is not available through this public API; it
                is available through the site’s tools.
              </li>
            </ul>
            <p>
              Records may be curated or synthesized. Verify important legal
              details against official sources. Coverage and publication status
              can change.
            </p>
            <h3>Attribution</h3>
            <p>
              When using this data in your applications, please include
              attribution:
            </p>
            <div className="api-reference-attribution">
              Data provided by{" "}
              <a href="https://opendefender.net">OpenDefender</a>
            </div>
          </div>
        </section>
        <section className="api-reference-more">
          <h2>{copy.more}</h2>
          <div>
            <section>
              <h3 lang="en">Get charges for a state</h3>
              <RequestExample
                text={`curl "${origin}/api/v1/charges?jurisdiction=CA&limit=10"`}
                copy={copy}
              />
            </section>
            <section>
              <h3 lang="en">Export charges as CSV</h3>
              <RequestExample
                text={`curl "${origin}/api/v1/export/charges?format=csv" -o charges.csv`}
                copy={copy}
              />
            </section>
          </div>
        </section>
        <nav className="api-reference-links" aria-label={copy.related}>
          <a href="/tech-docs">{copy.guide}</a>
          <a href="/widgets">{copy.widgets}</a>
          <a
            href="https://github.com/publicdefenderai-ai/OpenDefender"
            target="_blank"
            rel="noopener noreferrer"
          >
            {copy.github}
            <span className="sr-only"> ({copy.newTab})</span>
          </a>
        </nav>
      </div>
      <Footer />
    </>
  );
}

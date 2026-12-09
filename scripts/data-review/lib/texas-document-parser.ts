/** Pure TCSS parsing shared by import preparation and read-only monitoring. */
import type { TexasSourceDocument } from "../../../server/data/texas-source-database-seed";

function decodeHtml(value: string): string {
  return value
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/p>/gi, "\n")
    .replace(/<[^>]+>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, "\"")
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

const EFFECTIVE_DATE_PATTERN = /\beff\.\s*(January|February|March|April|May|June|July|August|September|October|November|December|Jan|Feb|Mar|Apr|Jun|Jul|Aug|Sep|Sept|Oct|Nov|Dec)\.?\s+(\d{1,2}),\s+(\d{4})/gi;
const MONTH_NAMES: Record<string, string> = {
  jan: "January",
  january: "January",
  feb: "February",
  february: "February",
  mar: "March",
  march: "March",
  apr: "April",
  april: "April",
  may: "May",
  jun: "June",
  june: "June",
  jul: "July",
  july: "July",
  aug: "August",
  august: "August",
  sep: "September",
  sept: "September",
  september: "September",
  oct: "October",
  october: "October",
  nov: "November",
  november: "November",
  dec: "December",
  december: "December",
};

export function extractLatestEffectiveDate(text: string): string | null {
  const dates = [...text.matchAll(EFFECTIVE_DATE_PATTERN)]
    .map((match) => {
      const month = MONTH_NAMES[match[1].toLowerCase()];
      const day = Number(match[2]);
      const year = Number(match[3]);
      return {
        value: `${month} ${day}, ${year}`,
        time: Date.UTC(year, new Date(`${month} 1, 2000`).getUTCMonth(), day),
      };
    })
    .filter((date) => Number.isFinite(date.time));
  dates.sort((left, right) => right.time - left.time);
  return dates[0]?.value ?? null;
}

export function extractDocument(
  html: string,
  code: string,
  section: string,
  sourceUrl: string,
  retrievedAt: Date,
): TexasSourceDocument | null {
  const anchor = `<a name="${section}"></a>`;
  const start = html.indexOf(anchor);
  if (start < 0) return null;
  // TCSS places a second numeric/internal anchor immediately after the
  // section anchor. The next section starts at its own paragraph container,
  // not at the next <a name> tag.
  let next = html.indexOf('<p class="left"><a name="', start + anchor.length);
  // TCSS can publish separate amendment versions under repeated section anchors.
  // Retain every adjacent version; choosing the first would hide source conflicts.
  while (next >= 0 && html.startsWith(`<p class="left">${anchor}`, next)) {
    next = html.indexOf('<p class="left"><a name="', next + `<p class="left">${anchor}`.length);
  }
  const block = html.slice(start, next < 0 ? html.length : next);
  const sectionPattern = section.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const heading = block.match(new RegExp(
    `${code === "CR" ? "Art" : "Sec"}\\.\\s*${sectionPattern}\\.\\s*([^<]+)</a>`,
    "i",
  ));
  if (!heading) return null;
  const title = heading[1].replace(/\s+/g, " ").trim();
  const text = decodeHtml(block);
  return {
    code,
    section,
    title,
    text,
    sourceUrl,
    retrievedAt,
    effectiveDateStart: extractLatestEffectiveDate(text),
  };
}


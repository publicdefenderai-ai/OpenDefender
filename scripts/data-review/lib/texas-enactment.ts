import { createHash } from "node:crypto";

/** Offline candidate extraction only: never a source-key alias or eligibility decision. */
export function extractTexasEnactment(text: string, expected: {
  section: string; act: string; title: string; effectiveDate: string;
}) {
  const { section, act, title, effectiveDate } = expected;
  if (!/^\d+\.\d+$/.test(section) || !act || !title || !effectiveDate) throw new Error("Incomplete enactment identity");
  const startMarker = `Text of section as added by ${act} `;
  const starts = [...text.matchAll(/Text of section as added by /g)].map(m => m.index!);
  const matches = starts.filter(start => text.startsWith(startMarker, start));
  if (matches.length !== 1) throw new Error("Missing or duplicate enactment");
  const start = matches[0];
  const end = starts.find(index => index > start) ?? text.length;
  const block = text.slice(start, end).trimEnd();
  const heading = `Sec. ${section}. ${title} `;
  const headingStart = block.indexOf(heading);
  if (headingStart < 0 || block.indexOf(heading, headingStart + 1) >= 0) throw new Error("Enactment title mismatch");
  const footer = `Added by ${act}, eff. ${effectiveDate}.`;
  if (!block.endsWith(footer)) throw new Error("Enactment history mismatch");
  // References to sibling sections precede the actual heading; never select by their mentions.
  const bodyStart = start + headingStart;
  const bodyEnd = start + block.length - footer.length;
  const body = text.slice(bodyStart, bodyEnd).trimEnd();
  if (/\bSec\. \d+\.\d+\. [A-Z]/.test(body.slice(heading.length))) throw new Error("Unexpected nested section");
  return { section, act, title, effectiveDate, start: bodyStart, end: bodyStart + body.length,
    text: body, sha256: createHash("sha256").update(body).digest("hex") };
}

/** A source identity, never a replacement statutory section or eligibility grant. */
export interface TexasEnactmentIdentity {
  year: number;
  legislature: number;
  session: string;
  chapter: number;
  bill: string;
  section: number;
}
export const TEXAS_MAIL_KEY_ENACTMENT: TexasEnactmentIdentity = {
  year: 2025, legislature: 89, session: "R.S.", chapter: 814, bill: "S.B. 1281", section: 3,
};
export function texasEnactmentToken(value: TexasEnactmentIdentity): string {
  if (!value || typeof value !== "object" || Array.isArray(value) ||
      Object.keys(value).sort().join(",") !== "bill,chapter,legislature,section,session,year" ||
      ![value.year,value.legislature,value.chapter,value.section].every(v => Number.isSafeInteger(v) && v > 0) ||
      value.session !== "R.S." || typeof value.bill !== "string" || !/^[SH]\.B\. [1-9][0-9]*$/.test(value.bill)) {
    throw new Error("Invalid Texas enactment discriminator");
  }
  return `${value.year}-${value.legislature}-rs-ch${value.chapter}-${value.bill.replace(/[^A-Z0-9]/g, "").toLowerCase()}-s${value.section}`;
}
export function texasEnactmentCitation(value: TexasEnactmentIdentity): string {
  texasEnactmentToken(value);
  return `Acts ${value.year}, ${value.legislature}th Leg., ${value.session}, Ch. ${value.chapter} (${value.bill}), Sec. ${value.section}`;
}
export function texasEvidenceKey(ref: { code: string; section: string; enactment?: TexasEnactmentIdentity }): string {
  return `${ref.code}:${ref.section}${ref.enactment !== undefined ? `:enactment:${texasEnactmentToken(ref.enactment)}` : ""}`;
}
export function texasEnactmentReader(ref: { code: string; section: string; enactment?: TexasEnactmentIdentity }) {
  if (ref.enactment === undefined) return undefined;
  const token = texasEnactmentToken(ref.enactment);
  if (ref.code !== "PE" || ref.section !== "32.56" || token !== texasEnactmentToken(TEXAS_MAIL_KEY_ENACTMENT)) {
    throw new Error("Unreviewed Texas enactment reader");
  }
  // TCSS repeats #32.56 four times. The enrolled bill uniquely identifies this enactment.
  return { url: "https://capitol.texas.gov/tlodocs/89R/billtext/html/SB01281F.htm",
    label: `Tex. Penal Code § 32.56 (${texasEnactmentCitation(ref.enactment)}; enrolled bill §3)` };
}

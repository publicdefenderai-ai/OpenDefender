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
export const TEXAS_GIFT_CARD_ENACTMENT: TexasEnactmentIdentity = {
  year: 2025, legislature: 89, session: "R.S.", chapter: 19, bill: "S.B. 1809", section: 1,
};
export const TEXAS_REAL_PROPERTY_ENACTMENT: TexasEnactmentIdentity = {
  year: 2025, legislature: 89, session: "R.S.", chapter: 817, bill: "S.B. 1333", section: 2,
};
export const TEXAS_MEDIA_ENACTMENT: TexasEnactmentIdentity = {
  year:2025, legislature:89, session:"R.S.", chapter:1154, bill:"S.B. 2373", section:2,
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
  if (ref.code !== "PE" || ref.section !== "32.56") throw new Error("Unreviewed Texas enactment reader");
  const selected = [
    { identity: TEXAS_MAIL_KEY_ENACTMENT, bill: "SB01281", section: 3 },
    { identity: TEXAS_GIFT_CARD_ENACTMENT, bill: "SB01809", section: 1 },
    { identity: TEXAS_REAL_PROPERTY_ENACTMENT, bill: "SB01333", section: 2 },
    { identity: TEXAS_MEDIA_ENACTMENT, bill: "SB02373", section: 2 },
  ].find(item => texasEnactmentToken(item.identity) === token);
  if (!selected) throw new Error("Unreviewed Texas enactment reader");
  // The enrolled bill uniquely identifies the selected enactment; generic #32.56 does not.
  return { url: `https://capitol.texas.gov/tlodocs/89R/billtext/html/${selected.bill}F.htm`,
    label: `Tex. Penal Code § 32.56 (${texasEnactmentCitation(ref.enactment)}; enrolled bill §${selected.section})` };
}

import sources from "./texas-incorporated-sources.json";
import { texasEnactmentToken, texasEvidenceKey, type TexasEnactmentIdentity } from "./texas-enactment-identity";
/** Only these independently reviewed dependencies are admitted; no section-only fallback. */
export function texasIncorporatedSource(ref: {code: string; section: string; enactment?: TexasEnactmentIdentity}) {
  return sources.find(source => source.code === ref.code && source.section === ref.section &&
    (source.enactment === null ? ref.enactment === undefined : ref.enactment !== undefined && texasEnactmentToken(source.enactment) === texasEnactmentToken(ref.enactment)));
}
export function texasIncorporatedCitation(ref: {code: string; section: string; enactment?: TexasEnactmentIdentity}) {
  const source = texasIncorporatedSource(ref);
  if (!source) return undefined;
  return source.jurisdiction === "US" ? `47 U.S.C. § ${source.section}` : "Tex. Civ. Prac. & Rem. Code § 100B.001 (Acts 2025 ch. 1154, S.B. 2373 §1)";
}

export function texasReviewedSourceKey(ref: {code:string; section:string; enactment?:TexasEnactmentIdentity}) {
  if (ref.code === "USC47") {
    if (!texasIncorporatedSource(ref)) throw new Error("Unreviewed federal source key");
    return `tx:incorporated:USC47:${ref.section}`;
  }
  return `tx:${texasEvidenceKey(ref)}`;
}

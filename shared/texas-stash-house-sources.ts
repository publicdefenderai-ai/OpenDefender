/** Public primary case source for the conditional harboring explanation. */
export function texasStashHouseCaseSources(chargeId: string) {
  return chargeId.startsWith("tx-pc-20-07-") ? [{
    citation: "State v. Annunciation House, Inc., No. 24-0573, pp. 38-43 (Tex. May 30, 2025), civil quo warranto pleading review",
    url: "https://www.txcourts.gov/media/1460664/240573.pdf",
    jurisdiction: "TX",
  }] : [];
}

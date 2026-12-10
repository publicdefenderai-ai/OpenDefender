import kidnapping from "./texas-kidnapping.json";

// Public case links only. Retained texts, hashes and judicial-status checks stay in the evidence packet.
const kidnappingIds = new Set(kidnapping.map(row => row.id));
const sources = {
  hines: { citation: "Hines v. State, 75 S.W.3d 444 (Tex. Crim. App. 2002)", url: "https://www.txcourts.gov/All_Archived_Documents/ccaInformation/opinions/102601.htm", jurisdiction: "TX" },
  laster: { citation: "Laster v. State, 275 S.W.3d 512 (Tex. Crim. App. 2009)", url: "https://search.txcourts.gov/SearchMedia.aspx?MediaVersionID=26e9edf0-a14d-4dc8-9cfa-02f4ed5a3b3e&coa=coscca&DT=OPINION&MediaID=63ef73c4-dbfe-4e9b-ba0e-ca59fff11820", jurisdiction: "TX" },
  brown: { citation: "Brown v. State, 98 S.W.3d 180 (Tex. Crim. App. 2003)", url: "https://txcourts.gov/All_Archived_Documents/ccaInformation/archives/opinions/247501a.htm", jurisdiction: "TX" },
  butcher: { citation: "Butcher v. State, 454 S.W.3d 13 (Tex. Crim. App. 2015)", url: "https://search.txcourts.gov/SearchMedia.aspx?MediaVersionID=20afc77b-a25b-457d-9b1b-77b116bf8e79&coa=coscca&DT=OPINION&MediaID=eb40b6db-d7e2-44a7-a62b-5fc9fec3238e", jurisdiction: "TX" },
};

export function texasKidnappingCaseSources(chargeId: string) {
  if (!kidnappingIds.has(chargeId)) return [];
  return [sources.hines, sources.laster,
    ...(chargeId === "tx-pc-20-03-kidnapping" ? [] : [sources.brown, sources.butcher]),
  ];
}

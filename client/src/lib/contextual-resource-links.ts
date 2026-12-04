// Publisher destinations checked 2026-12-03. These are external resources, not eligibility data.
export const CONTEXTUAL_RESOURCE_LINKS = {
  // Official benefits guidance checked 2026-12-04.
  ssaReentry: 'https://www.ssa.gov/reentry/benefits.htm',
  redCards: 'https://www.ilrc.org/redcards',
  redCardPdf: {
    en: 'https://www.ilrc.org/sites/default/files/documents/red_card-self_srv-english.pdf',
    es: 'https://www.ilrc.org/sites/default/files/2025-01/Artwork%20for%20Printing%20Your%20Own%20Red%20Cards%20-%20Spanish.pdf',
    zh: 'https://www.ilrc.org/sites/default/files/2025-06/Artwork%20for%20Printing%20Your%20Own%20Red%20Cards%20-%20Chinese%20%28Simplified%29.pdf',
  },
  immigrationDirectory: 'https://www.immigrationadvocates.org/nonprofit/legaldirectory/',
  restoration: 'https://ccresourcecenter.org/restoration-2-2/',
  // Official medical-information resources checked 2026-12-04.
  hipaaSharing: 'https://www.hhs.gov/hipaa/for-individuals/family-members-friends/index.html',
  healthRepresentatives: 'https://www.hhs.gov/hipaa/for-individuals/personal-representatives/index.html',
  medicareDisclosure: 'https://www.cms.gov/medicare/cms-forms/cms-forms/cms-forms-items/cms1193148',
} as const;

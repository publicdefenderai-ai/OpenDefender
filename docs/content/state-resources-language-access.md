# State resources and court language access

Public-source and navigation review: December 4, 2026. Implementation base: `69b53d4b`.

## Placement inventory

| Resource | Surface | Purpose and limits |
| --- | --- | --- |
| Massachusetts Resource Directory | Reentry, after national resources; Directory, new State and local resources category | Local provider discovery. No imported provider records, verified-listing claim, availability guarantee, or fixed listing count. |
| Massachusetts court indigency instructions | Finances, only in selected Massachusetts profile | Primary official form/instructions/Guide and File route, including the supplement and separate inmate-form conditions. |
| Court Forms Online indigency interview | Same Massachusetts profile | Optional document-preparation alternative; no filing or financial-relief guarantee. |
| NCSC state language-access programs | Court Logistics language-assistance section | Nationwide navigation to state programs/coordinators, not interpreter booking. |
| U.S. Courts federal interpreters | Same section, Federal courts | Separate federal route. |
| EOIR interpreters | Same section, Immigration courts | Separate immigration-hearing route, distinguished from USCIS interviews. |
| Massachusetts Legal Help language access | Same section, State and local resources / Massachusetts | Clerk-contact guidance with Spanish and Simplified Chinese versions. |
| Court Forms Online interpreter notice | Same Massachusetts subsection | Optional written notice; no booking or automatic delivery. |
| Massachusetts ADA accommodation instructions | Same Massachusetts subsection | Separate disability/communication accommodation route. |
| OpenDefender court locator | General contact preparation and disability assistance | Existing internal court-finding service remains primary for locating the relevant court. |
| OpenDefender language-assistance section | Court Date Guide preparation section and Directory | Internal cross-references to one maintained explanation. |

Registry: `client/src/lib/state-resource-links.ts`, re-exported separately from legal-data sources by `data-source-inventory.ts`. Labels and descriptions: `state-resources-design.ts` (EN/ES/Simplified Chinese). No additional inputs, geolocation, provider embed, case-data forwarding, or storage. Existing general third-party disclosures apply. Translated link labels do not certify external interview language coverage.

## Source basis

- [MA Resource Directory](https://mareentryresources.org/): rendered search and listing expansion work. The publisher names Dismas House and CJI as maintainers. Sample comparison found Baystate's directory summary omits its sexual-offense reentry focus ([provider](https://baystatereentrynetwork.org/)); Boston Project Rebound's directory address/region does not reflect the later locations described on its [website](https://bostonprojectrebound.org/). Listings may be outdated; do not mirror addresses, eligibility, fees or intake claims.
- [Massachusetts court indigency application](https://www.mass.gov/how-to/apply-for-indigency-waiver-of-court-fees-and-costs) and [eligibility](https://www.mass.gov/info-details/eligibility-requirements-for-indigency-waiver-of-fees): official form, Category C supplement, separate form for certain incarcerated plaintiffs, and qualifying assistance / after-tax income / necessities tests. No fixed annual dollar thresholds introduced.
- [Massachusetts guardianship/conservatorship forms](https://www.mass.gov/lists/probate-and-family-court-forms-for-guardianship-and-conservatorship): MPC 301 is Request for Counsel, not the general fee-waiver affidavit. Removed the unsupported `MPC 301 / CJ-D 137A` identifiers from the MA waiver field. Other state fee figures and other MA fee estimates were not audited or newly certified by this change. The preservation fixture records only the two intentional MA waiver-field corrections.
- [M.G.L. c. 261 §27B](https://malegislature.gov/Laws/GeneralLaws/PartIII/TitleVI/Chapter261/Section27B): fee/cost request framework includes civil, criminal and juvenile proceedings. Product descriptions distinguish this application from fines, restitution, bail and counsel appointment.
- [NCSC language-access programs by state](https://www.ncsc.org/resources-courts/language-access-programs-state): program/coordinator navigation, not a public booking system.
- [U.S. Courts federal interpreters](https://www.uscourts.gov/court-programs/federal-court-interpreters) and [Guide to Judiciary Policy volume 5](https://www.uscourts.gov/sites/default/files/document/guide_vol05.pdf): federal framework; no universal free-interpreter promise across all proceedings.
- [EOIR Practice Manual §3.10](https://www.justice.gov/eoir/policy-manual-eoir/part-II/icpm/chapter-3-10): immigration court interpreting and interpretation problems. No USCIS interview rule is inferred from it.
- [Massachusetts Legal Help language access](https://www.masslegalhelp.org/courts-hearings-language-rights/language-rights/you-have-right-free-interpreter): contact clerk in advance, identify language, written-document translation distinct from interpretation. Spanish and Simplified Chinese guidance links are present.
- [Massachusetts ADA accommodation instructions](https://www.mass.gov/info-details/how-to-ask-the-court-for-a-reasonable-accommodation-under-the-americans-with-disabilities-act): separate communication-accommodation pathway.
- Court Forms Online [fee-waiver](https://courtformsonline.org/ma/forms/affidavit-of-indigency-fee-waiver) and [interpreter-notice](https://courtformsonline.org/ma/forms/interpreter-notice) landing pages and live introductory screens loaded. These describe document preparation followed by user delivery. Last-review labels were July 21 and July 30, 2025 respectively. Testing stopped at terms acceptance; no agreement accepted or case information entered. Completed document generation and additional interview languages remain unverified. Product links go to descriptive landing pages, not session URLs.

## Validation scope

The focused browser spec checks all three interface languages and both themes: national/state grouping, directory search, internal anchor navigation, external keyboard/new-tab behavior with mocked destinations, court-system separation, interpreter print visibility, Massachusetts-only waiver rendering including switching away/back, corrected waiver text, and 320px/1280px layouts. Existing page-preservation specs remain in the release check. No provider form is submitted by tests. This is not an audit of every external directory entry or certification of generated forms.

Validation on this branch: typecheck and production build pass; 61 related unit/locale checks pass; 37/37 browser cases pass across the six affected pages, including the full 51-jurisdiction fee-profile walk.

## Suffolk cross-reference recheck (December 4, 2026)

The [Document Assembly Line project site](https://assemblyline.suffolklitlab.org/) describes developer/court tools and explicitly sends readers to Court Forms Online for examples of public guided interviews. Keep public task links at the relevant Court Forms Online landing pages rather than replacing them with builder documentation. The fee-waiver and interpreter-notice destinations above resolve to the matching Massachusetts tools. The existing caregiver selector's [family emergency planning destination](https://courtformsonline.org/family) resolves to the state-organized form collection and remains an optional alternative after official forms. No link replacement was necessary.

[Suffolk's projects inventory](https://suffolklitlab.org/projects/) links the Massachusetts Resource Directory directly and identifies Dismas House and CJI as its maintainers. It is a separate directory project, not an Assembly Line interview. No provider integration, e-filing support, nationwide form coverage or completed-interview verification is inferred from these links.

## Interpreter FAQ correction (December 5, 2026)

The English, Spanish and Simplified Chinese FAQ retains the qualified statement that courts generally provide interpreters at no cost in criminal cases, while rules for other proceedings vary. The clerk-contact explanation and separate state, federal, immigration and disability pathways remain intact. Source basis: [28 U.S.C. §1827(d), (g)](https://www.govinfo.gov/content/pkg/USCODE-2024-title28/html/USCODE-2024-title28-partV-chap119-sec1827.htm), [Guide to Judiciary Policy, volume 5, §§210.10 and 210.30](https://www.uscourts.gov/sites/default/files/document/guide_vol05.pdf), and [California Courts interpreter guidance](https://selfhelp.courts.ca.gov/ask-interpreter). This does not promise free interpretation in every type of proceeding or confirm an individual booking.

A December 5 Chromium navigation to the Massachusetts Legal Help destination returned HTTP 403 and a Cloudflare “Just a moment...” challenge. No bypass was attempted. The article remains indexed with the matching title, but that is not a successful rendered-page check; human-browser confirmation remains outstanding. The official federal and state-program links remain available as separate routes.

The existing Court Logistics browser test now independently checks the criminal-case scope, no-cost fact and other-proceeding qualification in each language, rather than relying only on equality with the current locale text.

Correction validation: typecheck and production build pass. Court Logistics and state-resource browser specs pass 12/12 with one worker, zero retries and no skips, covering all three languages in both themes. The unchanged full-suite and earlier 37-case evidence above were not rerun.

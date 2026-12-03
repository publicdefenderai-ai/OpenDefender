# Contextual resource links

Checked December 3, 2026 against main `1379d00e31be482268058d181fdd5f4c17745281`. This is a navigation/resource inventory, not a new legal-content certification.

## Before and after

| Surface | Previously rendered | Change |
| --- | --- | --- |
| Immigration hub | Working Immigration Advocates directory link in the locator section | Preserved; no duplicate directory entry added |
| Raids Toolkit | ILRC `/red-cards` link under external resources; a separate Printable Materials “Red Cards” link went to our generic rights page | Official ILRC downloads and a separately labeled OpenDefender adaptations link in Printable Materials; the internal link lands directly on the card generator |
| Immigration Know Your Rights | Three locally rendered/printed adaptations, credited to ILRC; no direct original-download link beside the generator | Official downloads plus an explicit adaptation distinction; all local card bodies, encounter explanations and printing preserved |
| Find an Attorney | Organization names and general search suggestions, without the directory destination | Direct nonprofit directory link in affordable help; search scope and intake/representation limits |
| After Deportation | IAN homepage | Existing organization slot now names and links the actual directory, with service limits |
| Reentry | Internal record-clearing links and other organizations | CCRC project link beside the topic resources |
| Record Expungement | Internal help and screener links | CCRC project link in help/resources |
| Record-clearance screener | Existing resource links, state sources and no-data explanation | Project link available before answers and after results; decision logic and existing sources unchanged |

New link labels/descriptions are EN/ES/ZH. External links have a visible external-link icon, localized screen-reader new-tab cue, keyboard access and `noopener noreferrer`. The CCRC destination is explicitly described as English-language information. Directory listings do not guarantee representation, current intake or language assistance. No new form, storage, provider integration or outreach is introduced.

## Publisher comparison and inventory

The centralized `CONTEXTUAL_RESOURCE_LINKS` registry is exported by `data-source-inventory.ts` separately from the underlying legal-data inventory. It does not imply these sites certify our generated guidance or data.

- [ILRC Red Cards](https://www.ilrc.org/redcards): the legacy `/red-cards` path redirects here. The publisher offers multilingual print files; English, Spanish and simplified Chinese PDFs linked by this patch were opened successfully from the official page. The language-selection page also provides traditional Chinese and other languages. No language count is baked into product copy.
- Local source `shared/data/kyr-scripts.ts` contains wallet, door and window adaptations, with modified wording and additional formats. Attribution already exists in `red-card-generator.tsx` and the rights-page introduction. The ILRC original wallet artwork differs in wording and layout; the local output is not an official-file mirror. No card is copied, replaced or newly legally approved here. Direct links let readers obtain the publisher's originals without confusing them with the adaptations.
- [National Immigration Legal Services Directory](https://www.immigrationadvocates.org/nonprofit/legaldirectory/): publisher describes nonprofit free/low-cost immigration providers and state, county and detention-facility search. Existing hub locator links remain usable. The new links do not promise a particular provider or an open intake slot.
- [Restoration of Rights Project](https://ccresourcecenter.org/restoration-2-2/): the project page provides jurisdiction selection, state profiles and topic comparisons covering record relief and rights restoration. We link to this maintained selection page instead of inventing state URL mappings or rebuilding its guides. The pre-existing CCRC homepage citation in the legal-data inventory is unchanged.

## Verification boundaries

Browser checks cover link destinations, per-locale PDF selection, attribution distinction, new-tab behavior, keyboard activation and 320px/1280px layout in both themes. Existing immigration/card-print and record-clearance specs check preservation of substantive content and decision behavior. Only the intentional resource-label/destination changes amend preservation fixtures. External pages were inspected separately; automated UI tests mock external navigation and do not submit searches or forms to providers.

## Follow-up verification

The directory deep link was opened in a normal in-app browser on December 3, 2026. It rendered the National Immigration Legal Services Directory heading, nonprofit/free-or-low-cost description, ZIP and detention-facility controls, and state-search links without an authentication or access-control challenge. This verifies the destination page, not individual listings, intake availability, or every search operation.

The toolkit retains both official ILRC downloads and an internal link labeled as OpenDefender adaptations, targeting `#rights-cards`. The shared-registry unit check and browser navigation checks cover both destinations. Restoration of Rights labels use colons in all three languages.

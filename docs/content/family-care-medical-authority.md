# Family-care medical information and decision authority

Checked December 4, 2026. Applies to `/support/family-care`, including its copied and printed provider letter.

The provider letter now requests the provider's process and relevant documentation, rather than stating that a backup contact has permission to receive medical information and make routine decisions. It asks who must consent or sign; the existing caregiver is not assumed to have authority to appoint a replacement decision-maker.

The FAQ distinguishes contact updates, information sharing and treatment consent. It does not imply that every disclosure requires a written HIPAA authorization. The revised letter and FAQ are provided in English, Spanish and Chinese. Other letters and call scripts are unchanged.

## Sources and resource inventory

| Official resource | Supported distinction | Placement |
| --- | --- | --- |
| [HHS: Family Members and Friends](https://www.hhs.gov/hipaa/for-individuals/family-members-friends/index.html) | Limited care-related sharing may be permitted with agreement, no objection or the provider's best-interest judgment when the patient is unavailable or incapacitated. A contact update is not blanket medical-record access. | Family-care resources |
| [HHS: Personal Representatives](https://www.hhs.gov/hipaa/for-individuals/personal-representatives/index.html) | Health care decision authority and state law determine representative status; information access and decision authority are not interchangeable permissions. | Family-care resources |
| [CMS-10106](https://www.cms.gov/medicare/cms-forms/cms-forms/cms-forms-items/cms1193148) | Medicare's authorization concerns disclosure of Medicare information; it is not a health care proxy or treatment-consent document. | Family-care resources |

These destinations are registered in `CONTEXTUAL_RESOURCE_LINKS`, exported by the resource inventory. They do not replace the state-specific official caregiver forms. No new form collection, storage or third-party integration is introduced.

## Verification

The existing family-care browser spec retains the independent published-content fixture, amended only for the corrected text and new resources. It checks all three locales in both themes, the provider letter's authority limitation, exact clipboard and print content for every letter, official-link destinations and external-navigation attributes, FAQs, and 320px/1280px layout. This is not a production deployment check or approval of unrelated care guidance.

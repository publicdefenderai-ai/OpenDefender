# Family toolkit: SSA benefits after confinement

Checked December 4, 2026. The checklist and address guide at `/friends-family/toolkit` previously suggested that suspended benefits could simply be reinstated. Both now distinguish a shorter SSI suspension from the general termination/new-application rule after 12 consecutive months of suspension. The checklist also distinguishes SSI's full-calendar-month confinement rule from SSDI's conviction-related rule. SSA determines the individual's benefit status and documentation requirements; the copy does not promise renewed eligibility or automatic payment.

The same content feeds screen and print. Existing English-only tool content remains explicitly marked `lang="en"`, with the existing translated availability notice. This change does not translate the entire toolkit or alter SNAP, Medicaid, supervision, mailing requirements, personal-data handling or the state court lookup.

## Official source inventory

- [SSA: Incarceration](https://www.ssa.gov/life-events/incarceration): SSI is not paid for full calendar months in jail/prison; retirement/disability payments stop for more than 30 continuous days of incarceration following conviction; release documentation is needed.
- [SSA: Benefits after incarceration](https://www.ssa.gov/reentry/benefits.htm): explains separate SSI and Social Security rules and the need to reapply after prolonged SSI confinement. This replaces the generic SSA homepage destination in the address guide, and is also linked from the checklist. Both printouts retain the source URL.
- [SSA POMS SI 02301.205](https://secure.ssa.gov/apps10/poms.nsf/lnx/0502301205): reinstatement versus a new application, including exceptions. The product says “generally” rather than claiming an exception-free termination rule.

The reader-facing source is registered as `CONTEXTUAL_RESOURCE_LINKS.ssaReentry`, exported through the existing resource inventory. No new integration or transmission of user data is introduced.

## Verification

The existing trilingual/theme toolkit spec checks the corrected text in both tools and both print sheets, the source destination, the distinct SSI/SSDI triggers, and absence of the old blanket reinstatement statement. It retains all existing input/privacy, court-lookup, print, and 320px/1280px checks. The independent fixture changes only the two SSA passages and source destination.

The same change set labels Chinese as `简体中文` (Simplified Chinese) in both header selectors and the footer. The locale key remains `zh`. A navigation check verifies switching in both selectors and the 320px selector bounds.

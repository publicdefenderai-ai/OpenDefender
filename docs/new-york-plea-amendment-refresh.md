# New York plea amendment dependency refresh

Research only. This refresh changes no runtime charge, grade, receipt, eligibility, database or public availability.

## Exact scope

CPL §§220.10 and 220.30 were retained before the publisher incorporated the latest enactment. Eleven packets contain those shared sources. All 82 affected mappings retain their IDs, conduct, grades and ordinary sentencing text: 70 D violent, 8 C violent and 4 B violent alternatives. All other source objects remain identical to the prior packet versions. The replay pins those comparisons against the retained baseline.

The packets are assault/injury, public-service assault, healthcare assault, medical/public workers, civic workers, transit workers, utility/sanitation workers, officers/firefighters, process servers, strangulation and aggravated-officer strangulation. The aggravated-officer packet is included in this same refresh.

The full research inventory remains 20 packets, 200 mappings, 132 unique statute keys, 7 qualification profiles and zero publication-ready records. This work is a shared-rule correction, not 82 new charges or statewide completion.

## Source version and commencement

The current Senate statute pages show a November 27, 2026 revision. The operative enactment is [2026 chapter 404, S8944](https://www.nysenate.gov/legislation/bills/2025/S8944), signed November 20. Section 4 takes effect immediately and applies to pleas entered and sentences imposed on or after that date. Neither the publisher revision nor the offense date is substituted for that trigger.

The [official enacted bill PDF](https://legislation.nysenate.gov/pdf/bills/2025/S8944) was downloaded and retained, text-extracted from those bytes and visually checked on both pages. Its SHA-256 is `38044e02ec72bdf8010500283c43e6aa5060f3fd49d9ef35c58a45cc362aa776`. The current statute HTML pages and the signing action page are also retained with their actual raw hashes and acquisition times. The initial custom-agent request returned 403; one default-curl acquisition succeeded. Text from the exact statute container matches the earlier official reader after whitespace normalization. The signing-page capture is reused from the source-monitor lane, with its exact row hash. No API verification is claimed. The bill PDF, statute HTML and signing HTML each retain their own distinct hashes.

The historical source objects and retrieval times remain in `scripts/data-review/new-york-plea-amendment/baseline.json`; the existing monitor excludes that archive from current-version comparison. The current inventory has one version for each refreshed statute, with no conflicts. Existing packet source counts describe their original family additions/reuse; two source acquisitions in each affected packet are superseded by this refresh.

## Three additions and independent applicability

- CPL §220.10(5)(i): court permission, consent of the people and the specified interest-of-justice finding may permit a plea notwithstanding paragraphs (a), (b), (c), (d), (f) and (h). Paragraphs (e), (g) and (g-1) are not added to that list.
- CPL §220.30(3)(b)(x): the analogous multiple-indictment exception lists (i), (ii), (iii), (iv), (v), (vi), (vii) and (ix), not (viii).
- CPL §220.10(5)(j)(i)-(iv): a conditional sentencing provision covers the enumerated second-felony, second-felony-drug, second-violent and persistent-violent statuses. It preserves the consent/findings requirements, the people's choice about predicate adjudication, conditional withdrawal before sentence, the conviction's predicate significance for other purposes and the recorded-factor limitation. It does not grant automatic first-offender sentencing or clear nonviolent persistent-offender §70.10 treatment.

Each mapping now carries the relevant exact amendment spans and date rule. B and C violent plea floors are identified separately; an armed-felony condition is not inferred from grade. The D assault/strangulation alternatives do not inherit the separately specified weapons-offense floors. Conditional predicate-felony rules remain conditional.

## Remaining work and checks

NY-P13 owns the next predicate-procedure packet: acquire and bind CPL §§400.15, 400.16 and 400.21, their precise sentencing cross-references and applicable chronology. This source refresh does not resolve individual predicate status, all procedural prerequisites, other special sentencing or judicial questions. These limits are preserved in every affected mapping. Actual facts remain application conditions, distinct from missing authoritative source coverage.

API comparison, existing judicial/instruction holds, translations, runtime integration and separate operational approvals remain required. No receipt deadline changes and no publication authority result from replay.

Reproduce the shared refresh with:

```sh
node scripts/data-review/new-york-plea-amendment/review.mjs --check
npx vitest run tests/new-york-plea-amendment.test.ts --maxWorkers=1
```

The tests independently check the exact packet/grade denominator, statutory override lists, B/C/D applicability, commencement trigger, consent/withdrawal limits, preserved source and record cores, current-versus-historical version accounting, raw-PDF identity and rejection of altered source provenance.

The preservation check is derived from the unchanged historical base named in `baseline.json`. It retains each record and every unrelated binding, including order, role and metadata. Only the two refreshed CPL payloads and the added plea qualification are excluded from that unchanged comparison; separate assertions require the exact current CPL hashes, full bounds and any retained text. Independent mutations of offense/sentencing bindings, CPL roles and duplicate bindings are rejected.

Split-date applications, with a plea before November 20, 2026 and sentencing on or after that date, remain separately flagged rather than treated as cleared by this packet.

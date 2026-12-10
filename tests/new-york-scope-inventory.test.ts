import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import { build, validate, parseAnchor, routeLaw, mappedPenalRecords } from '../scripts/data-review/new-york-scope-inventory/review.mjs';
import { loadResearch } from '../scripts/data-review/new-york-readiness/review.mjs';
const read = (f: string) => JSON.parse(fs.readFileSync(new URL(`../scripts/data-review/new-york-scope-inventory/${f}`, import.meta.url), 'utf8'));
describe('New York scope navigation inventory', () => {
    it('replays all 75 articles, 873 distinct section identities and all three official law directories', async () => { const r = await loadResearch(), p = build(undefined, r); expect(validate(read('candidate-scope.json'), undefined, r)).toBe(true); expect(p.counts).toEqual({ penalArticles: 75, penalSectionNavigationItems: 873, lawDirectoryEntries: 134, outsidePenalLawEntries: 133, mappedSections: 30, unclassifiedSections: 873, reviewedNoncriminalSections: 0, publicationReady: 0 }); expect(p.directoryCounts).toEqual({ CONSOLIDATED: 94, UNCONSOLIDATED: 32, COURT_ACTS: 8 }); expect(new Set(p.sections.map((s: any) => s.id)).size).toBe(873); expect(new Set(p.laws.map((s: any) => s.id)).size).toBe(134); });
    it('routes every official article once and keeps Part4 substantive possibilities in scope', async () => { const p = build(undefined, await loadResearch()); expect(p.articles.filter((a: any) => a.articleKey.startsWith('P3'))).toHaveLength(49); expect(p.articles.filter((a: any) => a.articleKey.startsWith('P4'))).toHaveLength(11); for (const a of p.articles) {
        expect(a.batchId).toMatch(/^NY-(G01|F\d{2})$/);
        expect(p.sections.filter((s: any) => s.article === a.article)).toHaveLength(a.sectionCount);
    } for (const n of [460, 470, 485])
        expect(p.articles.find((a: any) => a.article === n)?.batchId).toBe('NY-F19'); });
    it('never declares no crime or cleared scope from titles, existing mappings or directory membership', async () => { const p = build(undefined, await loadResearch()); for (const s of p.sections) {
        expect(s.classification).toBe('unclassified_offense_dependency_or_other');
        expect(s.publicationStatus).toBe('not_authorized');
    } expect(p.sections.find((s: any) => s.id === '10.00').researchMappingIds).toHaveLength(0); expect(p.sections.find((s: any) => s.id === '130.20').researchStatus).toBe('some_candidate_mappings_not_full_section_clearance'); for (const l of p.laws)
        expect(l.classification).toBe('unclassified_criminal_provisions_not_yet_enumerated'); expect(routeLaw('UNKNOWN', 'CONSOLIDATED')).toBe('NY-X06'); expect(routeLaw('FCT', 'COURT_ACTS')).toBe('NY-X05'); });
    it('preserves publisher duplicate-number identities rather than merging their scopes', async () => { const p = build(undefined, await loadResearch()); expect(p.sections.filter((s: any) => s.id.startsWith('260.31')).map((s: any) => s.id)).toEqual(['260.31', '260.31*2']); expect(p.sections.find((s: any) => s.id === '260.31*2').url.endsWith('/260.31*2')).toBe(true); });
    it('rejects missing pages, partial navigation, duplicate nodes, wrong headings and coordinated classification changes', async () => { const r = await loadResearch(); for (const mutate of [(d: any[]) => d.pop(), (d: any[]) => d[0].anchors.pop(), (d: any[]) => d[0].anchors.push(d[0].anchors[0]), (d: any[]) => d[0].headingHtml = '<h2>ARTICLE 999</h2>']) {
        const d = read('navigation.json');
        mutate(d);
        expect(() => build(d, r)).toThrow('Navigation evidence changed');
    } const p = build(undefined, r); p.sections[0].classification = 'not_criminal'; expect(() => validate(p, undefined, r)).toThrow(); });
    it('rejects changed hosts, paths, queries, identities and empty-label challenge-like fixtures', () => { const raw = read('navigation.json')[0].anchors[0]; for (const bad of [raw.replace('www.nysenate.gov', 'example.com'), raw.replace('https://', 'http://'), raw.replace('https://', 'https://user:password@'), raw.replace('www.nysenate.gov', 'www.nysenate.gov:8443'), raw.replace('/laws/PEN/', '/laws/VAT/'), raw.replace('class="nys-openleg-result-item-link"', 'class="challenge"'), raw.replace(/href="([^"]+)"/, 'href="$1?redirect=1"'), raw.replace(/SECTION [^<]+/, 'SECTION 999.99')])
        expect(() => parseAnchor(bad, 'penal_article')).toThrow(); });
    it('requires the supported PEN packet contract and matching source occurrence, not numeric section alone', async () => { const r = await loadResearch(), base = r.inventory.records.find((x: any) => x.section === '130.20'); r.inventory.records.push({ ...base, id: 'external', lawId: 'VAT' }, { ...base, id: 'unknown', packet: 'unknown-packet' }); const rows = mappedPenalRecords(r, '130.20'); expect(rows.some((x: any) => ['external', 'unknown'].includes(x.id))).toBe(false); const noSource = structuredClone(r); noSource.inventory.sources = noSource.inventory.sources.filter((s: any) => s.sourceKey !== 'ny:PEN:130.20'); expect(mappedPenalRecords(noSource, '130.20')).toEqual([]); });
    it('fails closed when a research record is unknown, non-PEN, absent from navigation or lacks its source occurrence', async () => {
        const original = await loadResearch();
        for (const change of [
            (r: any) => { r.inventory.records[0].packet = 'future-unknown-packet'; },
            (r: any) => { r.inventory.records[0].lawId = 'VAT'; },
            (r: any) => { r.inventory.records.push({ ...r.inventory.records[0], id: 'extra-outside-record', section: '999.99' }); },
            (r: any) => { const section = r.inventory.records[0].section; r.inventory.sources = r.inventory.sources.filter((source: any) => source.sourceKey !== `ny:PEN:${section}`); },
            (r: any) => { r.inventory.records.push({ ...r.inventory.records[0] }); },
        ]) {
            const changed = structuredClone(original);
            change(changed);
            expect(() => build(undefined, changed)).toThrow('Unsupported or unresolved research identity');
        }
    });
    it('preserves the full research inventory and does not add research mappings or statutory authority sources', async () => { const r = await loadResearch(), before = JSON.stringify(r.inventory); const p = build(undefined, r); expect(JSON.stringify(r.inventory)).toBe(before); expect(p.researchCounts).toMatchObject({ recordMappings: 200, heldApplications: 35, uniqueStatuteKeys: 132, publicationReady: 0 }); expect(p.sections.reduce((n: number, s: any) => n + s.researchMappingIds.length, 0)).toBe(200); });
});

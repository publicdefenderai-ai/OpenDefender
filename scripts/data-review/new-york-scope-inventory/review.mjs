/** Official navigation accounting only; no classification or activation authority. */
import fs from 'node:fs';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
const here = new URL('./', import.meta.url);
const read = f => JSON.parse(fs.readFileSync(new URL(f, here), 'utf8'));
export const hash = t => createHash('sha256').update(t).digest('hex');
// Legacy collector records lack lawId. Only these reviewed PEN-only packet contracts
// may supply implicit PEN identity; unknown or explicitly non-PEN records never match.
const legacyPenalPackets = new Set(['new-york-assault-injury', 'new-york-burglary-robbery', 'new-york-civic-workers', 'new-york-first-pass', 'new-york-healthcare-assault', 'new-york-institutional-consent', 'new-york-medical-public-workers', 'new-york-officer-firefighter', 'new-york-person-order', 'new-york-process-server', 'new-york-property-degrees', 'new-york-property-holds', 'new-york-public-service-assault', 'new-york-sex-forgery', 'new-york-transit-workers', 'new-york-trespass-order', 'new-york-utility-sanitation']);
export function mappedPenalRecords(research, section) { return research.inventory.records.filter(r => r.section === section && (r.lawId === undefined ? legacyPenalPackets.has(r.packet) : r.lawId === 'PEN') && research.inventory.sources.some(s => s.lawId === 'PEN' && s.section === section && s.sourceKey === `ny:PEN:${section}` && s.versions.some(v => v.occurrences.some(o => o.packet === r.packet)))); }
const articleRoutes = { "100": "NY-F01", "105": "NY-F01", "110": "NY-F01", "115": "NY-F01", "120": "NY-F02", "121": "NY-F02", "125": "NY-F03", "130": "NY-F04", "135": "NY-F05", "140": "NY-F06", "145": "NY-F06", "150": "NY-F06", "155": "NY-F07", "160": "NY-F07", "165": "NY-F07", "156": "NY-F08", "158": "NY-F09", "176": "NY-F09", "177": "NY-F09", "178": "NY-F09", "179": "NY-F09", "187": "NY-F09", "170": "NY-F10", "175": "NY-F10", "185": "NY-F10", "190": "NY-F10", "180": "NY-F11", "195": "NY-F11", "200": "NY-F11", "205": "NY-F12", "210": "NY-F12", "215": "NY-F12", "220": "NY-F13", "222": "NY-F13", "225": "NY-F14", "230": "NY-F15", "235": "NY-F15", "263": "NY-F15", "240": "NY-F16", "241": "NY-F16", "242": "NY-F16", "245": "NY-F16", "250": "NY-F16", "255": "NY-F17", "260": "NY-F17", "265": "NY-F18", "270": "NY-F18", "275": "NY-F18", "280": "NY-F18", "400": "NY-F19", "405": "NY-F19", "410": "NY-F19", "415": "NY-F19", "420": "NY-F19", "450": "NY-F19", "460": "NY-F19", "470": "NY-F19", "480": "NY-F19", "485": "NY-F19", "500": "NY-F19", "1": "NY-G01", "5": "NY-G01", "10": "NY-G01", "15": "NY-G01", "20": "NY-G01", "25": "NY-G01", "30": "NY-G01", "35": "NY-G01", "40": "NY-G01", "55": "NY-G01", "60": "NY-G01", "65": "NY-G01", "70": "NY-G01", "80": "NY-G01", "85": "NY-G01" }, navigationPin = 'b597e1a2b1de1e2a6daf077f642de8a3c964bcd7a77bffa6dc0d8e3d5c182e79';
export function text(html) { return html.replace(/<[^>]+>/g, ' ').replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16))).replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n))).replace(/&(amp|lt|gt|quot|apos|nbsp);/g, (_, n) => ({ amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' }[n])).replace(/\s+/g, ' ').trim(); }
export function parseAnchor(raw, kind) { const match = raw.match(/^<a\b[^>]*href="([^"]+)"[^>]*class="nys-openleg-result-item-link"[^>]*>[\s\S]*<\/a>$/); if (!match)
    throw Error('Invalid official navigation item'); const url = new URL(match[1]); if (url.protocol !== 'https:' || url.hostname !== 'www.nysenate.gov' || url.username || url.password || url.port || url.search || url.hash)
    throw Error('Unexpected navigation host or identity'); const route = kind === 'penal_article' ? /^\/legislation\/laws\/PEN\/(\d+\.\d+(?:-[A-Za-z0-9]+)?(?:\*\d+)?)$/ : /^\/legislation\/laws\/([A-Z]+)$/; const id = url.pathname.match(route)?.[1]; if (!id)
    throw Error('Invalid navigation identity'); const name = raw.match(/class="nys-openleg-result-item-name">([\s\S]*?)<\/div>/), description = raw.match(/class="nys-openleg-result-item-description">([\s\S]*?)<\/div>/); if (!name || !description || text(name[1]) !== (kind === 'penal_article' ? `SECTION ${id}` : id) || !text(description[1]))
    throw Error('Navigation label does not match identity'); return { id, title: text(description[1]), url: url.href, anchorSha256: hash(raw) }; }
const outsideGroups = {
    'NY-X01': ['VAT', 'NAV', 'HAY', 'TRA', 'RRD', 'CAL', 'RAT', 'TCP', 'BAT', 'DPN', 'PNY', 'POA'],
    'NY-X02': ['ABC', 'CAN', 'PBH', 'MHY', 'SOS', 'ELD', 'EHC', 'HHC', 'MCF'],
    'NY-X03': ['ENV', 'AGM', 'PAR', 'SWC', 'LSA'],
    'NY-X04': ['ABP', 'BNK', 'BSC', 'CCO', 'DCD', 'EDN', 'EML', 'FIS', 'GBS', 'ISC', 'LAB', 'LIE', 'LLC', 'NPC', 'PTR', 'RPP', 'RPT', 'TAX', 'UCC', 'WKC', 'CCT', 'SCT', 'YTS'],
    'NY-X05': ['COR', 'CPL', 'CVP', 'CVR', 'CVS', 'ELN', 'EXC', 'JUD', 'LEG', 'PBO', 'SAP', 'PCM', 'RLA']
};
export function routeLaw(id, directory) { if (id === 'PEN')
    return 'NY-P12'; if (directory === 'COURT_ACTS')
    return 'NY-X05'; return Object.entries(outsideGroups).find(([, ids]) => ids.includes(id))?.[0] ?? 'NY-X06'; }
export function build(documents = read('navigation.json'), research) {
    if (hash(JSON.stringify(documents)) !== navigationPin)
        throw Error('Navigation evidence changed');
    if (!research?.inventory)
        throw Error('Replayed research inventory required');
    const articles = [], sections = [], laws = [], seenArticles = new Set(), seenSections = new Set();
    for (const d of documents) {
        if (!Number.isFinite(Date.parse(d.retrievedAt)) || !/^[a-f0-9]{64}$/.test(d.pageSha256))
            throw Error('Acquisition metadata missing');
        const expected = `https://www.nysenate.gov/legislation/laws/${d.kind === 'penal_article' ? 'PEN/' : ''}${d.id}`;
        if (d.url !== expected)
            throw Error('Source URL mismatch');
        const items = d.anchors.map(a => parseAnchor(a, d.kind));
        if (new Set(items.map(i => i.id)).size !== items.length)
            throw Error('Duplicate navigation item');
        if (d.kind === 'penal_article') {
            const n = Number(d.id.match(/A(\d+)$/)?.[1]), batchId = articleRoutes[n];
            if (!batchId || text(d.headingHtml) !== `ARTICLE ${n}` || seenArticles.has(n))
                throw Error('Article routing or heading mismatch');
            seenArticles.add(n);
            const row = { article: n, articleKey: d.id, title: text(d.titleHtml ?? ''), batchId, sourceUrl: d.url, sectionCount: items.length, navigationStatus: 'enumerated_official_snapshot', classificationStatus: 'each_section_requires_substantive_disposition' };
            articles.push(row);
            for (const s of items) {
                if (seenSections.has(s.id) || Number(s.id.split('.')[0]) !== n)
                    throw Error('Duplicate or wrong-article section');
                seenSections.add(s.id);
                const mapped = mappedPenalRecords(research, s.id);
                sections.push({ ...s, article: n, batchId, classification: 'unclassified_offense_dependency_or_other', researchMappingIds: mapped.map(r => r.id), researchStatus: mapped.length ? 'some_candidate_mappings_not_full_section_clearance' : 'no_candidate_mapping_in_current_collector', publicationStatus: 'not_authorized' });
            }
        }
        else if (d.kind === 'law_directory') {
            for (const l of items)
                laws.push({ ...l, directory: d.id, batchId: routeLaw(l.id, d.id), classification: 'unclassified_criminal_provisions_not_yet_enumerated', sectionInventoryStatus: l.id === 'PEN' ? 'covered_by_penal_navigation_only' : 'not_enumerated', publicationStatus: 'not_authorized' });
        }
        else
            throw Error('Unknown document kind');
    }
    if (articles.length !== 75 || Object.keys(articleRoutes).length !== 75 || new Set(laws.map(l => l.id)).size !== laws.length)
        throw Error('Incomplete or overlapping top-level routing');
    // A new research contract cannot disappear silently from the coverage view.
    const representedIds = sections.flatMap(section => section.researchMappingIds);
    const originalIds = research.inventory.records.map(record => record.id);
    if (new Set(originalIds).size !== originalIds.length ||
        representedIds.length !== originalIds.length ||
        originalIds.some(id => representedIds.filter(mappedId => mappedId === id).length !== 1)) {
        throw Error('Unsupported or unresolved research identity: every record must map exactly once under the explicit PEN contract');
    }
    return { status: 'candidate_scope_accounting_not_legal_review_or_publication', counts: { penalArticles: articles.length, penalSectionNavigationItems: sections.length, lawDirectoryEntries: laws.length, outsidePenalLawEntries: laws.filter(l => l.id !== 'PEN').length, mappedSections: sections.filter(s => s.researchMappingIds.length).length, unclassifiedSections: sections.length, reviewedNoncriminalSections: 0, publicationReady: 0 }, researchCounts: research.inventory.counts, directoryCounts: Object.fromEntries(['CONSOLIDATED', 'UNCONSOLIDATED', 'COURT_ACTS'].map(k => [k, laws.filter(l => l.directory === k).length])), articles, sections, laws, evidence: documents.map(d => ({ id: d.id, url: d.url, retrievedAt: d.retrievedAt, pageSha256: d.pageSha256, fragmentSha256: hash(JSON.stringify([d.headingHtml, d.titleHtml, d.anchors])), status: d.evidenceStatus })), limitations: ['Official navigation snapshot, not exhaustive offense/subdivision count or currentness certification', `All ${sections.length} section identities require an explicit substantive disposition; definitions, repeals and civil provisions are not inferred from titles`, 'Outside-law directories identify sources only; their sections, uncodified amendments, incorporated rules and local ordinances are not yet exhaustively inventoried', 'Known source freshness, judicial/application, language, exact identity and runtime/publication prerequisites remain unchanged', 'API source comparison is not performed by this offline inventory'] };
}
export function validate(packet, documents, research) { if (JSON.stringify(packet) !== JSON.stringify(build(documents, research)))
    throw Error('Scope inventory changed'); return true; }
if (process.argv[1] === fileURLToPath(import.meta.url)) {
    const { loadResearch } = await import('../new-york-readiness/review.mjs');
    const research = await loadResearch();
    const out = new URL('candidate-scope.json', here);
    if (process.argv.includes('--write'))
        fs.writeFileSync(out, JSON.stringify(build(undefined, research), null, 2) + '\n');
    else if (process.argv.includes('--check')) {
        validate(read('candidate-scope.json'), undefined, research);
        console.log('Scope navigation replay matches; no classification or activation');
    }
    else
        throw Error('Use --write or --check');
}

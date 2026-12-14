/** Offline comparison of the adopted redline with the Register summary and DOH web text. */
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {excerpt} from './camp-regulations.mjs';

const digest = text => createHash('sha256').update(text).digest('hex');
const normalize = text => text.replaceAll('’',"'").replace(/\s+/gu,' ').trim();
const browserPin = '30e629299766426d74878787a3f518ab0751234ada2357bf0b6eedd5360a2f01';

function redlineText(spans) {
  // Only the two pinned §7-2.3 redlines use this convention. Paragraph (5) spans two pages.
  const joined = spans.map(s => s.text).join(' ');
  const text = normalize(joined.replace(/\[[^\[\]]+\]/gu,'')).replace('settings ,','settings,');
  if (/[\[\]]/u.test(text)) throw Error('Unbalanced camp redline');
  return text;
}
function binding(source, citation, text) {
  return {citation,sourceUrl:source.url,displayedEffectiveDate:source.date,
    rawDocumentRetained:false,contentSha256:digest(text),text};
}

export function compareCampSources(docs, browser = JSON.parse(fs.readFileSync(new URL('camp-browser.json',import.meta.url)))) {
  const {notice,sections:[definitions,exclusions]} = browser;
  if (browser.sections.length !== 2 || definitions.section !== '7-2.2' || exclusions.section !== '7-2.3') throw Error('Camp section identity changed');
  for (const item of browser.sections) {
    if (item.observedOn !== notice.observedOn || item.timeZone !== notice.timeZone ||
        item.rawDocumentRetained !== false || item.date !== '10/07/2026') throw Error('Unexpected camp observation or displayed date');
  }
  const parts = [...definitions.paragraphs[0].split('\n\n'),...definitions.paragraphs.slice(1)];
  const letters = ['a','b','c','l'];
  if (parts.length !== letters.length || parts.some((text,i) => !text.startsWith('('+letters[i]+') '))) throw Error('Camp definition marker changed');
  const [title,intro,...clauses] = exclusions.paragraphs;
  if (!intro.startsWith('(a) ') || clauses.length !== 11 || clauses.some((text,i) => !text.startsWith('('+(i+1)+') '))) throw Error('Camp exclusion marker changed');

  const span = (...args) => excerpt(docs,...args);
  const commencement = span('final',8,'Pursuant to the authority','Section 7-2.1');
  const redline = [
    span('final',10,'7-2.3 [Application]'),
    span('final',11,'required], providing recreational')
  ];
  const final = redlineText(redline);
  if (final !== normalize([title,intro,...clauses].join(' '))) throw Error('Adopted camp exclusions differ from browser text');
  const committee = redlineText([
    span('committee',11,'7-2.3 [Application]'),
    span('committee',12,'(6) day programs providing')
  ]);
  const proposed = 'provide for athletic tournament play';
  if (!committee.includes(proposed) || committee.replace(proposed,'provide for tournament play') !== final) throw Error('Unexpected committee to adoption change');

  const summary = span('adoption',14,'7-2.3 Applicability and Exclusions.', 'Subdivision (g) of section 7-2.4');
  const printed = [1,5,6,7];
  // Expand the three documented line-end breaks only. Keep actual hyphens and punctuation.
  const register = normalize(summary.text.replaceAll('***',' ').replaceAll('ﬁ','fi')
    .replace('enroll-\nment','enrollment').replace('inde-\npendently','independently').replace('associ-\nated','associated'));
  if (register !== normalize([title,intro,...printed.map(n=>clauses[n-1])].join(' '))) throw Error('Camp adoption summary differs from published paragraphs');

  const prior = [
    span('historical',8,'(a) Summer day camp','(b) A traveling'),
    span('historical',8,'(b) A traveling','(c) A children’s overnight'),
    span('historical',8,'(c) A children’s overnight','(d) A developmental'),
    span('historical',9,'(l) Nonpassive recreational'),
    span('historical',10,'physical contact with another','(m) Acceptable training')
  ];
  const earlier = [
    normalize(prior[0].text).replace('twenty-four hours','24 hours').replace('occupied, and/ or','occupied and/or'),
    normalize(prior[1].text).replace('May 15 and September 15,','May 15th and September 15th,'),
    normalize(prior[2].text),normalize(prior[3].text + ' ' + prior[4].text)
  ];
  if (parts.some((text,i) => normalize(text) !== earlier[i])) throw Error('Unexpected difference from dated camp definition');
  if (digest(JSON.stringify(browser)) !== browserPin) throw Error('Camp browser evidence changed');
  return {
    status:'adopted_regulatory_text_compared_publication_held',publicationReady:false,clearsHold:false,
    adopted:{sourceUrl:docs.final.sourceUrl,rawDocumentRetained:true,pageSha256:docs.final.pageSha256,
      effective:'2026-10-07',notice:'HLT-46-25-00015-A',commencement,redline,
      newDefinitions:[span('final',9,'New subdivisions (o), (p) and (q)'),span('final',10,'(q) Acceptable training','Section 7-2.3')],
      explanation:[span('final',43,'Comment: A commenter requested clarification of the term'),
        span('final',44,'DOH Response: The proposed regulation','Comment: A commenter recommended')],
      scope:'The final text drops the committee’s athletic limitation in (7). The agency explains that the exclusion can cover non-athletic events too. It calls for individual assessment of overnight programs at schools and colleges.'},
    web:{status:'agency_hosted_unofficial_comparison_only',notice,observedOn:notice.observedOn,timeZone:notice.timeZone,
      definitionExcerpts:parts.map((text,i)=>binding(definitions,'7-2.2('+letters[i]+')',text)),
      applicability:binding(exclusions,'7-2.3(a)',intro),
      exclusions:clauses.map((text,i)=>({...binding(exclusions,'7-2.3(a)('+(i+1)+')',text),printedInRegisterSummary:printed.includes(i+1)}))},
    comparison:{priorTravelingDefinition:prior[1],summaryParagraphs:printed,finalRedlineParagraphs:clauses.map((_,i)=>i+1),
      limits:'The adopted redline supplies all eleven exclusions. The Register summary prints four. The web definitions are excerpts checked against the county-hosted 2016 copy. The 2026 amendment adds (o)-(q) and supplies no new commencement for (a)-(c) or (l).'}
  };
}

export function campApplication(scope,comparison) {
  const day = scope === 'day-camp-posted';
  if (!day && scope !== 'overnight-camp-posted') throw Error('Unknown camp application');
  const {web,adopted} = comparison;
  const ref = ({citation,contentSha256}) => ({citation,contentSha256});
  const applicable = day ? ['7-2.2(a)','7-2.2(l)'] : ['7-2.2(c)'];
  return {
    scope,subdivision:'140.10(b)',publicHealthSubdivision:day?'1392(2)':'1392(1)',
    status:'conduct_date_and_application_unconfirmed',publicationReady:false,clearsHold:false,
    amendmentEffective:adopted.effective,adoptedPdfSha256:adopted.pageSha256,
    agencyTextStatus:web.status,definitionComparisons:web.definitionExcerpts.filter(r=>applicable.includes(r.citation)).map(ref),
    separateTravelingDefinition:ref(web.definitionExcerpts[1]),applicability:ref(web.applicability),
    exclusions:web.exclusions.map((r,i)=>{
      const number = i+1;
      const overnightOnly = number===2;
      const dayOnly = [3,6,10].includes(number);
      const otherBranch = day ? overnightOnly : dayOnly;
      return {...ref(r),scope:overnightOnly?'overnight_occupancy':dayOnly?'day_program':'general',
        application:otherBranch?'different_program_or_occupancy':'conditional_review'};
    }),
    duration:day?'(3) concerns day camps operating less than all or part of five days in any two-week period. The statute retains both the shorter-than-24-hour and no-overnight conditions despite the regulation’s and/or wording.'
      :'(2) concerns occupancy by children under 18 for 72 consecutive hours or less. PBH §1392(1) separately retains general supervision.',
    sharedLimits:'(5) requires unscheduled or drop-in recreation without required enrollment and with freedom to come and go. Under (7), the team, accompanying adult and responsibility conditions remain even at lodging venues. A school or college address does not alone establish (8) or (9). Paragraph (11) requires a State Commissioner of Health determination. The PBH exception power and Penal Law building, conspicuous posting, unlawful entry or remaining and knowledge requirements remain separate.'
  };
}

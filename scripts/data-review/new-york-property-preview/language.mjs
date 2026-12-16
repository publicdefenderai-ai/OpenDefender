/** Candidate presentation only. The supporting research stays intact and in its original language. */
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';

const digest = value => createHash('sha256').update(JSON.stringify(value)).digest('hex');
// Pin each upstream record, including bindings, instruction applications,
// chronology, flags and original text, independently of unrelated NY packets.
const sourcePins = new Map([
  ['ny-petit-larceny', '47154a5d3c094d32cca6e6f0757c6b7f6c4dfc916af86806b92cbf13eb648c75'],
  ['ny-criminal-possession-of-stolen-property', '59afa7807257f89f32082e3c56e1f8c005a8a1bf3b9ed361b427fc095750bfec'],
  ['ny-vandalism', '7dee29d1efff6d319669a3b8c8956dd544dee33beb737bcfa71dccd806147072'],
  ['ny-trespass-after-warning', '5df94d2045be7a40934a9f3ebdba685cf8e5dc7b724cddcce9d8381a51d95cb5'],
]);
const copy = JSON.parse(readFileSync(new URL('./draft-copy.json', import.meta.url), 'utf8'));
const copyPin = 'adab9f15839181d9d8337d94c33c05fb7aba0e78b8087165a687072cca30e53c';
const languages = ['en', 'es', 'zh'];

export function presentationFields(view) {
  return [view.title, view.conduct, view.ordinaryPenalty, ...[
    ...view.chronology, ...view.information
  ].map(row => row.text), ...[...view.subdivisionQualifications, ...view.ownershipQualifications].flatMap(row => [row.label, row.text])];
}

export function applyLanguage(source) {
  const sourceSha256 = digest(source);
  if (sourcePins.get(source.id) !== sourceSha256) throw Error(
    'Property language evidence or scope changed: ' + source.id +
    '. Review the record, including all holds, against each draft before updating sourcePins in language.mjs. Observed SHA-256: ' + sourceSha256
  );
  if (digest(copy) !== copyPin) throw Error('Property language draft changed');
  const record = structuredClone(source);
  const {section, grade} = record;
  record.languageReview = {
    status:'candidate_pending_independent_review', sourceSha256, draftSha256:copyPin,
    evidenceLanguage:'en', publicationReady:false, clearsHold:false,
  };
  for (const language of languages) {
    const view = record.presentation[language];
    const draft = (...keys) => {
      const parts = keys.map(key => {
        const text = copy[key]?.[language];
        if (!text?.trim()) throw Error('Missing ' + language + ' draft: ' + key);
        return text;
      });
      return {text:parts.join(' '), language, translationDraft:language !== 'en', englishFallback:false};
    };
    view.title = draft('title:' + section);
    view.conduct = draft('conduct:' + section);
    view.ordinaryPenalty = draft('penalty:' + grade, 'penalty:gain');
    for (const row of view.chronology) row.text = draft('chronology:' + row.id);
    for (const row of view.ownershipQualifications) {
      row.label = draft('label:' + section + row.subdivision);
      row.text = draft('ownership:' + row.subdivision);
    }
    for (const row of view.subdivisionQualifications) {
      // Subdivision (b) alone cannot distinguish the three applications.
      const key = row.application === row.subdivision ? section + row.subdivision : row.application;
      row.label = draft('label:' + key);
      if (section === '140.10' && (row.application !== row.subdivision || row.subdivision === '(g)')) {
        row.text = draft('branch:' + row.application);
      }
    }
    for (const field of presentationFields(view)) {
      if (!field.text?.trim() || field.language !== language || field.englishFallback ||
          field.translationDraft !== (language !== 'en')) throw Error('Unexpected property translation disposition');
    }
  }
  return record;
}

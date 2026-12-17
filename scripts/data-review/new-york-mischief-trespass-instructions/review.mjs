import {replayOriginals} from '../new-york-readiness/property-court.mjs';
/** Offline instruction qualification candidate; no runtime or authority writes. */
import {checkEnclosureCourt} from './enclosure-court.mjs';
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
const here=new URL('./',import.meta.url),hash=s=>createHash('sha256').update(s).digest('hex');
const bytes=fs.readFileSync(new URL('instruction-excerpts.json',here),'utf8');
export function instructions(input=bytes){
 if(hash(input)!=='5ccaa2e91f05f533d65a9aac07b785cf4d88871d9361c9c0be54951bc8fbd6ff')throw Error('Instruction package mismatch');
 const p=JSON.parse(input);for(const s of p)for(const e of s.excerpts)if(hash(e.text)!==e.excerptSha256)throw Error('Excerpt mismatch');return p;
}
const specs=[
 ['ny-vandalism','145.00','(1)','1. Intentionally','2. Intentionally',
 'For §145.00(1), the conscious objective must be damage to another person’s property; an intentional act alone does not establish intent to damage it. Some actual damage is required, even though this branch states no dollar threshold. The prosecution must also establish absence of a right to act and absence of reasonable grounds to believe such a right exists.',
 'En el §145.00(1), el objetivo consciente debe ser dañar bienes de otra persona; un acto intencional por sí solo no demuestra intención de dañarlos. Se requiere algún daño real, aunque esta modalidad no establece un umbral monetario. La fiscalía también debe demostrar que no existía un derecho a actuar ni motivos razonables para creer que existía.',
 '§145.00(1)要求有意识地以损坏他人财物为目的；仅仅故意实施某个行为，并不证明具有损坏财物的意图。即使该分支没有规定金额门槛，也须存在实际损坏。控方还须证明行为人无权如此行为，也没有合理理由相信自己有此权利。'],
 ['ny-vandalism','145.00','(3)','3. Recklessly','4. With intent',
 'Section 145.00(3) requires actual damage exceeding $250 and recklessness, not an accident alone: awareness and conscious disregard of a substantial and unjustifiable risk, constituting a gross deviation from reasonable conduct. Unawareness solely from voluntary intoxication does not exclude recklessness. The instruction measures damage by repair or replacement cost, whichever is less. The no-right and no-reasonable-ground requirements also remain.',
 'El §145.00(3) requiere daños reales superiores a $250 e imprudencia consciente, no un mero accidente: conocimiento y desatención consciente de un riesgo sustancial e injustificable, con una desviación grave de la conducta razonable. La falta de conocimiento debida únicamente a intoxicación voluntaria no excluye esa imprudencia. La instrucción mide el daño por el menor costo entre reparación y reemplazo. También se mantienen los requisitos de ausencia de derecho y de motivos razonables para creer que existe.',
 '§145.00(3)要求实际损失超过250美元并构成鲁莽，而非仅仅发生意外：意识到重大且不合理的风险，却有意识地无视该风险，严重偏离合理行为标准。仅因自愿醉酒或自愿摄入致醉物而未意识到风险，并不排除鲁莽。陪审团指示以维修费和重置费中较低者衡量损失。无权行为且无合理理由相信有此权利的要求仍然适用。'],
 ['ny-vandalism','145.00','(4)','4. With intent','Criminal mischief',
 'Section 145.00(4) requires both intentional disabling or removal of the specified communication equipment and intent to prevent the request for emergency assistance, while the other person is attempting to seek or is seeking that assistance. The request must concern the specified emergency services or protection from imminent physical injury through another person or entity. Ownership of the equipment is not a defense to this subdivision; the no-right and no-reasonable-ground requirements remain.',
 'El §145.00(4) requiere tanto inutilizar o retirar intencionalmente el equipo de comunicación especificado como la intención de impedir la solicitud de ayuda de emergencia, mientras la otra persona intenta obtenerla o la está solicitando. La solicitud debe referirse a los servicios de emergencia especificados o a protección frente a lesiones físicas inminentes mediante otra persona o entidad. La propiedad del equipo no es una defensa para esta subdivisión; se mantienen los requisitos de ausencia de derecho y de motivos razonables para creer que existe.',
 '§145.00(4)既要求故意使规定的通信设备失效或将其移除，也要求具有阻止紧急求助的意图，且另一人当时正在尝试求助或求助过程中。求助须涉及规定的紧急服务，或通过其他人或实体保护本人或第三人免遭迫在眉睫的身体伤害。拥有设备并非该分款的抗辩；无权行为且无合理理由相信有此权利的要求仍然适用。'],
 ['ny-trespass-after-warning','140.10','(a)','(a) which','(b) where',
 'For §140.10(a), the person must be aware that entering or remaining is without license or privilege, and the building or real property must be fenced or enclosed to exclude intruders. A generic warning does not replace that enclosure condition. The instruction also explains that a person subject to and aware of an order of protection directing them to stay away from a building enters unlawfully even if invited; this is not a rule that every protective order forbids entry. Other §140.10 branches have their own conditions.',
 'En el §140.10(a), la persona debe saber que entra o permanece sin licencia o autorización, y el edificio o terreno debe estar cercado o cerrado para excluir intrusos. Una advertencia genérica no sustituye esa condición. La instrucción también explica que una persona sujeta a una orden de protección, y que sabe que esta le exige mantenerse alejada de un edificio, entra ilícitamente aunque sea invitada; no significa que toda orden de protección prohíba entrar. Las demás modalidades del §140.10 tienen sus propias condiciones.',
 '§140.10(a)要求行为人知道自己未经许可或授权而进入或逗留，且建筑物或土地须设有旨在排除侵入者的围栏或围闭设施。一般性警告不能代替这一条件。陪审团指示还说明：受保护令约束、并知道该令要求其远离某建筑物的人，即使获邀进入，仍属非法进入；这并不意味着任何保护令都禁止进入。§140.10其他分支有各自的条件。']
];
export function build(){
 replayOriginals('new-york-mischief-trespass-instructions');
 const originals=JSON.parse(fs.readFileSync(new URL('../new-york-first-pass/candidate-sources.json',here),'utf8'));
 const mental=JSON.parse(fs.readFileSync(new URL('../new-york-trespass-order/candidate-sources.json',here),'utf8')).find(s=>s.sourceKey==='ny:PEN:15.05');
 if(hash(mental.text)!==mental.contentSha256)throw Error('Mental-state source mismatch');
 const docs=instructions();
 const records=specs.map(([id,section,subdivision,start,end,en,es,zh])=>{
  const source=originals.find(s=>s.sourceKey===`ny:PEN:${section}`);if(!source||hash(source.text)!==source.contentSha256)throw Error('Statutory source mismatch');
  const a=source.text.indexOf(start),b=source.text.indexOf(end,a+start.length);if(a<0||b<=a)throw Error('Statutory span missing');
  return {id,section,subdivision,status:'instruction_qualification_only',content:{en:{text:en,translationDraft:false},es:{text:es,translationDraft:true},zh:{text:zh,translationDraft:true}},statutoryLead:source.text.slice(0,source.text.indexOf(section==='145.00'?'1. Intentionally':'(a) which')),statutoryEvidence:{sourceKey:source.sourceKey,contentSha256:source.contentSha256,retrievedAt:source.retrievedAt,start:a,end:b,text:source.text.slice(a,b)},mentalStateEvidence:mental,instructionEvidence:docs.find(d=>d.section===section+subdivision)};
 });
 checkEnclosureCourt(records.find(r=>r.section==='140.10'&&r.subdivision==='(a)'),originals.find(s=>s.sourceKey==='ny:PEN:140.00'));
 return {status:'candidate_instructions_no_publication_or_activation',instructionPackageSha256:hash(bytes),records,remainingRequirements:['Complete raw CJI packaging and applicable chronology','Other145.00 and140.10 subdivisions not cleared by these excerpts','API comparison, exact identity and citation integration','Language review and saved-guidance/print/PDF integration','Existing runtime holds unchanged']};
}
export function validate(p){if(JSON.stringify(p)!==JSON.stringify(build()))throw Error('Instruction candidate mismatch');return true;}
if(process.argv[1]===fileURLToPath(import.meta.url)){const out=new URL('candidate-instructions.json',here);if(process.argv.includes('--write'))fs.writeFileSync(out,JSON.stringify(build(),null,2)+'\n');else if(process.argv.includes('--check')){validate(JSON.parse(fs.readFileSync(out,'utf8')));console.log('4 bounded instruction qualifications / 2 existing identities; no publication');}else throw Error('Use --write or --check');}

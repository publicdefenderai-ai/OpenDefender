/** Offline copy candidate only; never imports runtime catalog or writes authority. */
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {build as firstPass} from '../new-york-first-pass/review.mjs';
const here=new URL('./',import.meta.url);
const hash=t=>createHash('sha256').update(t).digest('hex');
const sourceBytes=fs.readFileSync(new URL('../new-york-first-pass/candidate-sources.json',here),'utf8');
const parentBytes=fs.readFileSync(new URL('../new-york-first-pass/candidate-review.json',here),'utf8');
const judicialBytes=fs.readFileSync(new URL('claim-of-right-judicial-excerpts.json',here),'utf8');
export function judicialEvidence(bytes=judicialBytes){
 if(hash(bytes)!=='89f38e3d54a20ff6ac4c59a19c73ef758a539f78eb31098b9055251b87edd6d2')throw Error('Judicial excerpt package mismatch');
 const packet=JSON.parse(bytes);
 for(const excerpt of packet.excerpts)if(hash(excerpt.text)!==excerpt.excerptSha256)throw Error('Judicial excerpt integrity failed');
 return {packageSha256:hash(bytes),...packet};
}
const instructionBytes=fs.readFileSync(new URL('stolen-property-instruction-excerpts.json',here),'utf8');
export function stolenPropertyInstruction(bytes=instructionBytes){
 if(hash(bytes)!=='8901eaa7e98c1cae9002d916fc3a71a6b9bfba9510a9b91e5293c5e86f21cadb')throw Error('Instruction excerpt package mismatch');
 const p=JSON.parse(bytes);for(const e of p.excerpts)if(hash(e.text)!==e.excerptSha256)throw Error('Instruction excerpt integrity failed');
 return {packageSha256:hash(bytes),...p};
}
const definitions=[
 {id:'ny-petit-larceny',section:'155.25',items:[
  ['larceny-intent','155.05','1. A person','2. Larceny',
   'Larceny requires a wrongful taking, obtaining or withholding of an owner’s property, with intent to deprive another of it or appropriate it to oneself or a third person.',
   'El hurto requiere tomar, obtener o retener indebidamente bienes de su propietario, con intención de privar a otra persona de ellos o apropiárselos para sí o para una tercera persona.',
   '盗窃要求不当拿走、取得或扣留所有人的财物，并具有剥夺他人财物或将其据为己有或归第三人所有的意图。'],
  ['claim-of-right','155.15','1. In any prosecution','2. In any prosecution',
   'For larceny by trespassory taking or embezzlement, a good-faith claim of right is a defense that the prosecution must disprove beyond a reasonable doubt when raised by the evidence. Although §155.15(1) calls it an affirmative defense, the Court of Appeals rejected that burden shift. Subjective good faith, not objective reasonableness, is the test. A jury instruction depends on supporting evidence viewed in the defendant’s favor; this does not establish the defense for every form of larceny.',
   'En el hurto mediante apoderamiento no autorizado o malversación, la alegación de un derecho sobre los bienes hecha de buena fe es una defensa que la fiscalía debe refutar más allá de toda duda razonable cuando la prueba la plantea. Aunque el §155.15(1) la denomina defensa afirmativa, el Tribunal de Apelaciones rechazó ese traslado de la carga de la prueba. El criterio es la buena fe subjetiva, no la razonabilidad objetiva. Una instrucción al jurado depende de prueba que la respalde, considerada del modo más favorable al acusado; esto no establece la defensa para todas las formas de hurto.',
   '对于以非法拿取或侵占方式实施的盗窃，善意主张对财物享有权利是一项抗辩；当证据提出该抗辩时，控方须排除合理怀疑地予以反驳。虽然§155.15(1)称其为积极抗辩，纽约州最高审级上诉法院已否定这种举证责任转移。判断标准是主观善意，而非客观合理性。是否向陪审团作出相关指示，取决于从最有利于被告的角度审视的支持性证据；这并不表示该抗辩适用于所有形式的盗窃。']
 ]},
 {id:'ny-criminal-possession-of-stolen-property',section:'165.40',items:[
  ['knowledge','165.40','A person is guilty','Criminal possession of stolen property in the fifth degree is',
   'Section 165.40 requires knowing possession of stolen property: awareness of possession and awareness that the property is stolen. Possession alone is not the complete offense; §165.55(1) does not turn possession alone into proof of knowledge.',
   'El §165.40 requiere poseer bienes a sabiendas: tener conocimiento tanto de la posesión como de que los bienes son robados. La mera posesión no constituye por sí sola el delito completo; el §165.55(1) no convierte la mera posesión en prueba de ese conocimiento.',
   '§165.40要求明知而持有赃物：既知道自己持有财物，也知道财物是赃物。仅仅持有并不满足该罪的全部要件；§165.55(1)并不将单纯持有转化为明知的证明。'],
  ['alternative-intents','165.40','A person is guilty','Criminal possession of stolen property in the fifth degree is',
   'The required intent is to benefit oneself or someone other than an owner, or to impede an owner’s recovery of the property. These are alternative intents. Under the §165.55(1) instruction, only after the prosecution proves knowing possession of stolen property beyond a reasonable doubt may the jury infer this intent; it need not do so. This is a permissive inference of intent, not a mandatory finding or a shift of the prosecution’s burden. Separate presumptions in §165.55(2)–(4) require their own facts and instruction review.',
   'La intención requerida es beneficiarse a sí mismo o a alguien que no sea propietario, o impedir que un propietario recupere los bienes. Son intenciones alternativas. Según la instrucción del §165.55(1), solo después de que la fiscalía pruebe más allá de toda duda razonable la posesión a sabiendas de bienes robados, el jurado puede inferir esa intención, pero no está obligado a hacerlo. Es una inferencia permitida sobre la intención, no una conclusión obligatoria ni un traslado de la carga de la fiscalía. Las presunciones del §165.55(2)–(4) requieren sus propios hechos y revisión de instrucciones.',
   '所要求的意图是使本人或所有人以外的人获益，或阻碍所有人追回财物。这些意图是并列的可选要件。根据§165.55(1)的陪审团指示，只有在控方排除合理怀疑地证明明知而持有赃物之后，陪审团才可以推断该意图，但并非必须如此。这是允许的意图推断，并非强制认定或转移控方的举证责任。§165.55(2)至(4)的其他推定需要各自的事实基础及指示审查。']
 ]},
 {id:'ny-vandalism',section:'145.00',items:[
  ['right-and-belief','145.00','A person is guilty','1. Intentionally',
   'Section 145.00 requires both absence of a right to act and absence of reasonable grounds to believe such a right exists, together with the conduct specified in a subdivision.',
   'El §145.00 requiere tanto la ausencia de un derecho a actuar como la ausencia de motivos razonables para creer que existe ese derecho, junto con la conducta especificada en una subdivisión.',
   '§145.00要求行为人既无权实施该行为，也没有合理理由相信自己有此权利，并实施了某一分款规定的行为。'],
  ['reckless-threshold','145.00','1. Intentionally','4. With intent',
   'The reckless-damage branch in §145.00(3) requires damage exceeding $250. The intentional-damage branch in subdivision (1) does not state that dollar threshold.',
   'La modalidad de daños imprudentes del §145.00(3) requiere daños superiores a $250. La modalidad de daños intencionales de la subdivisión (1) no establece ese umbral monetario.',
   '§145.00(3)的鲁莽损坏分支要求损失超过250美元。第(1)款的故意损坏分支并未规定这一金额门槛。'],
  ['emergency-equipment','145.00','4. With intent','Criminal mischief in the fourth degree is',
   'Under subdivision (4), an ownership interest in communication equipment is not a defense to the specified intentional disabling or removal intended to prevent a request for emergency assistance while the person is seeking that assistance.',
   'Según la subdivisión (4), tener un interés de propiedad en el equipo de comunicación no es una defensa frente a su inutilización o retirada intencional en las circunstancias especificadas, con el propósito de impedir una solicitud de ayuda de emergencia mientras la persona intenta obtenerla.',
   '根据第(4)款，在规定情形下，为阻止正在寻求紧急援助的人提出求助而故意使通信设备失效或移除设备，行为人对该设备享有所有权权益并不构成抗辩。']
 ]},
 {id:'ny-trespass-after-warning',section:'140.10',items:[
  ['specified-premises','140.10','A person is guilty','Criminal trespass in the third degree is',
   'Section 140.10 requires knowing unlawful entry or remaining and one of the specific conditions in subdivisions (a)–(g). The conditions concern enclosed property, specified school or camp settings, public housing, or a posted railroad no-trespass zone; a generic warning alone does not replace those conditions.',
   'El §140.10 requiere entrar o permanecer ilícitamente a sabiendas y una de las condiciones específicas de las subdivisiones (a)–(g). Se refieren a terrenos cercados, determinados contextos escolares o de campamentos, viviendas públicas o una zona ferroviaria con avisos de prohibición de acceso; una advertencia genérica por sí sola no sustituye esas condiciones.',
   '§140.10要求明知而非法进入或逗留，并符合第(a)至(g)款中的某项特定条件。这些条件涉及围闭物业、特定学校或营地场所、公共住房或设有禁止进入标示的铁路区域；一般性警告本身不能代替这些条件。'],
  ['public-premises','140.00','5. "Enter or remain unlawfully."',null,
   'For premises open to the public, §140.00(5) recognizes permission to enter or remain unless a person defies a lawful order personally communicated by the owner or another authorized person. Permission for a public part of a building does not extend to a nonpublic part.',
   'En los lugares abiertos al público, el §140.00(5) reconoce permiso para entrar o permanecer, salvo que una persona desobedezca una orden lícita comunicada personalmente por el propietario u otra persona autorizada. El permiso para una parte pública de un edificio no se extiende a una parte no pública.',
   '对于向公众开放的场所，§140.00(5)认可进入或逗留的许可，但违抗所有人或其他获授权者亲自传达的合法命令者除外。进入建筑物公共部分的许可不延伸至非公共部分。']
 ]}
];
export function build(){
 const parent=JSON.parse(parentBytes);if(JSON.stringify(parent)!==JSON.stringify(firstPass()))throw Error('Parent evidence replay failed');
 const sources=JSON.parse(sourceBytes);
 const rows=definitions.map(({id,section,items})=>{
  const p=parent.records.find(r=>r.id===id&&r.section===section);if(!p)throw Error('Exact parent identity missing');
  return {id,section,status:'candidate_only_not_for_runtime',replacementMode:'replace_entire_urgentActions_array_not_append',parentRecordSha256:hash(JSON.stringify(p)),items:items.map(([key,s,start,end,en,es,zh])=>{
   const source=sources.find(x=>x.sourceKey===`ny:PEN:${s}`);if(!source||hash(source.text)!==source.contentSha256)throw Error('Source integrity failed');
   const a=source.text.indexOf(start),b=end?source.text.indexOf(end,a+start.length):source.text.length;if(a<0||b<=a)throw Error('Statutory span missing');
   const inferenceSource=sources.find(x=>x.sourceKey==='ny:PEN:165.55');
   const inferenceEnd=inferenceSource.text.indexOf('2. A collateral');
   if(hash(inferenceSource.text)!==inferenceSource.contentSha256||inferenceEnd<0)throw Error('Inference statutory source invalid');
   return {...(['knowledge','alternative-intents'].includes(key)?{instructionQualification:stolenPropertyInstruction(),additionalEvidence:{sourceKey:inferenceSource.sourceKey,contentSha256:inferenceSource.contentSha256,start:0,end:inferenceEnd,text:inferenceSource.text.slice(0,inferenceEnd)}}:{}),...(key==='claim-of-right'?{judicialQualification:judicialEvidence()}:{}),key,scope:`PEN ${s}`,content:{en:{text:en,translationDraft:false},es:{text:es,translationDraft:true},zh:{text:zh,translationDraft:true}},evidence:{sourceKey:source.sourceKey,contentSha256:source.contentSha256,start:a,end:b,text:source.text.slice(a,b)}};
  })};
 });
 return {status:'candidate_copy_no_publication_or_activation',parentPacketSha256:hash(parentBytes),retainedSourcesSha256:hash(sourceBytes),presentation:{replaceImperativeHeading:true,labels:{en:'Information about this charge',es:'Información sobre este cargo',zh:'有关此项指控的信息'}},rows,remainingRequirements:['Human review of language and precise legal scope','API comparison and applicable offense-date/CJI review','Apply complete parent corrections, identity and citation changes together','Replace the whole old action array and imperative heading across screen, saved guidance, print and PDF','Preserve exact legacy holds and test all product paths before publication']};
}
export function validate(packet){if(JSON.stringify(packet)!==JSON.stringify(build()))throw Error('Copy candidate mismatch');return true;}
if(process.argv[1]===fileURLToPath(import.meta.url)){const out=new URL('candidate-copy.json',here);if(process.argv.includes('--write'))fs.writeFileSync(out,JSON.stringify(build(),null,2)+'\n');else if(process.argv.includes('--check')){validate(JSON.parse(fs.readFileSync(out,'utf8')));console.log('4 identities / 9 informational statements / 3 languages; no runtime change');}else throw Error('Use --write or --check');}

import {retainedBillBaseline} from '../../source-monitor/ny-bill-compare.mjs';

const compact = text => text.replace(/\s+/gu,' ').trim();

export function removalChange(bill, current) {
  const baseline=retainedBillBaseline(bill);
  const url='https://www.nysenate.gov/legislation/bills/2021/A3412/amendment/A';
  if (bill.sourceUrl!==url || !baseline?.complete || baseline.version!=='A3412A' ||
      baseline.signature!=='Oct 08, 2021 signed chap.447') throw Error('Removal amendment identity mismatch');
  const clause=compact(bill.text).match(/§ 2\. Subparagraph \(iv\) of paragraph \(e\) of subdivision 2 of section 155\.05 of the penal law is amended to read as follows: (.+?) § 3\. This act shall take effect on the thirtieth day after it shall have become a law\./u);
  const additions=['OR REMOVAL PROCEEDINGS','OR HER'];
  const expected=compact(current.text).replace('or removal proceedings',additions[0]).replace('or her;',additions[1]+';');
  if (!clause || !additions.every(words=>clause[1].includes(words)) || clause[1]!==expected) throw Error('Removal amendment clause mismatch');
  const signed='2021-10-08';
  const effective=new Date(Date.parse(signed)+30*86400000).toISOString().slice(0,10);
  return {bill:'A3412A',chapter:447,sections:[2,3],signed,effective,contentSha256:bill.contentSha256,
    additions,scope:'Removal proceedings and the added pronoun. No start date inferred here for the existing criminal accusation or charge language.'};
}

export function extortionRoutes({cite,bind,bill,records}) {
  const fourth=bind('155.30','6. The property','7. ');
  const second=bind('155.40','2. The property','** 3. ');
  const secondLead=second.text.indexOf('(a) cause');
  if(secondLead<0)throw Error('Missing second-degree lead-in');
  function mapping(section,scope,grade) {
    const rows=records.filter(r=>r.section===section && r.scope===scope);
    const candidateId='ny-pen-'+section.replace('.','-')+'-'+scope.replace(/[()]/g,'');
    if(rows.length!==1 || rows[0].candidateId!==candidateId || rows[0].statutoryGrade!==grade)
      throw Error('Degree research mismatch: '+candidateId);
    return {candidateId,section,scope,statutoryGrade:grade};
  }
  const fourthDegree={...mapping('155.30','6','E felony'),binding:fourth,
    grade:bind('155.30','Grand larceny in the fourth degree is a class E felony.'),
    model:[cite('fourth',1,"Penal Law '155.30(6)",'L. 2021, 447, effective November 7, 2021.','“or removal proceedings”'),
      cite('fourth',2,'OWNER means'),cite('fourth',3,'regardless of its nature or value, by extortion','compels or induces another person'),
      cite('fourth',4,'from its owner by extortion','intent to deprive'),cite('fourth',5,'not guilty')]};
  function portion(start,end) {
    if(start<0 || end<=start)throw Error('Second-degree clause boundary mismatch');
    return {...second,start:second.start+start,end:second.start+end,text:second.text.slice(start,end)};
  }
  function secondDegree(letter) {
    const start=second.text.indexOf('('+letter+') ');
    const next={a:'b',b:'c'}[letter];
    const binding=portion(start,next?second.text.indexOf('('+next+') '):second.text.length);
    const words=compact(binding.text).slice(4).replace(/[,;] or$/,'').replaceAll("the actor's",'his or her');
    return {...mapping('155.40','2('+letter+')','C felony'),leadIn:portion(0,secondLead),binding,
      grade:bind('155.40','Grand larceny in the second degree is a class C felony.'),
      model:[cite('second',1,'Penal Law §155.40(2)'),cite('second',2,'OWNER means'),
        cite('second',3,'compels or induces another person',words),cite('second',4,'from its owner by extortion','intent to deprive','three elements','both of those elements')]};
  }
  const leadIn=bind('155.05','(e) By extortion.','(i) Cause physical injury');
  return ['i','ii','iii','iv','v','vi','vii','viii','ix'].map((part,i,list)=>{
    const binding=bind('155.05','('+part+') ',i===8?'(f) ':'('+list[i+1]+') ');
    // Compare the complete alternative. Keep the original pronouns in the retained spans.
    const words=compact(binding.text).replace(/^\([ivx]+\) /,'').replace(/;\s*or$/,'')
      .replace('him or her','him/her').replaceAll(/\bhis\b/g,'his/her').replace("such other person's",'his/her');
    const letter={i:'a',ii:'b',viii:'c'}[part];
    return {subdivision:'155.05(2)(e)('+part+')',role:'extortion',source:cite('fourth',i<6?3:4,words),
      leadIn,binding,fourthDegree,
      ...(letter?{secondDegree:secondDegree(letter)}:{}),
      ...(part==='iv'?{amendment:removalChange(bill,binding),defense:{
        section:'155.15(2)',binding:bind('155.15','2. '),
        condition:'Fear of a criminal charge. No automatic extension to removal proceedings alone.'}}:{}),
      pending:'Extortion requires separate degree, applicable-date and defense review. No automatic petit-larceny selection.'};
  });
}

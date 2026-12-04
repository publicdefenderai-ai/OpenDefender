import { execFile, execFileSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, symlinkSync, writeFileSync, rmSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { resolve, join } from 'node:path';
import { beforeAll, expect, it } from 'vitest';
const root=process.cwd();
beforeAll(()=>{execFileSync(process.execPath,['scripts/privacy/prepare-ocr-models.mjs']);});
it.each(['missing-directory','missing-one-model','empty-model','corrupt-model'])('exits promptly without OCR output for %s',async scenario=>{
 const cwd=mkdtempSync(join(tmpdir(),'od-ocr-missing-'));
 try {
  if(scenario!=='missing-directory'){
   const dir=join(cwd,'dist/ocr-models');mkdirSync(dir,{recursive:true});
   for(const code of ['eng','spa','chi_sim']){
    const target=join(dir,`${code}.traineddata.gz`);
    if(code!=='chi_sim')symlinkSync(resolve(root,'dist/ocr-models',`${code}.traineddata.gz`),target);
    else if(scenario==='empty-model')writeFileSync(target,'');
    else if(scenario==='corrupt-model')writeFileSync(target,'not a compressed language model');
   }
  }
  const result=await new Promise<{error:any;stdout:string}>((done)=>{
   const child=execFile(process.execPath,[resolve(root,'server/services/document-ocr-worker.cjs')],{cwd,env:{PATH:process.env.PATH,LANG:'en_US.UTF-8'},timeout:5000,killSignal:'SIGKILL'},(error,stdout)=>done({error,stdout}));
   child.stdin!.on('error',()=>{});child.stdin!.end(readFileSync(resolve(root,'tests/fixtures/ocr/zh.png')));
  });
  expect(result.error?.code).toBe(1);expect(result.error?.killed).not.toBe(true);expect(result.stdout).toBe('');
 } finally {rmSync(cwd,{recursive:true,force:true});}
},10000);

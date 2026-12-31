// 使い方: node tool.mjs dec 鍵 出力.json ／ node tool.mjs enc 鍵 入力.json ／ node tool.mjs key
// data.enc は暗号化ずみ。鍵と復号した中身は、このリポジトリに絶対に置かない。
import {webcrypto as w} from 'node:crypto';import fs from 'node:fs';import path from 'node:path';
const [,,c,k,f]=process.argv,E=path.join(import.meta.dirname,'data.enc');
if(c=='key'){console.log(Buffer.from(w.getRandomValues(new Uint8Array(32))).toString('base64url'));process.exit()}
const K=await w.subtle.importKey('raw',Buffer.from(k,'base64url'),'AES-GCM',false,['encrypt','decrypt']);
if(c=='dec'){const r=Buffer.from(fs.readFileSync(E,'utf8').trim(),'base64url');fs.writeFileSync(f,JSON.stringify(JSON.parse(Buffer.from(await w.subtle.decrypt({name:'AES-GCM',iv:r.subarray(0,12)},K,r.subarray(12))).toString()),null,1))}
if(c=='enc'){const d=JSON.parse(fs.readFileSync(f,'utf8')),bad=[],ids=new Set(),G=['トレード','仕入れ・転売','おかねの図書館','リペア事業','集客','新しい事業','手続き・お金'];
 for(const x of d.items){if(!x.id||!x.t||!x.now||!G.includes(x.g)||!['run','make','stop','idea'].includes(x.s)||ids.has(x.id))bad.push(x.id);ids.add(x.id);for(const a of x.asks||[]){if(!a.id||!a.t||!a.rec||ids.has(a.id))bad.push(a.id);ids.add(a.id)}}
 for(const s of d.sug)if(!s.id||!s.t||!s.why||ids.has(s.id))bad.push(s.id);
 for(const e of d.cal)if(!/^\d{4}-\d\d-\d\d$/.test(e.d)||!e.t)bad.push(e.t);
 if(bad.length||d.items.length<5){console.error('形が違います',bad);process.exit(1)}
 d.upd=new Date().toISOString();const iv=w.getRandomValues(new Uint8Array(12));
 fs.writeFileSync(E,Buffer.concat([iv,Buffer.from(await w.subtle.encrypt({name:'AES-GCM',iv},K,Buffer.from(JSON.stringify(d))))]).toString('base64url'));console.log('ok',d.items.length,d.items.flatMap(x=>x.asks||[]).length)}

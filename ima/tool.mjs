// 使い方: node tool.mjs dec 鍵 出力.json ／ node tool.mjs enc 鍵 入力.json ／ node tool.mjs key
// data.enc は暗号化ずみ。鍵と復号した中身は、このリポジトリに絶対に置かない。
import {webcrypto as w} from 'node:crypto';import fs from 'node:fs';import path from 'node:path';
const [,,c,k,f]=process.argv,E=path.join(import.meta.dirname,'data.enc');
if(c=='key'){console.log(Buffer.from(w.getRandomValues(new Uint8Array(32))).toString('base64url'));process.exit()}
const K=await w.subtle.importKey('raw',Buffer.from(k,'base64url'),'AES-GCM',false,['encrypt','decrypt']);
const D=async b=>{const r=Buffer.from(b.trim(),'base64url');return JSON.parse(Buffer.from(await w.subtle.decrypt({name:'AES-GCM',iv:r.subarray(0,12)},K,r.subarray(12))).toString())};
const N=path.join(import.meta.dirname,'done.enc');
// rdec / renc：指示への結果 {指示id:{s:"work|done|ask",r:"結果"}} ／ msg：受け取った指示の一覧 [{id,b}] を読む
if(c=='rdec')fs.writeFileSync(f,JSON.stringify(fs.existsSync(N)?await D(fs.readFileSync(N,'utf8')):{},null,1));
if(c=='renc'){const d=JSON.parse(fs.readFileSync(f,'utf8'));for(const v of Object.values(d))if(!['work','done','ask'].includes(v.s))throw Error('形が違います');const iv=w.getRandomValues(new Uint8Array(12));fs.writeFileSync(N,Buffer.concat([iv,Buffer.from(await w.subtle.encrypt({name:'AES-GCM',iv},K,Buffer.from(JSON.stringify(d))))]).toString('base64url'))}
if(c=='msg')for(const m of JSON.parse(fs.readFileSync(f,'utf8')))try{console.log(JSON.stringify(await D(m.b)))}catch{console.log('読めない指示',m.id)}
if(c=='dec'){const r=Buffer.from(fs.readFileSync(E,'utf8').trim(),'base64url');fs.writeFileSync(f,JSON.stringify(JSON.parse(Buffer.from(await w.subtle.decrypt({name:'AES-GCM',iv:r.subarray(0,12)},K,r.subarray(12))).toString()),null,1))}
if(c=='enc'){const d=JSON.parse(fs.readFileSync(f,'utf8')),bad=[],ids=new Set(),G=['トレード','仕入れ・転売','おかねの図書館','リペア事業','集客','新しい事業','手続き・お金'];
 for(const x of d.items){if(!x.id||!x.t||!x.now||!x.res||x.res.length>16||!G.includes(x.g)||!['run','make','stop','idea'].includes(x.s)||ids.has(x.id))bad.push(x.id);ids.add(x.id);for(const a of x.asks||[]){if(!a.id||!a.t||!a.w||!a.y||a.y.length>9||(a.n||'').length>9||!a.d?.what||!a.d.flow?.length||!a.d.yes||(a.n&&!a.d.no)||ids.has(a.id))bad.push(a.id);ids.add(a.id)}}
 for(const g of G)if(!d.areas?.[g]?.sum||!d.areas[g].line||d.areas[g].line.length>14)bad.push('areas '+g);
 if(!d.api||!d.home)bad.push('api/home');
 for(const s of d.sug)if(!s.id||!s.t||!s.why||ids.has(s.id))bad.push(s.id);
 for(const e of d.cal)if(!/^\d{4}-\d\d-\d\d$/.test(e.d)||!e.t)bad.push(e.t);
 if(bad.length||d.items.length<5){console.error('形が違います',bad);process.exit(1)}
 d.upd=new Date().toISOString();const iv=w.getRandomValues(new Uint8Array(12));
 fs.writeFileSync(E,Buffer.concat([iv,Buffer.from(await w.subtle.encrypt({name:'AES-GCM',iv},K,Buffer.from(JSON.stringify(d))))]).toString('base64url'));console.log('ok',d.items.length,d.items.flatMap(x=>x.asks||[]).length)}

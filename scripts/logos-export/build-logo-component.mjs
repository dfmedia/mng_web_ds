// Builds logos/component/ (the Claude design system's Logo component). Needs svgo: npm i --no-save svgo@3
// node build-logo-component.mjs <extract-fake-logos.js result.json> <Drive 'Master Logos SVG' folder> <out folder>
// To add a paper: add it to P (name as in the Figma Logo set: [Drive folder, file code]), run, then sort the index into logo-component.json.
import fs from 'fs';import path from 'path';import {optimize} from 'svgo';
const [,,dump,master,out]=process.argv;
let raw=fs.readFileSync(dump,'utf8');const j=JSON.parse(raw);const data=j.result||j;
const slug=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const files=[];const F=n=>+(+n).toFixed(3);
// Decimals by drawing size: under 1/1000 of the logo's height, invisible at any size we use.
const prec=svg=>{const h=+svg.match(/viewBox="([^"]+)"/)[1].split(/[ ,]+/)[3];return h>=700?0:h>=70&&h<200?1:h<70?2:1;};
const opt=(svg,prefix)=>optimize(svg.replace(/xlink:href/g,'href'),{multipass:true,floatPrecision:prec(svg),plugins:[{name:'preset-default',params:{overrides:{removeViewBox:false,cleanupIds:true,inlineStyles:{onlyMatchedOnce:false},mergePaths:false,...(svg.includes('<image')?{collapseGroups:false}:{})}}},'convertStyleToAttrs','removeDimensions','removeXMLNS',{name:'prefixIds',params:{prefix,prefixClassNames:false}}]}).data;
// One-color logos carry their color once, on the svg element, so Light and Dark share the same shapes.
const mono=o=>{if(/<image|gradient|opacity|stroke|mask|<use/i.test(o))return o;const tags=[...o.matchAll(/<(path|polygon|rect|circle|ellipse|g|svg)\b[^>]*>/g)];const cs=new Set();let bare=false;const st=[];for(const m of tags){const c=(m[0].match(/ fill="([^"]+)"/)||[])[1];if(c)cs.add(c);}const shapes=tags.filter(m=>!/^(g|svg)$/.test(m[1]));if(cs.size===0)return o.replace('<svg','<svg fill="#000"');if(cs.size>1)return o;const only=[...cs][0];const gfill=tags.some(m=>m[1]==='g'&&/ fill="/.test(m[0]));if(!gfill&&!shapes.every(m=>/ fill="/.test(m[0])))return o;return o.replace(/ fill="[^"]+"/g,'').replace('<svg',`<svg fill="${only}"`);};
const add=(pub,fake,layout,color,svg,src)=>{const s=slug(pub);const f=`${s}/${s}--${slug(layout)}--${color.toLowerCase()}.svg`;let o=opt(svg,`logo-${s}-${slug(layout)}-${color.toLowerCase()}`);o=mono(o);const vb=o.match(/viewBox="([^"]+)"/)[1].split(/[ ,]+/).map(Number);
 fs.mkdirSync(path.join(out,s),{recursive:true});fs.writeFileSync(path.join(out,f),o.replace('<svg','<svg xmlns="http://www.w3.org/2000/svg"')+'\n');files.push({publication:pub,fake,layout,color,w:F(vb[2]),h:F(vb[3]),file:f,bytes:o.length,source:src,bad:/class=|<style|<text|<script|href="http/.test(o)});};
for(const c of data){if(c.odd.length)console.log('ODD',c.n,c.odd.slice(0,3));const m=c.n.match(/Fake › (.*?), Platform=Master, Layout=(.*?), Color=(.*)/);
 const body=c.els.map(e=>e.d.map(d=>{const [p,w]=d.split('|');return `<path d="${p}" fill="${e.f}"${w==='EVENODD'?' fill-rule="evenodd"':''} transform="matrix(${e.m.join(' ')})"/>`}).join('')).join('');
 add(m[1],true,m[2],m[3],`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${c.w} ${c.h}">${body}</svg>`,'Figma '+c.id);}
const P={'The Denver Post':['The Denver Post','TDP'],'Chicago Tribune':['Chicago Tribune','CT'],'The Mercury News':['The Mercury News','MN'],'Eureka Times-Standard':['Eureka Times Standard','ETS'],'Norristown Times Herald':['The Times Herald Norristown','NTH'],'The Morning Call':['Morning Call','MC'],'Daily Oakland Press':['The Oakland Press','TOP'],'San Diego Union-Tribune':['San Diego Union Tribune','SDUT'],'Hartford Courant':['Hartford Courant','HC']};
const L={MainLogo:'Horizontal',StackedLogo:'Stacked',Lettermark:'Lettermark'},C={Black:'Light',White:'Dark',Color:'Color'};
for(const [pub,[dir,ab]] of Object.entries(P))for(const f of fs.readdirSync(path.join(master,dir)).sort()){if(!f.endsWith('.svg'))continue;let m=f.slice(ab.length+1,-4);let ly,co;if(m==='Masthead'||m==='Favicon'){ly=m;co='Color';}else{const [a,b]=m.split('_');ly=L[a];co=C[b];}if(!ly||!co){console.log('skip',f);continue;}add(pub,false,ly,co,fs.readFileSync(path.join(master,dir,f),'utf8'),f);}
fs.writeFileSync(path.join(out,'index.tmp.json'),JSON.stringify(files,null,1));
console.log(files.length,'bytes',files.reduce((a,b)=>a+b.bytes,0),'bad',files.filter(f=>f.bad).map(f=>f.file));const by={};files.forEach(f=>by[f.publication]=(by[f.publication]||0)+f.bytes);console.log(by);

// Figma Logo component: which Drive file goes with which variant, and how it is imported.
// Run inside Figma (Desktop Bridge, figma_execute) while serve-logos.mjs is running on the same computer.
// plan(list) -> { out: one entry per variant, skip, par }; LIB helpers import, compare (match) and describe a logo.
// Dropdown order: Figma keeps a value's place when it is renamed. To order a list, move one value at a time: rename all its
// variants to another value, read componentPropertyDefinitions, rename them back, read it again. It lands at the end.
// match() >= 0.985 means the Figma art already equals the file. Used 2026-12-30; see logos/README.md.
function plan(L){
const A={"Akron News Reporter":"Akron News-Reporter","Baltimore Sun":"The Baltimore Sun","Daily Camera":"Boulder Daily Camera","Canon City Daily Record":"Cañon City Daily Record","Chico Enterprise Record":"Chico Enterprise-Record","The Oakland Press":"Daily Oakland Press","Delaware County Daily Times":"Delaware County Times","Estes Park Trail Gazette":"Estes Park Trail-Gazette","Eureka Times Standard":"Eureka Times-Standard","Fort Bragg Advocate News":"Fort Bragg Advocate-News","Los Angeles Daily News":"LA Daily News","The News-Herald OH":"Lake County News-Herald","Lake County Record Bee":"Lake County Record-Bee","The Morning Journal":"Lorain Morning Journal","Loveland Reporter Herald":"Loveland Reporter-Herald","Main Line Times Suburban":"Main Line Media News","Morning Sun":"Mount Pleasant Morning Sun","The Times Herald Norristown":"Norristown Times Herald","Oroville Mercury Register":"Oroville Mercury-Register","Petaluma Argus-Courier News":"Petaluma Argus-Courier","The Press-Enterprise":"Press Enterprise (Riverside)","Pottsville Republican Herald":"Republican Herald (Pottsville)","San Bernadino Sun":"San Bernardino Sun","San Diego Union Tribune":"San Diego Union-Tribune","The Saratogian":"Saratogian","Scranton The Times-Tribune":"Scranton Times-Tribune","Sentinel and Enterprise Fitchburg":"Sentinel & Enterprise (Fitchburg)","Sun Sentinel":"South Florida Sun Sentinel","Pioneer Press":"St. Paul Pioneer Press","Hazelton Standard-Speaker":"Standard-Speaker (Hazleton)","Citizens Voice":"The Citizens' Voice (Wilkes-Barre)","Morning Call":"The Morning Call","News-Herald MI":"The News-Herald (Southgate)","Sonoma Index-Tribune":"The Sonoma Index-Tribune","The Trentonian":"Trentonian","Daily Local News":"West Chester Daily Local","Wyoming County Press Examiner":"Wyoming County Examiner","Times Chronical and Public Spirit":"Times Chronicle & Public Spirit","South Schuykill News":"South Schuylkill News","The Phoenix Reporter and Item":"The Phoenix Reporter & Item"};
const SUB={"The Baltimore Sun":["Carroll County Times","Aegis"],"Trentonian":["The Central Record"],"Reading Eagle":["Northern Berks Patriot Item","South Schuylkill News"],"West Chester Daily Local":["Tri County Record","Southern Chester County News"],"Delaware County Times":["The News and Press of Delaware County","Town Talk"],"Main Line Media News":["King of Prussia Courier"],"The Pottstown Mercury":["Boyertown Area Times","Southern Berks News","The Phoenix Reporter & Item"],"The Lansdale Reporter":["Times Chronicle & Public Spirit","News-Herald PA","Souderton Independent","The Ambler Gazette","Advance of Bucks County"],"Cañon City Daily Record":["Canon City Shopper"],"The Press Democrat":["North Bay Business Journal","Sonoma County Gazette"],"Bay Area News Group":["Alameda Journal","Almaden Resident","Berkeley Voice","Cambrian Resident","Campbell Reporter","Concord Transcript","Cupertino Courier","East County News","El Cerrito Journal","Fremont Argus","Hayward Daily Review","Los Gatos Weekly","Milpitas Post","Montclarion","Oakland Tribune","Peninsula News","Piedmonter","Rose Garden Resident","Saratoga News","Sunnyvale Sun","Walnut Creek Journal","Willow Glen Resident"]};
const par={};for(const p in SUB)for(const c of SUB[p])par[c]=p;
const full=n=>par[n]?par[n]+' › '+n:n;
const code={};
for(const f of L){const m=f.match(/^Master Logos SVG\/([^/]+)\/([^/]+)$/);if(m)code[m[2].split('_')[0]]=A[m[1]]||m[1];}
const nk=s=>s.toLowerCase().replace(/[’']/g,'').replace(/&/g,'and').replace(/[^a-z0-9]+/g,' ').replace(/\b(the)\b/g,'').replace(/\s+/g,' ').trim();
const byName={};for(const f of L){const m=f.match(/^Master Logos SVG\/([^/]+)\//);if(m){byName[nk(m[1])]=A[m[1]]||m[1];byName[nk(A[m[1]]||m[1])]=A[m[1]]||m[1];}}
Object.assign(byName,{[nk('Mainline Times and Suburban')]:'Main Line Media News',[nk('Daily Local News West Chester')]:'West Chester Daily Local',[nk('News Herald MI')]:'The News-Herald (Southgate)',[nk('News Herald OH')]:'Lake County News-Herald',[nk('Petaluma Argus-Courier')]:'Petaluma Argus-Courier'});
const V={},skip=[];
const add=(pub,plat,lay,col,file,size)=>{const k=[full(pub),plat,lay,col].join('|');const e=file.split('.').pop().toUpperCase().replace('JPEG','JPG');(V[k]=V[k]||[]).push({file,ext:e,size:size||''});};
const CM={Black:'Light',White:'Dark',Color:'Color'};
for(const f of L){const t=f.split('/')[0],n=f.split('/').pop(),c=n.split('_')[0];let m;
 if(t==='Master Logos SVG'){const pub=A[f.split('/')[1]]||f.split('/')[1];
  if(n==='LGW_LogosMaster_Lettermark_Color.svg'||n==='TRENT_Masthead_Raster.svg'||n==='WDN_Masthead.svg'){skip.push(n);continue;}
  if(m=n.match(/_(MainLogo|StackedLogo|Lettermark)_(Black|White|Color)(?:_(DotCom|Icon))?\.svg$/))add(pub,'Master',{MainLogo:'Horizontal',StackedLogo:'Stacked',Lettermark:'Lettermark'}[m[1]]+(m[3]?' '+m[3]:''),CM[m[2]],f);
  else if(m=n.match(/_(StackedMasthead|Masthead|Favicon)\.svg$/))add(pub,'Master',m[1]==='StackedMasthead'?'Masthead Stacked':m[1],'Color',f);
  else skip.push(n);}
 else if(t==='Fake Newspaper Logos'){if(m=n.match(/^(FakevilleDailyNews|NewspaperTownTimes|NewspaperTownNews)-(Masthead|StackedWide|StackedTall|Stacked|Square)(Light|Dark)\.svg$/)){const k='Fake › '+{FakevilleDailyNews:'Fakeville Daily News',NewspaperTownTimes:'Newspaper Town Times',NewspaperTownNews:'Newspaper Town News'}[m[1]];(V[[k,'Master',{Masthead:'Horizontal',StackedWide:'Stacked',StackedTall:'Stacked Tall',Stacked:'Stacked Tall',Square:'Lettermark'}[m[2]],m[3]].join('|')]=[{file:f,ext:'SVG',size:''}]);}else skip.push(n);}
 else{let pub=code[c];if(t==='Email Ops Logos'||!pub){pub=byName[nk(f.split('/')[1])]||pub;}
  if(/Button/.test(n)||/x_App/.test(f)){skip.push(n);continue;}
  if(!pub){skip.push('NOPUB '+f);continue;}
  const sz=(n.match(/_((?:VAR|\d+)x(?:VAR|\d+))(?:-\d+)?\.\w+$/)||n.match(/_(16x9)\./)||[])[1]||'';
  if(t==='App Logos'){const pl=(n.match(/App_(iOS_LockScreen|iOS|Android_HomeScreen|Android_Widget|Android|AppIcon)/)||[])[1].replace('_',' ');
    if(/AppIcon/.test(n))add(pub,'App','App Icon','Color',f,(n.match(/_(Lg|Sm)\./)||[])[1]||'');
    else add(pub,'App',/Lettermark/.test(n)?'Lettermark':'Horizontal',/_Dark/.test(n)?'Dark':'Light',f,pl+' '+((n.match(/_(Min|Sm|Med-Lg|Med|Lg|Max)_/)||[])[1]||'')+' '+sz);}
  else if(t==='ex-co Video Logos')add(pub,'ex.co Video','Horizontal',CM[n.match(/_(Black|White|Color)_/)[1]],f,'16x9');
  else if(t==='PageSuite Logos'){if(/Top_Nav/.test(n))add(pub,'PageSuite','Horizontal','Dark',f,sz);else if(/AppLogo/.test(n))add(pub,'PageSuite','App Icon','Color',f,sz);else add(pub,'PageSuite','Favicon','Color',f,sz);}
  else if(t==='Email Ops Logos')add(pub,'Email Ops','Horizontal','Light',f,'600xVAR');
  else{const P={'BlueConic Logos':'BlueConic','Paid Media Logos':'Paid Media','Paywall Logos':'Paywall','Social Logos':'Social','Web Logos':'Web'}[t];
    add(pub,P,/Favicon/.test(n)?'Favicon':'Horizontal',/Favicon/.test(n)?'Color':/Darkmode|White/.test(n)?'Dark':/Color/.test(n)?'Color':'Light',f,sz);}
 }}
const out=[];for(const k in V){const a=V[k];const svg=a.filter(x=>x.ext==='SVG');const num=x=>(/VAR/.test(x.size)?1e5:0)+Math.max(...(x.size.match(/\d+/g)||[0]).map(Number));const pick=(svg.length?svg:a).slice().sort((x,y)=>num(y)-num(x))[0];const [pub,plat,lay,col]=k.split('|');out.push({pub,plat,lay,col,file:pick.file,ext:pick.ext,raster:!svg.length,files:a.map(x=>[x.ext,x.size])});}
return {out,skip,par};}
if(typeof module!=='undefined')module.exports=plan;
const H=(plat,lay)=>/^Favicon/.test(lay)?64:/^Horizontal/.test(lay)&&plat!=='ex.co Video'?64:128;
const get=f=>fetch('http://localhost:9232/?f='+encodeURIComponent(f));
const lum=c=>Math.round(255*(.3*c.r+.59*c.g+.11*c.b));
function raster(root,R){const b=root.absoluteTransform,ox=b[0][2],oy=b[1][2],W=root.width,Hh=root.height;const C=Math.min(500,Math.max(20,Math.round(R*W/Hh)));const g=new Int16Array(R*C).fill(-1);let odd=false;
 const walk=(n,vis)=>{if(!n.visible)return;if(n.isMask)return;if('children'in n&&n.type!=='BOOLEAN_OPERATION'){n.children.forEach(walk);return;}
  const dr=(geo,paint)=>{const p=paint&&paint!==figma.mixed&&paint.filter(x=>x.visible!==false).pop();if(!p||!geo||!geo.length)return;if(p.type!=='SOLID'){odd=true;return;}const v=lum(p.color),t=n.absoluteTransform;
   const T=(x,y)=>[((t[0][0]*x+t[0][1]*y+t[0][2])-ox)/W*C,((t[1][0]*x+t[1][1]*y+t[1][2])-oy)/Hh*R];
   for(const G of geo){const tk=G.data.match(/[MLCQZ]|-?[\d.]+(?:e-?\d+)?/g)||[];const E=[];let i=0,cx=0,cy=0,sx=0,sy=0,cmd='';const ln=(x,y)=>{const a=T(cx,cy),q=T(x,y);if(a[1]!==q[1])E.push(a[0],a[1],q[0],q[1]);cx=x;cy=y;};const N=()=>+tk[i++];
    while(i<tk.length){if(/[A-Z]/.test(tk[i]))cmd=tk[i++];if(cmd==='M'){cx=sx=N();cy=sy=N();cmd='L';}else if(cmd==='L')ln(N(),N());else if(cmd==='C'){const x0=cx,y0=cy,a=N(),bb=N(),c=N(),d=N(),e=N(),f=N();for(let k=1;k<=6;k++){const u=k/6,w=1-u;ln(w*w*w*x0+3*w*w*u*a+3*w*u*u*c+u*u*u*e,w*w*w*y0+3*w*w*u*bb+3*w*u*u*d+u*u*u*f);}}else if(cmd==='Q'){const x0=cx,y0=cy,a=N(),bb=N(),e=N(),f=N();for(let k=1;k<=5;k++){const u=k/5,w=1-u;ln(w*w*x0+2*w*u*a+u*u*e,w*w*y0+2*w*u*bb+u*u*f);}}else{ln(sx,sy);if(cmd!=='Z')i++;cmd='';}}
    const eo=G.windingRule==='EVENODD';for(let r=0;r<R;r++){const y=r+.5;const X=[];for(let k=0;k<E.length;k+=4){const y0=E[k+1],y1=E[k+3];if((y0<=y)!==(y1<=y))X.push([E[k]+(y-y0)/(y1-y0)*(E[k+2]-E[k]),y1>y0?1:-1]);}X.sort((p,q)=>p[0]-q[0]);let w=0;for(let k=0;k<X.length-1;k++){w+=eo?1:X[k][1];if(eo?w%2:w){for(let c=Math.max(0,Math.ceil(X[k][0]-.5));c<Math.min(C,X[k+1][0]-.5);c++)g[r*C+c]=v;}}}}};
  if('fillGeometry'in n)dr(n.fillGeometry,n.fills);if('strokes'in n&&n.strokes.length)dr(n.strokeGeometry,n.strokes);if(n.type==='TEXT')odd=true;};
 walk(root);return{g,R,C,odd};}
function match(a,b){const A=raster(a,60),B=raster(b,60);if(A.odd||B.odd)return 0;let ink=0,df=0;for(let r=0;r<60;r++)for(let c=0;c<A.C;c++){const x=A.g[r*A.C+c],y=B.g[r*B.C+Math.min(B.C-1,Math.floor((c+.5)*B.C/A.C))];if(x>=0||y>=0){ink++;if((x<0)!==(y<0)||Math.abs(x-y)>40)df++;}}return ink?1-df/ink:0;}
async function art(o){const h=H(o.plat,o.lay);let n;if(o.ext==='SVG'){n=figma.createNodeFromSvg(await(await get(o.file)).text());n.fills=[];n.rescale(h/n.height);}
 else{const im=figma.createImage(new Uint8Array(await(await get(o.file)).arrayBuffer()));const z=await im.getSizeAsync();n=figma.createRectangle();n.resize(Math.max(1,z.width*h/z.height),h);n.fills=[{type:'IMAGE',imageHash:im.hash,scaleMode:'FILL'}];}
 n.name='Logo Artwork';n.constraints={horizontal:'SCALE',vertical:'SCALE'};return n;}
async function label(ext,h,P){const f=figma.createFrame();f.name='Format Label';f.layoutMode='HORIZONTAL';f.primaryAxisSizingMode='AUTO';f.counterAxisSizingMode='AUTO';const s=h>64;f.paddingLeft=f.paddingRight=s?12:8;f.paddingTop=f.paddingBottom=s?4:2;f.cornerRadius=4;f.fills=[P];const t=figma.createText();t.fontName={family:'Noto Sans',style:'Bold'};t.fontSize=s?20:14;t.characters=ext;t.fills=[{type:'SOLID',color:{r:0,g:0,b:0}}];f.appendChild(t);f.constraints={horizontal:'CENTER',vertical:'CENTER'};return f;}
const nm=o=>`Publication=${o.pub}, Platform=${o.plat}, Layout=${o.lay}, Color=${o.col}`;
function desc(o,bare){const fs={};o.files.forEach(([e,z])=>{(fs[e]=fs[e]||[]).push(z.trim())});const fm=Object.entries(fs).map(([e,z])=>e+(z.filter(Boolean).length?': '+z.filter(Boolean).join(', '):'')).join('; ');
 return `${o.raster?`USE THE ${o.ext} FILE, not an SVG, on this platform. `:''}Platform: ${o.plat}. Formats and sizes: ${fm}. Official artwork: Drive "MNG-TRB Brand Assets" / ${o.file.startsWith('Fake')?'':'Market Logos / '}${o.file}, imported as is (2026-12-30). Never stretch; scale proportionally.${o.pub.startsWith('Fake')?' FAKE newspaper for mock-ups; not a real publication.':''}`;}

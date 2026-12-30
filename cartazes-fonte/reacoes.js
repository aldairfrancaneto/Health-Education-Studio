// cartazes da glicolise desenhados do zero: node todos.js JOGO.html PASTA
const fs=require('fs'),[,,game,out]=process.argv;const fontes=fs.readFileSync(game,'utf8').split('\n').slice(10,14).join('\n');
const PH='font-family="\'Patrick Hand\'"',M='#3a2614',V='#1e4230',R='#8c2f39',AZ='#2b4a6f',VM='#b0402e',LIG='#5a3d24',LJ='#f08a3c',AM='#f2c94c',PR='#1d1612',PAP='#f1e2bd';
const T=(x,y,t,s,f,o='')=>`<text x="${x}" y="${y}" font-size="${s}" fill="${f}" text-anchor="middle" ${PH} ${o}>${t}</text>`;
const sup=(a,b)=>`${a}<tspan dy="-.38em" font-size="66%">${b}</tspan>`,sub=(a,b)=>`${a}<tspan dy=".2em" font-size="66%">${b}</tspan>`;
const ln=(a,b,c,d,s,w)=>`<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="${s}" stroke-width="${w}" stroke-linecap="round"/>`;
const dbl=(a,b,c,d,s,w)=>{const g=Math.atan2(d-b,c-a)+Math.PI/2,x=7*Math.cos(g),y=7*Math.sin(g);return ln(a+x,b+y,c+x,d+y,s,w)+ln(a-x,b-y,c-x,d-y,s,w);};
const cab=(x,y,a,k,e=1)=>`<path d="M0 0L-30 -18L-30 18Z" transform="translate(${x} ${y}) rotate(${a}) scale(${e})" fill="${k}"/>`;
const bola=(x,y,t,f=AZ,r=24,b=PR)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${b}" stroke-width="4"/>`+T(x,y+r*.38,t,r*1.1,'#fff','font-weight="bold"');
const oxi=(x,y,r=24)=>bola(x,y,'O','#d0352b',r,'#fff');
const fos=(x,y,l,r=29)=>(l?`<circle cx="${x}" cy="${y}" r="${r*1.36}" fill="${LJ}" opacity=".3"/>`:'')+`<circle cx="${x}" cy="${y}" r="${r}" fill="${l?LJ:AM}" stroke="${PR}" stroke-width="4"/>`+T(x,y+r*.38,'P',r*1.05,PR,'font-weight="bold"');
const txt=(x,y,t,k=M)=>T(x,y+10,t,30,k,'font-weight="bold"');
// grupo g preso ao carbono (x,y), na direcao (dx,dy)
function grupo(x,y,dx,dy,g){const k=(d)=>[x+dx*d,y+dy*d];let a;
 if(g==='=O'){a=k(66);return[dbl(x,y,a[0],a[1],LIG,6),oxi(a[0],a[1],22)];}
 if(g==='P'||g==='Px'){a=k(66);return[ln(x,y,a[0],a[1],LIG,8),fos(a[0],a[1],g==='Px')];}
 a=k(42);const b=k(63);return[ln(x,y,a[0],a[1],LIG,7),txt(b[0],b[1],g==='OHx'?'OH':g==='O-'?sup('O','−'):g==='H2'?sub('H','2'):g==='H3'?sub('H','3'):g,g==='OHx'?VM:M)];}
const mont=L=>L.map(l=>l[0]).join('')+L.map(l=>l[1]).join('');
// aneis: 6 pontas (glicose) e 5 pontas (frutose); g: {numero do carbono: grupo}; cor: cor de cada carbono
function anel6(cx,cy,g,D=88){const L=[],p=k=>{const a=(-90+k*60)*Math.PI/180;return[cx+D*Math.cos(a),cy+D*Math.sin(a),Math.cos(a),Math.sin(a)]};
 for(let k=0;k<6;k++){const a=p(k),b=p((k+1)%6);L.push([ln(a[0],a[1],b[0],b[1],LIG,9),k?bola(a[0],a[1],k):oxi(a[0],a[1])]);if(k>=1&&k<=4)L.push(grupo(a[0],a[1],a[2],a[3],'OH'));}
 const a=p(5),e=[a[0]+a[2]*68,a[1]+a[3]*68];L.push([ln(a[0],a[1],e[0],e[1],LIG,9),bola(e[0],e[1],6)],grupo(e[0],e[1],-.16,-.98,g[6]));return mont(L);}
function anel5(cx,cy,g,cor){const D=80,L=[],n=[0,2,3,4,5],q=k=>cor?cor[k]:AZ,p=k=>{const a=(-90+k*72)*Math.PI/180;return[cx+D*Math.cos(a),cy+D*Math.sin(a),Math.cos(a),Math.sin(a)]};
 for(let k=0;k<5;k++){const a=p(k),b=p((k+1)%5);L.push([ln(a[0],a[1],b[0],b[1],LIG,9),k?bola(a[0],a[1],n[k],q(n[k])):oxi(a[0],a[1])]);}
 for(const [k,num,s] of [[1,1,1],[4,6,-1]]){const a=p(k),e=[a[0]+s*34,a[1]-60];L.push([ln(a[0],a[1],e[0],e[1],LIG,9),bola(e[0],e[1],num,q(num))],grupo(e[0],e[1],s*.1,-.99,g[num]));}
 let a=p(1);L.push(grupo(a[0],a[1],.96,.28,'OH'));a=p(2);L.push(grupo(a[0],a[1],.6,.8,'OH'));a=p(3);L.push(grupo(a[0],a[1],-.6,.8,'OH'));return mont(L);}
// triose em pe: C1 em cima
const TRI={dhap:[['OH'],['=O'],['P']],g3p:[['=O'],['OH'],['P']],bpg:[['=O','Px'],['OH'],['P']],pg3:[['=O','O-'],['OH'],['P']],pg2:[['=O','O-'],['P'],['OH']],pep:[['=O','O-'],['P'],['H2']],pir:[['=O','O-'],['=O'],['H3']]};
function tri(cx,cy,k,m={},cor=AZ){const c=TRI[k].map((g,i)=>m[i+1]||g),L=[],y=i=>cy+(i-1)*98;
 for(let i=0;i<3;i++){L.push([i<2?(k==='pep'&&i===1?dbl:ln)(cx,y(i),cx,y(i+1),LIG,k==='pep'&&i===1?6:9):'',bola(cx,y(i),i+1,cor,26)]);
  if(c[i].length===2)L.push(grupo(cx,y(i),-.8,-.62,c[i][0]),grupo(cx,y(i),.8,-.62,c[i][1]));else L.push(grupo(cx,y(i),1.06,0,c[i][0]));}return mont(L);}
const MOL={glic:(x,y)=>anel6(x,y,{6:'OHx'}),g6p:(x,y,n)=>anel6(x,y,{6:n?'Px':'P'}),f6p:(x,y,n)=>anel5(x,y,{1:n?'OHx':'OH',6:'P'}),f16:(x,y,n,cor)=>anel5(x,y,{1:n?'Px':'P',6:'P'},cor)};
const nuc=(x,y,n,r=22)=>{let s='';for(let i=0;i<n;i++)s+=ln(x+r*1.4+i*r*2.2,y,x+r*2.9+i*r*2.2,y,LIG,6);s+=`<rect x="${x-r*1.4}" y="${y-r}" width="${r*2.8}" height="${r*2}" rx="8" fill="#5fb4f0" stroke="${PR}" stroke-width="4"/>`+T(x,y+r*.38,'A',r*1.1,PR,'font-weight="bold"');for(let i=0;i<n;i++){const X=x+r*2.9+i*r*2.2;s+=`<circle cx="${X}" cy="${y}" r="${r}" fill="${i===2?LJ:AM}" stroke="${PR}" stroke-width="4"/>`+T(X,y+r*.38,'P',r*1.05,PR,'font-weight="bold"');}return s;};
const pil=(x,y,w,t,f)=>`<rect x="${x-w/2}" y="${y-22}" width="${w}" height="44" rx="22" fill="${f}" stroke="${PR}" stroke-width="4"/>`+T(x,y+10,t,29,PR,'font-weight="bold"');
const ENT={ATP:'ATP entra',ADP:'ADP entra',NAD:sup('NAD','+')+'<tspan dy=".25em"> e </tspan>'+sub('P','i')+'<tspan dy="-.13em"> entram</tspan>'},SAI={ATP:'ATP sai',ADP:'ADP sai',NAD:'NADH e H<tspan dy="-.38em" font-size="66%">+</tspan><tspan dy=".25em"> saem</tspan>',H2O:sub('H','2')+'<tspan dy="-.13em">O sai</tspan>'};
const TE={ATP:nuc(440,200,3),ADP:nuc(462,200,2),NAD:pil(470,200,104,sup('NAD','+'),'#d8b4e2')+T(545,212,'+',34,M)+`<circle cx="587" cy="200" r="22" fill="${LJ}" stroke="${PR}" stroke-width="4"/>`+T(587,209,sub('P','i'),25,PR,'font-weight="bold"')};
const TS={ATP:nuc(682,200,3),ADP:nuc(728,200,2),NAD:pil(738,200,110,'NADH','#d8b4e2')+T(812,212,'+',34,M)+pil(852,200,50,sup('H','+'),'#fff'),H2O:pil(776,200,96,sub('H','2')+'<tspan dy="-.13em">O</tspan>','#9fd4ea')};
const ion=(x,y,a,b)=>`<circle cx="${x}" cy="${y}" r="36" fill="#2f5d43" stroke="${PR}" stroke-width="4"/>`+T(x,y+11,sup(a,b),33,'#fff');
const nome=(x,L)=>L.length>1?T(x,612,L[0],38,M)+T(x,652,L[1],38,M):T(x,626,L[0],L[0].length>17?40:46,M);
const RE=[0,
 {e:'Hexocinase',l:['hexocinase'],en:'ATP',sa:'ADP',mg:1,g:'−16,7',a:MOL.glic,b:(x,y)=>MOL.g6p(x,y,1),na:['Glicose'],nb:['Glicose-6-fosfato']},
 {e:'Fosfo-hexose-isomerase',l:['fosfo-hexose-','isomerase'],mg:1,rv:1,g:'1,7',a:MOL.g6p,b:MOL.f6p,na:['Glicose-6-fosfato'],nb:['Frutose-6-fosfato']},
 {e:'Fosfofrutocinase-1 (PFK-1)',l:['fosfofruto-','cinase-1'],en:'ATP',sa:'ADP',mg:1,g:'−14,2',a:(x,y)=>MOL.f6p(x,y,1),b:(x,y)=>MOL.f16(x,y,1),na:['Frutose-6-fosfato'],nb:['Frutose-1,6-','bisfosfato']},
 {e:'Aldolase',l:['aldolase'],rv:1,g:'23,8',a:(x,y)=>MOL.f16(x,y,0,{1:AZ,2:AZ,3:AZ,4:'#2f7a4d',5:'#2f7a4d',6:'#2f7a4d'}),b:()=>tri(938,390,'dhap')+T(1062,402,'+',54,M)+tri(1118,390,'g3p',{},'#2f7a4d'),na:['Frutose-1,6-','bisfosfato'],nd:T(955,590,'Di-hidroxiacetona-',30,M)+T(955,624,'fosfato',30,M)+T(1155,590,'Gliceraldeído-',30,M)+T(1155,624,'3-fosfato',30,M),fim:870},
 {e:'Triose-fosfato-isomerase',l:['triose-fosfato-','isomerase'],rv:1,g:'7,5',a:(x,y)=>tri(x-28,y-10,'dhap'),b:(x,y)=>tri(x-28,y-10,'g3p'),na:['Di-hidroxiacetona-','fosfato'],nb:['Gliceraldeído-','3-fosfato']},
 {e:'Gliceraldeído-3-fosfato-desidrogenase',l:['gliceraldeído-3-fosfato-','desidrogenase'],tl:28,en:'NAD',sa:'NAD',rv:1,g:'6,3',a:(x,y)=>tri(x-28,y-10,'g3p'),b:(x,y)=>tri(x-14,y,'bpg'),na:['Gliceraldeído-','3-fosfato'],nb:['1,3-bisfosfoglicerato']},
 {e:'Fosfoglicerato-cinase',l:['fosfoglicerato-','cinase'],en:'ADP',sa:'ATP',mg:1,rv:1,g:'−18,5',a:(x,y)=>tri(x-14,y,'bpg'),b:(x,y)=>tri(x-14,y,'pg3'),na:['1,3-bisfosfoglicerato'],nb:['3-fosfoglicerato']},
 {e:'Fosfoglicerato-mutase',l:['fosfoglicerato-','mutase'],mg:1,rv:1,g:'4,4',a:(x,y)=>tri(x-14,y,'pg3',{3:['Px']}),b:(x,y)=>tri(x-14,y,'pg2',{2:['Px']}),na:['3-fosfoglicerato'],nb:['2-fosfoglicerato']},
 {e:'Enolase',l:['enolase'],mg:1,sa:'H2O',rv:1,g:'7,5',a:(x,y)=>tri(x-14,y,'pg2',{3:['OHx']}),b:(x,y)=>tri(x-14,y,'pep'),na:['2-fosfoglicerato'],nb:['Fosfoenolpiruvato']},
 {e:'Piruvato-cinase',l:['piruvato-','cinase'],en:'ADP',sa:'ATP',mg:1,k:1,g:'−31,4',a:(x,y)=>tri(x-14,y,'pep',{2:['Px']}),b:(x,y)=>tri(x-14,y,'pir'),na:['Fosfoenolpiruvato'],nb:['Piruvato']}];
const moldura=(w,h)=>`<rect width="${w}" height="${h}" fill="${PAP}"/><rect x="16" y="16" width="${w-32}" height="${h-32}" fill="none" stroke="#7a4f2a" stroke-width="5"/><rect x="28" y="28" width="${w-56}" height="${h-56}" fill="none" stroke="#c49a5a" stroke-width="3"/>`;
const faixa=(cx,t,w)=>`<path d="M${cx-w/2} 34h${w}l-30 38 30 38H${cx-w/2}l30-38z" fill="${R}"/>`+T(cx,89,t,48,'#fff4d6');
function reacao(n){const r=RE[n],Y=400,fim=r.fim||880,s=[];const t='Reação '+n+' · '+r.e,cur=r.en||r.sa,X=215,X2=1070;
 s.push(moldura(1280,720),faixa(640,t,Math.max(620,t.length*21+150)),`<rect x="470" y="272" width="330" height="256" rx="62" fill="#a9cbb0" stroke="#2f5d43" stroke-width="6"/>`);
 s.push(r.a(X,410),r.b(X2,410),nome(X,r.na),r.nd||nome(X2,r.nb));
 if(r.en)s.push(T(515,162,ENT[r.en],38,R),TE[r.en],`<path d="M520 232C520 345 580 ${Y} 640 ${Y}" fill="none" stroke="${VM}" stroke-width="9" stroke-linecap="round"/>`);
 if(r.sa)s.push(T(776,162,SAI[r.sa],38,AZ),TS[r.sa],`<path d="M640 ${Y}C705 ${Y} 776 345 776 262" fill="none" stroke="${VM}" stroke-width="9" stroke-linecap="round"/>`,cab(776,234,-90,VM));
 s.push(ln(400,Y,fim-20,Y,V,11),cab(fim,Y,0,V));if(r.rv)s.push(ln(420,Y+26,fim-20,Y+26,V,7),cab(400,Y+26,180,V,.85));
 const tl=r.tl||(r.l.length>1&&cur?31:36),ion2=r.mg;
 if(cur){const x=r.k?718:ion2?690:635;r.l.forEach((l,i)=>s.push(T(x,(r.l.length>1?466:480)+i*tl*1.02,l,tl,V)));if(ion2)s.push(ion(530,478,'Mg','2+'));if(r.k)s.push(ion(612,478,'K','+'));}
 else{r.l.forEach((l,i)=>s.push(T(635,(r.l.length>1?326:348)+i*tl*1.02,l,tl+2,V)));if(ion2)s.push(ion(635,480,'Mg','2+'));}
 s.push(T(640,652,`ΔG'° = ${r.g} kJ/mol`,42,'#2f5d43'));return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720">${s.join('')}</svg>`;}
const pag=s=>`<!DOCTYPE html><meta charset=utf-8><style>${fontes}body{margin:0;overflow:hidden}svg{display:block}</style>${s}`;
module.exports={bola,grupo,mont,T,ln,cab,faixa,moldura,tri,MOL,pil,sup,sub,PH,M,V,R,AZ,VM,LJ,AM,PR,RE,pag,fs,out};
if(require.main===module){const L=[];for(let n=1;n<=10;n++){const s=reacao(n);L.push(s);fs.writeFileSync(`${out}/r${n}.html`,pag(s));}
 for(let f=0;f<3;f++){const x=L.slice(f*4,f*4+4).map((s,i)=>s.replace('width="1280" height="720"',`width="640" height="360" style="position:absolute;left:${i%2*640}px;top:${(i>>1)*360}px"`));fs.writeFileSync(`${out}/folha${f+1}.html`,pag(x.join('')));}}

const K=require('./reacoes.js'),{T,ln,cab,moldura,tri,MOL,sup,sub,M,V,R,AZ,VM,PR,pag,fs,out}=K;
const VD='#2f7a4d',W=1100,E=225,D=875,s=[];
const t=(x,y,a,z,f,an='middle')=>T(x,y,a,z,f).replace('text-anchor="middle"',`text-anchor="${an}"`);
const mol=(x,y,g,k=.54)=>`<g transform="translate(${x} ${y}) scale(${k})">${g}</g>`;
const cel=(x,y,g,nm,dx=0)=>`<rect x="${x-175}" y="${y}" width="350" height="236" rx="16" fill="#fbf3da" stroke="#7a4f2a" stroke-width="4"/>`+mol(x+dx,y+108,g)+T(x,y+222,nm,30,M);
const num=(x,y,n)=>`<circle cx="${x}" cy="${y}" r="24" fill="${R}" stroke="${PR}" stroke-width="3"/>`+T(x,y+11,n,32,'#fff4d6');
const O='<tspan dy="-.13em">',at=(n)=>(n?'2 ':'1 ');
// seta deitada entre as colunas
const deita=(y,n,L,ent,sai,dir,rv)=>{const a=dir>0?415:685,b=dir>0?685:415;let r=ln(a,y,b-dir*20,y,V,10)+cab(b,y,dir>0?0:180,V);if(rv)r+=ln(a+dir*20,y+22,b-dir*6,y+22,V,6)+cab(a,y+22,dir>0?180:0,V,.75);
 r+=num(550,y-52-(L.length)*32,n);L.forEach((l,i)=>r+=T(550,y-24-(L.length-1-i)*32,l,30,V));let q=y+(rv?62:44);if(ent){r+=T(550,q,ent,29,R);q+=34;}if(sai)r+=T(550,q,sai,29,AZ);return r;};
// seta em pe, texto do lado de dentro
const pe=(x,y1,y2,n,l,ent,sai,rv)=>{const d=x<550?1:-1,an=d>0?'start':'end',m=(y1+y2)/2,tx=x+d*84;let r=ln(x,y1,x,y2-20,V,10)+cab(x,y2,90,V);if(rv)r+=ln(x-d*22,y1+20,x-d*22,y2-8,V,6)+cab(x-d*22,y1,-90,V,.75);
 r+=num(x+d*44,m,n);const k=ent||sai?m-6:m+10;r+=t(tx,k,l,30,V,an);if(ent||sai)r+=t(tx,k+34,(ent?`<tspan fill="${R}">${ent}</tspan>`:'')+(ent&&sai?' · ':'')+(sai?`<tspan fill="${AZ}">${sai}</tspan>`:''),29,M,an);return r;};
const NAD='2 '+sup('NAD','+')+'<tspan dy=".25em"> e 2 </tspan>'+sub('P','i')+O+' entram</tspan>',NADH='2 NADH e 2 '+sup('H','+')+'<tspan dy=".25em"> saem</tspan>',AG='2 '+sub('H','2')+O+'O saem</tspan>';
const zona=(y,h,f,a)=>`<rect x="40" y="${y}" width="${W-80}" height="${h}" rx="18" fill="${f}" opacity=".5"/>`+t(66,y+42,a,36,M,'start');
const y=[180,486,812,1262,1568,1894];
const OP=+process.argv[4]||2,TY=[0,84,314,234][OP],H=2190+TY,BRE='#7a4f2a';
s.push(moldura(W,H),K.faixa(W/2,'Glicólise: as 10 reações',720),zona(120,944+TY,'#e9c98a','Fase preparatória: gasta 2 ATP'));
s.push(cel(E,180,MOL.glic(0,2).split(VM).join(M),'Glicose'),cel(D,180,MOL.g6p(0,2),'Glicose-6-fosfato'),cel(D,486,MOL.f6p(0,2),'Frutose-6-fosfato'));
s.push(deita(300,1,['Hexocinase'],'ATP entra','ADP sai',1),pe(D,416,486,2,'Fosfo-hexose-isomerase',0,0,1));
const F16=()=>MOL.f16(0,2,0,{1:AZ,2:AZ,3:AZ,4:VD,5:VD,6:VD}),y5=812+TY;
const desce=(x,a,b,d)=>ln(x,a,x,b-20,V,10)+cab(x,b,90,V)+ln(x+d*24,b-8,x+d*24,a+24,V,6)+cab(x+d*24,a+4,-90,V,.75);
const trio=()=>s.push(cel(E,y5,tri(0,-20,'dhap'),'Di-hidroxiacetona-fosfato',-20),cel(D,y5,tri(0,-20,'g3p',{},VD),'Gliceraldeído-3-fosfato',-20),deita(y5+140,5,['Triose-fosfato-','isomerase'],0,0,1,1));
if(OP!==2)s.push(cel(E,486,F16(),'Frutose-1,6-bisfosfato'),deita(606,3,['Fosfofrutocinase-1'],'ATP entra','ADP sai',-1));
const rot=(a,b)=>t(E+36,(a+b)/2+10,'carbonos 1, 2 e 3',29,AZ,'start')+t(D-36,(a+b)/2+10,'carbonos 4, 5 e 6',29,VD,'end');
if(OP===1){const b=778;s.push(desce(E,722,b,-1),'<rect x="50" y="'+b+'" width="1000" height="56" rx="14" fill="'+V+'"/>',num(302,b+28,4),t(340,b+39,'Aldolase: parte a frutose em duas trioses',34,'#fff4d6','start'),desce(E,b+56,y5,-1),desce(D,b+56,y5,1),rot(b+56,y5));trio();}
if(OP===2){const c=752,f=c+236,g=f+44;s.push(ln(690,604,550,604,V,10),ln(550,604,550,c-20,V,10),cab(550,c,90,V),num(550,604,3),t(512,586,'Fosfofrutocinase-1',30,V,'end'),t(512,622,'ATP entra',29,R,'end'),t(512,656,'ADP sai',29,AZ,'end'));
 s.push('<rect x="395" y="'+c+'" width="310" height="236" rx="16" fill="#fbf3da" stroke="'+BRE+'" stroke-width="4"/>',mol(550,c+108,F16()),T(550,c+222,'Frutose-1,6-bisfosfato',30,M));
 s.push(ln(550,f,550,g,V,10),ln(E,g,D,g,V,10),ln(E,g,E,y5-20,V,10),cab(E,y5,90,V),ln(D,g,D,y5-20,V,10),cab(D,y5,90,V),ln(586,g-8,586,f+22,V,6),cab(586,f+4,-90,V,.75),num(550,g,4),T(550,g+58,'Aldolase',30,V),t(E+36,g+42,'carbonos 1, 2 e 3',29,AZ,'start'),t(D-36,g+42,'carbonos 4, 5 e 6',29,VD,'end'));trio();}
if(OP===3){const b=778,h=206,L=[],xs=[E-88,E,E+88,D-88,D,D+88],Y=130,k=.56;s.push(desce(E,722,b,-1),'<rect x="50" y="'+b+'" width="1000" height="'+h+'" rx="16" fill="#fbf3da" stroke="'+BRE+'" stroke-width="4"/><path d="M52 '+(b+50)+'v-32a16 16 0 0 1 16-16h964a16 16 0 0 1 16 16v32z" fill="'+V+'"/>',num(302,b+26,4),t(340,b+37,'Aldolase: corta entre os carbonos 3 e 4',33,'#fff4d6','start'));
 const gs=['P','=O','OH','OH','OH','P'],q=xs.map(x=>x/k);let a='';for(const [u,v] of [[0,1],[1,2],[3,4],[4,5]])a+=ln(q[u],0,q[v],0,'#5a3d24',9);a+='<path d="M'+(q[2]+30)+' 0H'+(q[3]-30)+'" stroke="#5a3d24" stroke-width="7" stroke-dasharray="4 22" stroke-linecap="round"/>';
 gs.forEach((z,n)=>{const g=K.grupo(q[n],0,0,1,z);a+=g[0]+K.bola(q[n],0,n+1,n<3?AZ:VD)+g[1];});
 s.push('<g transform="translate(0 '+(b+108)+') scale('+k+')">'+a+'</g>','<path d="M550 '+(b+66)+'v124" stroke="'+VM+'" stroke-width="7" stroke-dasharray="14 12" stroke-linecap="round"/>',t(534,b+176,'corte',29,VM,'end'));
 s.push(desce(E,b+h,y5,-1),desce(D,b+h,y5,1),rot(b+h,y5));trio();}
s.push('<g transform="translate(0 '+TY+')">',zona(1080,1066,'#a9cbb0','Fase de pagamento: cada reação acontece 2 vezes'));
s.push(cel(D,y[3],tri(0,0,'bpg',{1:['=O','P']}),'2 (1,3-bisfosfoglicerato)'),cel(E,y[3],tri(0,0,'pg3'),'2 (3-fosfoglicerato)'),cel(E,y[4],tri(0,0,'pg2'),'2 (2-fosfoglicerato)'),cel(D,y[4],tri(0,0,'pep'),'2 fosfoenolpiruvato'),cel(D,y[5],tri(0,0,'pir'),'2 piruvatos'));
s.push(ln(D,1048,D,1242,V,10),cab(D,1262,90,V),ln(D+22,1080,D+22,1254,V,6),cab(D+22,1050,-90,V,.75));
 
s.push(deita(1386,7,['Fosfoglicerato-','cinase'],'2 ADP entram','2 ATP saem',-1,1),pe(E,1498,1568,8,'Fosfoglicerato-mutase',0,0,1),deita(1690,9,['Enolase'],0,AG,1,1),pe(D,1804,1894,10,'Piruvato-cinase','2 ADP entram','2 ATP saem'));

s.push('<!--6-->');
s.push(`<rect x="66" y="1946" width="560" height="176" rx="16" fill="${R}" stroke="${PR}" stroke-width="4"/>`+T(346,1994,'Saldo de uma glicose',38,'#ffe9a8')+T(346,2046,'2 piruvatos · 2 NADH',36,'#fff4d6')+T(346,2094,'2 ATP (forma 4 e gasta 2)',36,'#fff4d6'));
s.push('</g>');let z=s.join('');z=z.replace('<!--6-->',num(D-44,1190,6)+t(D-84,1172,'Gliceraldeído-3-fosfato-desidrogenase',30,V,'end')+t(D-84,1208,NAD,29,R,'end')+t(D-84,1244,NADH,29,AZ,'end'));
fs.writeFileSync(out+'/g'+OP+'.html',pag(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">${z}</svg>`));

console.log(OP,H);
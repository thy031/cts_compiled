const SC=[];
/* ---------- helpers ---------- */
const mkB=(ox,oy,S,W,H)=>({ox,oy,S,W,H,X:x=>ox+x*S,Y:y=>oy+(H-y)*S});
function grid(B){let s=rect(B.ox-16,B.oy-16,B.W*B.S+32,B.H*B.S+32,18,'#fff',`stroke="${MB}" stroke-width="3" filter="url(#sh)"`);
  for(let i=0;i<=B.W;i++)s+=`<line x1="${B.X(i)}" y1="${B.oy}" x2="${B.X(i)}" y2="${B.oy+B.H*B.S}" stroke="#E3ECFA" stroke-width="2"/>`;
  for(let j=0;j<=B.H;j++)s+=`<line x1="${B.ox}" y1="${B.Y(j)}" x2="${B.ox+B.W*B.S}" y2="${B.Y(j)}" stroke="#E3ECFA" stroke-width="2"/>`;return s}
const poly=(B,p,col,w=8,ex='')=>`<polyline points="${p.map(q=>f1(B.X(q[0]))+','+f1(B.Y(q[1]))).join(' ')}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${ex}/>`;
const plen=p=>{let d=0;for(let i=1;i<p.length;i++)d+=man(p[i-1],p[i]);return d};
function along(p,d){for(let i=1;i<p.length;i++){const L=man(p[i-1],p[i]);if(d<=L){const k=L?d/L:0;return[lerp(p[i-1][0],p[i][0],k),lerp(p[i-1][1],p[i][1],k)]}d-=L}return p[p.length-1]}
function clk(B,p,sc=1){const x=B.X(p[0]),y=B.Y(p[1]);return `<path d="${starP(x,y,28*sc)}" fill="${YEL}" stroke="${NAVY}" stroke-width="4" stroke-linejoin="round"/>`+T('CLK',x,y-(38*sc),20,NAVY,{w:700,a:'middle',f:'P'})}
const sinkD=(B,n,p,col,lit,r=20)=>circ(B.X(p[0]),B.Y(p[1]),r,col,`stroke="${lit?YEL:'#fff'}" stroke-width="${lit?8:4}"`)+T(n,B.X(p[0]),B.Y(p[1])+7,20,'#fff',{w:700,a:'middle',f:'P'});
const route2=n=>[CLKP,[SK2[n][0],CLKP[1]],SK2[n]];
const lbl=(txt,x,y,fill=YELBG,col=NAVY,w=70)=>rect(x-w/2,y-18,w,36,18,fill,`stroke="${YEL}" stroke-width="3"`)+T(txt,x,y+7,20,col,{w:700,a:'middle'});
const dot=(B,p)=>circ(B.X(p[0]),B.Y(p[1]),11,YEL,`stroke="${NAVY}" stroke-width="3"`);
const LP=(n,x,y)=>lbl(n,x,y,'#fff',NAVY,60);
const rightCard=(x,y,w,h,ttl)=>card(x,y,w,h,'#fff',22)+rect(x,y,w,10,5,YEL)+(ttl?T(ttl,x+34,y+58,34,NAVY,{w:700,f:'P'}):'');

/* ---------- 0 title ---------- */
SC[0]=(t,l)=>{let s='';
  s+=FU(l,.1,rect(100,180,560,50,25,BLUE)+T('Clock Tree Synthesis · Overview',380,214,24,'#fff',{w:700,a:'middle',f:'P'}));
  s+=FU(l,.3,T('Clock trees:',100,380,110,NAVY,{w:700,f:'P'}))+FU(l,.6,T('the big picture',100,510,92,BLUE,{w:700,f:'P'})+rect(104,534,600,12,6,YEL));
  s+=FU(l,1.2,note('One clock. Many flip-flops. All at the same moment.',100,620,760,34));
  s+=FU(l,1.6,pill('watch → quiz → dive into each lesson',100,790,540,NAVY,'#fff',24));
  const B=mkB(1020,260,66,11,7);s+=FU(l,.5,grid(B));
  const t0=(l%5);Object.keys(SK2).forEach(n=>{const r=LAT2[n]/1.4;s+=poly(B,route2(n),SKC[n],6,'opacity=".35"')});
  s+=FU(l,.7,clk(B,CLKP,.9));
  Object.keys(SK2).forEach(n=>{const lit=t0>LAT2[n]/1.4+.2&&l>1;const d=Math.min(LAT2[n],Math.max(0,t0*1.4));if(l>1&&d<LAT2[n]&&t0>0)s+=dot(B,along(route2(n),d));s+=FU(l,.9,sinkD(B,n,SK2[n],SKC[n],lit,17))});
  return s};

/* ---------- 1 the problem ---------- */
SC[1]=(t,l)=>{let s='';const B=mkB(110,230,62,12,8);
  s+=grid(B);Object.keys(SK2).forEach(n=>s+=poly(B,route2(n),SKC[n],7,'opacity=".3"'));
  s+=clk(B,CLKP);const v=1.3,L0=5;
  Object.keys(SK2).forEach(n=>{const d=Math.max(0,(l-L0)*v),len=LAT2[n],lit=l>L0&&d>=len;
    if(l>L0&&d<len)s+=dot(B,along(route2(n),d));s+=sinkD(B,n,SK2[n],SKC[n],lit)});
  s+=FU(l,1,rightCard(960,190,880,200,'One source'))+FU(l,1,TW('Every flip-flop needs the clock edge: the CLK source drives all six sinks A–F.',994,330,810,28,GREY));
  s+=FU(l,5,rightCard(960,420,880,160,'Same moment?'))+FU(l,5,TW('Ideal: every sink fires together, like runners leaving the blocks.',994,520,810,28,GREY));
  s+=FU(l,13,rightCard(960,610,880,200,'Wires differ'))+FU(l,13,TW('F is one step away, C is six. Early at F, late at C: the clock does not reach everyone together.',994,710,810,28,GREY));
  if(l>14){s+=FU(l,14.2,lbl('early',B.X(6)+60,B.Y(3)+52,'#E6F7EC','#12A150',80)+lbl('late',B.X(1)+10,B.Y(5)-48,'#FDECEA','#D6453D',70))}
  return s};

/* ---------- 2 latency & skew ---------- */
SC[2]=(t,l)=>{let s='';
  s+=FU(l,.3,card(80,170,860,190,'#fff',22)+rect(80,170,12,190,6,BLUE)+T('Latency',120,226,38,NAVY,{w:700,f:'P'})+TW('Time for the clock to reach ONE sink.',120,274,780,28,GREY)+T('A: 3 + 1.5 = 4.5',120,336,30,BLUE,{w:700,f:'M'}));
  s+=FU(l,7,card(80,390,860,230,'#fff',22)+rect(80,390,12,230,6,YEL)+T('Skew',120,446,38,NAVY,{w:700,f:'P'})+TW('Gap between the LATEST and the EARLIEST arrival.',120,494,780,28,GREY)+T('skew = max − min',120,560,34,NAVY,{w:700,f:'M'})+T('= 6 − 1 = 5',120,600,34,'#B88700',{w:700,f:'M'}));
  s+=FU(l,13,card(80,650,860,150,YELBG,22,`stroke="${YEL}" stroke-width="4"`)+T('Goal',120,708,36,NAVY,{w:700,f:'P'})+T('skew → 0',120,766,48,'#B88700',{w:700,f:'P'}));
  const order=['F','E','D','A','B','C'],X0=1090,SC_=100;
  s+=card(990,190,850,620,'#fff',22)+T('Arrival time of each sink',1030,250,28,NAVY,{w:700,f:'P'});
  order.forEach((n,i)=>{const y=290+i*80,v=LAT2[n],k=eo((l-1-i*.45)/.9);
    s+=T(n,1040,y+36,28,SKC[n],{w:700,f:'P',a:'middle'})+rect(X0,y+8,SC_*v*k,44,10,SKC[n]);
    if(k>.95)s+=T(String(v),X0+SC_*v+12,y+40,26,NAVY,{w:700,f:'M'})});
  if(l>9)s+=FU(l,9,lbl('MAX 6',X0+600+120,290+5*80+30,'#FDECEA','#D6453D',110)+lbl('MIN 1',X0+100+120,290+30,'#E6F7EC','#12A150',110));
  if(l>11){const y=770;s+=FU(l,11,`<line x1="${X0+100}" y1="${y}" x2="${X0+600}" y2="${y}" stroke="${NAVY}" stroke-width="5"/><line x1="${X0+100}" y1="${y-12}" x2="${X0+100}" y2="${y+12}" stroke="${NAVY}" stroke-width="5"/><line x1="${X0+600}" y1="${y-12}" x2="${X0+600}" y2="${y+12}" stroke="${NAVY}" stroke-width="5"/>`+T('skew = 5',X0+350,y-16,28,NAVY,{w:700,f:'P',a:'middle'}))}
  return s};

/* ---------- 3 road map ---------- */
SC[3]=(t,l)=>{let s='';
  const L=[['2','Measure','latency & skew with Manhattan distance'],['3','Share a hub','one trunk, then branches'],['4','H-tree','split left/right, up/down, repeat'],['5','Means & medians','how to group the sinks'],['6','Zero-skew merge','slide the junction to balance'],['7','Branch points','where does the clock split?']];
  L.forEach(([n,a,b],i)=>{const x=80+(i%3)*590,y=210+Math.floor(i/3)*300,k=l>.4+i*.7;
    s+=FU(l,.4+i*.7,card(x,y,550,260,'#fff',24)+rect(x,y,550,10,5,YEL)+circ(x+70,y+90,44,BLUE)+T(n,x+70,y+106,46,'#fff',{w:700,f:'P',a:'middle'})+T('Lesson',x+140,y+78,22,GREY,{w:700})+T(a,x+140,y+118,38,NAVY,{w:700,f:'P'})+TW(b,x+40,y+190,470,26,GREY))});
  s+=FU(l,6,note('Intro → mini quiz → full lesson, one step at a time.',80,780,1000,30));
  return s};

/* ---------- 4 lesson 2 ---------- */
SC[4]=(t,l)=>{let s='';const B=mkB(110,230,62,12,8);s+=grid(B);
  Object.keys(SK2).forEach((n,i)=>{const k=eo((l-.6-i*.35)/1);const p=route2(n);const d=LAT2[n]*k;const pts=[p[0]];let acc=0;
    const full=plen(p);const cut=[p[0]];for(let j=1;j<p.length;j++){const L=man(p[j-1],p[j]);if(acc+L<=d){cut.push(p[j]);acc+=L}else{const q=(d-acc)/L;cut.push([lerp(p[j-1][0],p[j][0],q),lerp(p[j-1][1],p[j][1],q)]);break}}
    s+=poly(B,cut,SKC[n],7)});
  s+=clk(B,CLKP);Object.keys(SK2).forEach((n,i)=>{s+=sinkD(B,n,SK2[n],SKC[n],false);if(l>1.6+i*.35)s+=FU(l,1.6+i*.35,LP(String(LAT2[n]),B.X(SK2[n][0])+(n==='F'?44:0),B.Y(SK2[n][1])-38))});
  s+=FU(l,2,rightCard(960,190,880,230,'Manhattan distance'))+FU(l,2,T('|Δx| + |Δy|',994,340,56,BLUE,{w:700,f:'M'})+TW('Wires run along the grid, so a diagonal shortcut does not exist.',994,390,810,26,GREY));
  s+=FU(l,8,rightCard(960,450,880,360,'Latency of every sink'));
  const order=['F','E','D','A','B','C'];order.forEach((n,i)=>{const y=520+i*47,v=LAT2[n];s+=FU(l,8.5+i*.3,T(n,1000,y+26,24,SKC[n],{w:700,f:'P'})+rect(1050,y+4,52*v,30,8,SKC[n])+T(String(v),1050+52*v+10,y+28,22,NAVY,{w:700,f:'M'}))});
  if(l>13)s+=FU(l,13,lbl('skew = 6 − 1 = 5',1640,520,YELBG,NAVY,260));
  return s};

/* ---------- 5 lesson 3 ---------- */
const hubPts=(h)=>({A:[[6,4],[3,4],[3,h],[3,1],[1,1]],C:[[6,4],[3,4],[3,h],[3,5],[1,5]]});
SC[5]=(t,l)=>{let s='';const B=mkB(110,230,62,12,8);s+=grid(B);
  const h=l<12?4:(l<15?lerp(4,3,ez((l-12)/3)):3);const H=hubPts(h);
  const dir={B:[[6,4],[6,1],[8,1]],D:[[6,4],[6,5],[8,5]],E:[[6,4],[6,3],[5,3]],F:[[6,4],[6,3]]};
  Object.keys(dir).forEach(n=>s+=poly(B,dir[n],SKC[n],6,'opacity=".5"'));
  s+=poly(B,[[6,4],[3,4],[3,h]],NAVY,10)+poly(B,H.A.slice(2),SKC.A,7)+poly(B,H.C.slice(2),SKC.C,7);
  if(l>3&&l<9){const eu=`<line x1="${B.X(6)}" y1="${B.Y(4)}" x2="${B.X(1)}" y2="${B.Y(1)}" stroke="#D6453D" stroke-width="5" stroke-dasharray="10 8"/>`;s+=FU(l,5,eu+lbl('5.8 ✗',B.X(3.5),B.Y(2.4)+0,'#FDECEA','#D6453D',90))}
  s+=circ(B.X(3),B.Y(h),17,YEL,`stroke="${NAVY}" stroke-width="4"`)+T('HUB',B.X(3)+8,B.Y(h)-26,18,NAVY,{w:700,f:'P'});
  s+=clk(B,CLKP,.9);Object.keys(SK3).forEach(n=>s+=sinkD(B,n,SK3[n],SKC[n],false));
  s+=FU(l,1.5,rightCard(960,190,880,200,'Path to A'));
  const a2=h===4?'3 + 5 = 8':(l>15?'4 + 4 = 8':'…'),c2=h===4?'3 + 3 = 6':'4 + 4 = 8';
  s+=FU(l,1.5,T('CLK → hub → A',994,330,30,GREY)+T(l<12?'3 + 5 = 8':'4 + 4 = 8',1300,332,46,BLUE,{w:700,f:'M'}));
  s+=FU(l,5,rightCard(960,420,880,200,'C goes the other way'))+FU(l,5,T('CLK → hub → C',994,550,30,GREY)+T(l<12?'3 + 3 = 6':'4 + 4 = 8',1300,552,46,'#16A34A',{w:700,f:'M'}));
  s+=FU(l,10,rightCard(960,650,880,160,''))+FU(l,10,T('|A − C|',994,730,40,NAVY,{w:700,f:'P'})+T(l<12?'= 2':'= 0',1180,730,44,l<12?'#D6453D':'#12A150',{w:700,f:'M'})+T(l<12?'slide the hub down ↓':'balanced!',1300,730,30,GREY,{w:700}));
  return s};

/* ---------- 6 lesson 4 H-tree ---------- */
SC[6]=(t,l)=>{let s='';const B=mkB(110,230,62,12,8);s+=grid(B);
  const SKH={A:[3,2],B:[9,2],C:[3,6],D:[9,6]};
  const P={A:[[6,4],[3,4],[3,2]],B:[[6,4],[9,4],[9,2]],C:[[6,4],[3,4],[3,6]],D:[[6,4],[9,4],[9,6]]};
  const show=eo((l-.6)/2);
  s+=poly(B,[[3,4],[9,4]],NAVY,10)+poly(B,[[3,2],[3,6]],NAVY,10)+poly(B,[[9,2],[9,6]],NAVY,10);
  s+=circ(B.X(3),B.Y(4),9,NAVY)+circ(B.X(9),B.Y(4),9,NAVY);
  const moved=l>11;
  if(moved)s+=poly(B,[[9,6],[10,6],[10,7]],'#D6453D',8,'stroke-dasharray="1 0"');
  const v=1.0,L0=3.5;Object.keys(P).forEach(n=>{const len=n==='D'&&moved?7:5,pts=n==='D'&&moved?[[6,4],[9,4],[9,6],[10,6],[10,7]]:P[n];const d=n==='D'&&moved?Math.max(0,(l-11.6)*1.5):Math.max(0,(l-L0)*v);const lit=d>=len&&(n!=='D'||!moved||l>11.6);
    if(d>0&&d<len)s+=dot(B,along(pts,d))});
  s+=clk(B,CLKP,.9);
  Object.keys(SKH).forEach(n=>{const p=n==='D'&&moved?[10,7]:SKH[n];const lat=n==='D'&&moved?7:5;const lit=(l-L0)*v>=5&&(n!=='D'||!moved||(l-11.6)*1.5>=7);s+=sinkD(B,n,p,SKC[n],lit)+((l-L0)*v>=5||moved?T(String(lat),B.X(p[0])+(n==='A'||n==='C'?-44:44),B.Y(p[1])+8,24,n==='D'&&moved?'#D6453D':NAVY,{w:700,f:'M',a:'middle'}):'')});
  s+=FU(l,1.5,rightCard(960,190,880,250,'Same leg, every time'))+FU(l,1.5,T('3 across + 2 up = 5',994,350,46,BLUE,{w:700,f:'M'})+TW('Split left/right, then up/down. The four paths are mirror images.',994,396,810,26,GREY));
  s+=FU(l,7.5,rightCard(960,470,880,170,''))+FU(l,7.5,T('skew = 5 − 5 = 0',994,570,48,'#12A150',{w:700,f:'M'}));
  s+=FU(l,11,rightCard(960,670,880,150,''))+FU(l,11,T('Move D to (10, 7):',994,750,32,NAVY,{w:700,f:'P'})+T('latency 7, skew 2',1380,750,34,'#D6453D',{w:700,f:'M'}));
  return s};

/* ---------- 7 lesson 5 MMM ---------- */
SC[7]=(t,l)=>{let s='';const B=mkB(110,240,42,18,10);s+=grid(B);
  const S={A:[2,6],B:[4,2],C:[10,3],D:[16,9]};const G=n=>(n==='A'||n==='B')?0:1;
  if(l>3.5)s+=FU(l,3.5,rect(B.X(0),B.Y(10),B.X(7)-B.X(0),B.H*B.S,0,'#EAF2FF','opacity=".7"')+rect(B.X(7),B.Y(10),B.X(18)-B.X(7),B.H*B.S,0,'#FFF6D6','opacity=".7"')+`<line x1="${B.X(7)}" y1="${B.Y(0)}" x2="${B.X(7)}" y2="${B.Y(10)}" stroke="${NAVY}" stroke-width="5" stroke-dasharray="12 8"/>`+lbl('median cut: x = 7',B.X(7),B.Y(10)+10,'#fff',NAVY,210));
  const ML=[3,4],MR=[13,6],R=[8,5];
  if(l>9){const k=eo((l-9)/1.2);s+=poly(B,[R,[R[0],ML[1]],ML].map((p,i)=>p),BLUE,7)+poly(B,[R,[R[0],MR[1]],MR],BLUE,7)}
  if(l>11.5){s+=poly(B,[ML,[ML[0],S.A[1]],S.A],BLUE2,6)+poly(B,[ML,[ML[0],S.B[1]],S.B],BLUE2,6)+poly(B,[MR,[MR[0],S.C[1]],S.C],BLUE2,6)+poly(B,[MR,[MR[0],S.D[1]],S.D],BLUE2,6)}
  Object.keys(S).forEach((n,i)=>{s+=FU(l,.5+i*.3,circ(B.X(S[n][0]),B.Y(S[n][1]),18,n==='A'||n==='B'?BLUE:'#E0A800',`stroke="#fff" stroke-width="4"`)+T(n,B.X(S[n][0]),B.Y(S[n][1])+7,18,'#fff',{w:700,a:'middle',f:'P'}))});
  if(l>7){s+=FU(l,7,`<g>`+[[ML,'mean L'],[MR,'mean R']].map(([p,tx])=>`<polygon points="${B.X(p[0])},${B.Y(p[1])-17} ${B.X(p[0])+17},${B.Y(p[1])} ${B.X(p[0])},${B.Y(p[1])+17} ${B.X(p[0])-17},${B.Y(p[1])}" fill="#fff" stroke="${NAVY}" stroke-width="4"/>`).join('')+`</g>`)}
  if(l>8.5)s+=FU(l,8.5,`<polygon points="${B.X(8)},${B.Y(5)-22} ${B.X(8)+22},${B.Y(5)} ${B.X(8)},${B.Y(5)+22} ${B.X(8)-22},${B.Y(5)}" fill="${YEL}" stroke="${NAVY}" stroke-width="4"/>`+T('root',B.X(8)+34,B.Y(5)-30,20,NAVY,{w:700,f:'P',a:'middle'}));
  s+=FU(l,2,rightCard(960,190,880,200,'1 · Median'))+FU(l,2,TW('Sort by x and cut in the middle: two equal groups, who goes together.',994,330,810,28,GREY));
  s+=FU(l,7,rightCard(960,420,880,200,'2 · Mean'))+FU(l,7,TW('Average x and y of each group: the branch point sits at the group centre.',994,560,810,28,GREY));
  s+=FU(l,12,rightCard(960,650,880,160,'3 · Repeat'))+FU(l,12,T('inside each group, until one sink is left',994,760,30,GREY));
  return s};

/* ---------- 8 lesson 6 zero-skew merge ---------- */
SC[8]=(t,l)=>{let s='';const x0=190,x1=910,u=90,y=330;
  const sv=l<5?4:(l<9?lerp(4,2,ez((l-5)/4)):2);const jx=x0+sv*u;
  s+=card(110,190,900,330,'#fff',24);
  s+=`<line x1="${x0}" y1="${y}" x2="${x1}" y2="${y}" stroke="${MB}" stroke-width="10" stroke-linecap="round"/><line x1="${x0}" y1="${y}" x2="${jx}" y2="${y}" stroke="${BLUE}" stroke-width="10" stroke-linecap="round"/><line x1="${jx}" y1="${y}" x2="${x1}" y2="${y}" stroke="#E0A800" stroke-width="10" stroke-linecap="round"/>`;
  s+=rect(x0-70,y-60,140,50,12,LB,`stroke="${BLUE}" stroke-width="3"`)+T('A  delay 4',x0,y-26,22,NAVY,{w:700,a:'middle'})+rect(x1-70,y-60,140,50,12,YELBG,`stroke="${YEL}" stroke-width="3"`)+T('B  delay 0',x1,y-26,22,NAVY,{w:700,a:'middle'});
  s+=circ(x0,y,16,BLUE,'stroke="#fff" stroke-width="4"')+circ(x1,y,16,'#E0A800','stroke="#fff" stroke-width="4"');
  s+=circ(jx,y,20,YEL,`stroke="${NAVY}" stroke-width="5"`)+T('junction',jx,y+54,22,NAVY,{w:700,a:'middle',f:'P'});
  s+=T('route length 8',(x0+x1)/2,y+100,26,GREY,{w:700,a:'middle'});
  const aA=sv+4,aB=8-sv;
  s+=T('arrival at A = '+f1(sv)+' + 4 = '+f1(aA),130,470,28,BLUE,{w:700,f:'M'})+T('',0,0,1,NAVY)+T('B = '+f1(8-sv)+' + 0 = '+f1(aB),700,470,28,'#B88700',{w:700,f:'M',a:'start'}).replace('x="700"','x="590"');
  // bars
  s+=card(110,550,900,260,'#fff',24)+T('arrival bars',140,600,26,NAVY,{w:700,f:'P'});
  const bw=70;s+=rect(160,640,bw*aA,48,10,BLUE)+T('A  '+f1(aA),160+bw*aA+12,676,26,NAVY,{w:700,f:'M'})+rect(160,720,bw*aB,48,10,'#E0A800')+T('B  '+f1(aB),160+bw*aB+12,756,26,NAVY,{w:700,f:'M'});
  s+=l>10?FU(l,10,lbl('skew 0 ✓',840,610,'#E6F7EC','#12A150',140)):(l>2?lbl('skew '+f1(Math.abs(aA-aB)),840,610,aA===aB?'#E6F7EC':'#FDECEA',aA===aB?'#12A150':'#D6453D',140):'');
  s+=FU(l,2,rightCard(1050,190,790,280,'Slower side? Move toward it'))+FU(l,2,TW('A has 4 extra delay inside. Slide the junction towards A until both arrivals are equal.',1084,320,720,28,GREY));
  s+=FU(l,9,rightCard(1050,500,790,310,'The formula'))+FU(l,9,T('s = (L + dB − dA) / 2',1084,640,36,NAVY,{w:700,f:'M'})+T('= (8 + 0 − 4) / 2 = 2',1084,696,36,BLUE,{w:700,f:'M'})+TW('s is the distance from A. Both arrive at 6.',1084,756,720,28,GREY));
  return s};

/* ---------- 9 lesson 7 branch points ---------- */
SC[9]=(t,l)=>{let s='';const B=mkB(130,250,70,10,7);s+=grid(B);
  const N={S:[1,3.5],C:[3.5,3.5],J:[6,3.5],A:[8.5,5.5],B:[8.5,1.5]};
  const E=[['S','C'],['C','J'],['J','A'],['J','B']];
  E.forEach(([a,b],i)=>{const m=a==='J'?[N[b][0]===N.J[0]?N[b]:[N.J[0],N[b][1]]]:[];const P=a==='J'?[N.J,[N.J[0]+1.2,N[b][1]===5.5?3.5:3.5],[N.J[0]+1.2,N[b][1]],N[b]]:[N[a],N[b]];s+=FU(l,.5+i*.4,poly(B,P,BLUE,8))});
  const deg={S:1,C:2,J:3,A:1,B:1};
  Object.keys(N).forEach((n,i)=>{const p=N[n],hot=n==='J'&&l>9;s+=FU(l,.8+i*.3,circ(B.X(p[0]),B.Y(p[1]),22,hot?YEL:(n==='S'?NAVY:BLUE),`stroke="${hot?NAVY:'#fff'}" stroke-width="5"`)+T(n,B.X(p[0]),B.Y(p[1])+7,20,hot?NAVY:'#fff',{w:700,a:'middle',f:'P'}));
    if(l>4+i*.8)s+=FU(l,4+i*.8,lbl('degree '+deg[n],B.X(p[0]),B.Y(p[1])-46,deg[n]>=3?'#FDECEA':'#fff',deg[n]>=3?'#D6453D':NAVY,130))});
  if(l>9.5)s+=FU(l,9.5,T('split here',B.X(6),B.Y(3.5)+66,26,'#D6453D',{w:700,a:'middle',f:'P'}));
  s+=FU(l,2,rightCard(960,190,880,300,'Count the connections'))+FU(l,2,[['1','leaf: the clock ends'],['2','bend: passes through'],['≥ 3','branch: the clock splits']].map(([a,b],i)=>T(a,1000,300+i*62,34,i===2?'#D6453D':BLUE,{w:700,f:'M'})+T(b,1110,300+i*62,28,NAVY)).join(''));
  s+=FU(l,11,rightCard(960,520,880,290,'Check the total'))+FU(l,11,T('1 + 2 + 3 + 1 + 1 = 8',994,640,40,NAVY,{w:700,f:'M'})+T('2 × 4 edges = 8',994,700,40,'#12A150',{w:700,f:'M'})+TW('Every edge has two ends.',994,754,810,26,GREY));
  return s};

/* ---------- 10 where next ---------- */
SC[10]=(t,l)=>{let s='';
  const L=[['2','Measure latency'],['3','Share a hub'],['4','H-tree'],['5','Means & medians'],['6','Zero-skew merge'],['7','Branch points']];
  L.forEach(([n,a],i)=>{const x=80+(i%3)*590,y=200+Math.floor(i/3)*210;s+=FU(l,.4+i*.35,card(x,y,550,180,'#fff',22)+rect(x,y,550,10,5,YEL)+check(x+50,y+78,'#12A150',24)+T('Lesson '+n,x+92,y+70,22,GREY,{w:700})+T(a,x+92,y+112,28,NAVY,{w:700,f:'P'})+T('quiz done ✓',x+92,y+150,22,'#12A150',{w:700}))});
  s+=FU(l,3,note('Pick any lesson to dive deeper: each one has its own lab and quiz.',80,660,1200,32));
  s+=FU(l,5,pill('your turn → choose a lesson below the video',80,790,680,NAVY,'#fff',26));
  return s};

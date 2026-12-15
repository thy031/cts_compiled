/* Six mini quizzes (one per lesson intro). `at` = video second where the video pauses. */
const OCOL2=SKC;
/* ---- Lab 1 · Lesson 2: find max and min latency ---- */
const LAB1={at:87.4,title:'Max & min',intro:'Lesson 2 quiz: drag the MAX flag onto the latest sink and the MIN flag onto the earliest. Then read off the skew.',
 hint:'Latency = |Δx| + |Δy| from CLK (6, 4). The tallest bar is the latest, the shortest is the earliest.',
 build(kit){
  const names=['A','B','C','D','E','F'],bx=i=>110+i*105,base=400,u=50;const cols=[];
  names.forEach((n,i)=>{const v=LAT2[n];kit.h('rect',{x:bx(i)-34,y:base-v*u,width:68,height:v*u,rx:10,fill:SKC[n]});kit.text(bx(i),base+34,n,{size:24,w:700,a:'middle',fill:SKC[n]});kit.text(bx(i),base-v*u-12,String(v),{size:20,w:700,a:'middle'});cols.push({x:bx(i)-52,y:60,w:104,h:380,n})});
  kit.text(30,base+4,'0',{size:14,fill:'#5B6F9C'});kit.h('line',{x1:60,y1:base,x2:740,y2:base,stroke:'#0A2A66','stroke-width':3});
  kit.text(780,56,'Flags',{size:18,fill:'#5B6F9C'});
  const st={max:null,min:null};const res=kit.text(780,330,'',{size:26,w:700});
  function fin(){if(st.max&&st.min){res.textContent='skew = 6 − 1 = 5';kit.say('Skew = max − min = 6 − 1 = 5. The clock is 5 units apart between C and F.','ok');kit.done()}}
  [['MAX','max','#D6453D','C'],['MIN','min','#12A150','F']].forEach(([lab,key,col,right],i)=>{const g=kit.chip(lab,110,{fill:col,color:'#fff',stroke:'#0A2A66',h:48,size:22});
   kit.drag(g,{x:820,y:110+i*80,onDrop(x,y){const c=kit.hit(x+55,y,cols);if(!c){return false}
     if(c.n!==right){const v=LAT2[c.n];kit.say(`${c.n} has latency ${v}. ${key==='max'?'Look for the tallest bar: it arrives last.':'Look for the shortest bar: it arrives first.'}`,'bad');return false}
     st[key]=1;kit.lock(g,true);kit.say(`${lab} on ${right}: latency ${LAT2[right]}.`,'ok');fin();return{snap:[bx(names.indexOf(right))-55,(key==='max'?base-LAT2.C*u-40:base-LAT2.F*u-40)]}}})});
  kit.say('Drag each flag onto a bar.')}};

/* ---- Lab 2 · Lesson 3: latency of A through the hub ---- */
const LAB2={at:109.4,title:'Latency of A',intro:'Lesson 3 quiz: the clock goes CLK → hub → A along the grid. Drag the correct latency onto sink A.',
 hint:'Add the wires on the path: CLK to hub is 3 across; hub to A is 2 across and 3 down.',
 build(kit){
  const BX=x=>50+x*42,BY=y=>380-y*42;
  for(let i=0;i<=12;i++)kit.h('line',{x1:BX(i),y1:BY(0),x2:BX(i),y2:BY(8),stroke:'#D5E3FA','stroke-width':2});for(let j=0;j<=8;j++)kit.h('line',{x1:BX(0),y1:BY(j),x2:BX(12),y2:BY(j),stroke:'#D5E3FA','stroke-width':2});
  const pl=(p,c,w,d)=>kit.h('polyline',{points:p.map(q=>BX(q[0])+','+BY(q[1])).join(' '),fill:'none',stroke:c,'stroke-width':w,'stroke-linecap':'round','stroke-linejoin':'round','stroke-dasharray':d||''});
  kit.h('line',{x1:BX(6),y1:BY(4),x2:BX(1),y2:BY(1),stroke:'#D6453D','stroke-width':3,'stroke-dasharray':'8 7'});
  pl([[6,4],[3,4]],'#0A2A66',9);pl([[3,4],[3,1],[1,1]],SKC.A,7);
  kit.h('circle',{cx:BX(3),cy:BY(4),r:12,fill:'#FFC400',stroke:'#0A2A66','stroke-width':3});kit.text(BX(3),BY(4)-20,'hub',{size:16,w:700,a:'middle'});
  kit.h('path',{d:'M'+(BX(6))+' '+(BY(4)-20)+'l6 14 15 1 -12 9 4 15 -13 -8 -13 8 4 -15 -12 -9 15 -1z',fill:'#FFC400',stroke:'#0A2A66','stroke-width':3});kit.text(BX(6),BY(4)-28,'CLK',{size:15,w:700,a:'middle'});
  kit.text(BX(3)+10,BY(2.5),'3 down + 2 left',{size:15,w:600,fill:'#5B6F9C'});kit.text(BX(4.5),BY(4)+24,'3',{size:18,w:700,a:'middle',fill:'#0A2A66'});
  const ring={x:BX(1)-40,y:BY(1)-40,w:80,h:80};kit.h('circle',{cx:BX(1),cy:BY(1),r:34,fill:'none',stroke:'#FFC400','stroke-width':5,'stroke-dasharray':'8 6'});
  kit.h('circle',{cx:BX(1),cy:BY(1),r:20,fill:SKC.A,stroke:'#fff','stroke-width':4});kit.text(BX(1),BY(1)+7,'A',{size:20,w:700,a:'middle',fill:'#fff'});
  kit.text(640,100,'latency of A',{size:22,w:700});kit.text(640,140,'(CLK → hub → A)',{size:16,fill:'#5B6F9C'});
  const why={'5.8':'5.8 is the straight-line distance, a trap. Wires follow the grid: 3 + 5.','11':'11 counts too much. Only add the wires on this path: 3 + 5.'};
  ['5.8','8','11'].forEach((v,i)=>{const g=kit.chip(v,100,{h:50,size:24});kit.drag(g,{x:640+i*110,y:240,onDrop(x,y){if(dist2(x+50,y,BX(1),BY(1))<80){if(v==='8'){kit.say('Correct: 3 + 5 = 8. Latency adds the real wire lengths along the route.','ok');kit.done();return{snap:[BX(1)+40,BY(1)+36]}}kit.say(why[v],'bad');return false}kit.say('Drop the number on sink A.','bad');return false}})});
  kit.say('Which number is the latency of A?')}};
function dist2(a,b,c,d){return Math.hypot(a-c,b-d)}

/* ---- Lab 3 · Lesson 4: move D in the H-tree (two stages) ---- */
const LAB3={at:131.4,title:'Move a sink',intro:'Lesson 4 quiz: D moves from (9, 6) to (10, 7). First give D its new latency, then the skew.',
 hint:'The H-tree gave 3 + 2 = 5. The new attachment adds |10−9| + |7−6| = 2 more.',
 build(kit){
  const BX=x=>40+x*36,BY=y=>340-y*36;
  const pl=(p,c,w)=>kit.h('polyline',{points:p.map(q=>BX(q[0])+','+BY(q[1])).join(' '),fill:'none',stroke:c,'stroke-width':w,'stroke-linecap':'round','stroke-linejoin':'round'});
  for(let i=0;i<=12;i++)kit.h('line',{x1:BX(i),y1:BY(0),x2:BX(i),y2:BY(8),stroke:'#D5E3FA','stroke-width':2});for(let j=0;j<=8;j++)kit.h('line',{x1:BX(0),y1:BY(j),x2:BX(12),y2:BY(j),stroke:'#D5E3FA','stroke-width':2});
  pl([[3,4],[9,4]],'#0A2A66',8);pl([[3,2],[3,6]],'#0A2A66',8);pl([[9,2],[9,6]],'#0A2A66',8);pl([[9,6],[10,6],[10,7]],'#D6453D',6);
  [['A',[3,2]],['B',[9,2]],['C',[3,6]],['D',[10,7]]].forEach(([n,p])=>{kit.h('circle',{cx:BX(p[0]),cy:BY(p[1]),r:16,fill:SKC[n],stroke:'#fff','stroke-width':4});kit.text(BX(p[0]),BY(p[1])+6,n,{size:16,w:700,a:'middle',fill:'#fff'})});
  ['A','B','C'].forEach((n,i)=>{const p={A:[3,2],B:[9,2],C:[3,6]}[n];kit.text(BX(p[0])+(n==='B'?26:-26),BY(p[1])+6,'5',{size:18,w:700,a:'middle'})});
  kit.h('path',{d:'M'+BX(6)+' '+(BY(4)-16)+'l5 11 12 1 -9 8 3 12 -11 -6 -11 6 3 -12 -9 -8 12 -1z',fill:'#FFC400',stroke:'#0A2A66','stroke-width':3});
  kit.text(520,60,'1 · latency of D',{size:20,w:700});const s1={x:520,y:76,w:200,h:64};kit.h('rect',{x:s1.x,y:s1.y,width:s1.w,height:s1.h,rx:14,fill:'#fff',stroke:'#FFC400','stroke-width':4,'stroke-dasharray':'9 6'});
  kit.text(520,200,'2 · skew (max − min)',{size:20,w:700});const s2={x:520,y:216,w:200,h:64};const r2=kit.h('rect',{x:s2.x,y:s2.y,width:s2.w,height:s2.h,rx:14,fill:'#fff',stroke:'#CFE0FF','stroke-width':4,'stroke-dasharray':'9 6'});
  let stage=1;const c1=[],c2=[];
  const mk=(v,x,y,tag,slot,list)=>{const g=kit.chip(v,80,{h:46,size:22});kit.drag(g,{x,y,onDrop(px,py){if(stage!==tag){kit.say(tag===2?'Do stage 1 first.':'Stage 1 is done.','bad');return false}if(!(px+40>slot.x&&px+40<slot.x+slot.w&&py>slot.y-10&&py<slot.y+slot.h+10))return false;return chk(v,g,slot,tag)}});if(tag===2)g.style.display='none';list.push(g)};
  const chk=(v,g,slot,tag)=>{
   if(tag===1){if(v==='7'){kit.say('Yes: 5 + 2 = 7. The H-tree is unchanged; only D’s attachment leg grew.','ok');kit.lock(g,true);stage=2;s1.done=1;c2.forEach(c=>c.style.display='');return{snap:[slot.x+60,slot.y+32]}}
    kit.say(v==='5'?'5 was the latency before D moved. The new leg adds 2.':'9 is too long: add only the extra leg, |10−9| + |7−6| = 2.','bad');return false}
   if(v==='2'){kit.say('Correct: skew = 7 − 5 = 2. Three sinks arrive at 5, D arrives at 7.','ok');kit.lock(g,true);kit.done();return{snap:[slot.x+60,slot.y+32]}}
   kit.say(v==='0'?'0 was before D moved. Now D is later than the others.':'7 is the latest arrival, but skew is latest minus earliest: 7 − 5.','bad');return false};
  ['5','7','9'].forEach((v,i)=>mk(v,520+i*90,330,1,s1,c1));
  ['0','2','7'].forEach((v,i)=>mk(v,520+i*90,420,2,s2,c2));
  kit.text(520,318,'values',{size:15,fill:'#5B6F9C'});kit.say('Stage 1: what is the new latency of D?')}};

/* ---- Lab 4 · Lesson 5: match the idea to its job ---- */
const LAB4={at:153.4,title:'Median vs mean',intro:'Lesson 5 quiz: drag each idea onto the job it does in the method of means and medians.',
 hint:'Median = middle of a sorted list (splits into equal groups). Mean = average (the centre point).',
 build(kit){
  const jobs=[['Splits sinks into two equal groups','Median'],['Places the branch point at the centre','Mean'],['Does the same inside each group','Repeat']];const slots=[];let ok=0;
  jobs.forEach(([t,a],i)=>{const y=60+i*110;kit.h('rect',{x:360,y,width:600,height:80,rx:16,fill:'#fff',stroke:'#CFE0FF','stroke-width':3});kit.text(390,y+48,t,{size:20,w:600});slots.push({x:360,y,w:600,h:80,a})});
  kit.text(40,50,'Ideas',{size:18,fill:'#5B6F9C'});
  const why={Median:'The median is the middle of the sorted coordinates: it decides who is in which group.',Mean:'The mean is the average position: it gives the centre of a group.',Repeat:'Repeating applies the same split inside each group, until one sink is left.'};
  ['Median','Mean','Repeat'].forEach((n,i)=>{const g=kit.chip(n,200,{h:56,size:24});kit.drag(g,{x:60,y:110+i*100,onDrop(x,y){const s=kit.hit(x+100,y,slots);if(!s)return false;if(s.a!==n){kit.say(`Not quite: ${why[n]}`,'bad');return false}
    kit.lock(g,true);ok++;kit.say(`${n}: ${why[n]}`,'ok');if(ok===3){kit.say('All matched: median groups, mean places, repeat recurses.','ok');kit.done()}return{snap:[s.x+395,s.y+24]}}})});
  kit.say('Three ideas, three jobs.')}};

/* ---- Lab 5 · Lesson 6: balance the junction ---- */
const LAB5={at:175.4,title:'Zero-skew merge',intro:'Lesson 6 quiz: subtree A has 4 units of delay inside, B has none. Drag the junction along the 8-unit wire until both arrivals are equal.',
 hint:'Move towards the slower side. s = (8 + 0 − 4) / 2 = 2 units from A.',
 build(kit){
  const x0=120,u=90,y=170;let s=4;
  kit.h('line',{x1:x0,y1:y,x2:x0+8*u,y2:y,stroke:'#CFE0FF','stroke-width':12,'stroke-linecap':'round'});
  const wa=kit.h('line',{x1:x0,y1:y,x2:x0+s*u,y2:y,stroke:'#1F5FE0','stroke-width':12,'stroke-linecap':'round'}),wb=kit.h('line',{x1:x0+s*u,y1:y,x2:x0+8*u,y2:y,stroke:'#E0A800','stroke-width':12,'stroke-linecap':'round'});
  for(let i=0;i<=8;i++){kit.h('line',{x1:x0+i*u,y1:y+18,x2:x0+i*u,y2:y+30,stroke:'#5B6F9C','stroke-width':3});kit.text(x0+i*u,y+54,String(i),{size:16,a:'middle',fill:'#5B6F9C'})}
  kit.h('circle',{cx:x0,cy:y,r:18,fill:'#1F5FE0',stroke:'#fff','stroke-width':4});kit.text(x0,y-62,'A · delay 4',{size:20,w:700,a:'middle'});
  kit.h('circle',{cx:x0+8*u,cy:y,r:18,fill:'#E0A800',stroke:'#fff','stroke-width':4});kit.text(x0+8*u,y-62,'B · delay 0',{size:20,w:700,a:'middle'});
  const barA=kit.h('rect',{x:120,y:300,width:0,height:44,rx:10,fill:'#1F5FE0'}),barB=kit.h('rect',{x:120,y:370,width:0,height:44,rx:10,fill:'#E0A800'});
  const tA=kit.text(120,332,'',{size:22,w:700}),tB=kit.text(120,402,'',{size:22,w:700});kit.text(120,280,'arrival times',{size:16,fill:'#5B6F9C'});
  const sk=kit.text(780,332,'',{size:26,w:700});
  function upd(v,live){s=v;const aA=v+4,aB=8-v,w=60;wa.setAttribute('x2',x0+v*u);wb.setAttribute('x1',x0+v*u);barA.setAttribute('width',aA*w);barB.setAttribute('width',aB*w);
   tA.setAttribute('x',130+aA*w);tA.textContent='A  '+aA;tB.setAttribute('x',130+aB*w);tB.textContent='B  '+aB;sk.textContent='skew '+Math.abs(aA-aB);sk.setAttribute('fill',aA===aB?'#12A150':'#D6453D')}
  upd(4);
  const g=kit.h('g');kit.h('circle',{r:24,fill:'#FFC400',stroke:'#0A2A66','stroke-width':5},g);kit.text(0,48,'junction',{size:16,w:700,a:'middle',p:g});
  const snapx=px=>Math.max(0,Math.min(8,Math.round((px-x0)/u)));
  kit.drag(g,{x:x0+s*u,y,onMove(px,py){const v=snapx(px);g.setAttribute('transform',`translate(${x0+v*u} ${y})`);upd(v)},
   onDrop(px,py){const v=snapx(px);upd(v);const aA=v+4,aB=8-v;
    if(aA===aB){kit.say('Balanced: both arrive at 6. s = (8 + 0 − 4) / 2 = 2 units from A.','ok');kit.done();return{snap:[x0+v*u,y]}}
    kit.say(`A arrives at ${aA}, B at ${aB}. Move the junction towards ${aA>aB?'A':'B'}, the slower side.`,'bad');return{snap:[x0+v*u,y]}}});
  kit.say('Drag the junction.')}};

/* ---- Lab 6 · Lesson 7: place the split pin ---- */
const LAB6={at:197.4,title:'Branch point',intro:'Lesson 7 quiz: drag the "split here" pin onto the node where the clock splits.',
 hint:'Count the edges at each node. A branch point has 3 or more.',
 build(kit){
  const N={S:[110,260],C:[320,260],J:[530,260],A:[760,130],B:[760,390]};
  [['S','C'],['C','J']].forEach(([a,b])=>kit.h('line',{x1:N[a][0],y1:N[a][1],x2:N[b][0],y2:N[b][1],stroke:'#1F5FE0','stroke-width':8,'stroke-linecap':'round'}));
  [['A'],['B']].forEach(([n])=>kit.h('polyline',{points:`${N.J[0]},${N.J[1]} 650,${N.J[1]} 650,${N[n][1]} ${N[n][0]},${N[n][1]}`,fill:'none',stroke:'#1F5FE0','stroke-width':8,'stroke-linecap':'round','stroke-linejoin':'round'}));
  const deg={S:1,C:2,J:3,A:1,B:1},why={S:'S has 1 connection: the clock starts here.',C:'C has degree 2: a bend. The clock passes through, it does not split.',A:'A has degree 1: a leaf, the clock ends here.',B:'B has degree 1: a leaf, the clock ends here.'};
  const zones=[];Object.keys(N).forEach(n=>{kit.h('circle',{cx:N[n][0],cy:N[n][1],r:24,fill:n==='S'?'#0A2A66':'#1F5FE0',stroke:'#fff','stroke-width':5});kit.text(N[n][0],N[n][1]+7,n,{size:20,w:700,a:'middle',fill:'#fff'});zones.push({x:N[n][0]-45,y:N[n][1]-45,w:90,h:90,n})});
  const info=kit.text(60,470,'',{size:22,w:700});
  const g=kit.chip('split here',150,{fill:'#D6453D',color:'#fff',stroke:'#0A2A66',h:50,size:20});
  kit.drag(g,{x:60,y:60,onDrop(x,y){const z=kit.hit(x+75,y,zones);if(!z){kit.say('Drop the pin on a node.','bad');return false}
    if(z.n!=='J'){kit.say(why[z.n],'bad');return false}
    kit.say('J has 3 connections (C, A and B): the clock splits here. Check: 1 + 2 + 3 + 1 + 1 = 8 = 2 × 4 edges.','ok');info.textContent='degrees: S1 · C2 · J3 · A1 · B1  →  sum 8 = 2 × 4 edges';kit.lock(g,true);kit.done();return{snap:[N.J[0]-75,N.J[1]-62]}}});
  kit.say('Which node is the branch point?')}};
const LABS=[LAB1,LAB2,LAB3,LAB4,LAB5,LAB6];
/* shown when the video ends: jump into each full lesson */
const ENDING={title:'Dive into a lesson',intro:'You have the big picture. Open any lesson for the full video, lab and quiz.',
 cards:[{n:2,title:'Measure latency',desc:'Manhattan distance, max, min, skew',url:URLS[2]},{n:3,title:'Share a hub',desc:'Latency along a tree, slide the hub',url:URLS[3]},{n:4,title:'The H-tree',desc:'Equal paths, recursion, predict then verify',url:URLS[4]},{n:5,title:'Means & medians',desc:'Group sinks, place branch points',url:URLS[5]},{n:6,title:'Zero-skew merge',desc:'Balance two subtrees with a junction',url:URLS[6]},{n:7,title:'Branch points',desc:'Degree, forks and the tapping points',url:URLS[7]}]};

/* Shared data for the clock-tree overview (animation + labs). Units: grid units; 1 wire unit = 1 time unit. */
const SK2={A:[3,2.5],B:[8,1],C:[1,5],D:[8,5],E:[5,3],F:[6,3]};      // Lesson 2 lab layout
const SK3={A:[1,1],B:[8,1],C:[1,5],D:[8,5],E:[5,3],F:[6,3]};        // Lesson 3 lab layout
const CLKP=[6,4];
const SKC={A:'#EF4444',B:'#F97316',C:'#22C55E',D:'#3B82F6',E:'#A855F7',F:'#EC4899'};
const man=(a,b)=>Math.abs(a[0]-b[0])+Math.abs(a[1]-b[1]);
const LAT2=Object.fromEntries(Object.entries(SK2).map(([k,v])=>[k,man(CLKP,v)]));   // A4.5 B5 C6 D3 E2 F1
const URLS={2:'',3:'https://thy031.github.io/cts_latency/',4:'https://fanqinzeng.github.io/eda-cts-lesson04/?lang=en',5:'https://xingguangyaoyu.github.io/eda-CTS-lesson05/',6:'https://gateultra.github.io/cts-lesson6/',7:'https://su3037.github.io/cts-lesson07-tapping-points/'};

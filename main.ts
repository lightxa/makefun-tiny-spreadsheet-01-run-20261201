import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output';
const E=c=>({e:c}),X=v=>v&&v.e,fl=Math.floor;
let m;
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>typeof v=='number'?v:v==null?0:X(v)?v:typeof v=='boolean'?+v:(m=NR.exec(v))?m[2]?+m[1]/100:+m[1]:E('#VALUE!');
const NT=n=>''+(n?+n.toPrecision(15):0);
const S=v=>typeof v=='string'?v:v==null?'':X(v)?v:v===true?'TRUE':v===false?'FALSE':NT(v);
const B=v=>typeof v=='boolean'?v:X(v)?v:v==null?false:typeof v=='number'?v!==0:({TRUE:true,FALSE:false}[v.toUpperCase()]??E('#VALUE!'));
const R=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const Q=(a,b)=>{a??=typeof b=='number'?0:typeof b=='string'?'':false;b??=typeof a=='number'?0:typeof a=='string'?'':false;const x=typeof a=='string'?a.toLowerCase():+a,y=typeof b=='string'?b.toLowerCase():+b;return R(a)-R(b)||(x<y?-1:x>y?1:0);};
const TK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)|(\w[\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/gy;
function parse(src,c,r){const ts=[...src.matchAll(TK)];let i=m=0;
const op=v=>ts[i]?.[5]===v;
const bin=(nx,ops)=>()=>{let a=nx();while(ops.includes(ts[i]?.[5]?.[0]))a=['b',ts[i++][5],a,nx()];return a;};
const prim=()=>{const t=ts[i++];
if(t[1])return['l',+t[1]];
if(t[2])return['l',t[2].slice(1,-1).replaceAll('""','"')];
if(t[3]){const[p,q=p]=t[3].replaceAll('$','').split(':').map(s=>[s.charCodeAt(0)-64,+s.slice(1)]);if(p[0]<=c&&c<=q[0]&&p[1]<=r&&r<=q[1])m=1;return p===q?['r',p[0],p[1]]:['g',p[0],p[1],q[0],q[1]];}
if(t[4]){const w=t[4].toUpperCase();if(op('(')){const a=[];for(i++;!op(')');op(',')&&i++)a.push(cmp());i++;return['f',w,a];}return w==='TRUE'||w==='FALSE'?['l',w==='TRUE']:['m',w];}
const e=cmp();i++;return e;};
const un=()=>{let a=op('-')||op('+')?['n',ts[i++][5],un()]:prim();for(;op('%');i++)a=['p',a];return a;};
const pw=bin(un,'^'),pr=bin(pw,'*/'),sm=bin(pr,'+-'),cc=bin(sm,'&'),cmp=bin(cc,'=<>');
return cmp();}
const fn=x=>Number.isFinite(x)?x:E('#NUM!');
function wb(text){const cells={};
for(const line of text.split('\n')){if(!line)continue;const[ref,s]=line.split('\t'),x={c:ref.charCodeAt(0)-64,r:+ref.slice(1),ref};
if(s[0]==='=')x.a=parse(s.slice(1),x.c,x.r),m&&(x.v=E('#CIRC!'));else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
cells[x.r*32+x.c]=x;}
const get=(c,r)=>{const x=cells[r*32+c];if(!x)return null;if(!x.a)return x.v;if(x.v!==undefined)return x.v;if(x.b)return E('#CIRC!');x.v=(x.b=1,ev(x.a)??0);return x.b=0,x.v;};
const rc=n=>n[0]==='g'?n:n[0]==='r'?[0,n[1],n[2],n[1],n[2]]:null;
const all=q=>{const o=[];for(let r=q[2],c;r<=q[4];r++)for(c=q[1];c<=q[3];c++)o.push(get(c,r));return o;};
const nums=a=>{const o=[];for(const n of a){const q=rc(n);if(q){for(const v of all(q)){if(X(v))return v;if(typeof v=='number')o.push(v);}}else{const v=N(ev(n));if(X(v))return v;o.push(v);}}return o;};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x==null||v==null||X(x)||X(v)||R(x)!==R(v))continue;const o=Q(x,v);if(t===0){if(o===0)return k;}else if(t===1?o<=0:o>=0)f=k;else break;}return f;};
const W=v=>X(v)?v:Math.trunc(v);
const Z=a=>W(N(ev(a)));
const G=(a,f)=>{const x=nums(a);return X(x)?x:f(x);};
const side=(a,l)=>{const t=S(ev(a[0]));if(X(t))return t;const n=a.length===2?Z(a[1]):1;if(X(n))return n;if(n<0)return E('#VALUE!');return l?t.slice(0,n):n?t.slice(-n):'';};
const part=(a,k)=>{let n=N(ev(a[0]));if(X(n))return n;n=fl(n);if(n<61||n>2958465)return E('#NUM!');const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k];};
const F={
SUM:[0,99,a=>G(a,x=>x.reduce((s,y)=>s+y,0))],
AVERAGE:[0,99,a=>G(a,x=>x.length?x.reduce((s,y)=>s+y,0)/x.length:E('#DIV/0!'))],
MIN:[0,99,a=>G(a,x=>x.length?Math.min(...x):0)],
MAX:[0,99,a=>G(a,x=>x.length?Math.max(...x):0)],
COUNT:[0,99,a=>{let n=0;for(const q of a){const r=rc(q);if(r){for(const v of all(r))if(typeof v=='number')n++;continue;}const v=ev(q);if(v!=null&&!X(v)&&(typeof v!='string'||!X(N(v))))n++;}return n;}],
IF:[2,3,a=>{const c=B(ev(a[0]));if(X(c))return c;return c?ev(a[1]):a.length===3?ev(a[2]):false;}],
VLOOKUP:[3,4,a=>{const v=ev(a[0]);if(X(v))return v;if(v===null)return E('#N/A');const q=rc(a[1]);if(!q)return E('#VALUE!');const c=Z(a[2]);if(X(c))return c;const p=a.length===4?B(ev(a[3])):true;if(X(p))return p;if(c<1||c>q[3]-q[1]+1)return E(c<1?'#VALUE!':'#REF!');const k=lk(v,all([0,q[1],q[2],q[1],q[4]]),p?1:0);return k<0?E('#N/A'):get(q[1]+c-1,q[2]+k);}],
INDEX:[2,3,a=>{const q=rc(a[0]);if(!q)return E('#VALUE!');let r=Z(a[1]);if(X(r))return r;let c=a.length===3?Z(a[2]):1;if(X(c))return c;if(a.length<3&&q[2]===q[4]&&q[3]>q[1]){c=r;r=1;}return r<1||c<1?E('#VALUE!'):r>q[4]-q[2]+1||c>q[3]-q[1]+1?E('#REF!'):get(q[1]+c-1,q[2]+r-1);}],
MATCH:[2,3,a=>{const v=ev(a[0]);if(X(v))return v;if(v===null)return E('#N/A');const q=rc(a[1]);if(!q)return E('#VALUE!');let t=a.length===3?Z(a[2]):1;if(X(t))return t;t=Math.sign(t);if(q[2]!==q[4]&&q[1]!==q[3])return E('#N/A');const k=lk(v,all(q),t);return k<0?E('#N/A'):k+1;}],
CONCAT:[0,99,a=>{let s='';for(const n of a){const q=rc(n);for(const v of q?all(q):[ev(n)]){const t=S(v);if(X(t))return t;s+=t;}}return s;}],
LEFT:[1,2,a=>side(a,1)],RIGHT:[1,2,a=>side(a,0)],
LEN:[1,1,a=>{const t=S(ev(a[0]));return X(t)?t:t.length;}],
DATE:[3,3,a=>{const p=a.map(Z);for(const x of p)if(X(x))return x;const[y,mo,d]=p;if(y<1900||y>9999)return E('#NUM!');const q=y*12+mo-1,yy=fl(q/12),s=Date.UTC(yy,q-yy*12,1)/864e5+25568+d;return s<61||s>2958465?E('#NUM!'):s;}],
YEAR:[1,1,a=>part(a,0)],MONTH:[1,1,a=>part(a,1)],DAY:[1,1,a=>part(a,2)]};
function ev(n){const k=n[0];
if(k==='l')return n[1];
if(k==='r')return get(n[1],n[2]);
if(k==='g'||k==='m')return E(k==='g'?'#VALUE!':'#NAME?');
if(k==='n'){const v=ev(n[2]);if(n[1]==='+')return v;const x=N(v);return X(x)?x:-x||0;}
if(k==='p'){const x=N(ev(n[1]));return X(x)?x:x/100;}
if(k==='f'){const f=F[n[1]];if(!f?.[2])return E('#NAME?');const z=n[2].length<f[0]||n[2].length>f[1]?E('#VALUE!'):0;return z||f[2](n[2]);}
return bn(n[1],ev(n[2]),ev(n[3]));}
const bn=(op,a,b)=>{
if(op==='&'){const s=S(a),t=X(s)?s:S(b);return X(t)?t:s+t;}
if('=<>'.includes(op[0])){if(X(a))return a;if(X(b))return b;const o=Q(a,b);return op==='='?o==0:op==='<>'?o!=0:op==='<'?o<0:op==='>'?o>0:op==='<='?o<=0:o>=0;}
const x=N(a);if(X(x))return x;const y=N(b);if(X(y))return y;
if(op==='/')return y===0?E('#DIV/0!'):fn(x/y);
if(op==='^'){const p=Math.pow(x,y);return x===0&&y===0?E('#NUM!'):x===0&&y<0?E('#DIV/0!'):Number.isNaN(p)?E('#NUM!'):fn(p);}
return fn({'+':x+y,'-':x-y,'*':x*y}[op]);};
const fmt=v=>X(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):v||0;
return Object.values(cells).filter(x=>x.a).map(x=>`${x.ref}\t${fmt(get(x.c,x.r))}\n`).join('');}
for(const id of readdirSync(I)){const o=O+'/'+id;mkdirSync(o,{recursive:true});writeFileSync(o+'/values.txt',wb(readFileSync(I+'/'+id+'/workbook.txt','utf8')));}

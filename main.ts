import*as fs from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env,fl=Math.floor,mn=Math.min,mx=Math.max;
const[EV,NM,NU,DV,RE,NA,CI]='#VALUE! #NAME? #NUM! #DIV/0! #REF! #N/A #CIRC!'.split(' ').map(e=>({e})),ie=v=>typeof v?.e=='string';
const TR=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function ps(src){
const ts=[];let m,i=0;TR.lastIndex=0;
while(m=TR.exec(src))ts.push(m);
const io=v=>ts[i]?.[5]===v,co=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function prim(){
const t=ts[i++];
if(t[1])return['l',+t[1]];
if(t[2])return['l',t[2].slice(1,-1).replaceAll('""','"')];
if(t[3]){
const[p,q]=t[3].replaceAll('$','').split(':');
if(!q)return['r',...co(p)];
const a=co(p),b=co(q);return['g',mn(a[0],b[0]),mn(a[1],b[1]),mx(a[0],b[0]),mx(a[1],b[1])]}
if(t[4]){
const w=t[4].toUpperCase();
if(io('(')){i++;const as=[];if(!io(')')){as.push(cmp());while(io(',')){i++;as.push(cmp())}}i++;return['f',w,as]}
return w=='TRUE'||w=='FALSE'?['l',w=='TRUE']:['n',w]}
const e=cmp();i++;return e}
const un=()=>{let a=io('-')||io('+')?['u',ts[i++][5],un()]:prim();while(io('%')){i++;a=['p',a]}return a};
const bin=(nx,ops)=>()=>{let a=nx();while(ops.includes(ts[i]?.[5]))a=['b',ts[i++][5],a,nx()];return a};
const cmp=bin(bin(bin(bin(bin(un,'^'),'*/'),'+-'),'&'),'= <> < > <= >=');
return cmp()}
const tn=v=>{if(typeof v=='number')return v;if(v===null)return 0;if(ie(v))return v;if(typeof v=='boolean')return v?1:0;const m=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/.exec(v);return m?m[2]=='%'?+m[1]/100:+m[1]:EV};
const nt=n=>String(Number(n.toPrecision(15)));
const tt=v=>typeof v=='string'?v:v===null?'':ie(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':nt(v);
const tb=v=>typeof v=='boolean'?v:ie(v)?v:v===null?false:typeof v=='number'?v!==0:({'TRUE':true,'FALSE':false})[v.toUpperCase()]??EV;
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2,bl=v=>[0,'',false][rk(v)];
function ord(a,b){
if(a===null)a=bl(b);else if(b===null)b=bl(a);
const x=rk(a),y=rk(b);
if(x!==y)return x<y?-1:1;
const p=x===1?a.toLowerCase():+a,q=x===1?b.toLowerCase():+b;return p<q?-1:p>q?1:0}
const fin=x=>Number.isFinite(x)?x:NU;
function sv(text){
const cs=new Map(),f2=[];
for(const ln of text.split('\n')){
if(!ln)continue;
const[rf,ct]=ln.split('\t'),c=rf.charCodeAt(0)-64,r=+rf.slice(1),x={c,r,f:ct[0]=='='};
if(x.f){x.a=ps(ct.slice(1));f2.push(x)}
else x.v=ct[0]=="'"?ct.slice(1):ct=='TRUE'?true:ct=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct;
cs.set(r*32+c,x)}
function cv(c,r){const x=cs.get(r*32+c);if(!x)return null;if(!x.f)return x.v;if(x.v!==undefined){x.h=1;return x.v}x.v=CI;const v=ev(x.a);x.v=x.h?CI:v??0;return x.v}
const rect=n=>n[0]=='g'?n.slice(1):n[0]=='r'?[n[1],n[2],n[1],n[2]]:null;
const co=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(cv(c,r));return o};
function nums(as,cnt){const o=[];for(const a of as){const q=rect(a);
if(q)for(const v of co(q)){if(typeof v=='number')o.push(cnt?1:v);else if(!cnt&&ie(v))return v}
else if(cnt){const v=ev(a);if(typeof v!=='object'&&(typeof v!=='string'||!ie(tn(v))))o.push(1)}
else{const v=tn(ev(a));if(ie(v))return v;o.push(v)}}return o}
function lk(v,ls,t){const rv=rk(v);let f=-1,k=0;for(const x of ls){if(x!==null&&!ie(x)&&rk(x)===rv){const o=ord(x,v);if(t===0&&o===0)return k;if(t!==0){if(t===1?o>0:o<0)break;f=k}}k++}return f}
const ac=(as,l,h)=>as.length>=l&&as.length<=h,wn=a=>{const v=tn(ev(a));return ie(v)?v:Math.trunc(v)};
const lk0=as=>{const v=ev(as[0]);if(ie(v))return v;if(v===null)return NA;const q=rect(as[1]);return q?[v,q]:EV};
const P=k=>as=>{if(!ac(as,1,1))return EV;let n=tn(ev(as[0]));if(ie(n))return n;n=fl(n);if(n<61||n>2958465)return NU;return+new Date((n-25569)*864e5).toISOString().slice(0,10).split('-')[k]};
const F={
COUNT:as=>nums(as,1).length,
IF:as=>{if(!ac(as,2,3))return EV;const c=tb(ev(as[0]));if(ie(c))return c;return c?ev(as[1]):as.length===3?ev(as[2]):false},
VLOOKUP:as=>{if(!ac(as,3,4))return EV;const L=lk0(as);if(ie(L))return L;const[v,q]=L;const col=wn(as[2]);if(ie(col))return col;const ap=as.length===4?tb(ev(as[3])):true;if(ie(ap))return ap;if(col<1||col>q[2]-q[0]+1)return col<1?EV:RE;const k=lk(v,co([q[0],q[1],q[0],q[3]]),ap?1:0);return k<0?NA:cv(q[0]+col-1,q[1]+k)},
INDEX:as=>{if(!ac(as,2,3))return EV;const q=rect(as[0]);if(!q)return EV;let rw=wn(as[1]);if(ie(rw))return rw;let cl=1;if(as.length===3){cl=wn(as[2]);if(ie(cl))return cl}else if(q[1]===q[3]&&q[2]>q[0]){cl=rw;rw=1}if(rw<1||cl<1||rw>q[3]-q[1]+1||cl>q[2]-q[0]+1)return rw<1||cl<1?EV:RE;return cv(q[0]+cl-1,q[1]+rw-1)},
MATCH:as=>{if(!ac(as,2,3))return EV;const L=lk0(as);if(ie(L))return L;const[v,q]=L;let t=as.length===3?wn(as[2]):1;if(ie(t))return t;t=Math.sign(t);if(q[1]!==q[3]&&q[0]!==q[2])return NA;const k=lk(v,co(q),t);return k<0?NA:k+1},
CONCAT:as=>{let s='';for(const a of as){const q=rect(a);for(const v of q?co(q):[ev(a)]){const t=tt(v);if(ie(t))return t;s+=t}}return s},
LEFT:as=>side(as,1),RIGHT:as=>side(as,0),
LEN:as=>{if(!ac(as,1,1))return EV;const t=tt(ev(as[0]));return ie(t)?t:t.length},
DATE:as=>{if(!ac(as,3,3))return EV;const p=[];for(const a of as){const x=wn(a);if(ie(x))return x;p.push(x)}const ms=p[0]*12+p[1]-1,yy=fl(ms/12),sr=Date.UTC(yy,ms%12,1)/864e5+p[2]+25568;return sr<61||sr>2958465?NU:sr},
YEAR:P(0),MONTH:P(1),DAY:P(2)};
['SUM','AVERAGE','MIN','MAX'].forEach((k,j)=>F[k]=as=>ag(as,j));
function ag(as,m){const xs=nums(as);if(ie(xs))return xs;let s=0,z=xs.length?xs[0]:0;for(const x of xs){s+=x;z=m===2?mn(z,x):mx(z,x)}if(m===0)return fin(s);if(m===1)return xs.length?fin(s/xs.length):DV;return z}
function side(as,l){if(!ac(as,1,2))return EV;const t=tt(ev(as[0]));if(ie(t))return t;const n=as.length===2?wn(as[1]):1;if(ie(n))return n;if(n<0)return EV;return l?t.slice(0,n):n===0?'':t.slice(-n)}
function ev(n){
const k=n[0];
if(k=='l')return n[1];
if(k=='r')return cv(n[1],n[2]);
if(k=='g')return EV;
if(k=='n')return NM;
if(k=='u'){if(n[1]=='+')return ev(n[2]);const x=tn(ev(n[2]));return ie(x)?x:-x}
if(k=='p'){const x=tn(ev(n[1]));return ie(x)?x:x/100}
if(k=='f')return F[n[1]]?F[n[1]](n[2]):NM;
const o=n[1],a=ev(n[2]),b=ev(n[3]);
if(o=='&'){const s=tt(a);if(ie(s))return s;const t=tt(b);return ie(t)?t:s+t}
if('=<>'.includes(o[0])){if(ie(a))return a;if(ie(b))return b;const d=ord(a,b);return{'=':d===0,'<>':d!==0,'<':d<0,'>':d>0,'<=':d<=0,'>=':d>=0}[o]}
const x=tn(a);if(ie(x))return x;const y=tn(b);if(ie(y))return y;
if(o=='/')return y===0?DV:fin(x/y);
if(o=='^'){if(x===0)return y===0?NU:y<0?DV:0;const p=Math.pow(x,y);return p!==p?NU:fin(p)}
return fin({'+':x+y,'-':x-y,'*':x*y}[o])}
return f2.map(x=>{const v=cv(x.c,x.r);return String.fromCharCode(64+x.c)+x.r+'\t'+(ie(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):String(v))+'\n'}).join('')}
for(const id of fs.readdirSync(I)){fs.mkdirSync(`${O}/${id}`,{recursive:true});fs.writeFileSync(`${O}/${id}/values.txt`,sv(fs.readFileSync(`${I}/${id}/workbook.txt`,'utf8')))}

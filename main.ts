import fs from'node:fs';
let{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
let T=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d?\d?(?::\$?[A-Z]\$?[1-9]\d?\d?)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
let X=['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'],E=i=>({e:X[i]}),e=v=>v&&v.e,Q=-2209161600000;
let nu=v=>typeof v=='number',st=v=>typeof v=='string',bl=v=>typeof v=='boolean';let N=v=>nu(v)?v:v==null?0:e(v)?v:bl(v)?v?1:0:(m=>m?m[2]?+m[1]/100:+m[1]:E(1))(/^([+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)\s*(%)?$/i.exec(v.trim()));
let S=v=>st(v)?v:v==null?'':e(v)?v:bl(v)?v?'TRUE':'FALSE':String(+v.toPrecision(15));let Bo=v=>bl(v)?v:e(v)?v:v==null?false:nu(v)?!!v:(v=v.toUpperCase(),v=='TRUE'||v=='FALSE'?v=='TRUE':E(1));
let rk=v=>nu(v)?0:st(v)?1:2;let cp=(a,b)=>{if(a==null)a=nu(b)?0:st(b)?'':false;if(b==null)b=nu(a)?0:st(a)?'':false;let x=rk(a),y=rk(b);if(x!=y)return x-y;if(x==1){a=a.toLowerCase();b=b.toLowerCase();return a<b?-1:+(a>b)}return a-b};
let fin=x=>Number.isFinite(x)?x:E(5);let rc=n=>n[0]=='g'?n[1]:null;let z=s=>[s.charCodeAt(0)-64,+s.slice(1)];let RL;
function G(s){RL=[];let t=[],m,i=0;T.lastIndex=0;while(T.lastIndex<s.length&&(m=T.exec(s)))t.push(m);
let P={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};let o=v=>t[i]&&t[i][5]==v;
let A=()=>{let y=t[i++],x;
if(y[1])x=['l',+y[1]];else if(y[2])x=['l',y[2].slice(1,-1).replaceAll('""','"')];
else if(y[3]){let[a,b]=y[3].replaceAll('$','').split(':').map(z),c=b||a;x=['g',[Math.min(a[0],c[0]),Math.min(a[1],c[1]),Math.max(a[0],c[0]),Math.max(a[1],c[1])],!b];RL.push(x)}
else if(y[4]){let w=y[4].toUpperCase(),a=[];if(o('(')){i++;if(!o(')'))do a.push(J(0));while(o(',')&&i++);i++;x=['f',w,a]}else x=w=='TRUE'?['l',true]:w=='FALSE'?['l',false]:['m',w]}
else{x=J(0);i++}for(;o('%');i++)x=['n','%',x];return x};
let u=()=>o('-')||o('+')?['n',t[i++][5],u()]:A();let J=d=>{let x=u();while(t[i]&&P[t[i][5]]>=d)x=['b',t[i][5],x,J(P[t[i++][5]]+1)];return x};return J(0)}
function W(t){let A=new Map(),o=[];
for(let m of t.matchAll(/([A-Z]\d+)\t(.*)/g)){let r=m[1],s=m[2],[c,n]=z(r),x={};
if(s[0]=='='){x.a=G(s.slice(1));x.r=RL;o.push([c,n])}else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
A.set(n*32+c,x)}let F=[...A.values()].filter(x=>x.a),Y=new Set();let cyc=f=>{let s=new Set([f]),t=[f];while(t.length){let v=t.pop();for(let n of v.r){let q=n[1];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++){let g=A.get(r*32+c);if(g&&g.a){if(g==f)return 1;if(!s.has(g))s.add(g),t.push(g)}}}}};
for(let f of F)if(cyc(f))Y.add(f);let get=(c,r)=>{let x=A.get(r*32+c);return!x?null:!x.a?x.v:Y.has(x)?E(6):x.v??((x.v=ev(x.a))==null?x.v=0:x.v)};let all=q=>{let o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(get(c,r));return o};
let nums=a=>{let o=[];for(let n of a){let q=rc(n),v;if(q)for(let x of all(q)){if(e(x))return x;nu(x)&&o.push(x)}else if(e(v=N(ev(n))))return v;else o.push(v)}return o};let lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){let x=l[k];if(x==null||e(x)||rk(x)!=rk(v))continue;let o=cp(x,v);if(!t){if(!o)return k}else if(t>0?o<=0:o>=0)f=k;else break}return f};
let Z=n=>{let v=N(ev(n));return e(v)?v:Math.trunc(v)};let side=(a,l)=>{if(!a.length||a.length>2)return E(1);let t=S(ev(a[0]));if(e(t))return t;let n=a.length==2?Z(a[1]):1;if(e(n))return n;if(n<0)return E(1);return l?t.slice(0,n):n?t.slice(-n):''};
let part=(a,k)=>{if(a.length!=1)return E(1);let n=N(ev(a[0]));if(e(n))return n;n=Math.floor(n);if(n<61||n>2958465)return E(5);let d=new Date(Q+n*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};let ag=(a,f)=>{let x=nums(a);return e(x)?x:f(x)};let sm=x=>x.reduce((s,y)=>s+y,0);
let H={SUM:a=>ag(a,x=>fin(sm(x))),AVERAGE:a=>ag(a,x=>x.length?fin(sm(x)/x.length):E(0)),MIN:a=>ag(a,x=>x.length?Math.min(...x):0),MAX:a=>ag(a,x=>x.length?Math.max(...x):0),
COUNT:a=>{let n=0;for(let x of a){let q=rc(x);if(q){for(let v of all(q))nu(v)&&n++}else{let v=ev(x);n+=nu(v)||bl(v)||st(v)&&!e(N(v))?1:0}}return n},IF:a=>{if(a.length<2||a.length>3)return E(1);let c=Bo(ev(a[0]));if(e(c))return c;return c?ev(a[1]):a.length==3?ev(a[2]):false},
VLOOKUP:a=>{if(a.length<3||a.length>4)return E(1);let v=ev(a[0]);if(e(v))return v;if(v==null)return E(4);let q=rc(a[1]);if(!q)return E(1);let c=Z(a[2]);if(e(c))return c;let p=a[3]?Bo(ev(a[3])):true;if(e(p))return p;let k=c<1?E(1):c>q[2]-q[0]+1?E(2):lk(v,all([q[0],q[1],q[0],q[3]]),+p);return e(k)?k:k<0?E(4):get(q[0]+c-1,q[1]+k)},
INDEX:a=>{if(a.length<2||a.length>3)return E(1);let q=rc(a[0]);if(!q)return E(1);let r=Z(a[1]);if(e(r))return r;let c=a[2]?Z(a[2]):1;if(e(c))return c;if(!a[2]&&q[1]==q[3]&&q[2]>q[0]){c=r;r=1}return r<1||c<1?E(1):r>q[3]-q[1]+1||c>q[2]-q[0]+1?E(2):get(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{if(a.length<2||a.length>3)return E(1);let v=ev(a[0]);if(e(v))return v;if(v==null)return E(4);let q=rc(a[1]);if(!q)return E(1);let t=a[2]?Z(a[2]):1;if(e(t))return t;t=Math.sign(t);let k=q[1]!=q[3]&&q[0]!=q[2]?E(4):lk(v,all(q),t);return e(k)?k:k<0?E(4):k+1},
CONCAT:a=>{let s='';for(let n of a){let q=rc(n);for(let v of q?all(q):[ev(n)]){let t=S(v);if(e(t))return t;s+=t}}return s},LEFT:a=>side(a,1),RIGHT:a=>side(a,0),LEN:a=>{if(a.length!=1)return E(1);let t=S(ev(a[0]));return e(t)?t:t.length},
DATE:a=>{if(a.length!=3)return E(1);let x=a.map(Z),v=x.find(e);if(v)return v;let[y,m,d]=x;if(y<1900||y>9999)return E(5);let s=(Date.UTC(y,m-1,d)-Q)/864e5;return s<61||s>2958465?E(5):s},YEAR:a=>part(a,0),MONTH:a=>part(a,1),DAY:a=>part(a,2)};
function ev(n){let k=n[0],v,x;return k=='l'?n[1]:k=='m'?E(3):k=='g'?n[2]?get(n[1][0],n[1][1]):E(1):k=='n'?(v=ev(n[2]),x=N(v),e(x)?x:n[1]=='+'?v:n[1]=='-'?(-x||0):x/100):k=='f'?(H[n[1]]?H[n[1]](n[2]):E(3)):bi(n[1],ev(n[2]),ev(n[3]))}
function bi(op,a,b){if(op=='&'){let s=S(a);if(e(s))return s;let t=S(b);return e(t)?t:s+t}
if('<>='.includes(op[0])){if(e(a))return a;if(e(b))return b;let o=cp(a,b);return{'=':o==0,'<>':o!=0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op]}
let x=N(a);if(e(x))return x;let y=N(b);if(e(y))return y;let v={'+':x+y,'-':x-y,'*':x*y,'/':y==0?E(0):x/y,'^':x==0&&y==0?E(5):x==0&&y<0?E(0):x**y}[op];return e(v)?v:v!=v?E(5):fin(v)}
let fmt=v=>e(v)?v.e:bl(v)?v?'TRUE':'FALSE':st(v)?JSON.stringify(v):String(v);return o.map(([c,r])=>String.fromCharCode(c+64)+r+'\t'+fmt(get(c,r))+'\n').join('')}
for(let i of fs.readdirSync(I).sort()){let d=O+'/'+i;fs.mkdirSync(d,{recursive:true});fs.writeFileSync(d+'/values.txt',W(fs.readFileSync(I+'/'+i+'/workbook.txt','utf8')))}

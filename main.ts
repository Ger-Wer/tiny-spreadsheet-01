import fs from'node:fs';
const e=process.env,I=e.MAKEFUN_INPUT_DIR||'/input',O=e.MAKEFUN_OUTPUT_DIR||'/output';
const E=v=>v?.e!==undefined;
const[V,D,R,Q,K,U,J]='#VALUE! #DIV/0! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ').map(c=>({e:c}));
const TN=v=>typeof v=='number',TS=v=>typeof v=='string',TB=v=>typeof v=='boolean';
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const TK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![\w.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const bp=o=>o&&({'^':5,'*':4,'/':4,'+':3,'-':3,'&':2,'=':1,'<':1,'>':1}[o[0]]||0);
let m,Y=[];
function parse(s){
TK.lastIndex=0;
let T=TK.exec(s);
const nx=()=>T=TK.exec(s);
const p5=()=>T&&T[5];
const ex=p=>{
if(!T)return[0,V];
let a,v=p5();
if(v=='-'||v=='+'){nx();a=[4,v,ex(6)];}
else if(v=='('){nx();a=ex(0);nx();}
else if(T[1]){a=[0,+T[1]];nx();}
else if(T[2]){a=[0,T[2].replace(/""/g,'"').slice(1,-1)];nx();}
else if(T[3]){const z=T[3].replaceAll('$','').split(':'),q=at(z[0]),r=z[1]?at(z[1]):q;a=[2,Math.min(q[0],r[0]),Math.min(q[1],r[1]),Math.max(q[0],r[0]),Math.max(q[1],r[1]),z[1]?1:0];Y.push(a);nx();}
else{const w=T[4].toUpperCase();nx();if(p5()=='('){nx();const g=[];while(T&&T[5]!=')'){g.push(ex(0));if(p5()==',')nx();}nx();a=[3,w,g];}else a=w=='TRUE'||w=='FALSE'?[0,w=='TRUE']:[7,w];}
while(p5()=='%'){nx();a=[5,a];}
let o;
while((o=bp(p5()))>p){const v=p5();nx();a=[6,v,a,ex(o)];}
return a;
};
return ex(0);
}
function run(text){
const S={},o=[];
for(const line of text.split('\n').filter(Boolean)){
const[ref,s]=line.split('\t'),[c,r]=at(ref),x={c,r,ref};
if(s[0]=='='){x.a=parse(s.slice(1));x.d=Y;Y=[];o.push(x);}
else x.v=s[0]=="'"?s.slice(1):{TRUE:true,FALSE:false}[s]??(/^-?\d+(\.\d+)?$/.test(s)?+s:s);
S[r*32+c]=x;
}
const dp=(f,st)=>{for(const q of f.d)for(const g of o)if(g.c>=q[1]&&g.c<=q[3]&&g.r>=q[2]&&g.r<=q[4])st.push(g);};
for(const f of o){
const seen=[f],st=[];
dp(f,st);
while(st.length){const x=st.pop();if(x===f){f.v=J;break;}if(!seen.includes(x)){seen.push(x);dp(x,st);}}
}
const G=(c,r)=>{
const x=S[r*32+c];
return!x?null:x.v===undefined&&x.a?x.v=ev(x.a)??0:x.v;
};
const pn=v=>TN(v)?v:v===null?0:E(v)?v:TB(v)?v?1:0:(m=NT.exec(v))?m[2]=='%'?+m[1]*.01:+m[1]:V;
const pt=v=>TS(v)?v:v===null?'':E(v)?v:TB(v)?(v?'TRUE':'FALSE'):''+ +v.toPrecision(15);
const pb=v=>TB(v)?v:E(v)?v:v===null?false:TN(v)?v!==0:(m=v.toUpperCase())=='TRUE'||m=='FALSE'?m=='TRUE':V;
const rk=v=>TN(v)?0:TS(v)?1:2;
const nz=(x,y)=>x===null?(TN(y)?0:TS(y)?'':false):x;
const od=(a,b)=>{
a=nz(a,b);b=nz(b,a);
if(rk(a)!=rk(b))return rk(a)<rk(b)?-1:1;
if(rk(a)==1){a=a.toLowerCase();b=b.toLowerCase();}
return a<b?-1:a>b?1:0;
};
const fi=x=>isFinite(x)?x:U;
const wn=x=>{const v=pn(ev(x));return E(v)?v:Math.trunc(v);};
const ck=(a,l,g)=>a.length<l||a.length>g;
const rc=n=>n[0]==2?n:null;
const cf=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(G(c,r));return o;};
const ns=a=>{
const o=[];
for(const n of a){
if(m=rc(n))for(const v of cf(m)){if(E(v))return v;if(TN(v))o.push(v);}
else{const v=pn(ev(n));if(E(v))return v;o.push(v);}
}
return o;
};
const mm=(a,f)=>{const x=ns(a);return E(x)?x:x.length?f(...x):0;};
const lk=(v,l,t)=>{
let f=-1,k=-1;
const w=rk(v);
for(const x of l){k++;
if(x===null||E(x)||rk(x)!=w)continue;
const q=od(x,v);
if(t==0){if(q==0)return k;continue;}
if(t==1?q<=0:q>=0)f=k;else break;
}
return f;
};
function sd(a,l){
if(ck(a,1,2))return V;
const t=pt(ev(a[0]));if(E(t))return t;
const n=a.length==2?wn(a[1]):1;if(E(n))return n;
if(n<0)return V;
return l?t.slice(0,n):n?t.slice(-n):'';
}
function pa(a,k){
if(ck(a,1,1))return V;
let n=pn(ev(a[0]));if(E(n))return n;
n=Math.floor(n);
if(n<61||n>2958465)return U;
const d=new Date((n-25569)*864e5);
return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k];
}
const F={
SUM:a=>{const x=ns(a);return E(x)?x:fi(x.reduce((s,v)=>s+v,0));},
AVERAGE:a=>{const x=ns(a);return E(x)?x:x.length?fi(x.reduce((s,v)=>s+v,0)/x.length):D;},
MIN:a=>mm(a,Math.min),
MAX:a=>mm(a,Math.max),
COUNT:a=>{let n=0;for(const x of a){if(m=rc(x)){n+=cf(m).filter(TN).length;continue;}const v=ev(x);if(TN(v)||TB(v)||TS(v)&&!E(pn(v)))n++;}return n;},
IF:a=>{if(ck(a,2,3))return V;const c=pb(ev(a[0]));if(E(c))return c;return c?ev(a[1]):a.length==3?ev(a[2]):false;},
VLOOKUP:a=>{
if(ck(a,3,4))return V;
const v=ev(a[0]);if(E(v))return v;
if(v===null)return K;
const q=rc(a[1]);if(!q)return V;
const c=wn(a[2]);if(E(c))return c;
const p=a.length==4?pb(ev(a[3])):true;if(E(p))return p;
if(c<1)return V;
if(c>q[3]-q[1]+1)return R;
const k=lk(v,cf([0,q[1],q[2],q[1],q[4]]),p?1:0);
return k<0?K:G(q[1]+c-1,q[2]+k);
},
INDEX:a=>{
if(ck(a,2,3))return V;
const q=rc(a[0]);if(!q)return V;
let r=wn(a[1]);if(E(r))return r;
let c=1;
if(a.length==3){c=wn(a[2]);if(E(c))return c;}
else if(q[2]==q[4]&&q[3]>q[1]){c=r;r=1;}
if(r<1||c<1)return V;
if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return R;
return G(q[1]+c-1,q[2]+r-1);
},
MATCH:a=>{
if(ck(a,2,3))return V;
const v=ev(a[0]);if(E(v))return v;
if(v===null)return K;
const q=rc(a[1]);if(!q)return V;
let t=a.length==3?wn(a[2]):1;if(E(t))return t;
if(q[4]-q[2]&&q[3]-q[1])return K;
const k=lk(v,cf(q),Math.sign(t));
return k<0?K:k+1;
},
CONCAT:a=>{let s='';for(const v of a.flatMap(x=>(m=rc(x))?cf(m):[ev(x)])){const t=pt(v);if(E(t))return t;s+=t;}return s;},
LEFT:a=>sd(a,1),
RIGHT:a=>sd(a,0),
LEN:a=>{if(ck(a,1,1))return V;const t=pt(ev(a[0]));return E(t)?t:t.length;},
DATE:a=>{
if(ck(a,3,3))return V;
const p=a.map(wn);for(const v of p)if(E(v))return v;
const[y,mm,e]=p;
if(y<1900||y>9999)return U;
const s=Date.UTC(y,mm-1,e)/864e5+25569;
return s>=61&&s<=2958465?s:U;
},
YEAR:a=>pa(a,0),
MONTH:a=>pa(a,1),
DAY:a=>pa(a,2),
};
function ev(n){
switch(n[0]){
case 0:return n[1];
case 2:return n[5]?V:G(n[1],n[2]);
case 7:return Q;
case 4:{const v=ev(n[2]);if(n[1]=='+')return v;const x=pn(v);return E(x)?x:-x||0;}
case 5:{const x=pn(ev(n[1]));return E(x)?x:x/100;}
case 3:return Object.hasOwn(F,n[1])?F[n[1]](n[2]):Q;
default:{
const a=ev(n[2]),b=ev(n[3]),op=n[1];
if(op=='&'){const s=pt(a);if(E(s))return s;const t=pt(b);return E(t)?t:s+t;}
if(bp(op)==1){
if(E(a))return a;if(E(b))return b;
const o=od(a,b);
return{'=':o==0,'<>':o!=0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op];
}
const x=pn(a),y=pn(b);if(E(x))return x;if(E(y))return y;
if(op=='/')return y==0?D:fi(x/y);
if(op!='^')return fi(op=='+'?x+y:op=='-'?x-y:x*y);
if(x==0)return y<0?D:y==0?U:0;
return fi(x**y);
}
}
}
const fm=v=>E(v)?v.e:TB(v)?(v?'TRUE':'FALSE'):TS(v)?JSON.stringify(v):v===null?'0':''+v;
return o.map(x=>x.ref+'\t'+fm(G(x.c,x.r))+'\n').join('');
}
for(const id of fs.readdirSync(I)){
fs.mkdirSync(O+'/'+id,{recursive:true});
fs.writeFileSync(O+'/'+id+'/values.txt',run(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')));
}

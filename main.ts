import{readFileSync,writeFileSync,mkdirSync,readdirSync}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',J=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const VE='#VALUE!',D0='#DIV/0!',NM='#NUM!',RF='#REF!',NA='#N/A',NP='#NAME?',CI='#CIRC!';
const e=c=>({e:c});
const K=v=>v?.e!==undefined;
const F=x=>isFinite(x)?x:e(NM);
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>typeof v==='number'?v:v===null?0:K(v)?v:typeof v==='boolean'?+v:(v=NT.exec(v))?+v[1]/(v[2]?100:1):e(VE);
const T=v=>typeof v==='string'?v:v===null?'':K(v)?v:typeof v==='boolean'?(v?'TRUE':'FALSE'):String(+v.toPrecision(15));
const TF={TRUE:true,FALSE:false};
const B=v=>typeof v==='boolean'?v:K(v)?v:v===null?false:typeof v==='number'?!!v:TF[v.toUpperCase()]??e(NP);
const R=v=>typeof v==='number'?0:typeof v==='string'?1:2;
const O=(a,b)=>{
 if(a===null)a=[0,'',false][R(b)];
 if(b===null)b=[0,'',false][R(a)];
 const x=R(a),y=R(b);
 if(x!==y)return x<y?-1:1;
 if(x===1){a=a.toLowerCase();b=b.toLowerCase();}
 return a<b?-1:a>b?1:0;
};
const X=/\s*(?:([\d.]+)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d*(?::\$?[A-Z]\$?[1-9]\d*)?)|([A-Za-z_][\w.]*)|([<>=]{1,2}|[-+*/^&%(),]))/y;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function p(s){
 const T=[];let m;
 X.lastIndex=0;
 while(m=X.exec(s))T.push(m);
 let i=0;
 const o=v=>T[i]?.[5]===v;
 const bn=(n,w)=>()=>{let a=n();while(w.includes(T[i]?.[5])){const q=T[i++][5];a=[7,q,a,n()];}return a;};
 const pr=()=>{
  const t=T[i++];
  if(t[1]!==undefined)return[0,+t[1]];
  if(t[2]!==undefined)return[0,t[2].slice(1,-1).replaceAll('""','"')];
  if(t[3]!==undefined){
   const q=t[3].replaceAll('$','').split(':').map(at),a=q[0],b=q[1]||a;
   return b===a?[1,a[0],a[1]]:[2,Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])];
  }
  if(t[4]!==undefined){
   const w=t[4].toUpperCase();
   if(o('(')){
    i++;const A=[];
    if(!o(')')){A.push(cm());while(o(','))A.push(cm(i++));}
    i++;
    return[4,w,A];
   }
   return TF[w]!==undefined?[0,TF[w]]:[3,w];
  }
  const z=cm();
  i++;
  return z;
 };
 const pc=()=>{let a=o('-')||o('+')?[5,T[i++][5],pc()]:pr();while(o('%')){i++;a=[6,a];}return a;};
 const cm=bn(bn(bn(bn(bn(pc,'^'),'*/'),'+-'),'&'),'=<><><=>=');
 const t=cm();
 return t;
}
const c=s=>s[0]==="'"?s.slice(1):TF[s]??(/^-?\d*\.?\d+$/.test(s)?+s:s);
function s(cl){
 const at=[];
 for(const x of cl){
  const y=x[3][0]==='=';
  at[x[2]*32+x[1]]={a:y?p(x[3].slice(1)):null,v:y?undefined:c(x[3])};
 }
 function G(c,r){
  const x=at[r*32+c];
  if(!x)return null;
  if(!x.a||x.v!==undefined)return x.v;
  if(x.u)return e(CI);
  const ck=n=>Array.isArray(n)&&(n[0]===2&&c>=n[1]&&c<=n[3]&&r>=n[2]&&r<=n[4]||n.some(ck));
  if(ck(x.a)){x.v=e(CI);return x.v;}
  x.u=1;const v=V(x.a);x.u=0;
  return x.v=v===null?0:v;
 }
 const rc=n=>n[0]===2?n:n[0]===1?[2,n[1],n[2],n[1],n[2]]:null;
 const cs=a=>{const o=[];for(let r=a[2];r<=a[4];r++)for(let c=a[1];c<=a[3];c++)o.push(G(c,r));return o;};
 const mn=A=>{
  const o=[];
  for(const a of A){
   const t=rc(a);
   for(const y of t?cs(t):[N(V(a))]){if(K(y))return y;if(y===+y)o.push(y);}
  }
  return o;
 };
 const lk=(y,a,t)=>{
  const l=cs(a);
  let h=-1;
  for(let j=0;j<l.length;j++){
   const x=l[j];
   if(x===null||K(x)||R(x)!==R(y))continue;
   const o=O(x,y);
   if(t===0){if(o===0)return j;}
   else if(t===1?o<=0:o>=0)h=j;
   else break;
  }
  return h;
 };
 const Z=a=>{const y=N(V(a));return K(y)?y:y|0;};
 function sd(A,l){
  const t=T(V(A[0]));
  if(K(t))return t;
  const n=A[1]?Z(A[1]):1;
  if(K(n))return n;
  if(n<0)return e(VE);
  return l?t.slice(0,n):n?t.slice(-n):'';
 }
 function pt(A,j){
  let n=N(V(A[0]));
  if(K(n))return n;
  n=Math.floor(n);
  if(n<61||n>2958465)return e(NM);
  return+new Date((n-25569)*864e5).toISOString().slice([0,5,8][j],[4,7,10][j]);
 }
 const ag=(A,f,d)=>{const x=mn(A);return K(x)?x:x.length?f(x):d;};
 const lu=A=>{const z=V(A[0]);if(K(z))return z;if(z===null)return e(NA);const t=rc(A[1]);if(!t)return e(VE);return[z,t];};
 const FN={
  SUM:A=>ag(A,x=>F(x.reduce((a,b)=>a+b)),0),
  AVERAGE:A=>ag(A,x=>F(x.reduce((a,b)=>a+b)/x.length),e(D0)),
  MIN:A=>ag(A,x=>Math.min(...x),0),
  MAX:A=>ag(A,x=>Math.max(...x),0),
  COUNT:A=>{let n=0;for(const a of A){const t=rc(a);if(t){n+=cs(t).filter(w=>w===+w).length;continue;}const w=V(a);if(w!==null&&!K(N(w)))n++;}return n;},
  IF:A=>{const t=B(V(A[0]));return K(t)?t:t?V(A[1]):A[2]?V(A[2]):false;},
  VLOOKUP:A=>{const q=lu(A);if(K(q))return q;const[z,t]=q;const c=Z(A[2]);if(K(c))return c;const ap=A[3]?B(V(A[3])):true;if(K(ap))return ap;if(c<1)return e(VE);if(c>t[3]-t[1]+1)return e(RF);const j=lk(z,[2,t[1],t[2],t[1],t[4]],ap?1:0);return j<0?e(NA):G(t[1]+c-1,t[2]+j);},
  INDEX:A=>{const t=rc(A[0]);if(!t)return e(VE);let r=Z(A[1]);if(K(r))return r;let c=1;if(A[2]){c=Z(A[2]);if(K(c))return c;}else if(t[2]===t[4]&&t[3]>t[1]){c=r;r=1;}if(r<1||c<1)return e(VE);if(r>t[4]-t[2]+1||c>t[3]-t[1]+1)return e(RF);return G(t[1]+c-1,t[2]+r-1);},
  MATCH:A=>{const q=lu(A);if(K(q))return q;const[z,t]=q;let m=1;if(A[2]){m=Z(A[2]);if(K(m))return m;m=Math.sign(m);}if(t[2]!==t[4]&&t[1]!==t[3])return e(NA);const j=lk(z,t,m);return j<0?e(NA):j+1;},
  CONCAT:A=>{let s='';for(const a of A){const t=rc(a);for(const w of t?cs(t):[V(a)]){const u=T(w);if(K(u))return u;s+=u;}}return s;},
  LEFT:A=>sd(A,1),
  RIGHT:A=>sd(A,0),
  LEN:A=>{const t=T(V(A[0]));return K(t)?t:t.length;},
  DATE:A=>{const q=[];for(const a of A){const x=Z(a);if(K(x))return x;q.push(x);}if(q[0]<1900||q[0]>9999)return e(NM);const s=Date.UTC(q[0],q[1]-1,q[2])/864e5+25569;return s<61||s>2958465?e(NM):s;},
  YEAR:A=>pt(A,0),
  MONTH:A=>pt(A,1),
  DAY:A=>pt(A,2),
 };
 const D=[
  n=>n[1],
  n=>G(n[1],n[2]),
  ()=>e(VE),
  ()=>e(NP),
  n=>(FN[n[1]]||(()=>e(NP)))(n[2]),
  n=>{const a=V(n[2]);if(n[1]==='+')return a;const x=N(a);return K(x)?x:-x;},
  n=>{const x=N(V(n[1]));return K(x)?x:x/100;},
  n=>{const o=n[1],a=V(n[2]),b=V(n[3]);
  if(o==='&'){const s=T(a);if(K(s))return s;const t=T(b);return K(t)?t:s+t;}
  if('=<><><=>='.includes(o)){if(K(a))return a;if(K(b))return b;const r=O(a,b);return{'=':r===0,'<>':r!==0,'<':r<0,'>':r>0,'<=':r<=0,'>=':r>=0}[o];}
  const x=N(a);if(K(x))return x;
  const y=N(b);if(K(y))return y;
  if(o==='/')return y===0?e(D0):F(x/y);
  if(o!=='^')return F(o==='+'?x+y:o==='-'?x-y:x*y);
  if(x===0&&y===0)return e(NM);
  if(x===0&&y<0)return e(D0);
  const q=x**y;
  return q!==q?e(NM):F(q);},
 ];
 const V=n=>D[n[0]](n);
 return G;
}
const z=v=>K(v)?v.e:typeof v==='boolean'?(v?'TRUE':'FALSE'):typeof v==='string'?JSON.stringify(v):v===null?'0':String(v);
for(const id of readdirSync(I).sort()){
 const cl=readFileSync(I+'/'+id+'/workbook.txt','utf8').split('\n').filter(l=>l).map(l=>{const p=l.split('\t'),q=at(p[0]);return[p[0],q[0],q[1],p[1]];}),gt=s(cl);
 mkdirSync(J+'/'+id,{recursive:true});
 writeFileSync(J+'/'+id+'/values.txt',cl.map(x=>x[3][0]==='='?x[0]+'\t'+z(gt(x[1],x[2]))+'\n':'').join(''));
}

/* Utilitats del banc de pràctica estocàstica de 3r ESO. No modifiquen l'examen. */
(function(root){
  'use strict';
  const r=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  const nz=()=>[r(-5,-1),r(1,5)][r(0,1)];
  const p=(a,b)=>'('+a+'; '+b+')';
  const clean=s=>String(s).trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[−–]/g,'-').replace(/²/g,'^2').replace(/³/g,'^3').replace(/[·×*]/g,'*').replace(/\s+/g,'');
  const f=n=>String(Number(n.toFixed(7))).replace('.',',');
  const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=r(0,i);[a[i],a[j]]=[a[j],a[i]];}return a;};
  function ex(question,correct,others,guide,solution,openHint,coverageOpenCheck=x=>clean(x)===clean(correct)){
    const wrong=[...new Set(others)].filter(s=>!coverageOpenCheck(s));if(wrong.length<3||!coverageOpenCheck(correct))throw Error(question);
    return {question,correct,options:mix([correct,...wrong.slice(0,3)]),guide:[guide],solution:[solution],openHint,coverageOpenCheck};
  }
  function num(q,n,others,g,s){
    const c=f(n),v=Number(c.replace(',','.'));
    return ex(q,c,[...others,v+1,v-1,v+2,v-2].map(f),g,s,'Escriu només el valor numèric.',x=>{
      const z=clean(x);if(/^[+-]?\d+(?:[.,]\d+)?$/.test(z))return Number(z.replace(',','.'))===v;
      if(/^[+-]?\d+\/\d+$/.test(z)){const [a,b]=z.split('/').map(Number);return b>0&&Math.abs(a/b-v)<1e-8;}
      return false;
    });
  }
  function pair(q,a,b,others,g,s){
    const c=p(a,b);
    return ex(q,c,[...others,[a+1,b],[a,b+1],[a-1,b],[a,b-1]].map(([x,y])=>p(x,y)),g,s,'Escriu el parell en ordre, com ara (2; −1).',x=>{
      const t=clean(x);if(t.startsWith('(')!==t.endsWith(')'))return false;
      const m=/^([+-]?\d+)[,;]([+-]?\d+)$/.exec(t.replace(/^\(|\)$/g,''));
      return Boolean(m)&&Number(m[1])===a&&Number(m[2])===b;
    });
  }
  function roots(q,a,b,others,g,s){
    const aa=Math.min(a,b),bb=Math.max(a,b),raw=[...others,[aa+1,bb],[aa,bb+1],[aa-1,bb],[aa,bb-1]],c=p(aa,bb);
    return ex(q,c,raw.map(([x,y])=>p(x,y)),g,s,'Escriu les dues arrels separades per «;», en qualsevol ordre.',x=>{
      const t=clean(x);if(t.startsWith('(')!==t.endsWith(')'))return false;
      const m=/^([+-]?\d+)[,;]([+-]?\d+)$/.exec(t.replace(/^\(|\)$/g,''));
      if(!m)return false;const u=Number(m[1]),v=Number(m[2]);return Math.min(u,v)===aa&&Math.max(u,v)===bb;
    });
  }
  const letter=(q,c,g,s)=>ex(q,c,['A','B','C','D'],g,s,'Escriu A, B, C o D.');
  const form=(q,c,others,g,s,also=[])=>ex(q,c,others,g,s,'Escriu l’expressió demanada: pots fer servir ^2 per a x².',x=>[c,...also].map(y=>clean(y).replace(/\*/g,'')).includes(clean(x).replace(/\*/g,'')));
  function course(id){
    const key='mi.3eso.estocastic.'+id+'.domini.v1';
    const task=(name,level,anchor,rows)=>({id:name,family:name,level,cases:rows.map(([variant,type,make])=>({id:variant,make:()=>({...make(),type,topicId:id,course:'3r',familyAnchor:anchor,allowOpen:true})}))});
    const bank=tasks=>Object.freeze({tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),restart(){root.MIPracticeMastery.clear(key);return this.create();}});
    return {task,bank,r,nz,p,f,num,pair,roots,letter,form};
  }
  root.MIEstocastic3ESO=Object.freeze({course});
})(window);

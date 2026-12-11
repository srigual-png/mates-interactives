/* Patrons i terme general de 2n: nuclis didàctics provisionals, amb la classificació revisada. */
(function(root){
  'use strict';
  const key='mi.2eso.algebraic.patrons.domini.v1',r=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  const dec=x=>String(Number(x.toFixed(8))).replace('.',',');
  const norm=x=>String(x).trim().toLowerCase().replace(/−/g,'-').replace(/([a-z])\^?2/g,'$1²').replace(/([a-z])\^?3/g,'$1³');
  function mix(a){const out=a.slice();for(let i=out.length-1;i>0;i--){const j=r(0,i);[out[i],out[j]]=[out[j],out[i]];}return out;}
  const task=(id,level,rows)=>({id,family:id,level,cases:rows.map(([caseId,make])=>({id:caseId,make:()=>({...make(),familyId:id,diff:level})}))});
  function ex(type,q,c,wrong,guide,solution,check,facts,openHint,anchor){
    c=String(c);
    const choices=[...new Set(wrong.map(String))].filter(v=>!check(v));
    if(choices.length<3||!check(c))throw Error('Cas no vàlid: '+q);
    return {topicId:'patrons',course:'2n',type,question:q,correct:c,options:mix([c,...choices.slice(0,3)]),
      guide:[guide],solution:Array.isArray(solution)?solution:[solution],allowOpen:true,coverageOpenCheck:check,facts,openHint,familyAnchor:anchor};
  }
  function num(t,q,v,u,h,s,f,a){
    v=Number(v.toFixed(8));
    const show=x=>dec(x)+(u?' '+u:'');
    const check=x=>{
      const m=norm(x).match(/^(-?\d+(?:[,.]\d+)?)\s*([a-z²³%°]*)$/);
      return !!m&&Number(m[1].replace(',','.'))===v&&m[2]===u.toLowerCase();
    };
    const wrong=[v+1,v+2,v-1,-v,v+3];
    return ex(t,q,show(v),wrong.map(show),h,s+' Resultat: '+show(v)+'.',check,f,
      u?'Escriu el valor i la unitat '+u+'.':'Escriu només el valor numèric.',a);
  }
  function choice(t,q,opts,i,h,s,f,a){
    const l=['A','B','C','D'];return ex(t,q+'<br>'+opts.map((v,j)=>'<b>'+l[j]+'.</b> '+v).join('<br>')+'<br>Escriu o tria la lletra.',
      l[i],l,h,s,x=>norm(x)===l[i].toLowerCase(),f,'Indica només la lletra.',a);
  }
  const tasks=[];
  function group(id,level,anchor,rows){
    tasks.push(task(id,level,rows.map(([id,t,make],i)=>[id,()=>{
      const a=r(3,8),d=r(2,5),n=r(10,15);
      const [q,v,g]=make(a,d,n);
      return num(t,q,v,'',g,g,{id,a,d,n},anchor);
    }])));
  }
  function formula(input){
    const s=norm(input).replace(/\s|\*/g,'').replace(/^a_?n=/,'');
    if(!/^[+-]?(?:\d*n|\d+)(?:[+-](?:\d*n|\d+))*$/.test(s))return null;
    const terms=s.match(/[+-]?(?:\d*n|\d+)/g), out=[0,0];
    for(const item of terms){
      if(item.endsWith('n')){const c=item.slice(0,-1);out[0]+=c===''||c==='+'?1:c==='-'?-1:Number(c);}
      else out[1]+=Number(item);
    }
    return out.every(Number.isSafeInteger)?out:null;
  }
  function equation(t,q,m,b,g,f,anchor){
    const show=(m,b)=>(m===1?'':m===-1?'−':String(m).replace('-','−'))+'n'+(b===0?'':b>0?' + '+b:' − '+Math.abs(b));
    const check=input=>{const spec=formula(input);return spec!==null&&spec[0]===m&&spec[1]===b;};
    const result=show(m,b);
    return ex(t,q,result,[[m,b+1],[-m,b],[m,b-1],[m+1,b],[2*m,b]].filter(x=>x[0]!==0).map(x=>show(...x)),
      g,g+' La regla és aₙ = '+result+'.',check,f,'Escriu la regla simplificada en n, per exemple 3n + 2.',anchor);
  }
  group('llegir-increments',1,'successio',[
    ['terme-seguent',1,(a,d,n)=>['Quin és el terme següent si l’increment es manté? '+[a,a+d,a+2*d,a+3*d].join(', ')+', …',a+4*d,'Resta dos termes consecutius per trobar l’increment i aplica’l al darrer.']],
    ['diferencia-decreixent',3,(a,d,n)=>['Quina diferència (terme següent menys terme anterior) és comuna a la successió '+[a+3*d,a+2*d,a+d,a].join(', ')+'?',-d,'Quan la successió baixa, la diferència comuna porta signe negatiu.']],
    ['terme-intermedi',1,(a,d,n)=>['Quin terme falta en aquesta successió amb diferència constant? '+[a,'?',a+2*d,a+3*d].join(', ')+'.',a+d,'Troba la diferència amb els dos darrers termes i suma-la al primer.']]
  ]);
  group('substituir-en-formula',1,'terme-general',[
    ['calcular-un-terme',5,(a,d,n)=>['El terme general és aₙ = '+d+'n + '+a+'. Quin valor té el terme de la posició '+n+'?',d*n+a,'Substitueix n per la posició indicada; multiplica i suma.']],
    ['omplir-forat-a-la-taula',6,(a,d,n)=>['A la taula d’aₙ = '+d+'n + '+a+' hi ha els valors per n = 1, 2, 3 i 4. Falta el valor de n = 3; quin és?',3*d+a,'Substitueix n per 3 a la fórmula i calcula el resultat.']],
    ['comparar-dos-valors',6,(a,d,n)=>['Tenim aₙ = '+d+'n + '+a+'. Quina és la diferència a₇ − a₄?',3*d,'Calcula independentment els termes 7 i 4 i resta els resultats.']]
  ]);
  group('terme-llunya',2,'terme-general',[
    ['terme-llunya-successio',2,(a,d,n)=>['Una successió amb diferència constant comença '+[a,a+d,a+2*d].join(', ')+'. Quant val el terme '+n+'?',a+(n-1)*d,'Entre la posició 1 i la demanada hi ha n − 1 salts.']],
    ['terme-llunya-des-de-dos-no-consecutius',2,(a,d,n)=>['En una successió aritmètica a₂ = '+(a+d)+' i a₅ = '+(a+4*d)+'. Quant val el terme '+n+'?',a+(n-1)*d,'Troba la diferència dividint el canvi entre els termes coneguts pel nombre de salts.']],
    ['posicio-des-del-terme',2,(a,d,n)=>['Una successió aritmètica comença '+[a,a+d,a+2*d].join(', ')+'. A quina posició apareix el valor '+(a+(n-1)*d)+'?',n,'Resta el primer terme, divideix pel pas i suma una posició.']]
  ]);
  tasks.push(task('formular-regla',2,[
    ['regla-des-de-successio',()=>{const a=r(3,8),d=r(2,5);return equation(4,'La successió comença '+[a,a+d,a+2*d,a+3*d].join(', ')+'. Escriu el terme general en la forma kn + b.',d,a-d,'La diferència dona el coeficient de n. La regla ha de tornar el primer terme quan n = 1.',{id:'regla-des-de-successio',a,d},'formes-equivalents');}],
    ['regla-des-de-taula',()=>{const a=r(3,8),d=r(2,5);return equation(7,'Una taula d’una progressió aritmètica mostra: a₂ = '+(a+d)+', a₅ = '+(a+4*d)+'. Escriu el terme general en la forma kn + b.',d,a-d,'Divideix el canvi per tres salts. Substitueix n = 2 amb la diferència trobada per deduir el terme fix.',{id:'regla-des-de-taula',a,d},'taules-figures');}],
    ['regla-de-figura',()=>{const a=r(3,8),d=r(2,5);return equation(8,'La figura 1 té '+a+' rajoles. Cada figura següent incorpora '+d+' rajoles respecte de l’anterior. Escriu el nombre de rajoles de la figura n en la forma kn + b.',d,a-d,'Comença amb les rajoles de la figura 1 i afegeix el pas n − 1 vegades.',{id:'regla-de-figura',a,d},'taules-figures');}]
  ]));
  root.MIAlgebraicMasteryPatrons2ESO=Object.freeze({key,tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),
    restart:()=>{root.MIPracticeMastery.clear(key);return root.MIPracticeMastery.create(tasks,{key});}});
})(window);

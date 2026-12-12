(function(root){
  'use strict';
  const topicId='linealsQuad4t',key='mi.4eso.algebraic.linealsQuad4t.domini.v1';
  const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  const norm=s=>String(s).trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/−/g,'-').replace(/\s+/g,'');
  const pair=(x,y)=>'('+x+', '+y+')';
  function qa(question,correct,wrong,guide,explain,alts=[]){
    const val=String(correct),options=[val,...wrong.map(String)];
    for(let i=options.length-1;i>0;i--){const j=R(0,i);[options[i],options[j]]=[options[j],options[i]];}
    const valid=[val,...alts];if(val.startsWith('('))valid.push(val.slice(1,-1),val.replace(',',';'),val.slice(1,-1).replace(',',';'));
    return {question,correct:val,options,guide:[guide],solution:[explain],allowOpen:true,openHint:'Escriu el resultat en la forma demanada.',
      coverageOpenCheck:s=>valid.some(a=>norm(a)===norm(s))};
  }
  const family=(id,level,familyAnchor,entries)=>({id,family:id,level,cases:entries.map(([key,make])=>({id:key,make:()=>({...make(),type:id,topicId,course:'4t',familyAnchor:({"vèrtex-per-forma": "vertex", "zeros-des-de-factors": "zeros", "pendent-des-dos-punts": "pendent", "maxim-context": "vertex", "zero-positiu-en-context": "zeros"})[key]||familyAnchor})}))});
  const pq=(q,x,y,g,e)=>qa(q,pair(x,y),[pair(x+1,y),pair(x,y-1),pair(x-1,y+1)],g,e);
  const nq=(q,v,g,e,d=1)=>qa(q,v,[v-d,v+d,v+2*d],g,e);
  const tasks=[

    family('llegir-una-formula',1,'lineal',[
      ['pendent',()=>{const a=R(2,6),b=R(2,8);return nq(`Quina pendent té y = −${a}x + ${b}?`,-a,'El pendent és el nombre que multiplica x.',`El pendent és ${-a}.`);}],
      ['vèrtex-per-forma',()=>{const a=R(2,6),b=R(2,8);return pq(`Quin és el vèrtex (x, y) de y = (x − ${a})² + ${b}?`,a,b,'El quadrat val zero quan x és igual al valor restat.',`A x = ${a}, y = ${b}, el mínim.`);}],
      ['zeros-des-de-factors',()=>{const a=R(2,5),b=R(6,9);return nq(`Quin és el zero més petit de f(x) = (x − ${a})(x − ${b})?`,a,'El producte s’anul·la quan qualsevol factor val zero.',`Els zeros són ${a} i ${b}; el més petit és ${a}.`);}]
    ]),
    family('reconstruir-i-interpretar',2,'models',[
      ['pendent-des-dos-punts',()=>{const a=R(2,7),x=R(1,4),y=R(2,7),d=R(2,5);return nq(`Quin pendent té la recta que passa per ${pair(x,y)} i ${pair(x+d,y-a*d)}?`,-a,'Calcula Δy/Δx, respectant els signes.',`m = ${-a*d}/${d} = ${-a}.`);}],
      ['maxim-context',()=>{const h=R(2,6),k=R(8,15),a=R(2,4);return pq(`L’alçada d’un salt és h(t) = ${k} − ${a}(t − ${h})². Dona el parell (temps, alçada) del màxim.`,h,k,'Com que es resta un quadrat, el màxim apareix quan aquest val zero.',`t = ${h} dona h = ${k}; la resta de temps resten una quantitat positiva.`);}],
      ['zero-positiu-en-context',()=>{const k=R(2,7),a=R(2,4);return nq(`Una alçada modelitzada per h(t) = ${a*k*k} − ${a}t² torna a zero després de t = 0. En quin instant positiu?`,k,'Iguala a zero i descarta l’arrel negativa del temps.',`t² = ${k*k}; per a t > 0 obtenim ${k}.`);}]
    ])
  ];
  root.MIAlgebraicLinealsquadMastery4ESO=Object.freeze({tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),restart(){root.MIPracticeMastery.clear(key);return this.create();}});
})(window);

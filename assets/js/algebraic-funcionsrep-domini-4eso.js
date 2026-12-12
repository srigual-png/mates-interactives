(function(root){
  'use strict';
  const topicId='funcionsRep4t',key='mi.4eso.algebraic.funcionsRep4t.domini.v1';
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
  const family=(id,level,familyAnchor,entries)=>({id,family:id,level,cases:entries.map(([key,make])=>({id:key,make:()=>({...make(),type:id,topicId,course:'4t',familyAnchor:({"detectar-no-funcio": "funcio"})[key]||familyAnchor})}))});
  const pq=(q,x,y,g,e)=>qa(q,pair(x,y),[pair(x+1,y),pair(x,y-1),pair(x-1,y+1)],g,e);
  const nq=(q,v,g,e,d=1)=>qa(q,v,[v-d,v+d,v+2*d],g,e);
  const tasks=[

    family('imatges-i-taules',1,'imatge',[
      ['llegir-imatge',()=>{const a=R(2,7);return nq(`La taula té les parelles (1, ${a}), (2, ${a+3}) i (3, ${a+6}). Quina és la imatge de 2?`,a+3,'Busca la sortida que correspon a l’entrada 2.',`La parella de la taula és (2, ${a+3}).`);}],
      ['llegir-preimatge',()=>{const a=R(2,6);return nq(`Una màquina retorna ${2*a} quan hi entra ${a} i ${2*a+2} quan hi entra ${a+1}. Quina preimatge té ${2*a+2} en aquestes dades?`,a+1,'La preimatge és l’entrada que ha produït la sortida.',`La sortida ${2*a+2} prové de ${a+1}.`);}],
      ['parell-valid',()=>{const a=R(2,5),b=R(2,6),x=R(1,4);return pq(`El punt de la gràfica de f(x) = ${a}x + ${b} amb abscissa x = ${x} té quines coordenades (x, y)?`,x,a*x+b,'Conserva x i calcula y amb la fórmula.',`f(${x}) = ${a*x+b}; el punt és ${pair(x,a*x+b)}.`);}]
    ]),
    family('domini-i-canvi-de-representacio',2,'domini',[
      ['preimatges-per-simetria',()=>{const k=R(2,5),b=R(1,7);return nq(`En la funció f(x) = x² + ${b}, quina és la preimatge negativa de ${k*k+b}?`,-k,'Aïlla x²; hi ha dues preimatges reals per a un quadrat positiu.',`x² = ${k*k}, així que la preimatge negativa és ${-k}.`);}],
      ['domini-discret-contextual',()=>{const n=R(3,8),u=R(2,6);return nq(`En un joc pots fer de 0 a ${n} torns. Cada torn puntua ${u}. Quants valors diferents té el recorregut de la funció puntuació total?`,n+1,'Compta els torns possibles incloent el cas 0; totes les puntuacions són diferents.',`Els torns són 0, 1, …, ${n}: hi ha ${n+1} puntuacions.`);}],
      ['detectar-no-funcio',()=>{const a=R(2,6),b=R(1,4);return nq(`En les parelles (${a}, ${b}), (${a+1}, ${b+1}) i (${a}, ${b+2}) un valor d’entrada trenca la condició de ser funció. Quin valor és?`,a,'Una mateixa entrada no pot tenir dues sortides diferents.',`Amb entrada ${a} hi ha dues sortides, ${b} i ${b+2}.`);}]
    ])
  ];
  root.MIAlgebraicFuncionsrepMastery4ESO=Object.freeze({tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),restart(){root.MIPracticeMastery.clear(key);return this.create();}});
})(window);

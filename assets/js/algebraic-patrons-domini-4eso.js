(function(root){
  'use strict';
  const topicId='patrons4t',key='mi.4eso.algebraic.patrons4t.domini.v1';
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
  const family=(id,level,familyAnchor,entries)=>({id,family:id,level,cases:entries.map(([key,make])=>({id:key,make:()=>({...make(),type:id,topicId,course:'4t',familyAnchor:({"traduir-preu-fix-variable": "context", "comparar-dos-plans": "context"})[key]||familyAnchor})}))});
  const pq=(q,x,y,g,e)=>qa(q,pair(x,y),[pair(x+1,y),pair(x,y-1),pair(x-1,y+1)],g,e);
  const nq=(q,v,g,e,d=1)=>qa(q,v,[v-d,v+d,v+2*d],g,e);
  const tasks=[

    family('regla-i-increment',1,'regularitat',[
      ['trobar-increment',()=>{const a=R(5,9),d=R(2,5);return nq(`La successió ${a}, ${a+d}, ${a+2*d}, … té diferència constant. Quin és el canvi d’un terme al següent?`,d,'Resta el primer terme al segon.',`${a+d} − ${a} = ${d}.`);}],
      ['avaluar-regla',()=>{const k=R(2,6),b=R(2,8),n=R(4,8);return nq(`El terme de posició n és a(n) = ${k}n + ${b}. Quin valor té a(${n})?`,k*n+b,'Substitueix n per la posició donada.',`${k}·${n} + ${b} = ${k*n+b}.`);}],
      ['posicio-a-partir-del-terme',()=>{const k=R(2,5),b=R(3,8),n=R(4,9);return nq(`Quina posició n ocupa el terme ${k*n+b} si a(n) = ${k}n + ${b}?`,n,'Iguala l’expressió al valor conegut i aïlla n.',`n = (${k*n+b} − ${b})/${k} = ${n}.`);}]
    ]),
    family('equivalencia-i-model',1,'equivalencia',[
      ['reduir-termes',()=>{const a=R(2,7),b=R(2,5);return nq(`Quin coeficient té x en simplificar ${a}(x + 2) + ${b}x?`,a+b,'Distribueix i agrupa només termes en x.',`${a}x + ${b}x = ${a+b}x.`);}],
      ['recuperar-constant',()=>{const a=R(2,5),b=R(2,6),c=R(2,4);return nq(`En simplificar ${a}(x + ${b}) − ${c}, quin és el terme independent?`,a*b-c,'Després de distribuir, recull els termes sense x.',`${a}·${b} − ${c} = ${a*b-c}.`);}],
      ['traduir-preu-fix-variable',()=>{const fix=R(4,10),u=R(2,5),n=R(2,7);return nq(`Una activitat costa ${fix} € d’inscripció i ${u} € per sessió. Quin cost total té per a ${n} sessions?`,fix+u*n,'El pagament fix se suma una sola vegada.',`${fix} + ${u}·${n} = ${fix+u*n} €.`);}]
    ]),
    family('reconstruir-i-contrastar',2,'validar',[
      ['inferir-constant-amb-dos-punts',()=>{const k=R(2,5),b=R(2,8),a=2,c=5;return nq(`Una successió segueix la regla a(n) = kn + b. Si a(2) = ${k*a+b} i a(5) = ${k*c+b}, quin b té?`,b,'Troba el canvi per posició a partir dels dos termes donats.',`k = (${k*c+b} − ${k*a+b})/3 = ${k}; b = ${k*a+b} − 2·${k} = ${b}.`);}],
      ['comparar-dos-plans',()=>{const a=R(2,4),d=R(2,4),b=R(3,7),n=R(3,8);return nq(`El pla A val ${b+d*n} € fixos més ${a} € per ús. El pla B val ${b} € fixos més ${a+d} € per ús. Per a quants usos tenen el mateix preu?`,n,'Iguala els dos models de preu.',`La diferència fixa és ${d*n} € i la diferència per ús és ${d} €; coincideixen a ${n} usos.`);}],
      ['descartar-model-lineal',()=>{const k=R(2,4),b=R(2,7),d=R(1,3);return nq(`Una taula mostra a(1) = ${k+b}, a(2) = ${2*k+b} i a(4) = ${4*k+b+d}. Si els dos primers punts segueixen una regla lineal i la fas servir per predir a(4), de quant és l’error absolut de la predicció?`,d,'Estén només la regla dels dos primers valors i compara amb la dada observada.',`La predicció és ${4*k+b}; la dada és ${4*k+b+d}. L’error és ${d}.`);}]
    ]),
    family('patrons-no-lineals',2,'regularitat',[
      ['punts-quadrats',()=>{const n=R(4,8),c=R(2,5);return nq(`La figura n té n files de n punts i, a més, ${c} punts fixos. Quants punts té la figura ${n}?`,n*n+c,'Separa el quadrat de punts i els punts fixos.',`${n}² + ${c} = ${n*n+c}.`);}],
      ['diferencia-quadrats',()=>{const n=R(4,11);return nq(`Quants punts s’afegeixen en passar d’una graella quadrada de costat ${n} a una de costat ${n+1}?`,2*n+1,'Compara les dues àrees, o afegeix una fila i una columna sense duplicar la cantonada.',`${n+1}² − ${n}² = ${2*n+1}.`);}],
      ['numero-de-figura',()=>{const n=R(5,10),k=R(2,4);return nq(`Cada figura n té ${k} quadrats iguals, cadascun amb n files de n punts. Si hi ha ${k*n*n} punts, quina figura és?`,n,'Divideix pel nombre de quadrats i recupera el costat amb una arrel.',`n = √(${k*n*n}/${k}) = ${n}.`);}]
    ])
  ];
  root.MIAlgebraicPatronsMastery4ESO=Object.freeze({tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),restart(){root.MIPracticeMastery.clear(key);return this.create();}});
})(window);

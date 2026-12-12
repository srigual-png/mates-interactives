(function(root){
  'use strict';
  const topicId='regressioPrediccions4t',key='mi.4eso.estocastic.regressioPrediccions4t.domini.v1';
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
  const family=(id,level,familyAnchor,entries)=>({id,family:id,level,cases:entries.map(([key,make])=>({id:key,make:()=>({...make(),type:id,topicId,course:'4t',familyAnchor:({"interpretar-pendent": "recta", "delimitar-interpolacio": "limits", "residu-amb-signe": "model", "correlacio-no-basta": "causalitat"})[key]||familyAnchor})}))});
  const pq=(q,x,y,g,e)=>qa(q,pair(x,y),[pair(x+1,y),pair(x,y-1),pair(x-1,y+1)],g,e);
  const nq=(q,v,g,e,d=1)=>qa(q,v,[v-d,v+d,v+2*d],g,e);
  const tasks=[

    family('llegir-i-predir',1,'prediccio',[
      ['substitucio-prediccio',()=>{const m=R(2,5),b=R(3,8),x=R(2,6);return nq(`La recta d’ajust és ŷ = ${m}x + ${b}. Quin valor prediu per a x = ${x}?`,m*x+b,'Substitueix x a la recta d’ajust.',`ŷ = ${m}·${x} + ${b} = ${m*x+b}.`);}],
      ['interpretar-pendent',()=>{const m=R(2,6),b=R(3,8);return nq(`El model prediu y = ${b} − ${m}x. Si x augmenta una unitat, quin canvi signat prediu el model en y?`,-m,'El coeficient de x és el canvi per unitat.',`El canvi és ${-m}, una baixada de ${m} unitats.`);}],
      ['delimitar-interpolacio',()=>{const a=R(2,5),b=a+5;return qa(`Les x observades van de ${a} a ${b}. Predir per a x = ${a+2} és interpolar, extrapolar, observar exactament o fer una mitjana?`,'interpolar',['extrapolar','observar exactament','fer una mitjana'],'Comprova si la nova x és dins del rang observat.','És dins del rang: la predicció és una interpolació.',['interpolació']);}]
    ]),
    family('avaluar-model-i-conclusio',2,'limits',[
      ['residu-amb-signe',()=>{const m=R(2,5),b=R(2,7),x=R(2,6),d=R(2,5);return nq(`Una recta d’ajust és ŷ = ${m}x + ${b}. Per a x = ${x}, s’observa y = ${m*x+b-d}. Quin és el residu y − ŷ?`,-d,'Calcula primer la predicció i resta-la del valor real.',`ŷ = ${m*x+b}; y − ŷ = ${m*x+b-d} − ${m*x+b} = ${-d}.`);}],
      ['comparar-extrapolacions',()=>{const b=R(7,12);return qa(`Una recta s’ha ajustat amb dades de 0 a ${b}. Quina predicció requereix més prudència per la distància al rang observat: x = ${b+1} o x = ${b+12}? Escriu l’abscissa.`,String(b+12),[String(b+1),String(b),String(b-1)],'Ambdues x són fora del rang; compara com n’és de lluny cadascuna.',`La x = ${b+12} és a 12 unitats del límit, en comptes d’una.`);}],
      ['correlacio-no-basta',()=>qa('Les vendes de gelat i les visites a la platja tenen una relació lineal positiva. Quina variable comuna és plausible: temperatura, número de tiquet, ordre alfabètic o color del bolígraf?','temperatura',['número de tiquet','ordre alfabètic','color del bolígraf'],'Pensa en una causa externa que pugui fer créixer totes dues quantitats.','La calor pot afavorir alhora el gelat i les visites a la platja.',['la temperatura','temperatura ambiental'])]
    ])
  ];
  root.MIEstocasticRegressiopredMastery4ESO=Object.freeze({tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),restart(){root.MIPracticeMastery.clear(key);return this.create();}});
})(window);

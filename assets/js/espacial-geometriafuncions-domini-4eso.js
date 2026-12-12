(function(root){
  'use strict';
  const topicId='geometriaFuncions4t',key='mi.4eso.espacial.geometriaFuncions4t.domini.v1';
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
  const family=(id,level,familyAnchor,entries)=>({id,family:id,level,cases:entries.map(([key,make])=>({id:key,make:()=>({...make(),type:id,topicId,course:'4t',familyAnchor:({'tall-vertical-recta':'rectes','quadrants-hiperbola':'hiperboles'})[key]||familyAnchor})}))});
  const pq=(q,x,y,g,e)=>qa(q,pair(x,y),[pair(x+1,y),pair(x,y-1),pair(x-1,y+1)],g,e);
  const nq=(q,v,g,e,d=1)=>qa(q,v,[v-d,v+d,v+2*d],g,e);
  const tasks=[

    family('elements-de-la-grafica',1,'paraboles',[
      ['tall-vertical-recta',()=>{const m=R(2,5),b=R(-8,-2);return nq(`La recta y = ${m}x − ${-b} talla l’eix vertical en (0, y). Quina és l’ordenada y?`,b,'A l’eix vertical, x = 0.',`Posant x = 0 queda y = ${b}.`);}],
      ['eix-de-simetria',()=>{const a=R(2,7),b=R(1,5);return nq(`Quina abscissa x té l’eix de simetria de y = (x − ${a})² + ${b}?`,a,'El quadrat és zero al vèrtex i la simetria passa per aquest punt.',`x − ${a} = 0 dona x = ${a}.`);}],
      ['quadrants-hiperbola',()=>{const k=R(2,9),sg=R(0,1)?1:-1;return qa(`En quin quadrant és el punt de la gràfica y = ${sg*k}/x amb x = 2? Respon I, II, III o IV.`,sg>0?'I':'IV',[sg>0?'IV':'I','II','III'],'Amb x positiva, el signe de y coincideix amb el del numerador.',`x > 0 i y és ${sg>0?'positiva':'negativa'}, així que és al quadrant ${sg>0?'I':'IV'}.`,sg>0?['1']:['4']);}]
    ]),
    family('traslladar-i-reconstruir',2,'translacions',[
      ['dos-desplacaments',()=>{const a=R(2,5),b=R(2,6),u=R(1,3),v=R(2,7);return pq(`El vèrtex de y = (x − ${a})² + ${b} es desplaça ${u} unitats a l’esquerra i ${v} cap amunt. Quines són les noves coordenades (x, y) del vèrtex?`,a-u,b+v,'Troba primer el vèrtex original; després mou el punt en els dos eixos.',`El vèrtex ${pair(a,b)} passa a ${pair(a-u,b+v)}.`);}],
      ['inferir-traslacio',()=>{const a=R(3,8),b=R(2,5);return nq(`La paràbola y = (x − ${a})² es trasllada només verticalment fins que passa per ${pair(a+2,4-b)}. Quin desplaçament vertical signat s’hi ha aplicat?`,-b,'Calcula l’ordenada original a la mateixa abscissa i compara-la amb la nova.',`L’ordenada original era 2² = 4. La diferència és ${4-b} − 4 = ${-b}.`);}],
      ['paralella-que-passa-per-punt',()=>{const m=R(2,5),x=R(2,6),b=R(-7,1);return nq(`Traslladem verticalment la recta y = ${m}x + 2 fins que passa per ${pair(x,m*x+b)}. Quina ordenada a l’origen té la nova recta?`,b,'El desplaçament no canvia el pendent. Substitueix el punt a y = mx + b.',`b = ${m*x+b} − ${m}·${x} = ${b}.`);}]
    ])
  ];
  root.MIEspacialGeometriafuncionsMastery4ESO=Object.freeze({tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),restart(){root.MIPracticeMastery.clear(key);return this.create();}});
})(window);

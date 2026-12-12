(function(root){
  'use strict';
  const topicId='posicioRectesAmpC',key='mi.4eso.espacial.posicioRectesAmpC.domini.v1';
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
  const family=(id,level,familyAnchor,entries)=>({id,family:id,level,cases:entries.map(([key,make])=>({id:key,make:()=>({...make(),type:id,topicId,course:'4t',familyAnchor:({"coincident-escalada": "coincidents", "vertical-i-horitzontal": "perpendiculars", "resoldre-interseccio": "interseccions"})[key]||familyAnchor})}))});
  const pq=(q,x,y,g,e)=>qa(q,pair(x,y),[pair(x+1,y),pair(x,y-1),pair(x-1,y+1)],g,e);
  const nq=(q,v,g,e,d=1)=>qa(q,v,[v-d,v+d,v+2*d],g,e);
  const tasks=[

    family('classificar-dues-rectes',1,'classificacio',[
      ['parallel-no-coincident',()=>{const m=R(2,5),b=R(1,6);return qa(`Les rectes y = ${m}x + ${b} i y = ${m}x + ${b+2} són paral·leles, coincidents, secants no perpendiculars o perpendiculars?`,'paral·leles',['coincidents','secants no perpendiculars','perpendiculars'],'Mateix pendent. Compara les ordenades a l’origen.','Mateix pendent amb punts de tall diferents: paral·leles.',['paralleles']);}],
      ['coincident-escalada',()=>{const a=R(2,5),b=R(2,6),k=R(2,4);return qa(`Les rectes ${a}x − y + ${b} = 0 i ${k*a}x − ${k}y + ${k*b} = 0 són coincidents, paral·leles, secants no perpendiculars o perpendiculars?`,'coincidents',['paral·leles','secants no perpendiculars','perpendiculars'],'Comprova si tota l’equació s’ha multiplicat per la mateixa constant.',`La segona equació és ${k} vegades la primera; descriuen la mateixa recta.`);}],
      ['vertical-i-horitzontal',()=>{const a=R(2,7),b=R(3,8);return qa(`Les rectes x = ${a} i y = ${b} són perpendiculars, paral·leles, coincidents o secants no perpendiculars?`,'perpendiculars',['paral·leles','coincidents','secants no perpendiculars'],'La primera és vertical i la segona horitzontal.','Una vertical i una horitzontal es tallen formant 90°.');}]
    ]),
    family('interseccio-i-parametre',2,'parametres',[
      ['resoldre-interseccio',()=>{const x=R(2,5),b=R(3,7),m=R(2,5),y=m*x+b;return pq(`Troba el punt (x, y) on es tallen les rectes y = ${m}x + ${b} i x + y = ${x+y}.`,x,y,'Substitueix la primera expressió de y a la segona equació.',`(${m}+1)x + ${b} = ${x+y}; el punt és ${pair(x,y)}.`);}],
      ['parametre-per-parallelisme',()=>{const k=R(2,5),m=R(2,6);return nq(`Quin valor de a fa que ax − ${k}y + 7 = 0 sigui paral·lela a y = ${m}x − 1?`,k*m,'Aïllant y, el pendent de la primera recta és a dividit pel coeficient positiu indicat.',`Demanem a/${k} = ${m}: a = ${k*m}. Els talls són diferents.`);}],
      ['parametre-per-coincidencia',()=>{const a=R(2,6),b=R(3,8),k=R(2,5);return nq(`Quin valor de c fa coincidents ${a}x − y + ${b} = 0 i ${a*k}x − ${k}y + c = 0?`,b*k,'Pren el mateix factor per a tots els termes, inclòs el terme constant.',`El factor és ${k}, per tant c = ${k}·${b} = ${k*b}.`);}]
    ])
  ];
  root.MIEspacialPosiciorectesMastery4ESO=Object.freeze({tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),restart(){root.MIPracticeMastery.clear(key);return this.create();}});
})(window);

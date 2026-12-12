(function(root){
  'use strict';
  const topicId='components4t',key='mi.4eso.espacial.components4t.domini.v1';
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
  const family=(id,level,familyAnchor,entries)=>({id,family:id,level,cases:entries.map(([key,make])=>({id:key,make:()=>({...make(),type:id,topicId,course:'4t',familyAnchor})}))});
  const pq=(q,x,y,g,e)=>qa(q,pair(x,y),[pair(x+1,y),pair(x,y-1),pair(x-1,y+1)],g,e);
  const nq=(q,v,g,e,d=1)=>qa(q,v,[v-d,v+d,v+2*d],g,e);
  const tasks=[

    family('components-i-punts',1,'components',[
      ['extrem-menys-origen',()=>{const x=R(-4,4),y=R(-4,4),a=R(2,7),b=-R(1,6);return pq(`El vector AB té origen A${pair(x,y)} i extrem B${pair(x+a,y+b)}. Quines components (x, y) té?`,a,b,'Resta les coordenades d’A de les de B.',`B − A = ${pair(a,b)}.`);}],
      ['trobar-extrem',()=>{const x=R(-6,4),y=R(-5,5),a=R(2,7),b=R(2,6);return pq(`El vector AB té components ${pair(a,-b)} i comença a A${pair(x,y)}. Quines són les coordenades (x, y) de B?`,x+a,y-b,'Suma el vector al punt d’origen.',`B = A + AB = ${pair(x+a,y-b)}.`);}],
      ['trobar-origen',()=>{const x=R(-5,5),y=R(-4,4),a=R(1,6),b=R(1,6);return pq(`B${pair(x,y)} és l’extrem d’AB i el vector AB té components ${pair(-a,b)}. Troba les coordenades (x, y) d’A.`,x+a,y-b,'Ara l’incògnita és l’origen: resta el vector a B.',`A = B − AB = ${pair(x+a,y-b)}.`);}]
    ]),
    family('modul-i-problema-invers',2,'modul',[
      ['modul-des-de-punts',()=>{const k=R(2,5),x=R(-3,4),y=R(-3,4);return nq(`Calcula el mòdul del vector AB, on A${pair(x,y)} i B${pair(x+3*k,y-4*k)}.`,5*k,'Troba AB i aplica Pitàgores a les seves components.',`AB = ${pair(3*k,-4*k)} i |AB| = √(${(3*k)**2} + ${(4*k)**2}) = ${5*k}.`);}],
      ['recuperar-component',()=>{const k=R(2,7);return nq(`Un vector té mòdul ${5*k} i component horitzontal ${-4*k}. La seva component vertical és positiva. Quina és?`,3*k,'Aïlla y² a la fórmula del mòdul i tria el signe correcte.',`y = √(${(5*k)**2} − ${(4*k)**2}) = ${3*k}.`);}],
      ['comparacio-per-quadrats',()=>{const k=R(2,7);return nq(`Els vectors u = ${pair(3*k,4*k)} i v = ${pair(2*k,3*k)} tenen mòduls diferents. Calcula |u|² − |v|² sense fer cap arrel.`,12*k*k,'Suma els quadrats de cada parell i resta els resultats.',`|u|² = ${25*k*k}, |v|² = ${13*k*k}, diferència = ${12*k*k}.`,2);}]
    ])
  ];
  root.MIEspacialComponentsMastery4ESO=Object.freeze({tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),restart(){root.MIPracticeMastery.clear(key);return this.create();}});
})(window);

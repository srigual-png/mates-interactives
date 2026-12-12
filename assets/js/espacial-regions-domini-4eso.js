(function(root){
  'use strict';
  const topicId='regions4t',key='mi.4eso.espacial.regions4t.domini.v1';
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
  const family=(id,level,familyAnchor,entries)=>({id,family:id,level,cases:entries.map(([key,make])=>({id:key,make:()=>({...make(),type:id,topicId,course:'4t',familyAnchor:({'punt-a-la-regio':'fronteres','frontera-inclosa':'fronteres','seccio-vertical-del-sistema':'sistemes','tall-de-les-fronteres':'sistemes'})[key]||familyAnchor})}))});
  const pq=(q,x,y,g,e)=>qa(q,pair(x,y),[pair(x+1,y),pair(x,y-1),pair(x-1,y+1)],g,e);
  const nq=(q,v,g,e,d=1)=>qa(q,v,[v-d,v+d,v+2*d],g,e);
  const tasks=[

    family('zeros-fronteres-i-punts',1,'zeros',[
      ['trobar-zero',()=>{const m=R(2,4),x=R(3,7);return nq(`Quin és el zero de f(x) = ${m}x − ${m*x}?`,x,'Un zero és un valor de x on f(x) = 0.',`${m}x = ${m*x}; x = ${x}.`);}],
      ['punt-a-la-regio',()=>{const k=R(3,6),x=R(1,4);return qa(`Quin punt pertany a y < x + ${k}? Dona (x, y).`,pair(x,x+k-1),[pair(x,x+k),pair(x,x+k+1),pair(x-2,x+k-1)],'Substitueix cada punt i comprova la desigualtat estricta.',`Per a ${pair(x,x+k-1)}, ${x+k-1} < ${x+k}.`);}],
      ['frontera-inclosa',()=>{const k=R(2,8);return qa(`Quina és l’inequació de la regió situada per damunt de y = ${k}, inclosa la recta? Escriu l’inequació.`,`y ≥ ${k}`,[`y > ${k}`,`y ≤ ${k}`,`x ≥ ${k}`],'Per damunt vol dir y més gran; el signe inclou el cas igual.',`Els punts compleixen y ≥ ${k}.`,[`y>=${k}`,`${k}<=y`,`${k}≤y`]);}]
    ]),
    family('interseccions-i-sistemes',2,'interseccions',[
      ['dues-rectes',()=>{const a=R(2,6),b=R(1,5),x=R(2,5),c=(a-1)*x+b;return pq(`Troba el punt (x, y) d’intersecció de y = ${a}x + ${b} i y = x + ${c}.`,x,x+c,'Iguala les expressions i fes servir l’abscissa per obtenir l’ordenada.',`(${a}−1)x = ${c}−${b}; x = ${x}, y = ${x+c}.`);}],
      ['seccio-vertical-del-sistema',()=>{const x=R(2,5),k=R(1,4),top=x+k+1;return nq(`Per a x = ${x}, quants valors enters de y compleixen alhora y > x − ${k} i y ≤ ${top}?`,2*k+1,'Exclou el límit inferior i inclou el superior.',`Compta els enters de ${x-k+1} fins a ${top}: n’hi ha ${2*k+1}.`);}],
      ['tall-de-les-fronteres',()=>{const b=R(6,10),y=R(2,5);return pq(`Les fronteres de x + y ≤ ${b} i y ≥ ${y} són rectes. En quin punt (x, y) es tallen?`,b-y,y,'En una frontera, la desigualtat es converteix en igualtat.',`Substituïm y = ${y} a x + y = ${b}: ${pair(b-y,y)}.`);}]
    ])
  ];
  root.MIEspacialRegionsMastery4ESO=Object.freeze({tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),restart(){root.MIPracticeMastery.clear(key);return this.create();}});
})(window);

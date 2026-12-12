(function(root){
  'use strict';
  const topicId='correlacioBatx4t',key='mi.4eso.estocastic.correlacioBatx4t.domini.v1';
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
  const family=(id,level,familyAnchor,entries)=>({id,family:id,level,cases:entries.map(([key,make])=>({id:key,make:()=>({...make(),type:id,topicId,course:'4t',familyAnchor:({"r-no-fixa-pendent": "pendent", "atipic-factor-comprovar": "atipics", "intensitat-sense-signe": "forca"})[key]||familyAnchor})}))});
  const pq=(q,x,y,g,e)=>qa(q,pair(x,y),[pair(x+1,y),pair(x,y-1),pair(x-1,y+1)],g,e);
  const nq=(q,v,g,e,d=1)=>qa(q,v,[v-d,v+d,v+2*d],g,e);
  const tasks=[

    family('interpretar-r',1,'signe',[
      ['signe-de-r',()=>{const r=R(21,83);return qa(`Si r = −0,${r}, quin signe té la correlació lineal? Respon negatiu, positiu, zero o indeterminat.`,'negatiu',['positiu','zero','indeterminat'],'Fixa’t en el signe que acompanya r.','Un r negatiu indica una associació lineal descendent.',['negativa']);}],
      ['valor-no-possible',()=>{const r=R(12,86);return qa(`Quin valor de r és impossible: 0,${r}, −0,${r}, 0 o 1,${r}?`,`1,${r}`,[`0,${r}`,`−0,${r}`,'0'],'El coeficient està sempre entre −1 i 1.',`1,${r} supera el límit superior.`,[`1.${r}`]);}],
      ['intensitat-sense-signe',()=>{const a=R(72,92),b=R(30,53);return qa(`A té r = −0,${a}. B té r = 0,${b}. Quin núvol té associació lineal més forta? Respon A, B, igual o no es pot saber.`,'A',['B','igual','no es pot saber'],'Compara els valors absoluts, no els nombres signats.',`0,${a} > 0,${b}; A és més forta.`);}]
    ]),
    family('limits-i-coherencia',2,'limits',[
      ['r-petit-relacio-corba',()=>qa('Un núvol té forma de U molt neta i r és gairebé 0. Quina explicació és correcta: patró no lineal, cap patró, pendent gran o error segur?','patró no lineal',['cap patró','pendent gran','error segur'],'El coeficient r només mesura la part lineal.','Una U pot ser clara sense una tendència lineal global.',['relació no lineal'])],
      ['r-no-fixa-pendent',()=>qa('Dos núvols tenen r = 0,8. Si en un es canvia la unitat de y de metres a centímetres, què conserva aquest núvol: r, la pendent numèrica, el terme independent numèric o totes tres magnituds?','r',['la pendent numèrica','el terme independent numèric','totes tres magnituds'],'La correlació no té unitats; la pendent sí.','Multiplicar y per 100 no canvia r. La pendent i el terme independent, en general, sí que canvien.',['el coeficient','la correlació','r=0,8'])],
      ['atipic-factor-comprovar',()=>qa('Un punt extrem canvia r de 0,82 a 0,20. Què és més informatiu: informar els dos valors i revisar el punt, esborrar-lo sempre, amagar r o concloure causalitat?','informar els dos valors i revisar el punt',['esborrar-lo sempre','amagar r','concloure causalitat'],'Cal fer visible fins a quin punt la conclusió depèn d’aquesta dada.','Compara amb i sense el punt i verifica si és un error o una observació legítima.',['comparar els dos valors i revisar el punt'])]
    ])
  ];
  root.MIEstocasticCorrelacioMastery4ESO=Object.freeze({tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),restart(){root.MIPracticeMastery.clear(key);return this.create();}});
})(window);

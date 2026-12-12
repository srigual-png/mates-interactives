(function(root){
  'use strict';
  const topicId='estudisMostreig4t',key='mi.4eso.estocastic.estudisMostreig4t.domini.v1';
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
  const family=(id,level,familyAnchor,entries)=>({id,family:id,level,cases:entries.map(([key,make])=>({id:key,make:()=>({...make(),type:id,topicId,course:'4t',familyAnchor:({"separar-observacio": "observacio", "detectar-no-resposta": "biaix", "inferir-amb-limit": "observacio"})[key]||familyAnchor})}))});
  const pq=(q,x,y,g,e)=>qa(q,pair(x,y),[pair(x+1,y),pair(x,y-1),pair(x-1,y+1)],g,e);
  const nq=(q,v,g,e,d=1)=>qa(q,v,[v-d,v+d,v+2*d],g,e);
  const tasks=[

    family('descriure-el-disseny',1,'representatives',[
      ['sorteig-simple',()=>qa('Es numeren tots els alumnes i se’n trien uns quants per sorteig, amb la mateixa probabilitat per alumne. Quin mostreig és: aleatori simple, voluntari, de conveniència o cens?','aleatori simple',['voluntari','de conveniència','cens'],'Tots els alumnes són al sorteig en igualtat de condicions.','És una selecció aleatòria simple.',['mostreig aleatori simple'])],
      ['separar-observacio',()=>qa('Es registra el temps de son habitual de cada alumne sense assignar-li cap horari. És observació, experiment, cens obligatori o simulació?','observació',['experiment','cens obligatori','simulació'],'No intervé l’equip que recull les dades.','Sense assignar cap tractament, l’estudi és observacional.',['observacional','estudi observacional'])],
      ['detectar-no-resposta',()=>qa('S’envia el qüestionari a la mostra, però només responen els alumnes més motivats. Quin risc hi ha: biaix de no resposta, arrodoniment, error de teclat o biaix de la pregunta?','biaix de no resposta',['arrodoniment','error de teclat','biaix de la pregunta'],'No ha canviat la pregunta; ha canviat qui acaba responent.','Si els absents són diferents dels que responen, el resultat queda esbiaixat.',['no resposta'])]
    ]),
    family('millorar-i-delimitar-estudi',2,'biaix',[
      ['mostra-estratificada',()=>{const a=R(4,9),b=R(3,7),f=R(4,8);return nq(`Dues classes tenen ${a*f} i ${b*f} alumnes. Volem una mostra estratificada proporcional de ${a+b} alumnes. Quants se n’han de triar de la primera classe?`,a,'La primera classe representa a/(a+b) de tota la població.',`(${a*f}/${(a+b)*f})·${a+b} = ${a}.`);}],
      ['rectificar-enquesta-facil',()=>qa('Un institut pregunta només al club de lectura si cal ampliar la biblioteca. Quina millora redueix més el biaix per saber què pensa tot l’institut? Respon: sorteig de tot l’institut, més membres del club, fer-ho al matí o canviar la lletra.','sorteig de tot l’institut',['més membres del club','fer-ho al matí','canviar la lletra'],'Cal que els alumnes fora del club també puguin ser seleccionats.','Sortejar des del conjunt de l’institut redueix el risc de selecció.',['mostra aleatòria de tot l’institut'])],
      ['inferir-amb-limit',()=>qa('En un estudi observacional els alumnes que dormen més reporten més concentració. Què se’n pot concloure? Respon: associació, causalitat demostrada, experiment aleatori o cap dada.','associació',['causalitat demostrada','experiment aleatori','cap dada'],'Pensa què observaríem si una tercera variable afectés son i concentració.','Es pot descriure l’associació, però no separar tots els factors ni demostrar la causa.',['hi ha associació'])]
    ])
  ];
  root.MIEstocasticEstudismostreigMastery4ESO=Object.freeze({tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),restart(){root.MIPracticeMastery.clear(key);return this.create();}});
})(window);

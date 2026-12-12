(function(root){
  'use strict';
  const topicId='dadesVariables4t',key='mi.4eso.estocastic.dadesVariables4t.domini.v1';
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

    family('poblacio-mostra-i-individu',1,'poblacio',[
      ['comptar-mostra',()=>{const n=R(18,30),N=n*R(8,15);return nq(`D’entre ${N} alumnes matriculats, se n’enquesta ${n}. Quina és la mida de la mostra?`,n,'La mostra és el conjunt que realment s’observa.',`S’han enquestat ${n} alumnes, no tota la població de ${N}.`);}],
      ['identificar-individu',()=>qa('En un estudi de velocitat de vehicles, l’aparell registra una velocitat per cotxe. En aquest estudi, què és l’individu? Respon: cotxe, velocitat, aparell o carretera.','cotxe',['velocitat','aparell','carretera'],'L’individu és l’element del qual registres una dada.','Hi ha una observació per cotxe; el cotxe és la unitat observada.',['un cotxe','el cotxe'])],
      ['identificar-poblacio',()=>qa('Es vol conèixer el transport habitual dels veïns d’un poble, entrevistant 40 veïns. Quina és la població? Respon: tots els veïns, 40 veïns, entrevistadors o mitjans de transport.','tots els veïns',['40 veïns','entrevistadors','mitjans de transport'],'La població és el conjunt sobre el qual es vol concloure.','L’objectiu és descriure tots els veïns. Els 40 només són la mostra.',['els veïns','tots els veins'])]
    ]),
    family('tipus-de-variable',1,'variables',[
      ['comptatge-discret',()=>qa('El nombre de germans de cada alumne és una variable quantitativa discreta, quantitativa contínua, qualitativa nominal o qualitativa ordinal?','quantitativa discreta',['quantitativa contínua','qualitativa nominal','qualitativa ordinal'],'És un recompte de persones.','Només admet valors enters no negatius.',['discreta'])],
      ['mesura-continua',()=>qa('El temps real que es triga a córrer cent metres, abans d’arrodonir-lo, és quantitatiu discret, quantitatiu continu, qualitatiu nominal o qualitatiu ordinal?','quantitatiu continu',['quantitatiu discret','qualitatiu nominal','qualitatiu ordinal'],'Entre dos temps sempre se’n pot mesurar un altre amb un aparell més precís.','El temps mesurat és continu.',['continu','quantitativa contínua','contínua'])],
      ['categories-amb-ordre',()=>qa('Una enquesta registra la satisfacció com baixa, mitjana o alta. És una variable qualitativa nominal, qualitativa ordinal, quantitativa discreta o quantitativa contínua?','qualitativa ordinal',['qualitativa nominal','quantitativa discreta','quantitativa contínua'],'Les categories es poden ordenar sense mesurar distàncies numèriques.','Les respostes tenen un ordre natural: baixa, mitjana, alta.',['ordinal'])]
    ]),
    family('aparellar-per-individu',2,'parelles',[
      ['llegir-coordenades-amb-ordre',()=>{const a=R(2,7),b=R(10,18);return pq(`En un estudi, x és el nombre d’hores d’estudi i y els encerts. Una alumna fa ${b} encerts després de ${a} hores. Quin registre aparellat (x, y) li correspon?`,a,b,'L’ordre de les variables, no el de l’enunciat, fixa l’ordre de la parella.',`x = ${a} hores i y = ${b} encerts; ${pair(a,b)}.`);}],
      ['recomptar-dades-completes',()=>{const N=R(14,29),a=R(2,5),b=R(1,4);return nq(`Es recullen pes i alçada de ${N} persones. A ${a} els falta el pes; a unes altres ${b} els falta l’alçada. Quantes parelles completes es poden analitzar?`,N-a-b,'Resta tots els individus que no tenen dues dades; els dos grups de mancances són diferents.',`${N} − ${a} − ${b} = ${N-a-b} parelles.`);}],
      ['perdre-correspondencia',()=>qa('Es conserven les alçades d’una classe i els pesos en dues llistes separades i ordenades cadascuna de menor a major. Es poden recuperar les parelles originals? Respon sí o no.','no',['sí','només el primer','només el darrer'],'L’ordre d’alçada no ha de coincidir amb l’ordre de pes.','Sense saber quin pes correspon a cada persona es perd l’aparellament.')]
    ])
  ];
  root.MIEstocasticDadesvariablesMastery4ESO=Object.freeze({tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),restart(){root.MIPracticeMastery.clear(key);return this.create();}});
})(window);

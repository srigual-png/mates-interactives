(function(root){
  'use strict';
  const topicId='nuvolsRelacio4t',key='mi.4eso.estocastic.nuvolsRelacio4t.domini.v1';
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
  const family=(id,level,familyAnchor,entries)=>({id,family:id,level,cases:entries.map(([key,make])=>({id:key,make:()=>({...make(),type:id,topicId,course:'4t',familyAnchor:({"punt-mes-separat": "atipics", "atipic-no-implica-eliminar": "atipics"})[key]||familyAnchor})}))});
  const pq=(q,x,y,g,e)=>qa(q,pair(x,y),[pair(x+1,y),pair(x,y-1),pair(x-1,y+1)],g,e);
  const nq=(q,v,g,e,d=1)=>qa(q,v,[v-d,v+d,v+2*d],g,e);

  const points=(a)=>'<svg viewBox="0 0 214 136" width="214" height="136" role="img" aria-label="Núvol amb punts: '+a.map(([x,y])=>x+', '+y).join('; ')+'"><title>Núvol de punts</title><path d="M22 6v108h182" stroke="currentColor" fill="none"/>'+
    Array.from({length:7},(_,i)=>'<text x="'+(45+i*23)+'" y="126" text-anchor="middle" fill="currentColor" font-size="8">'+(i+1)+'</text>').join('')+
    Array.from({length:10},(_,i)=>'<text x="18" y="'+(117-(i+1)*10)+'" text-anchor="end" fill="currentColor" font-size="7">'+(i+1)+'</text>').join('')+
    a.map(([x,y])=>'<circle cx="'+(22+x*23)+'" cy="'+(114-y*10)+'" r="4" fill="currentColor"/>').join('')+'<text x="202" y="128" fill="currentColor">x</text><text x="10" y="13" fill="currentColor">y</text></svg>';

  const tasks=[

    family('llegir-un-nuvol',1,'direccio',[
      ['tendencia-descendent',()=>{const k=R(0,2);return qa(points([[1,8+k],[2,7+k],[3,6+k],[4,4+k],[5,4+k],[6,2+k]])+' Quina tendència general hi ha? Respon positiva, negativa, nul·la o en U.','negativa',['positiva','nul·la','en U'],'Quan x creix, fixa’t en el moviment general de y.','A mesura que x augmenta, y tendeix a baixar.',['associació negativa','descendent']);}],
      ['tendencia-amb-soroll',()=>{const k=R(0,2);return qa(points([[1,2+k],[2,3+k],[3,2+k],[4,6+k],[5,5+k],[6,7+k]])+' Tot i que hi ha algun descens, quina tendència global hi ha: positiva, negativa, nul·la o en U?','positiva',['negativa','nul·la','en U'],'Pren el dibuix en conjunt, no només una parella de punts.','Amb x més gran, y tendeix globalment a ser més gran.',['creixent','associació positiva']);}],
      ['punt-mes-separat',()=>{const k=R(0,2);return pq(points([[1,1+k],[2,2+k],[3,3+k],[4,8+k],[5,5+k],[6,6+k]])+' La majoria de punts són prop de la recta y = x + '+k+'. Quin (x, y) n’és el més allunyat verticalment?',4,8+k,'Compara cada punt amb l’altura que tindria sobre la recta.',`A x = 4, el patró dona y = ${4+k}, però la dada és ${8+k}.`);}]
    ]),
    family('forma-i-qualitat-de-la-relacio',2,'formes',[
      ['no-lineal',()=>{const k=R(0,2);return qa(points([[1,8+k],[2,5+k],[3,3+k],[4,2+k],[5,3+k],[6,5+k],[7,8+k]])+' Quina forma descriu millor el núvol: en U, recta creixent, recta decreixent o agrupació sense patró?','en U',['recta creixent','recta decreixent','agrupació sense patró'],'La direcció és igual a la primera meitat que a la segona?','El núvol primer baixa i després puja. Hi ha patró, però no lineal.',['forma de u','u']);}],
      ['comparar-intensitat',()=>qa('En dos núvols, la direcció és positiva. A: tots els punts són molt a prop d’una recta ascendent. B: augmenten en conjunt però es dispersen molt verticalment. Quin té l’associació lineal més forta? Respon A, B, igual o no es pot saber.','A',['B','igual','no es pot saber'],'La força augmenta quan el núvol s’agrupa al voltant d’una recta.','El núvol A està menys dispers respecte de la tendència.',['núvol a'])],
      ['atipic-no-implica-eliminar',()=>qa('Un punt inesperat és lluny del patró d’un núvol. Quina primera actuació és més rigorosa: comprovar la dada, eliminar-la sempre, duplicar-la o canviar els eixos per ocultar-la?','comprovar la dada',['eliminar-la sempre','duplicar-la','canviar els eixos per ocultar-la'],'Pot ser un error de registre o un cas real interessant.','Verifica l’origen de la dada abans de decidir com tractar-la.',['verificar la dada','revisar la dada'])]
    ])
  ];
  root.MIEstocasticNuvolsrelacioMastery4ESO=Object.freeze({tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),restart(){root.MIPracticeMastery.clear(key);return this.create();}});
})(window);

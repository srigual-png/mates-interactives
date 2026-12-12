(function(root){
  'use strict';
  const topicId='vectors4t',key='mi.4eso.espacial.vectors4t.domini.v1';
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
  const family=(id,level,familyAnchor,entries)=>({id,family:id,level,cases:entries.map(([key,make])=>({id:key,make:()=>({...make(),type:id,topicId,course:'4t',familyAnchor:key==='retorn-per-oposat'||key==='modul-i-mateixa-direccio'?'oposat':familyAnchor})}))});
  const tasks=[
    family('elements-i-sentit',1,'elements',[
      ['extrem',()=>{const [a,b,c,d]=R(0,1)?['M','N','P','Q']:['B','D','A','C'];return qa(`Una fletxa surt de ${a} i acaba a ${b}. Quin nom té el punt de l’extrem? Respon amb una lletra.`,b,[a,c,d],'Segueix la fletxa fins on acaba.',`Es representa com el vector ${a}${b}: ${b} és l’extrem.`);}],
      ['direccio-vertical',()=>{const x=R(-4,4),y=R(-1,4);return qa(`Un vector va de ${pair(x,y)} a ${pair(x,y+3)}. Quina n’és la direcció: vertical, horitzontal, obliqua o nul·la?`,'vertical',['horitzontal','obliqua','nul·la'],'Mira quina coordenada no canvia.','Canvia només la coordenada vertical: la trajectòria és vertical.');}],
      ['sentit-horitzontal',()=>{const x=R(3,8),y=R(-3,4),d=R(1,5),sg=R(0,1)?1:-1;return qa(`En un plànol, x creix cap a la dreta i y cap amunt. Un vector va de ${pair(x,y)} a ${pair(x+sg*d,y)}. Cap on apunta: dreta, esquerra, amunt o avall?`,sg>0?'dreta':'esquerra',[sg>0?'esquerra':'dreta','amunt','avall'],'Compara les abscisses d’origen i d’extrem.',`El canvi en x és ${sg*d}, així que el sentit és cap a ${sg>0?'la dreta':'l’esquerra'}.`,sg>0?['a la dreta','cap a la dreta']:['a l’esquerra','cap a l’esquerra']);}]
    ]),
    family('oposats-i-equipollents',2,'equipollencia',[
      ['equipollencia-traslladada',()=>{const x=R(-5,5),y=R(-7,-3),a=R(2,5),b=R(2,4);return qa(`El desplaçament d’un robot és ${a} a la dreta i ${b} amunt. Si surt de ${pair(x,y)}, a quin punt arriba? Escriu (x, y).`,pair(x+a,y+b),[pair(x-a,y-b),pair(x+a,y-b),pair(x-a,y+b)],'Canvia el punt de sortida però no el vector.',`Afegeix (${a}, ${b}) a l’origen: ${pair(x+a,y+b)}.`);}],
      ['retorn-per-oposat',()=>{const a=R(3,7),b=R(1,4);return qa(`Una excursió fa ${a} km cap a l’est i ${b} km cap al sud. Dona les components (est, nord) del vector que representa el retorn directe.`,pair(-a,b),[pair(a,-b),pair(-a,-b),pair(a,b)],'Anar al sud és nord negatiu. Per tornar, gira els dos signes.',`L’anada és ${pair(a,-b)}; l’oposat és ${pair(-a,b)}.`);}],
      ['modul-i-mateixa-direccio',()=>{const a=R(2,6),x=R(-4,4),y=R(-3,4);return qa(`El vector u va de ${pair(x,y)} a ${pair(x+a,y+2*a)}. Un segon vector surt de ${pair(2*x,2*y)}, amb el mateix mòdul i direcció però sentit contrari. A quin punt acaba? Dona (x, y).`,pair(2*x-a,2*y-2*a),[pair(2*x+a,2*y+2*a),pair(2*x-a,2*y+2*a),pair(2*x-2*a,2*y-4*a)],'Llegeix el desplaçament del primer vector, inverteix-lo i aplica’l des del nou origen.',`El primer avança ${pair(a,2*a)}. Aplica ${pair(-a,-2*a)} a ${pair(2*x,2*y)} i obtens ${pair(2*x-a,2*y-2*a)}.`);}]
    ])
  ];
  root.MIEspacialVectorsMastery4ESO=Object.freeze({tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),restart(){root.MIPracticeMastery.clear(key);return this.create();}});
})(window);

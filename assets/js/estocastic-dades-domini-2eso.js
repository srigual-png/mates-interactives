/* Problemes amb dades de 2n: nuclis didàctics provisionals, amb la classificació revisada. */
(function(root){
  'use strict';
  const key='mi.2eso.estocastic.dades.domini.v1',r=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  const dec=x=>String(Number(x.toFixed(8))).replace('.',',');
  const norm=x=>String(x).trim().toLowerCase().replace(/−/g,'-').replace(/([a-z])\^?2/g,'$1²').replace(/([a-z])\^?3/g,'$1³');
  function mix(a){const out=a.slice();for(let i=out.length-1;i>0;i--){const j=r(0,i);[out[i],out[j]]=[out[j],out[i]];}return out;}
  const task=(id,level,rows)=>({id,family:id,level,cases:rows.map(([caseId,make])=>({id:caseId,make:()=>({...make(),familyId:id,diff:level})}))});
  function ex(type,q,c,wrong,guide,solution,check,facts,openHint,anchor){
    c=String(c);
    const choices=[...new Set(wrong.map(String))].filter(v=>!check(v));
    if(choices.length<3||!check(c))throw Error('Cas no vàlid: '+q);
    return {topicId:'dades',course:'2n',type,question:q,correct:c,options:mix([c,...choices.slice(0,3)]),
      guide:[guide],solution:Array.isArray(solution)?solution:[solution],allowOpen:true,coverageOpenCheck:check,facts,openHint,familyAnchor:anchor};
  }
  function num(t,q,v,u,h,s,f,a){
    v=Number(v.toFixed(8));
    const show=x=>dec(x)+(u?' '+u:'');
    const check=x=>{
      const m=norm(x).replace(/^x\s*=\s*/,'').match(/^(-?\d+(?:[,.]\d+)?)\s*([a-z²³%°€/]*)$/);
      return !!m&&Number(m[1].replace(',','.'))===v&&m[2]===u.toLowerCase();
    };
    const wrong=[v+1,v+2,v-1,-v,v+3];
    return ex(t,q,show(v),wrong.map(show),h,s+' Resultat: '+show(v)+'.',check,f,
      u?'Escriu el valor i la unitat '+u+'.':'Escriu només el valor numèric.',a);
  }
  function choice(t,q,opts,i,h,s,f,a){
    const l=['A','B','C','D'];return ex(t,q+'<br>'+opts.map((v,j)=>'<b>'+l[j]+'.</b> '+v).join('<br>')+'<br>Escriu o tria la lletra.',
      l[i],l,h,s,x=>norm(x)===l[i].toLowerCase(),f,'Indica només la lletra.',a);
  }
  const tasks=[];
  function options(id,level,anchor,rows){
    tasks.push(task(id,level,rows.map(([id,t,q,opts,i,g])=>[id,()=>choice(t,q,opts,i,g,g,{id},anchor)])));
  }
  options('elements-estudi',1,'poblacio',[
    ['identificar-poblacio',1,'Volem saber quants llibres llegeixen els 240 alumnes d’un centre. En preguntem a 40. Quina és la població?',['Els 240 alumnes','Els 40 alumnes preguntats','Els llibres que llegeixen','Un alumne triat a l’atzar'],0,'La població és el conjunt al qual es vol referir l’estudi.'],
    ['identificar-mostra-i-individu',2,'Per estudiar 1.000 bombetes, en provem 50 una per una. Què són la mostra i un individu?',['Les 1.000 bombetes i el laboratori','Les 50 bombetes provades i una bombeta','Una bombeta i les 50 mostres','Les 50 hores i una hora'],1,'La mostra és el conjunt observat; l’individu és cadascuna de les unitats estudiades.'],
    ['identificar-variable',4,'Cada alumne d’una mostra respon quants minuts ha trigat a arribar a classe. Quina variable recollim?',['Tots els alumnes','La data de l’enquesta','Els minuts que ha trigat cada alumne','El nombre d’alumnes enquestats'],2,'La variable és la característica mesurada en cada persona.']
  ]);
  options('tipus-de-variable',1,'variables',[
    ['variable-qualitativa',5,'Classifica la variable «mitjà de transport principal: a peu, bus o cotxe».',['Quantitativa discreta','Quantitativa contínua','Qualitativa','No és cap variable'],2,'Els possibles valors són categories, no quantitats.'],
    ['variable-discreta',5,'Classifica la variable «nombre de germans».',['Quantitativa discreta','Qualitativa','Quantitativa contínua','No és una dada individual'],0,'És un recompte que només pot prendre valors enters.'],
    ['codi-no-es-quantitat',5,'Numerem els colors d’ulls: 1 = marró, 2 = verd, 3 = blau. Quina classe de variable és el color d’ulls?',['Quantitativa contínua','Qualitativa encara que s’emprin codis','Quantitativa discreta perquè hi ha enters','En aquesta situació no tenim variable'],1,'Els nombres són etiquetes: fer-ne una mitjana no tindria sentit com a mesura del color.']
  ]);
  tasks.push(task('comptar-dades-en-brut',1,[
    ['comptar-aparicions',()=>{const list=[1,2,2,3,2,1,3];return num(7,'Dades: '+list.join(', ')+'. Quina és la freqüència absoluta del 2?',3,'','Compta les vegades que apareix el 2.','El 2 apareix tres cops.',{id:'comptar-aparicions',list},'exemples');}],
    ['valor-no-observat',()=>{const list=[0,1,1,3,3,4];return num(7,'En les dades '+list.join(', ')+', quantes vegades apareix el 2?',0,'','Si un valor no apareix, la seva freqüència absoluta és zero.','El 2 no és a la llista.',{id:'valor-no-observat',list},'exemples');}],
    ['comptar-grup-de-valors',()=>{const list=[0,2,1,4,3,2,0];return num(7,'Dades: '+list.join(', ')+'. Quantes observacions són de valors estrictament més grans que 2?',2,'','Compta només 3 i 4 quan apareguin; el 2 no està inclòs.','Hi apareixen una vegada el 3 i una vegada el 4.',{id:'comptar-grup-de-valors',list},'exemples');}]
  ]));
  options('valorar-la-mostra',2,'representativa',[
    ['detectar-biaix',6,'Volem conèixer el menjar preferit de tot el centre. Preguntem només a qui tria el menú vegetarià. Quin problema té la mostra?',['És aleatòria','Sobreinclou alumnat amb una preferència relacionada amb el que s’estudia','Només li falta incloure professorat','No hi pot haver biaix si el grup és gran'],1,'La selecció depèn d’una tria de menjar i pot deixar fora preferències d’altres alumnes.'],
    ['comparar-mostres',8,'Volem comparar hàbits de lectura entre cursos. Quina mostra ho permet millor?',['50 alumnes d’un únic curs','Tothom que ja participa al club de lectura','Alumnes de tots els cursos triats a l’atzar dins de cada curs','Els cinc alumnes amb més préstecs'],2,'Cal donar presència als grups que volem comparar i evitar seleccionar segons l’hàbit estudiat.'],
    ['valorar-conclusio',8,'Una enquesta troba que 18 de 20 socis del club de bàsquet prefereixen el bàsquet. Quina conclusió està justificada?',['El 90% de tot el centre prefereix el bàsquet','Tots els socis prefereixen el bàsquet','Ningú fora del club prefereix el bàsquet','El 90% dels socis que han respost prefereix el bàsquet'],3,'El percentatge correspon a la mostra preguntada. No es pot generalitzar a tot el centre.']
  ]);
  root.MIEstocasticMasteryDades2ESO=Object.freeze({key,tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),
    restart:()=>{root.MIPracticeMastery.clear(key);return root.MIPracticeMastery.create(tasks,{key});}});
})(window);

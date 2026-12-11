/* Problemes amb investigacions de 2n: nuclis didàctics provisionals, amb la classificació revisada. */
(function(root){
  'use strict';
  const key='mi.2eso.estocastic.investigacions.domini.v1',r=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  const dec=x=>String(Number(x.toFixed(8))).replace('.',',');
  const norm=x=>String(x).trim().toLowerCase().replace(/−/g,'-').replace(/([a-z])\^?2/g,'$1²').replace(/([a-z])\^?3/g,'$1³');
  function mix(a){const out=a.slice();for(let i=out.length-1;i>0;i--){const j=r(0,i);[out[i],out[j]]=[out[j],out[i]];}return out;}
  const task=(id,level,rows)=>({id,family:id,level,cases:rows.map(([caseId,make])=>({id:caseId,make:()=>({...make(),familyId:id,diff:level})}))});
  function ex(type,q,c,wrong,guide,solution,check,facts,openHint,anchor){
    c=String(c);
    const choices=[...new Set(wrong.map(String))].filter(v=>!check(v));
    if(choices.length<3||!check(c))throw Error('Cas no vàlid: '+q);
    return {topicId:'investigacions',course:'2n',type,question:q,correct:c,options:mix([c,...choices.slice(0,3)]),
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
    tasks.push(task(id,level,rows.map(([id,t,q,opts,i,g,variant])=>[id,()=>({
      ...choice(t,q,opts,i,g,g,{id},anchor),...(variant?{variantId:variant}:{})
    })])));
  }
  options('definir-la-investigacio',1,'pregunta',[
    ['identificar-pregunta-amb-variabilitat',1,'Quina pregunta és estadística perquè estudia dades que poden variar entre persones?',['Quantes hores dorm l’alumnat en un dia lectiu?','Quants dies té una setmana?','Quants euros té una moneda d’1 €?','Quants costats té un quadrat?'],0,'La primera pregunta demana dades individuals que poden ser diferents.'],
    ['fet-amb-resposta-unica',1,'Quina pregunta té una resposta fixa i no demana recollir una distribució?',['Quants llibres llegeix cada alumne al mes?','Quants minuts hi ha en una hora?','En quin transport arriba cada alumne?','Quines edats tenen els alumnes del grup?'],1,'Seixanta minuts és una equivalència, no una dada que pugui variar entre persones.'],
    ['poblacio-segons-objectiu',2,'Volem saber què opinen del pati tots els alumnes de 2n. Preguntem només a sis del grup A. Quina és la població?',['Les sis persones preguntades','Tothom que va a l’institut','Tot l’alumnat de 2n','Només els alumnes de 2n A'],2,'La població és el conjunt sobre el qual volem concloure, no només qui ha respost.']
  ]);
  options('planificar-i-documentar',1,'informe',[
    ['ordre-de-fases',9,'Quin ordre és raonable per a una investigació?',['Pregunta → recollir → analitzar → concloure','Concloure → recollir → formular la pregunta','Analitzar → concloure → recollir','Fer el gràfic → preguntar què es vol saber'],0,'Primer es defineix l’objectiu; les conclusions s’obtenen després d’analitzar les dades.'],
    ['explicar-com-sha-investigat',12,'Quina informació necessita un lector per saber com s’han obtingut les dades?',['Només quins colors s’han fet servir','A qui s’ha preguntat i com s’ha triat la mostra','Només el valor màxim','Només el títol del gràfic'],1,'El mètode de selecció ajuda a valorar fins a on es pot generalitzar.'],
    ['mostrar-evidencia-a-linforme',12,'Què ajuda el lector a comprovar si una conclusió del treball està ben fonamentada?',['Una opinió sense xifres','Només la data','La taula o el gràfic i l’explicació que vincula les dades amb la conclusió','El nom de la persona que ha fet la portada'],2,'Cal deixar rastre de la dada que dona suport a cada conclusió.']
  ]);
  const counts=[
    ['sense-resposta',33,4,0,'Es reben 33 formularis. Quatre no responen la pregunta que volem analitzar.'],
    ['duplicats',27,0,3,'Es reben 27 formularis. Tres són còpies duplicades de formularis diferents i se n’elimina una còpia en cada cas.'],
    ['dos-filtres-no-solapats',40,7,2,'Es reben 40 formularis. Set són buits i dos més (no buits) són duplicats.']
  ];
  tasks.push(task('comptar-respostes-valides',1,counts.map(([id,total,blank,duplicates,text])=>[id,()=>{
    const g='Resta del total els formularis no vàlids una sola vegada.';
    return {...num(8,text+' Quants formularis vàlids hi ha?',total-blank-duplicates,'',g,g,{id,total,blank,duplicates},'depuracio'),variantId:'validCount'};
  }])));
  options('valorar-la-mostra',2,'mostra',[
    ['triar-mostra-sense-auto-seleccio',3,'Volem estimar l’ús de la biblioteca a tot el centre. Quina mostra minimitza millor el biaix d’autoselecció?',['Persones que responen un anunci dins la biblioteca','L’alumnat que visita més sovint la biblioteca','Alumnat triat a l’atzar en tots els cursos','Només qui pren llibres en préstec cada setmana'],2,'Triar a l’atzar dins de tots els cursos no condiciona la tria a anar o no a la biblioteca.'],
    ['diagnosticar-biaix-cobertura',4,'Una enquesta per a tot el centre es reparteix només al torn de tarda. Quin risc hi ha?',['La mostra no inclou el torn de matí i els hàbits podrien ser diferents','Les dades no es poden sumar','El torn de tarda té necessàriament la mateixa opinió','Sempre calen 100 formularis exactes'],0,'La cobertura de la mostra ha de permetre incloure tota la població objectiu.'],
    ['mida-i-representativitat',5,'D’un centre de 1.000 alumnes, es pregunta a només 4, triats a l’atzar. Quina valoració és correcta?',['La mida és suficient perquè hi ha atzar','Tot i ser aleatòria, és una mostra molt petita per obtenir estimacions estables','És millor triar a dit les quatre persones','Quatre persones representen sempre tots els cursos'],1,'La tria redueix biaix de selecció, però amb quatre respostes el resultat és molt sensible a una sola resposta.']
  ]);
  options('redactar-preguntes-i-opcions',2,'pregunta',[
    ['evitar-pregunta-suggestiva',6,'Quina pregunta és més neutral per estudiar l’opinió sobre el pati?',['No et sembla que el pati és massa petit?','T’agrada el pati tan bonic que tenim?','Com valores la mida del pati?','Per què el pati és massa petit?'],2,'L’enunciat neutral no pressuposa si el pati és gran o petit.'],
    ['evitar-intervals-solapats',7,'Quines opcions eviten que una edat sencera de 12 anys es pugui marcar en dues franges?',['10–12 i 12–14','Menys de 12 i de 12 a 14','10–13 i 12–15','11–12 i 12–13'],1,'Amb «menys de 12», el 12 queda únicament a la segona franja.'],
    ['separar-dues-opinions',6,'La pregunta «T’agrada el pati i el menjador?» vol mesurar les dues opinions per separat. Quina correcció és millor?',['Preguntar pel pati i pel menjador en dues preguntes','Demanar una sola nota d’1 a 10','Eliminar totes les opcions','Preguntar només qui està d’acord amb tots dos'],0,'Una sola resposta no permet distingir si agrada una cosa, totes dues o cap.']
  ]);
  options('recollir-i-depurar',2,'depuracio',[
    ['verificar-un-valor-anomal',8,'En recollir edats d’alumnes de 2n, una fila indica 127 anys. Quin és el primer pas justificat?',['Canviar-la sempre a 12','Eliminar totes les files grans','Verificar la resposta original abans de corregir o excloure la dada','Incloure-la sense revisar-la'],2,'Un valor sospitós exigeix contrastar la font: la correcció no es pot endevinar.'],
    ['triar-metode-no-autoinforme',10,'Volem comptar quantes bicicletes entren realment durant una setmana. Quin mètode s’ajusta millor?',['Preguntar només qui ve en bicicleta','Comptar les entrades cada dia amb el mateix criteri','Fer un gràfic amb una estimació d’un dia','Preguntar quants pensen venir l’any vinent'],1,'Per mesurar un recompte real, l’observació directa és més adequada que una intenció declarada.'],
    ['corregir-unitats',8,'Una taula guarda minuts, però sabem que la resposta «2» d’una fila està escrita en hores. Què s’ha de fer?',['Deixar 2 minuts','Eliminar tota la taula','Posar 20 minuts','Convertir les 2 hores a 120 minuts i documentar el canvi'],3,'La dada es pot conservar si es coneix la unitat original i s’homogeneïtza correctament.']
  ]);
  options('limitar-conclusions',2,'informe',[
    ['no-generalitzar-el-club',11,'El 80% dels qui responen al club de lectura vol més activitats literàries. Quina conclusió és defensable?',['El 80% de tot l’institut n’hi vol','Entre els membres del club que han respost, el 80% en vol més','Els qui no hi han respost prefereixen esport','El club vol eliminar les activitats esportives'],1,'La mostra només permet descriure amb certesa les persones que han respost.'],
    ['titular-amb-percentatge-i-base',12,'D’una classe de 25, responen 10 alumnes: 7 volen música al pati. Quin titular conserva la base correcta?',['Tothom a la classe vol música','El 70% de tot el centre vol música','7 de les 10 persones que han respost volen música','25 alumnes han respost l’enquesta'],2,'Indica el numerador i la base real de l’enquesta en lloc d’estendre-ho a qui no ha respost.','headline'],
    ['associacio-no-causalitat',11,'En una mostra, els alumnes que llegeixen cada dia fan més préstecs a la biblioteca. Quina conclusió és prudent?',['Demanar préstecs provoca segur que llegeixis més','Llegir cada dia impedeix comprar llibres','S’ha establert una causa definitiva','A la mostra, dos hàbits estan relacionats, però l’enquesta no demostra una causa'],3,'Una observació d’associació no controla les altres causes possibles.']
  ]);
  root.MIEstocasticMasteryInvestigacions2ESO=Object.freeze({key,tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),
    restart:()=>{root.MIPracticeMastery.clear(key);return root.MIPracticeMastery.create(tasks,{key});}});
})(window);

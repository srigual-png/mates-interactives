/* Mosaics de 3r: 7 famílies / 21 casos. */
(function(root){
  'use strict';
  const id='mosaics',key='mi.3eso.espacial.mosaics.domini.v1';
  const r=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  const nz=()=>[r(-5,-1),r(1,5)][r(0,1)];
  const p=(a,b)=>'('+a+'; '+b+')';
  const norm=s=>String(s).trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[−–]/g,'-').replace(/\s+/g,'');
  const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=r(0,i);[a[i],a[j]]=[a[j],a[i]];}return a;};
  function pair(question,x,y,others,guide,solution){
    const c=p(x,y);
    const coverageOpenCheck=raw=>{
      const v=norm(raw);if(v.startsWith('(')!==v.endsWith(')'))return false;
      const m=/^([+-]?\d+)[,;]([+-]?\d+)$/.exec(v.replace(/^\(|\)$/g,''));
      return Boolean(m)&&Number(m[1])===x&&Number(m[2])===y;
    };
    const pool=[...new Set([...others,[x+1,y],[x,y+1],[x-1,y],[x,y-1]].map(([a,b])=>p(a,b)))].filter(s=>!coverageOpenCheck(s));
    if(pool.length<3||!coverageOpenCheck(c))throw Error(question);
    return {question,correct:c,options:mix([c,...pool.slice(0,3)]),guide:[guide],solution:[solution],openHint:'Escriu les dues components amb «;», com ara (2; −1).',coverageOpenCheck};
  }
  function letter(question,correct,guide,solution){
    return {question,correct,options:mix(['A','B','C','D']),guide:[guide],solution:[solution],openHint:'Escriu A, B, C o D.',coverageOpenCheck:x=>norm(x)===norm(correct)};
  }
  const task=(name,level,anchor,rows)=>({id:name,family:name,level,cases:rows.map(([variant,type,make])=>({id:variant,make:()=>({...make(),type,topicId:id,course:'3r',familyAnchor:anchor,allowOpen:true})}))});
  function num(question,n,others,guide,solution,angle=true){
    const c=String(n),alts=[...new Set([...others,n+1,n-1,n+2])].filter(v=>v>=0&&v!==n).slice(0,3).map(String);
    if(alts.length!==3)throw Error(question);
    return {question,correct:c,options:mix([c,...alts]),guide:[guide],solution:[solution],openHint:angle?'Escriu el nombre de graus.':'Escriu només el nombre.',coverageOpenCheck:s=>/^\d+$/.test(norm(s).replace(angle?/°$/g:/$^/,''))&&Number(norm(s).replace(angle?/°$/g:/$^/,''))===n};
  }
  const tasks=[
    task('condicio-local',1,'idea-clau',[
      ['sense-buit',8,()=>letter('Al voltant d’un vèrtex interior d’un mosaic no hi ha buits ni solapaments. Quina suma d’angles toca el vèrtex? A: 90°; B: 180°; C: 270°; D: 360°.','D','Una volta completa és el cercle sencer.','La suma ha de ser exactament 360°.')],
      ['falta-angle',4,()=>{const a=r(2,5)*30,b=r(2,5)*30;return num(`Al voltant d’un vèrtex ja tens angles de ${a}° i ${b}°. Quants graus han d’aportar la resta de peces per tancar la volta?`,360-a-b,[180-a-b,a+b,360-a],'Resta de 360° la suma dels angles coneguts.',`360 − ${a} − ${b} = ${360-a-b}°.`);}],
      ['solapament',10,()=>letter('Al voltant d’un vèrtex, els angles de les peces sumen 390°. Què passa si s’intenta col·locar-les totes? A: queda un buit de 30°; B: hi ha un solapament angular de 30°; C: la volta és exacta; D: només falten 3°.','B','Compara la suma amb 360°: una suma més gran indica excés.', '390° − 360° = 30° d’excés.')],
    ]),
    task('angles-de-poligons',1,'regles',[
      ['interior',6,()=>{const [n,a]=[[3,60],[4,90],[5,108],[6,120],[8,135],[10,144],[12,150]][r(0,6)];return num(`Quina mesura té un angle interior d’un polígon regular de ${n} costats?`,a,[360/n,180-a,180],'Divideix la suma d’angles interiors (n − 2)·180° entre n.',`(${n} − 2) · 180 ÷ ${n} = ${a}°.`);}],
      ['exterior',2,()=>{const [n,a]=[[3,60],[4,90],[5,108],[6,120],[8,135],[10,144],[12,150]][r(0,6)];return num(`En un polígon regular de ${n} costats, cada angle interior fa ${a}°. Quant fa l’angle exterior adjacent?`,180-a,[a,360-a,90],'L’angle interior més l’exterior adjacent sumen 180°.',`180 − ${a} = ${180-a}°.`);}],
      ['deduir-costats',6,()=>{const [n,a]=[[3,60],[4,90],[5,108],[6,120],[8,135],[10,144],[12,150]][r(0,6)];return num(`Un polígon regular té un angle exterior de ${360/n}°. Quants costats té?`,n,[360/a,180/(360/n),n+2],'La suma dels angles exteriors d’una volta és 360°.',`360 ÷ ${360/n} = ${n}.`,false);}]
    ]),
    task('comptar-peces-iguals',1,'exemple',[
      ['angles-explicits',7,()=>{const a=[60,90,120][r(0,2)];return num(`Cada peça aporta ${a}° en un vèrtex. Quantes peces iguals hi caben exactament?`,360/a,[180/a,2*360/a,360-a],'Divideix els 360° per l’angle de la peça.',`360 ÷ ${a} = ${360/a} peces.`,false);}],
      ['de-costats-a-peces',1,()=>{const [n,a,pieces]=[[3,60,6],[4,90,4],[6,120,3]][r(0,2)];return num(`Fem un mosaic regular de polígons de ${n} costats. Quants han de coincidir en un vèrtex interior?`,pieces,[2*pieces,n+1,pieces-1],'Calcula l’angle interior i divideix-hi els 360°.',`L’angle interior fa ${a}°. 360 ÷ ${a} = ${pieces}.`,false);}],
      ['quants-falten',7,()=>{const a=[60,90,120][r(0,2)],n=360/a,k=r(1,n-1);return num(`En un vèrtex d’un mosaic regular ja s’han col·locat ${k} peces de ${a}° cadascuna. Quantes peces iguals encara cal posar-hi?`,n-k,[n,k,n+k],'Primer calcula el total que tanca la volta i després resta les peces presents.',`Hi caben ${n} en total; en falten ${n-k}.`,false);}]
    ]),
    task('decidir-si-poligon-regular-serveix',2,'justificar',[
      ['cas-possible',3,()=>letter('Quina fitxa és adequada per a un mosaic regular fet amb un sol polígon? A: pentàgon regular; B: heptàgon regular; C: hexàgon regular; D: decàgon regular.','C','Comprova si l’angle interior divideix 360° exactament.', 'Tres hexàgons aporten 3·120° = 360°, i es poden repetir cobrint el pla.')],
      ['cas-impossible',2,()=>letter('Per què els octàgons regulars, tot sols, no formen aquest mosaic? A: cada angle interior és 90°; B: 360° no és múltiple enter de 135°; C: els octàgons no tenen angles; D: quatre octàgons sumen 360°.','B','Cada angle interior d’un octàgon regular val 135°.', 'Amb dos octàgons falten 90° i amb tres hi ha excés.')],
      ['gap-o-exces',10,()=>{const n=r(3,4);return num(`Es volen posar ${n} pentàgons regulars en un vèrtex. Cadascun aporta 108°. De quants graus és la diferència, en valor absolut, respecte dels 360°?`,Math.abs(360-108*n),[360-108,108*n,108],'Calcula la suma i compara-la amb 360°.',`${n} · 108 = ${108*n}; la diferència és ${Math.abs(360-108*n)}°.`);}]
    ]),
    task('combinar-peces-diferents',2,'justificar',[
      ['triar-configuracio',5,()=>letter('Quina combinació d’angles pot tancar 360° al voltant d’un vèrtex sense solapar? A: 60°, 90°, 90°, 120°; B: 60°, 60°, 108°, 120°; C: 90°, 90°, 90°; D: 120°, 120°, 135°.','A','Calcula la suma de cada configuració.','60 + 90 + 90 + 120 = 360°.')],
      ['deduir-peca-desconeguda',4,()=>letter('En un vèrtex hi ha un quadrat (90°) i un hexàgon regular (120°). Falta una sola peça. Quin d’aquests polígons regulars pot aportar l’angle que falta? A: triangle equilàter, 60°; B: quadrat, 90°; C: octàgon regular, 135°; D: dodecàgon regular, 150°.','D','Calcula què queda després dels primers 210°.', 'La peça que falta ha d’aportar 150°.')],
      ['certesa-local-no-global',8,()=>letter('Has comprovat que els angles d’una combinació de peces sumen 360° en un vèrtex. Què pots afirmar només amb aquest càlcul? A: aquesta combinació sempre recobreix tot el pla; B: la condició angular local es compleix, però cal comprovar la resta del patró; C: cap peça es repeteix; D: tots els costats tenen la mateixa longitud.','B','No confonguis un encaix en un vèrtex amb la construcció de tot el mosaic.', 'Cal comprovar també l’encaix de les vores i dels altres vèrtexs.')]
    ]),
    task('patro-i-translacio',2,'regles',[
      ['vector-en-una-franja',9,()=>{const a=r(3,8);return pair(`Un motiu es repeteix cada ${a} unitats a l’esquerra sense canviar d’altura. Quin vector porta un motiu al següent?`,-a,0,[[a,0],[0,a],[0,-a]],'A l’esquerra implica un desplaçament horitzontal negatiu.',`El vector és ${p(-a,0)}.`);}],
      ['dos-salts',9,()=>{const a=r(2,5),b=r(2,4);return pair(`En un mosaic, cada repetició del motiu es fa cap a la dreta ${a} unitats i cap amunt ${b}. Quin vector porta el primer al tercer motiu de la franja?`,2*a,2*b,[[a,b],[3*a,3*b],[a,2*b]],'Del primer al tercer hi ha dos intervals de repetició.',`Dues vegades ${p(a,b)} dona ${p(2*a,2*b)}.`);}],
      ['periodicitat-entre-punts',9,()=>{const a=r(2,5),b=r(2,4),x=nz(),y=nz();return pair(`Un motiu centrat a ${p(x,y)} es repeteix a ${p(x+a,y+b)}. Si la translació continua igual, quin és el centre del següent motiu?`,x+2*a,y+2*b,[[x+a,y+b],[x+2*a,y+b],[x-a,y-b]],'Resta les dues posicions per trobar el vector i aplica’l una vegada més.',`El vector és ${p(a,b)}; el centre següent és ${p(x+2*a,y+2*b)}.`);}]
    ]),
    task('reparar-un-patro-angular',2,'justificar',[
      ['afegir-angle-recte',4,()=>letter('Hi ha dos octàgons regulars de 135° al voltant d’un vèrtex. Quina sola peça pot completar localment la volta? A: un quadrat; B: un hexàgon regular; C: un altre octàgon; D: un pentàgon regular.','A','Dos octàgons aporten 270°.','Falten 90°, un angle de quadrat.')],
      ['substituir-peca',5,()=>letter('En un vèrtex hi ha tres hexàgons regulars de 120°. En treus un. Quina parella de peces pot ocupar el seu angle al vèrtex? A: dos quadrats; B: dos triangles equilàters; C: un quadrat i un triangle equilàter; D: dos hexàgons regulars.','B','Les peces noves han de sumar els 120° que s’han retirat.', '60° + 60° = 120°.')],
      ['dues-peces-faltants',5,()=>{const a=[105,120,135,150][r(0,3)];return num(`Dos angles de ${a}° cadascun ja ocupen part d’un vèrtex. Quants graus ha d’aportar cadascuna de les dues peces noves idèntiques per completar-lo?`,(360-2*a)/2,[360-2*a,360-a,180],'Calcula quant d’angle falta i reparteix-lo entre les dues peces.',`Falten ${360-2*a}°; cada peça aporta ${(360-2*a)/2}°.`);}]
    ])
  ];
  root.MIEspacialMasteryMosaics3ESO=Object.freeze({tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),restart(){root.MIPracticeMastery.clear(key);return this.create();}});
})(window);

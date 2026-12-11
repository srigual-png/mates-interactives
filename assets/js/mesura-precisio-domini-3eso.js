/* Mesura i precisió de 3r: 7 famílies / 21 casos. */
(function(root){
  'use strict';
  const id='precisio',key='mi.3eso.mesura.precisio.domini.v1';
  const r=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  const f=n=>String(Number(n.toFixed(5))).replace('.',',');
  const norm=s=>String(s).trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[−–]/g,'-').replace(/\s+/g,'');
  const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=r(0,i);[a[i],a[j]]=[a[j],a[i]];}return a;};
  function ex(question,correct,others,guide,solution,hint,check=x=>norm(x)===norm(correct)){
    const wrong=[...new Set(others)].filter(s=>!check(s));if(wrong.length<3||!check(correct))throw Error(question);
    return {question,correct,options:mix([correct,...wrong.slice(0,3)]),guide:[guide],solution:[solution],openHint:hint,coverageOpenCheck:check};
  }
  function num(q,n,unit,others,g,s){
    const c=f(n),v=Number(c.replace(',','.'));
    const shift=v===0?1:10**(Math.floor(Math.log10(Math.abs(v)))-1);
    return ex(q,c,[...others,v+shift,v-shift,v+2*shift,v*10].map(f),g,s,'Dona el valor en '+unit+'; pots escriure’n només el nombre.',x=>{
      let z=norm(x);if(z.endsWith(norm(unit)))z=z.slice(0,-norm(unit).length);
      return /^-?\d+(?:[.,]\d+)?$/.test(z)&&Number(z.replace(',','.'))===v;
    });
  }
  function letter(q,c,g,s){return ex(q,c,['A','B','C','D'],g,s,'Escriu A, B, C o D.');}
  function int(q,a,b,g,s){
    const label=(l,u)=>(l?'[':'(')+f(a)+'; '+f(b)+(u?']':')');
    const correct=label(true,false);
    return ex(q,correct,[label(false,true),label(true,true),label(false,false)],g,s,'Escriu l’interval i separa els extrems amb «;».');
  }
  function recorded(q,c,d,g,s){
    const a=Number(c.replace(',','.')), z=norm(c).replace('.',',');
    const opts=[a.toFixed(Math.max(d-1,0)).replace('.',','),a.toFixed(d+1).replace('.',','),(a+10**(-d)).toFixed(d).replace('.',',')];
    return ex(q,c,opts,g,s,'Escriu el nombre amb exactament les xifres decimals justificades.',x=>norm(x).replace('.',',')===z);
  }
  const task=(name,level,anchor,rows)=>({id:name,family:name,level,cases:rows.map(([variant,type,make])=>({id:variant,make:()=>({...make(),type,topicId:id,course:'3r',familyAnchor:anchor,allowOpen:true})}))});
  const tasks=[
    task('magnitud-i-unitat',1,'magnitud',[
      ['magnitud-diferenciada',3,()=>letter('Quina dada correspon a una mesura de massa? A: 2,4 L; B: 18 cm²; C: 750 g; D: 30 s.','C','Identifica la magnitud a partir de la unitat.','Els grams mesuren massa.')],
      ['unitat-adequada-a-lescala',3,()=>letter('Quina unitat és més adequada per donar la llargada aproximada d’una formiga? A: km; B: mm; C: m²; D: L.','B','Pensa en l’ordre de magnitud i en què es mesura.','La llargada d’una formiga és de l’ordre dels mil·límetres.')],
      ['distingir-superficie-volum',3,()=>letter('Per estimar quanta pintura cal per cobrir una paret, quina unitat cal usar per a la superfície de paret? A: m; B: L; C: kg; D: m².','D','La superfície és bidimensional.','La superfície es mesura en metres quadrats; els litres serien per a la quantitat de pintura.')]
    ]),
    task('identificar-instrument',1,'instruments',[
      ['instrument-segons-magnitud',1,()=>letter('Quin instrument permet mesurar directament el volum d’aigua que s’aboca? A: proveta graduada; B: termòmetre; C: cronòmetre; D: balança.','A','Busca l’instrument que ja dona una lectura de volum.','Una proveta graduada dona la lectura en mL.')],
      ['mesura-especialitzada',9,()=>letter('Quina eina permet mesurar el diàmetre exterior d’un tub petit i rígid amb més detall que un regle escolar? A: cinta de roba; B: peu de rei; C: proveta; D: balança.','B','L’eina ha de poder abraçar el tub i comparar els seus dos costats.','Les mordasses del peu de rei mesuren el diàmetre exterior.')],
      ['questionar-mesura-directa',2,()=>letter('Quin instrument mesura directament la massa d’una pedra i no el seu volum per desplaçament? A: vas graduat; B: termòmetre; C: balança; D: cinta mètrica.','C','Massa i volum són magnituds diferents.','La balança mesura la massa, habitualment en g o kg.')]
    ]),
    task('llegir-resolucio',1,'resolucio',[
      ['divisions-entre-marques',4,()=>{const a=r(3,8),b=r(3,7),c=r(2,4);return num(`Entre les marques de ${a} mL i ${a+b*c} mL d’una escala hi ha ${b} intervals iguals. Quina resolució, en mL, té l’escala?`,c,'mL',[b,b*c,c+1],'Divideix la diferència de lectures pel nombre d’intervals, no pel nombre de marques.',`${b*c} ÷ ${b} = ${c} mL.`);}],
      ['lectura-digital',4,()=>num('Una balança digital avança de 0,01 g en 0,01 g. Quina és la seva resolució en g?',0.01,'g',[0.1,1,0.001],'Determina el canvi més petit que la pantalla pot mostrar.','La darrera xifra que canvia representa centèsimes de gram.')],
      ['comptar-divisions-des-de-resolucio',4,()=>{const a=r(2,6),b=r(3,7);return num(`La resolució d’una escala és de ${a} mm. Quants intervals iguals hi ha des del zero fins a ${a*b} mm?`,b,'intervals',[a,a*b,b-1],'Divideix la distància per la longitud de cada interval.',`${a*b} ÷ ${a} = ${b} intervals.`);}]
    ]),
    task('expressar-lectura-coherent',2,'expressio',[
      ['decima-justificada',6,()=>{const a=r(3,8),b=r(2,4);return recorded(`Un aparell mostra ${a},${b} m. La resolució és 0,1 m. Escriu la lectura en metres amb el nombre justificat de decimals.`,a+','+b,1,'Si la resolució és de dècimes, una sola xifra decimal queda justificada.',`La lectura coherent és ${a},${b} m.`);}],
      ['preservar-zero-significatiu',6,()=>{const a=r(3,8),b=r(4,9);return recorded(`Una balança digital mostra ${a},${b}0 g i té resolució de 0,01 g. Com s’ha de registrar el nombre en grams sense perdre la informació de precisió?`,a+','+b+'0',2,'El zero de les centèsimes informa de la resolució de la mesura.',`Cal conservar les dues xifres decimals: ${a},${b}0 g.`);}],
      ['retallar-falsa-precisio',10,()=>{const a=r(13,50),b=r(2,4);return recorded(`Un valor calculat a partir d’una lectura és ${a},${b}37 cm, però només s’ha de donar amb precisió d’1 mm. Escriu el nombre de centímetres arrodonit coherentment.`,a+','+b,1,'Un mil·límetre és 0,1 cm. Arrodoneix a una dècima de centímetre.',`La centèsima és 3, així que queda ${a},${b} cm.`);}]
    ]),
    task('comparar-resolucions',2,'resolucio',[
      ['unitats-comunes',5,()=>letter('El regle A té resolució 0,2 cm i el regle B, 1 mm. Quin permet més detall? A: regle A; B: regle B; C: tots dos igual; D: no es poden comparar.','B','Converteix les dues resolucions a la mateixa unitat.','0,2 cm són 2 mm. B té un salt més petit.')],
      ['detectar-equivalencia',5,()=>letter('La balança A té resolució 0,01 kg i la balança B, 10 g. Quina té més detall? A: A; B: B; C: les dues igual; D: no es pot decidir.','C','Canvia els kg a g per comparar-los.','0,01 kg són exactament 10 g.')],
      ['distingir-resolucio-i-exactitud',5,()=>letter('La pantalla d’un aparell té més decimals que la d’un altre. Què se’n pot concloure sense calibrar-los? A: sempre és més exacte; B: sempre té més abast; C: sempre pesa menys; D: només podem inferir més detall de lectura si comparem la mateixa unitat.','D','No confonguis quant avança la lectura amb la distància a la veritat.','La resolució no garanteix l’exactitud de l’aparell.')]
    ]),
    task('modelar-interval-lectura',2,'intervals',[
      ['unitats-senceres',7,()=>{const a=r(6,25);return int(`Una lectura positiva arrodonida a la unitat mesura ${a} cm. Quin interval pot contenir el valor original? Si hi ha empat s’arrodoneix a l’alça.`,a-.5,a+.5,'El marge és de mitja unitat a cada costat.',`${f(a-.5)} s’inclou; ${f(a+.5)} ja arrodoneix a l’enter següent.`);}],
      ['decimes-en-laltra-unitat',7,()=>{const a=r(21,89)/10;return int(`S’arrodoneix una llargada a la dècima de cm i dona ${f(a)} cm. Escriu l’interval del valor original en mm; els empats s’arrodoneixen a l’alça.`,a*10-.5,a*10+.5,'Una dècima de cm és un mm; el marge és mig mm.',`La lectura central és ${f(a*10)} mm, amb els extrems a 0,5 mm.`);}],
      ['frontera-en-context',7,()=>{const a=r(12,40);return num(`El sensor arrodoneix a l’enter més proper i els empats a l’alça. Quina lectura indicarà si el valor real és exactament ${f(a+.5)} cm?`,a+1,'cm',[a,a+2,a-1],'És just al mig i el conveni tria el més gran.',`${f(a+.5)} cm dona ${a+1} cm.`);}]
    ]),
    task('triar-abast-i-resolucio',2,'instruments',[
      ['abast-necessari',8,()=>letter('Cal mesurar 780 mL en una sola lectura. Quina proveta convé? A: 100 mL de màxim i 1 mL de resolució; B: 500 mL màxim i 5 mL de resolució; C: 1000 mL màxim i 10 mL de resolució; D: 600 mL màxim i 1 mL de resolució.','C','Primer comprova que la quantitat càpiga dins l’abast.','Només la proveta de fins a 1000 mL permet mesurar 780 mL en una sola lectura.')],
      ['detall-necessari',8,()=>letter('Cal distingir 13,0 g de 13,2 g. Quina resolució és suficient i no exagera les necessitats si totes les balances tenen prou abast? A: 10 g; B: 1 g; C: 0,5 g; D: 0,1 g.','D','La resolució ha de ser igual o menor que la diferència que vols detectar.','0,1 g és menor que 0,2 g; les altres resolucions són massa grans.')],
      ['condicions-simultanies',8,()=>letter('Cal pesar fins a 600 g amb salts de 2 g com a màxim. Quina balança compleix els dos requisits? A: màxim 500 g, salt 1 g; B: màxim 800 g, salt 2 g; C: màxim 1 kg, salt 5 g; D: màxim 300 g, salt 0,1 g.','B','Comprova per a cada aparell l’abast i la resolució per separat.','B arriba a 600 g i els salts no superen els 2 g.')]
    ])
  ];
  root.MIMesuraMasteryPrecisio3ESO=Object.freeze({tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),restart(){root.MIPracticeMastery.clear(key);return this.create();}});
})(window);

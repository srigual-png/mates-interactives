/* Aproximacions i precisió de 3r ESO: 8 famílies reals i 24 casos. */
(function(root){
  'use strict';
  const id='aproximacions3r',key='mi.3eso.numeric.aproximacions3r.domini.v1';
  const r=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  const f=n=>String(Number(n.toFixed(7))).replace('.',',');
  const norm=s=>String(s).trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[−–]/g,'-').replace(/\s+/g,'');
  const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=r(0,i);[a[i],a[j]]=[a[j],a[i]];}return a;};
  function ex(question,correct,others,guide,solution,hint,check=x=>norm(x)===norm(correct)){
    const wrong=[...new Set(others)].filter(s=>!check(s));if(wrong.length<3||!check(correct))throw Error(question);
    return {question,correct,options:mix([correct,...wrong.slice(0,3)]),guide:[guide],solution:[solution],openHint:hint,coverageOpenCheck:check};
  }
  function num(q,n,step,g,s){const correct=f(n);
    return ex(q,correct,[-1,1,2,-2].map(a=>f(n+a*step)),g,s,'Escriu només el valor numèric.',x=>{
     const v=norm(x);return /^-?\d+(?:[.,]\d+)?$/.test(v)&&Math.abs(Number(v.replace(',','.'))-Number(correct.replace(',','.')))<1e-8;});
  }
  function mode(q,i,s){const opts=['Per defecte','Per excés','Exacta','No es pot dir'];
    return ex(q,opts[i],opts,'Compara l’aproximació amb el valor exacte, tenint en compte el signe.',s,
      'Escriu «per defecte», «per excés» o «exacta».',x=>[norm(opts[i]),['defecte','exces','exacte'][i]].includes(norm(x)));
  }
  function int(q,a,b,g,s){const label=(l,u)=>(l?'[':'(')+f(a)+'; '+f(b)+(u?']':')');
    const correct=label(true,false);
    return ex(q,correct,[label(false,true),label(true,true),label(false,false)],g,s,'Escriu l’interval i separa els extrems amb «;».');}
  const task=(name,level,anchor,rows)=>({id:name,family:name,level,cases:rows.map(([variant,type,make])=>({id:variant,make:()=>({...make(),type,topicId:id,course:'3r',familyAnchor:anchor,allowOpen:true})}))});
  const tasks=[
    task('arrodonir-posicio',1,'arrodonir',[
      ['retallar',1,()=>{const a=r(10,95),b=r(1,4);return num(`Arrodoneix ${f((10*a+b)/100)} a les dècimes.`,a/10,0.1,'La xifra de les centèsimes és més petita que 5.',`La xifra de les dècimes no puja: ${f(a/10)}.`);}],
      ['pujar-amb-portada',1,()=>{const a=r(1,8),b=r(5,9);return num(`Arrodoneix ${a},9${b} a les dècimes.`,a+1,0.1,'Quan la xifra de les dècimes és 9 i ha de pujar, hi ha una portada.',`El 9 passa a 0 i augmenta la part entera: ${a+1},0.`);}],
      ['arrodonir-enter',2,()=>{const a=r(15,80),b=r(51,99);return num(`Arrodoneix ${100*a+b} a les centenes.`,100*(a+1),100,'Mira la xifra de les desenes.',`Com que les desenes són almenys 5, s’arrodoneix a ${100*(a+1)}.`);}]
    ]),
    task('aproximar-amb-direccio',1,'defecte-exces',[
      ['defecte-positiu',3,()=>{const a=r(15,89),b=r(1,9);return num(`Aproxima ${f((10*a+b)/100)} per defecte a les dècimes.`,a/10,0.1,'Busca la dècima immediatament inferior.',`El valor queda entre ${f(a/10)} i ${f((a+1)/10)}: cal triar el primer.`);}],
      ['exces-positiu',4,()=>{const a=r(15,89),b=r(1,9);return num(`Aproxima ${f((10*a+b)/100)} per excés a les dècimes.`,(a+1)/10,0.1,'Busca la dècima immediatament superior.',`Entre ${f(a/10)} i ${f((a+1)/10)}, cal triar la més gran.`);}],
      ['defecte-negatiu',3,()=>{const a=r(15,89),b=r(1,9);return num(`Aproxima ${f(-(10*a+b)/100)} per defecte a les dècimes.`,-(a+1)/10,0.1,'Busca la dècima que és menor a la recta numèrica, no la més propera a zero.',`La dècima inferior és ${f(-(a+1)/10)}.`);}]
    ]),
    task('identificar-direccio',1,'defecte-exces',[
      ['per-sota',5,()=>{const a=r(15,89);return mode(`Si el valor exacte és ${f((10*a+2)/100)} i l’aproximació és ${f(a/10)}, de quin tipus és?`,0,'L’aproximació és més petita que el valor exacte.');}],
      ['per-sobre-negatiu',5,()=>{const a=r(15,89);return mode(`Si el valor exacte és ${f(-(10*a+2)/100)} i l’aproximació és ${f(-a/10)}, de quin tipus és?`,1,'En aquest cas l’aproximació negativa és més propera a zero, per tant és més gran: per excés.');}],
      ['coincideix',5,()=>{const a=r(15,89);return mode(`El valor exacte és ${f(a/10)} i l’aproximació és ${(a/10).toFixed(2).replace('.',',')}. De quin tipus és?`,2,'Un zero afegit al final no canvia el valor.');}]
    ]),
    task('unitat-i-marge',1,'marge',[
      ['marge-decimes',7,()=>num('En arrodonir a les dècimes, quin és l’error màxim d’arrodoniment?',0.05,0.01,'Pren la meitat de la unitat d’arrodoniment.','La meitat de 0,1 és 0,05.')],
      ['marge-desenes',7,()=>num('En arrodonir a les desenes, quin és l’error màxim d’arrodoniment?',5,1,'Pren la meitat de la unitat d’arrodoniment.','La unitat és 10, així que l’error màxim és 5.')],
      ['resolucio-comptada',6,()=>{const a=r(3,8),b=r(1,4);return num(`Els salts d’una escala de mesura són de ${a} mm. Quants mil·límetres representen ${b} salts?`,a*b,1,'Cada salt representa la mateixa unitat.',`${a} × ${b} = ${a*b} mm.`);}]
    ]),
    task('error-absolut',2,'error',[
      ['aproximacio-inferior',9,()=>{const a=r(15,89),b=r(1,4);return num(`El valor exacte és ${f((10*a+b)/100)} i s’aproxima per ${f(a/10)}. Quin és l’error absolut?`,b/100,0.01,'Fes la diferència en valor absolut.',`La distància és ${b}/100 = ${f(b/100)}.`);}],
      ['aproximacio-superior',9,()=>{const a=r(15,89),b=r(1,4);return num(`El valor exacte és ${f((10*a-b)/100)} i s’aproxima per ${f(a/10)}. Quin és l’error absolut?`,b/100,0.01,'L’error absolut mai no és negatiu.',`L’aproximació és per excés, però l’error és igualment positiu: ${f(b/100)}.`);}],
      ['comparar-errors',8,()=>{const a=r(15,89),x=f((10*a+3)/100),b=f(a/10),c=f((a+1)/10);return num(`Quina aproximació és més propera a ${x}: ${b} o ${c}?`,a/10,0.1,'Compara les dues distàncies al valor exacte.',`La primera és a 0,03 i la segona a 0,07: ${b} és més propera.`);}]
    ]),
    task('reconstruir-linterval',2,'interval',[
      ['lectura-decimal',10,()=>{const a=r(21,89)/10;return int(`Si un nombre positiu s’arrodoneix a les dècimes i dona ${f(a)}, en quin interval pot estar? En cas d’empat s’arrodoneix a l’alça.`,a-.05,a+.05,'Suma i resta mitja dècima.',`El límit inferior ${f(a-.05)} s’inclou; el superior ${f(a+.05)} ja arrodoneix a la dècima següent.`);}],
      ['lectura-centenes',10,()=>{const a=100*r(14,89);return int(`En arrodonir a les centenes s’obté ${a}. Quin interval descriu els valors originals? En cas d’empat s’arrodoneix a l’alça.`,a-50,a+50,'La meitat d’una centena és 50.',`Des de ${a-50} inclòs fins a ${a+50} exclòs.`);}],
      ['validar-una-frontera',10,()=>{const a=r(15,69),x=a+.5;return num(`Arrodonim a la unitat més propera. Pot ${f(x)} donar ${a}? Escriu l’enter al qual s’arrodoneix realment si en cas d’empat es tria el més gran.`,a+1,1,'El valor és exactament a mig camí entre dos enters.',`Segons el conveni triat, ${f(x)} dona ${a+1}, no ${a}.`);}]
    ]),
    task('criteri-en-context',2,'context',[
      ['capacitat-minima',11,()=>{const a=r(10,19),b=r(1,8);return num(`S’han de posar ${10*a+b} peces en caixes de 10. Quantes caixes senceres cal tenir per guardar-les totes?`,a+1,1,'Una caixa parcialment plena també compta.',`Hi ha ${a} caixes plenes i cal una més per a les ${b} peces restants.`);}],
      ['pressupost-maxim',11,()=>{const a=r(10,19),b=r(1,8);return num(`Tens ${10*a+b} €. Cada entrada val 10 €. Quantes entrades senceres pots comprar com a màxim?`,a,1,'No pots arrodonir a l’alça si l’última entrada no es pot pagar.',`Es poden pagar ${a} entrades; resten ${b} €.`);}],
      ['distancia-amb-unitat',6,()=>{const a=r(10,19),b=r(1,4);return num(`Un recorregut és de ${100*a+10*b} m. Expressa’l en km amb precisió d’1 km (arrodonint a la unitat més propera).`,a<15?1:2,1,'Divideix els metres entre 1000 i després arrodoneix.',`Són ${f((100*a+10*b)/1000)} km, que donen ${a<15?1:2} km en arrodonir.`);}]
    ]),
    task('estimar-i-validar',2,'context',[
      ['estimar-producte',12,()=>{const a=r(3,7),b=r(2,5);return num(`Estima ${f(a+.1)} × ${f(b+.2)} arrodonint primer cada factor a l’enter més proper.`,a*b,1,'Arrodoneix els dos factors abans de multiplicar.',`${a} × ${b} = ${a*b}.`);}],
      ['acotar-producte',12,()=>{const a=r(3,7),b=r(2,5);return num(`Per obtenir una cota que no superi ${f(a+.2)} × ${f(b+.8)}, pren els enters immediatament inferiors als dos factors i multiplica’ls. Quin resultat dona?`,a*b,1,'Cal arrodonir per defecte tots dos factors, que són positius.',`${a} × ${b} = ${a*b} és inferior al producte original.`);}],
      ['rebutjar-resultat',12,()=>{const a=r(3,7),b=r(2,5);return ex(`Un company proposa per a ${f(a+.1)} × ${f(b+.2)} aquestes estimacions: ${a*b-1}, ${a*b}, ${a*b+1} i ${10*a*b}. Quina és d’un ordre de magnitud clarament equivocat?`,String(10*a*b),[a*b-1,a*b,a*b+1].map(String),'Compara les estimacions amb el producte dels factors arrodonits.',`${a} × ${b} ≈ ${a*b}; ${10*a*b} és deu cops massa gran.`,'Escriu només el valor incorrecte.');}]
    ])
  ];
  root.MINumericMasteryAproximacions3ESO=Object.freeze({tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),restart(){root.MIPracticeMastery.clear(key);return this.create();}});
})(window);

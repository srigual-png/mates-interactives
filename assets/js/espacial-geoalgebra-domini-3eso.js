/* Geometria i àlgebra de 3r: 7 famílies / 21 casos. */
(function(root){
  'use strict';
  const id='geoAlgebra',key='mi.3eso.espacial.geoAlgebra.domini.v1';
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
  const value=(q,n,w,g,s)=>num(q,n,w,g,s,false);
  const tasks=[
    task('quadrat-suma-model',1,'regles',[
      ['terme-rectangles',6,()=>{const a=r(2,7);return value(`Un quadrat de costat x + ${a} conté dos rectangles de dimensions x i ${a}. Quin coeficient acompanya x en el polinomi de l’àrea?`,2*a,[a,a*a,4*a],'Suma l’àrea dels dos rectangles que tenen un costat x.',`${a}x + ${a}x = ${2*a}x.`);}],
      ['terme-constant',1,()=>{const a=r(2,8);return value(`Quin és el terme independent de l’àrea d’un quadrat de costat x + ${a}?`,a*a,[a,2*a,4*a],'El terme sense x surt del quadrat petit de costat a.',`El terme independent és ${a}² = ${a*a}.`);}],
      ['recuperar-longitud-del-model',9,()=>{const a=r(2,8);return value(`L’àrea d’un quadrat és x² + ${2*a}x + ${a*a}. Quina constant s’ha d’afegir a x per obtenir la longitud del costat?`,a,[2*a,a*a,a+1],'L’àrea és el quadrat del costat. Busca a amb 2a igual al coeficient de x.',`El costat és x + ${a}.`);}]
    ]),
    task('expressar-area-rectangle',1,'expressio',[
      ['coeficient-lineal',2,()=>{const a=r(2,5),b=r(6,9);return value(`Un rectangle fa x + ${a} d’ample i x + ${b} de llarg. Quin és el coeficient de x en la seva àrea desenvolupada?`,a+b,[a*b,a,b],'Multiplica cada terme del primer costat per cadascun del segon.',`Els termes lineals són ${a}x i ${b}x; sumen ${a+b}x.`);}],
      ['terme-independent',10,()=>{const a=r(2,5),b=r(6,9);return value(`Quin és el terme independent de (x + ${a})(x + ${b})?`,a*b,[a+b,a,b],'Multiplica les dues constants per trobar l’àrea que no depèn de x.',`${a} · ${b} = ${a*b}.`);}],
      ['valor-amb-dada-x',7,()=>{const a=r(2,5),b=r(6,9),x=r(2,8);return value(`Un rectangle té costats x + ${a} i x + ${b}, en cm. Quina àrea en cm² té si x = ${x}?`,(x+a)*(x+b),[2*(2*x+a+b),x*x+a*b,2*x+a+b],'Calcula primer la llargada de cada costat.',`${x+a} · ${x+b} = ${(x+a)*(x+b)} cm².`);}]
    ]),
    task('perimetre-no-es-area',1,'distingir',
     [
      ['coeficient-de-perimetre',8,()=>{const a=r(2,5),b=r(6,9);return value(`Quin és el coeficient de x en el perímetre d’un rectangle de costats x + ${a} i x + ${b}?`,4,[2,a+b,8],'El perímetre és el doble de la suma dels dos costats.',`Hi ha quatre segments amb una aportació x. El coeficient és 4.`);}],
      ['constant-de-perimetre',8,()=>{const a=r(2,5),b=r(6,9);return value(`Quina part constant té el perímetre del rectangle de costats x + ${a} i x + ${b}?`,2*(a+b),[a*b,a+b,4*(a+b)],'Cada increment constant es compta en dos costats.',`La constant és 2 · (${a} + ${b}) = ${2*(a+b)}.`);}],
      ['perimetre-oposat-a-producte',8,()=>letter('Tria l’expressió del perímetre d’un rectangle amb costats x + 2 i x + 5. A: (x+2)(x+5); B: 2(x+2)+2(x+5); C: (x+2)+(x+5); D: 4(x+5).','B','Cal recórrer dos costats de cada longitud.', 'Es sumen 2 copies de cada costat, no es multipliquen.')]
     ]),
    task('factor-comu-des-del-model',2,'expressio',[
      ['trobar-longitud-comuna',5,()=>{const a=r(2,6),b=r(3,8);return value(`Dues peces d’àrea ${a}x i ${a*b} s’ajunten i formen un rectangle de costat x + ${b}. Quin és l’altre costat?`,a,[a*b,b,a+b],'Treure el factor comú permet recuperar la dimensió compartida.',`${a}x + ${a*b} = ${a}(x+${b}).`);}],
      ['trobar-terme-interior',5,()=>{const a=r(2,6),b=r(3,8);return value(`En factoritzar ${a}x + ${a*b} es treu factor comú ${a}. Quina constant queda dins del parèntesi al costat de x?`,b,[a,a*b,a+b],'Divideix el terme constant pel factor que has extret.',`${a*b} ÷ ${a} = ${b}.`);}],
      ['validar-factoritzacio',5,()=>letter('Dues peces formen una àrea total de 5x + 20. Quines dimensions podrien tenir un rectangle amb la mateixa àrea? A: (5x; 20); B: (5; x + 4); C: (x + 5; x + 20); D: (4; x + 5).','B','Multiplica cada parella de costats per contrastar-ne l’àrea.','5(x+4)=5x+20.')]
    ]),
    task('diferencia-quadrats',2,'regles',[
      ['llegir-factor',4,()=>{const a=r(2,8);return value(`La diferència d’àrees entre un quadrat de costat x i un de costat ${a} es factoritza com (x − k)(x + k). Quant val k?`,a,[a*a,2*a,a+1],'El terme que es resta és el quadrat de la constant k.',`x² − ${a*a} = (x − ${a})(x + ${a}).`);}],
      ['distingir-identitat',4,()=>letter('Quina expressió és igual a l’àrea que queda en treure un quadrat de costat 6 d’un quadrat de costat x, amb x > 6? A: (x−6)²; B: (x−36)(x+36); C: (x−6)(x+6); D: x²−6.','C','Es resta una àrea, no una longitud.', 'Es tracta de x² − 6², que és (x−6)(x+6).')],
      ['reconstruir-retall',4,()=>{const a=r(3,8);return value(`L’àrea que queda, en funció de x, és (x − ${a})(x + ${a}). Si l’àrea original era x², quanta àrea s’ha retallat?`,a*a,[a,2*a,4*a],'Multiplica els factors o reconeix la diferència de quadrats.',`L’àrea final és x² − ${a*a}; el retall és ${a*a}.`);}]
    ]),
    task('deduir-dimensions-dun-trinomi',2,'expressio',[
      ['suma-i-producte',3,()=>{const a=r(2,5),b=r(6,9);return value(`L’àrea d’un rectangle és x² + ${a+b}x + ${a*b}, amb costats x + a i x + b. Si a és el més petit dels dos nombres positius, quant val a?`,a,[b,a+b,a*b],'Busca dos nombres que sumin el coeficient de x i multipliquin el terme independent.',`${a} + ${b} = ${a+b} i ${a} · ${b} = ${a*b}; el menor és ${a}.`);}],
      ['longitud-a-partir-dun-altre-costat',3,()=>{const a=r(2,5),b=r(6,9);return value(`L’àrea d’un rectangle és x² + ${a+b}x + ${a*b} i un costat és x + ${a}. Quina constant acompanya x a l’altre costat?`,b,[a,a*b,a+b],'Reconstrueix el terme desconegut amb el producte de les constants i comprova la suma.',`${a*b} ÷ ${a} = ${b}; i ${a} + ${b} = ${a+b}.`);}],
      ['quadrat-o-rectangle',9,()=>letter('L’àrea d’un rectangle és x² + 10x + 25 i els dos costats són de la forma x + a, amb a positiva i la mateixa als dos costats. Quina és aquesta forma? A: x + 10; B: x + 5; C: x + 25; D: x + 2.','B','Busca el nombre que té quadrat 25 i doble 10.','Els dos costats són x + 5.')]
    ]),
    task('validar-model-algebraic-amb-dades',2,'exemple',[
      ['identificar-terme-que-falta',6,()=>letter('Un alumne diu que (x + 4)² és x² + 16. Quina part del model no ha comptat? A: el quadrat x²; B: el quadrat de costat 4; C: dos rectangles de 4x cadascun; D: dues àrees de 16.','C','El quadrat gran es divideix en quatre peces, no en dues.', 'Falten els rectangles creuats, un de cada costat del quadrat petit.')],
      ['verificar-per-substitucio',7,()=>{const a=r(2,6),b=r(3,8),x=r(2,7);return value(`Un rectangle té costats x + ${a} i x + ${b}. Si x = ${x}, quantes unitats d’àrea li falten a l’expressió errònia x² + ${a*b}?`,(a+b)*x,[(a+b),(a*b)*x,x*x],'Compara l’àrea dels costats amb l’expressió parcial.',`Falten les dues peces rectangulars: ${a}x + ${b}x = ${(a+b)*x}.`);}],
      ['comparar-perimetres-sense-multiplicar',8,()=>letter('Compareu un quadrat de costat x + 4 i un rectangle de costats x + 2 i x + 6. Quin té un perímetre més gran? A: el quadrat per a tot x; B: el rectangle per a tot x; C: són iguals; D: depèn només del producte 2·6.','C','Escriu totes dues expressions de perímetre abans de comparar.', 'Tots dos donen 4x + 16.')]
    ])
  ];
  root.MIEspacialMasteryGeoAlgebra3ESO=Object.freeze({tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),restart(){root.MIPracticeMastery.clear(key);return this.create();}});
})(window);

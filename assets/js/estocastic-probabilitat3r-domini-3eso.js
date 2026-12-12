(function(root){
  'use strict';
  const {task,bank,r,f,num,letter}=root.MIEstocastic3ESO.course('probabilitat3r');
  const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a)||1;
  const frac=(a,b)=>{const g=gcd(a,b);return b===g?String(a/g):a/g+'/'+b/g;};
  function probability(question,n,d,others,guide,solution){
    const c=frac(n,d);
    const coverageOpenCheck=s=>{
      const x=String(s).trim().replace(/\s+/g,'').replace(',','.');
      const m=/^(\d+)\/(\d+)$/.exec(x);
      if(m)return Number(m[2])>0&&Number(m[1])*d===Number(m[2])*n;
      return /^\d+(?:\.\d+)?$/.test(x)&&Math.abs(Number(x)-n/d)<1e-9;
    };
    const pool=[...new Set([...others,[Math.max(0,n-1),d],[Math.min(d,n+1),d],[n,d+1],[n,d+2],[n,d+3]].map(([a,b])=>frac(a,b)))].filter(s=>!coverageOpenCheck(s));
    if(pool.length<3||!coverageOpenCheck(c))throw Error(question);
    const a=[c,...pool.slice(0,3)];for(let i=a.length-1;i>0;i--){const j=r(0,i);[a[i],a[j]]=[a[j],a[i]];}
    return {question,correct:c,options:a,guide:[guide],solution:[solution],openHint:'Escriu una fracció equivalent o un decimal exacte.',coverageOpenCheck};
  }
  const tasks=[
    task('espai-mostral-i-esdeveniment',1,'espai-mostral',[
      ['comptar-possibles',1,()=>{const n=r(5,9);return num(`Una ruleta equilibrada té sectors numerats de l’1 al ${n}, sense repetir. Quants resultats elementals hi ha?`,n,[n-1,n+1,2*n],'Cada sector dona un número que forma part de l’espai mostral.',`Hi ha ${n} resultats diferents.`);}],
      ['favorable-paritat',1,()=>{const n=2*r(3,6);return num(`Una ruleta té números de l’1 al ${n}. Quants resultats són favorables a «treure un parell»?`,n/2,[n,n/2+1,n-1],'Compta només els valors divisibles per 2.',`2, 4, …, ${n}: n’hi ha ${n/2}.`);}],
      ['depen-del-que-es-registra',1,()=>letter('En llançar dos daus i anotar només la suma, quin valor no pertany a l’espai mostral? A: 2; B: 7; C: 12; D: 1.','D','El valor més petit és la suma de dos uns.', 'La suma mínima és 2.')]
    ]),
    task('probabilitat-classica',1,'laplace',[
      ['boles-color',2,()=>{const a=r(2,7),b=r(3,8);return probability(`En una bossa hi ha ${a} boles verdes i ${b} blaves, totes igualment accessibles. Quina probabilitat té treure’n una de verda?`,a,a+b,[[b,a+b],[a,b],[1,a+b]],'Divideix el nombre de boles verdes pel total.',`P(verda)=${frac(a,a+b)}.`);}],
      ['ruleta-llindar',2,()=>{const n=r(7,12),k=r(3,n-2);return probability(`Una ruleta equilibrada dona enters de l’1 a ${n}. Quina és la probabilitat d’un número estrictament més gran que ${k}?`,n-k,n,[[k,n],[n-k+1,n],[1,n]],'El nombre k no es compta. Els favorables van de k+1 a n.',`Hi ha ${n-k} favorables de ${n}.`);}],
      ['reconstruir-favorables',2,()=>{const d=4*r(2,5);return num(`Hi ha ${d} resultats equiprobables. Un esdeveniment té probabilitat 3/4. Quants resultats el compleixen?`,3*d/4,[d/4,d,3*d],'La probabilitat és la proporció favorable del total.',`${d}·3/4=${3*d/4}.`);}]
    ]),
    task('freq-relativa-i-esperada',1,'experimental',[
      ['experimental',3,()=>{const a=r(5,14);return probability(`Hem repetit 20 vegades un experiment i hi ha hagut ${a} èxits. Quina és la freqüència relativa dels èxits?`,a,20,[[20-a,20],[a,10],[1,20]],'Divideix els èxits pel nombre de repeticions.',`Freqüència relativa: ${frac(a,20)}.`);}],
      ['esperanca-en-repeticions',4,()=>{const n=4*r(10,20);return num(`Un esdeveniment té probabilitat 1/4. Si fem ${n} repeticions en les mateixes condicions, quantes ocurrències esperem de mitjana?`,n/4,[n,n/2,3*n/4],'Multiplica el nombre de repeticions per la probabilitat.',`Estimació esperada: ${n}·1/4=${n/4}.`);}],
      ['no-garanteix-recompte',4,()=>letter('Amb una moneda equilibrada i 20 llançaments, esperem 10 cares. Què significa? A: exactament 10 en cada sèrie; B: 10 és una expectativa, no una garantia; C: la propera tirada depèn de l’anterior; D: mai en veurem 10.','B','Una expectativa és una mitjana a llarg termini.', 'Els resultats d’una sèrie concreta poden estar per damunt o per sota.')]
    ]),
    task('contrari-i-unio',2,'contrari',[
      ['contrari-directe',5,()=>{const n=r(2,7),d=n+r(3,8);return probability(`Si P(A)=${frac(n,d)}, quant val P(no A)?`,d-n,d,[[n,d],[1,d],[d-n,d+1]],'Un esdeveniment i el seu contrari cobreixen tot l’espai sense solapar.',`1−${frac(n,d)}=${frac(d-n,d)}.`);}],
      ['unio-disjunta',5,()=>{const a=r(2,5),b=r(2,5),c=r(2,5);return probability(`De ${a+b+c} fitxes, ${a} són verdes, ${b} grogues i ${c} blaves. En treure’n una a l’atzar, quina és P(verd o groc)?`,a+b,a+b+c,[[a,a+b+c],[b,a+b+c],[c,a+b+c]],'Els dos colors no coincideixen en una fitxa; suma els casos favorables.',`P=(${a}+${b})/${a+b+c}=${frac(a+b,a+b+c)}.`);}],
      ['unio-amb-solapament',5,()=>probability('En un dau equilibrat, quina és P(parell o més gran que 4)?',4,6,[[5,6],[3,6],[2,6]],'El 6 compleix totes dues condicions però només es compta una vegada.', 'Els favorables són 2, 4, 5 i 6: 4/6 = 2/3.')]
    ]),
    task('compondre-amb-reposicio',2,'reposicio',[
      ['dues-iguals',6,()=>{const a=r(2,5),b=r(3,6),n=a+b;return probability(`Una bossa té ${a} boles vermelles i ${b} blaves. En fem dues extraccions amb reposició. Quina és P(vermella i vermella)?`,a*a,n*n,[[a,n],[a*(a-1),n*(n-1)],[a*b,n*n]],'La segona extracció té les mateixes probabilitats que la primera.',`P=(${a}/${n})·(${a}/${n})=${frac(a*a,n*n)}.`);}],
      ['ordre-fix',6,()=>{const a=r(2,5),b=r(3,6),n=a+b;return probability(`En dues extraccions amb reposició d’una bossa amb ${a} vermelles i ${b} blaves, quina és P(vermella primer, blava després)?`,a*b,n*n,[[2*a*b,n*n],[a,n],[a*b,n*(n-1)]],'Només demanem un ordre concret: vermella–blava.',`P=(${a}/${n})·(${b}/${n})=${frac(a*b,n*n)}.`);}],
      ['ordre-lliure',6,()=>{const a=r(2,5),b=r(3,6),n=a+b;return probability(`Una bossa té ${a} vermelles i ${b} blaves. Fem dues extraccions amb reposició. Quina és P(una de cada color en qualsevol ordre)?`,2*a*b,n*n,[[a*b,n*n],[a,n],[b,n]],'Suma els dos camins diferents: vermella–blava i blava–vermella.',`P=2·(${a}/${n})·(${b}/${n})=${frac(2*a*b,n*n)}.`);}]
    ]),
    task('compondre-sense-reposicio',2,'reposicio',[
      ['dues-mateix-color',7,()=>{const a=r(2,5),b=r(3,6),n=a+b;return probability(`Una bossa conté ${a} verdes i ${b} grogues. N’extraiem dues successivament sense tornar-les. Quina és P(verda i verda)?`,a*(a-1),n*(n-1),[[a*a,n*n],[a,n],[a*b,n*(n-1)]],'Després del primer èxit, queda una verda menys i una bola menys en total.',`P=(${a}/${n})·(${a-1}/${n-1})=${frac(a*(a-1),n*(n-1))}.`);}],
      ['probabilitat-segona-condicionada',7,()=>{const a=r(2,5),b=r(3,6),n=a+b;return probability(`En una bossa amb ${a} verdes i ${b} grogues s’ha extret una verda i no s’ha tornat. Quina probabilitat té la següent extracció de ser groga?`,b,n-1,[[b,n],[b-1,n-1],[a,n-1]],'Recompta la bossa després d’haver retirat la verda.',`Queden ${b} grogues de ${n-1} boles.`);}],
      ['almenys-una-pel-contrari',7,()=>{const a=r(2,5),b=r(3,6),n=a+b;return probability(`Una bossa té ${a} verdes i ${b} grogues. Fem dues extraccions sense reposició. Quina és la probabilitat de treure almenys una verda?`,n*(n-1)-b*(b-1),n*(n-1),[[b*(b-1),n*(n-1)],[a,n],[a*(a-1),n*(n-1)]],'El contrari d’almenys una verda és treure dues grogues.',`P = 1 − (${b}/${n})·(${b-1}/${n-1}) = ${frac(n*(n-1)-b*(b-1),n*(n-1))}.`);}]
    ]),
    task('validar-independencia-i-model',2,'dependencia',[
      ['independencia-moneda',8,()=>letter('Una moneda equilibrada ha donat 4 cares seguides. Quina és la probabilitat de creu al llançament següent? A: 1/2; B: 1/4; C: 1; D: 0.','A','Els llançaments successius són independents.', 'Les tirades passades no canvien la probabilitat de la següent.')],
      ['condicions-laplace',8,()=>letter('Una ruleta està dividida en sectors desiguals que tenen colors diferents. Podem fer servir directament “sectors favorables / sectors totals”? A: sí, perquè hi ha un sol joc; B: no, perquè els sectors no són equiprobables; C: sí, si només hi ha dos colors; D: sí, si es gira dues vegades.','B','La regla de Laplace requereix resultats equiprobables.', 'Sectors de mides diferents no tenen, en general, la mateixa probabilitat.')],
      ['sumar-camins-multiplicar-dins',8,()=>letter('En un arbre, un esdeveniment pot ocórrer per dos camins finals disjunts. Quina operació cal fer? A: sumar les branques de cada camí; B: multiplicar dins de cada camí i sumar els dos productes; C: multiplicar totes les branques juntes; D: dividir els camins entre dos.','B','Cada camí és una successió de resultats, i els camins són alternatives incompatibles.', 'Multipliquem dins cada camí i sumem entre camins que no coincideixen.')]
    ])
  ];
  root.MIEstocasticMasteryProbabilitat3r3ESO=bank(tasks);
})(window);

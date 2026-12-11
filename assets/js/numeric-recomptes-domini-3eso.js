/* Recompte i combinatòria de 3r ESO: 8 famílies / 24 casos. */
(function(root){
  'use strict';
  const id='recomptes3r',key='mi.3eso.numeric.recomptes3r.domini.v1';
  const r=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  const fact=n=>n<=1?1:n*fact(n-1);
  const pairs=n=>n*(n-1)/2;
  function tree(counts){
    return '<div class="mi-arbre-practica"><b>Arrel</b><ul style="padding-left:1.2em;text-align:left;max-width:16em;margin:.4em auto">'+counts.map((n,i)=>'<li>Branca '+(i+1)+' → '+Array.from({length:n},(_,j)=>String.fromCharCode(65+j)).join(' · ')+'</li>').join('')+'</ul></div>';
  }
  const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=r(0,i);[a[i],a[j]]=[a[j],a[i]];}return a;};
  function num(question,n,wrong,guide,solution){
    const c=String(n),alts=[...new Set([...wrong,n+1,n-1,n+2])].filter(v=>v>=0&&v!==n).slice(0,3).map(String);
    if(alts.length!==3)throw Error(question);
    return {question,correct:c,options:mix([c,...alts]),guide:[guide],solution:[solution],openHint:'Escriu només el nombre.',
      coverageOpenCheck:s=>/^\d+$/.test(String(s).trim())&&Number(s)===n};
  }
  const task=(name,level,anchor,rows)=>({id:name,family:name,level,cases:rows.map(([variant,type,make])=>({id:variant,make:()=>({...make(),type,topicId:id,course:'3r',familyAnchor:anchor,allowOpen:true})}))});
  const tasks=[
    task('producte-eleccions-independents',1,'multiplicatiu',[
      ['dues-eleccions',1,()=>{const a=r(3,5),b=r(4,7);return num(`Tens ${a} samarretes i ${b} pantalons. Quants conjunts d’una samarreta i uns pantalons pots formar si totes les peces són combinables?`,a*b,[a+b,2*(a+b)],'Cada samarreta admet tots els pantalons.',`${a} · ${b} = ${a*b}.`);}],
      ['tres-etapes',6,()=>{const a=r(2,4),b=r(2,5),c=r(2,4);return num(`Per anar d’A a B hi ha ${a} camins, de B a C n’hi ha ${b} i de C a D n’hi ha ${c}. Quants recorreguts A–B–C–D pots fer si les etapes són independents?`,a*b*c,[a+b+c,a*b+c],'Tries una opció en cadascuna de tres etapes.',`${a} · ${b} · ${c} = ${a*b*c}.`);}],
      ['recuperar-opcions',9,()=>{const a=r(3,6),b=r(4,8);return num(`Un identificador té una lletra i una xifra. Es poden formar ${a*b} identificadors i hi ha ${a} lletres permeses. Si totes les lletres admeten les mateixes xifres, quantes xifres es permeten?`,b,[a,a*b,a+b],'Divideix el total pel nombre de lletres.',`${a*b} ÷ ${a} = ${b}.`);}]
    ]),
    task('addicio-casos-disjunts',1,'additiu',[
      ['dues-families',11,()=>{const a=r(3,7),b=r(4,8);return num(`Pots triar exactament una ruta: ${a} són de muntanya i ${b} de costa. Cap ruta és a tots dos grups. Quantes opcions hi ha?`,a+b,[a*b,b-a],'Com que només en tries una i els grups són disjunts, suma.',`${a} + ${b} = ${a+b}.`);}],
      ['tres-families',11,()=>{const a=r(3,7),b=r(3,7),c=r(3,7);return num(`Has de triar un sol taller. Hi ha ${a} tallers d’art, ${b} de ciència i ${c} de música, sense solapaments. Quants tallers diferents pots triar?`,a+b+c,[a*b*c,a+b],'Suma els tallers de les tres categories.',`${a} + ${b} + ${c} = ${a+b+c}.`);}],
      ['categoria-desconeguda',11,()=>{const a=r(4,7),b=r(5,9),c=r(3,6);return num(`D’entre ${a+b+c} activitats diferents cal triar-ne una. ${a} són esportives, ${b} artístiques i la resta tecnològiques. Cap activitat compta dues vegades. Quantes són tecnològiques?`,c,[a+b,a+b+c,a+c],'Resta del total les dues categories conegudes.',`${a+b+c} − ${a} − ${b} = ${c}.`);}]
    ]),
    task('llegir-arbres',1,'arbre',[
      ['regular',15,()=>{const a=r(2,4),b=r(2,5);return num(`Observa aquest arbre: ${tree(Array(a).fill(b))} Cada lletra indica una fulla de la seva branca. Quantes fulles hi ha?`,a*b,[a+b,a],'Compta només les branques finals.',`${a} · ${b} = ${a*b} fulles.`);}],
      ['desigual',15,()=>{const a=r(2,4),b=r(5,7);return num(`Observa aquest arbre amb branques desiguals: ${tree([a,b])} Quantes fulles hi ha en total?`,a+b,[a*b,2*a,2*b],'Si les branques tenen mides diferents, suma les fulles de cada una.',`${a} + ${b} = ${a+b}.`);}],
      ['fulles-terminen-en-nivells-diferents',15,()=>{const a=r(2,4),b=r(2,5);return num(`L’arrel té dues branques: una acaba immediatament en una fulla, i l’altra es divideix en ${a} branques, cadascuna amb ${b} fulles finals. Quantes fulles hi ha?`,1+a*b,[a*b,a+b+1,2*a*b],'No oblidis la fulla que acaba al primer pas.',`1 + ${a} · ${b} = ${1+a*b}.`);}]
    ]),
    task('sequencies-amb-repeticio',1,'repeticio',[
      ['mateixes-opcions',4,()=>{const a=r(3,6),n=r(2,4);return num(`Un codi té ${n} posicions i ${a} símbols possibles a cada posició. Es poden repetir. Quants codis hi ha?`,a**n,[a*n,a+n],'Les opcions es mantenen iguals a cada posició.',`${a}^${n} = ${a**n}.`);}],
      ['primer-zero-prohibit',5,()=>{const n=r(2,4);return num(`Quants nombres de ${n} xifres hi ha si es poden repetir les xifres però la primera no pot ser zero?`,9*10**(n-1),[10**n,9**n,10**(n-1)],'Hi ha nou opcions a la primera posició i deu a les altres.',`9 · 10^${n-1} = ${9*10**(n-1)}.`);}],
      ['comptar-nomes-prefix',12,()=>{const a=r(3,7),n=r(3,5);return num(`Un codi de ${n} posicions usa ${a} símbols i admet repeticions. Les dues primeres posicions ja estan fixades. Quants codis compleixen aquest prefix?`,a**(n-2),[a**n,a**(n-1),a*n],'Només cal triar els símbols de les posicions lliures.',`${n-2} posicions lliures: ${a}^${n-2} = ${a**(n-2)}.`);}]
    ]),
    task('ordre-sense-repeticio',2,'ordre',[
      ['ordenacio-completa',7,()=>{const n=r(4,6);return num(`De quantes maneres pots ordenar ${n} llibres diferents en una fila?`,fact(n),[n*n,n*(n-1),fact(n-1)],'Cada llibre triat consumeix una opció.',`${n} · ${n-1} · … · 1 = ${fact(n)}.`);}],
      ['ordre-parcial',3,()=>{const n=r(5,8);return num(`D’entre ${n} alumnes, cal triar una persona portaveu, una secretària i una coordinadora. Cada persona només pot ocupar un càrrec. Quantes assignacions hi ha?`,n*(n-1)*(n-2),[n**3,n*(n-1),n*(n-1)*(n-2)/6],'Els càrrecs són diferents; retira la persona ja triada a cada pas.',`${n} · ${n-1} · ${n-2} = ${n*(n-1)*(n-2)}.`);}],
      ['posicio-fixa',7,()=>{const n=r(5,7);return num(`Ordenem ${n} llibres diferents, però el llibre blau ha d’anar primer. De quantes maneres es poden ordenar tots els llibres?`,fact(n-1),[fact(n),n*(n-1),(n-1)**2],'El primer lloc no es tria; ordena només els llibres restants.',`Queden ${n-1} llibres lliures: ${n-1}! = ${fact(n-1)}.`);}]
    ]),
    task('parelles-sense-ordre',2,'ordre',[
      ['parelles-un-cop',8,()=>{const n=r(5,10);return num(`En un grup de ${n} persones, cada parella se saluda una sola vegada. Quantes salutacions hi ha?`,pairs(n),[n*(n-1),n-1,n*n],'No comptis A–B i B–A com salutacions diferents.',`${n} · ${n-1} ÷ 2 = ${pairs(n)}.`);}],
      ['grup-conegut-increment',17,()=>{const n=r(5,9);return num(`Un grup té ${n} persones i ${pairs(n)} parelles diferents. Si hi arriba una persona nova, quantes parelles noves apareixen?`,n,[pairs(n+1),n+1,pairs(n)],'La persona nova pot emparellar-se amb cada membre antic.',`Apareixen ${n} parelles noves, i les anteriors no canvien.`);}],
      ['reconstruccio-des-de-parelles',16,()=>{const n=r(6,9);return num(`Cada parella de persones es dona la mà un cop. S’han comptat ${pairs(n)} encaixades. Quantes persones hi havia?`,n,[n-1,n+1,2*n],'Busca n tal que n·(n − 1)/2 sigui el nombre d’encaixades.',`${n} · ${n-1} ÷ 2 = ${pairs(n)}.`);}]
    ]),
    task('restriccions-posicionals',2,'restriccions',[
      ['parell-sense-zero',10,()=>{const a=r(5,8),p=Math.floor(a/2);return num(`Amb les xifres de l’1 al ${a}, quants nombres parells de dues xifres diferents pots formar?`,p*(a-1),[p*a,a*(a-1),p*(a-2)],'Tria abans la darrera xifra, que ha de ser parella.',`Hi ha ${p} finals parells i ${a-1} inicis possibles per cadascun.`);}],
      ['zero-cas-separat',10,()=>{const a=r(5,8),p=Math.floor(a/2);return num(`Amb les xifres del 0 al ${a}, quants nombres parells de dues xifres diferents pots formar?`,a+p*(a-1),[(p+1)*a,a*p,a+(p-1)*(a-1)],'Separa el cas en què la xifra de les unitats és zero.',`Si acaba en 0 hi ha ${a} inicis. Per als ${p} finals parells no nuls hi ha ${a-1} inicis per a cadascun: ${a+p*(a-1)}.`);}],
      ['restriccio-via-complement',12,()=>{const a=r(4,7);return num(`Un codi de dues posicions es forma amb ${a} símbols i s’admet repetició. Quants codis contenen almenys una vegada el símbol estrella, que és un dels símbols permesos?`,a*a-(a-1)**2,[a*a,a*(a-1),2*a],'Compta tots els codis i resta els que no tenen cap estrella.',`${a}² − ${a-1}² = ${2*a-1}.`);}]
    ]),
    task('combinar-suma-producte',2,'sistematic',[
      ['menu-dues-modalitats',14,()=>{const a=r(2,4),b=r(4,6),c=r(3,6);return num(`Pots fer un menú amb 1 de ${a} primers i 1 de ${b} segons, o triar 1 de ${c} plats únics diferents. Quantes opcions de menjar hi ha?`,a*b+c,[a+b+c,a*b*c,a*(b+c)],'Multiplica dins de la primera modalitat i després suma els plats únics.',`${a} · ${b} + ${c} = ${a*b+c}.`);}],
      ['rutes-amb-camins-diferents',6,()=>{const a=r(2,4),b=r(2,5),c=r(2,4),d=r(2,5);return num(`Pots anar d’A a D passant per B (${a} camins A–B i ${b} camins B–D) o per C (${c} camins A–C i ${d} camins C–D). No pots passar per B i C en el mateix trajecte. Quantes rutes hi ha?`,a*b+c*d,[a+b+c+d,(a+c)*(b+d),a*b*c*d],'Compta les rutes que passen per B i per C per separat.',`${a} · ${b} + ${c} · ${d} = ${a*b+c*d}.`);}],
      ['restriccio-en-una-branca',15,()=>{const a=r(3,6),b=r(3,6);return num(`Tries una de ${a} formes i un de ${b} colors. Una de les formes especials només està disponible en un color; tota la resta admeten tots els colors. Quantes combinacions valen?`,(a-1)*b+1,[a*b,a+b,(a-1)*b],'Compta primer les formes normals i afegeix l’única combinació especial.',`(${a} − 1) · ${b} + 1 = ${(a-1)*b+1}.`);}]
    ])
  ];
  root.MINumericMasteryRecomptes3ESO=Object.freeze({tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),restart(){root.MIPracticeMastery.clear(key);return this.create();}});
})(window);

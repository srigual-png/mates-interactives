/* Tasques de pràctica progressiva amb paràmetres que varien en els reintents. */
(function(root){
  'use strict';
  const topicId='comptatge4t',key='mi.4eso.numeric.comptatge4t.domini.v1';
  const r=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  const f=n=>String(Math.round(n*1e8)/1e8).replace('.',',').replace('-','−');
  const g=(a,b)=>b?g(b,a%b):Math.abs(a),frac=(a,b)=>{const d=g(a,b);return b/d===1?String(a/d):a/d+'/'+b/d;};
  const normal=s=>String(s).trim().toLowerCase().replace(/−/g,'-').replace(/\s+/g,'').replace(',','.');
  function shuffled(a){for(let i=a.length-1;i>0;i--){const j=r(0,i);[a[i],a[j]]=[a[j],a[i]];}return a;}
  function value(s){const t=normal(s);if(/^[+-]?\d+\/\d+$/.test(t)){const [a,b]=t.split('/').map(Number);return b?a/b:NaN;}
    return /^[+-]?(?:\d+(?:\.\d+)?|\.\d+)$/.test(t)?Number(t):NaN;}
  function numeric(question,n,guide,explain,{delta=1,answer=f(n),hint='Escriu només el resultat.'}={}){
    return {question,correct:answer,options:shuffled([answer,...[-1,1,2].map(d=>f(n+d*delta))]),guide:[guide],solution:[explain],openHint:hint,
      coverageOpenCheck:s=>Math.abs(value(s)-n)<1e-10};
  }
  function family(id,level,familyAnchor,entries){
    return {id,family:id,level,cases:entries.map(([idVariant,make])=>({id:idVariant,make:()=>({...make(),type:id,topicId,course:'4t',familyAnchor,allowOpen:true})}))};
  }
  const tasks=[
    family('producte-etapes',1,'producte',[
      ['tria-lliure',()=>{const a=r(2,5),b=r(3,6),c=r(2,4);return numeric(`Un menú deixa triar ${a} entrants, ${b} primers i ${c} postres. Quants menús diferents es poden fer triant un plat de cada grup?`,a*b*c,'Multiplica les opcions de les tres etapes.',`${a} · ${b} · ${c} = ${a*b*c}.`);}],
      ['repeticio-permesa',()=>{const a=r(3,5);return numeric(`Un codi té tres caràcters. Cadascun es tria del mateix conjunt de ${a} símbols i es poden repetir. Quants codis hi ha?`,a**3,'Cada posició manté totes les opcions.',`${a} · ${a} · ${a} = ${a**3}.`);}],
      ['etapa-fixa',()=>{const a=r(2,7),b=r(2,8);return numeric(`Per fer un recorregut tries entre ${a} accessos i ${b} sortides. L’únic punt intermedi és obligatori. Si totes les combinacions són possibles, quants recorreguts hi ha?`,a*b,'Multiplica les opcions de cada tram; el punt fix aporta un sol factor.',`${a} · 1 · ${b} = ${a*b}.`);}]
    ]),
    family('suma-alternatives',1,'suma',[
      ['dues-classes',()=>{const a=r(4,8),b=r(3,7);return numeric(`Pots triar un únic llibre d’entre ${a} novel·les i ${b} còmics, tots diferents. Quantes opcions hi ha?`,a+b,'No tries dos llibres: sumes alternatives diferents.',`${a} + ${b} = ${a+b}.`);}],
      ['longitud-variable',()=>{const a=r(2,5);return numeric(`Es fan codis d’un caràcter: una vocal lliure entre 5, o una xifra d’una llista de ${a}. Quants codis diferents hi ha?`,5+a,'Una vocal i una xifra no coincideixen mai.',`5 + ${a} = ${a+5}.`);}],
      ['excloure-grup',()=>{const a=r(4,8),b=r(4,7),c=r(1,3);return numeric(`Hi ha ${a} rutes pel bosc i ${b} per la costa, totes diferents. Avui estan tancades ${c} de les rutes de costa. Si n’has de triar una, quantes opcions tens?`,a+b-c,'Resta les tancades només del grup afectat.',`${a} + (${b} − ${c}) = ${a+b-c}.`);}]
    ]),
    family('arbre-i-condicions',2,'arbre',[
      ['branques-irregulars',()=>{const a=r(2,4),b=r(4,6),c=r(1,3);return numeric(`Un arbre de rutes té tres branques inicials A, B i C. D’A surten ${a} finals, de B en surten ${b} i de C en surten ${c}. Quants itineraris de principi a final hi ha?`,a+b+c,'Quan les branques no tenen el mateix nombre de finals, suma els finals de cadascuna.',`${a} + ${b} + ${c} = ${a+b+c}.`);}],
      ['part-sota-condicio',()=>{const a=r(2,5),b=r(3,6),c=r(1,3);return numeric(`Per reservar es tria matí o tarda. Al matí hi ha ${a} sales, amb ${b} hores possibles a cada sala. A la tarda només hi ha ${c} hores i una única sala. Quantes reserves diferents hi ha?`,a*b+c,'Calcula per separat les dues branques i després suma.',`Matí: ${a} · ${b} = ${a*b}; tarda: 1 · ${c} = ${c}; total ${a*b+c}.`);}],
      ['comptar-complement',()=>{const a=r(3,7),b=r(2,6);return numeric(`Hi ha ${a} orígens i ${b} destinacions. En principi totes les parelles són possibles, però exactament un origen no permet cap destinació. Quantes rutes es poden fer?`,(a-1)*b,'Elimina tots els camins que surten de l’origen desactivat.',`${a} · ${b} − ${b} = ${(a-1)*b}.`);}]
    ]),
    family('ordre-i-restriccio',2,'restriccions',[
      ['sense-repeticio',()=>{const a=r(4,8);return numeric(`Es tria una persona per a cadascun de tres càrrecs diferents. Hi ha ${a} candidatures i ningú pot ocupar dos càrrecs. Quantes assignacions són possibles?`,a*(a-1)*(a-2),'Cada persona col·locada elimina una opció en els passos següents.',`${a} · ${a-1} · ${a-2} = ${a*(a-1)*(a-2)}.`);}],
      ['restriccio-al-final',()=>{const a=r(4,8);return numeric(`Un codi té dos símbols diferents, triats d’un conjunt de ${a}. El segon símbol ha de ser X o Y. Quants codis diferents hi ha?`,2*(a-1),'Comença pel lloc amb restriccions, el segon.',`2 opcions finals; per a cadascuna, ${a-1} opcions inicials. Total ${2*(a-1)}.`);}],
      ['primer-no-zero',()=>{const a=r(4,8);return numeric(`Es formen nombres de dues xifres diferents amb les ${a} xifres 0 a ${a-1}. Quants nombres es poden formar?`,(a-1)**2,'El zero no pot ser la primera xifra però sí la segona si encara no s’ha usat.',`${a-1} opcions inicials i ${a-1} opcions finals: ${(a-1)**2}.`);}]
    ]),
    family('reconstruccio-del-recompte',2,'inversos',[
      ['factor-desconegut',()=>{const a=r(3,7),b=r(3,8);return numeric(`Hi ha ${a*b} menús possibles. Tots es formen amb un plat i una beguda. Si hi ha ${a} begudes i totes es poden combinar, quants plats hi ha?`,b,'Divideix el total pel factor conegut.',`${a*b} ÷ ${a} = ${b}.`);}],
      ['recompte-doblat',()=>{const a=r(3,7),b=r(2,8);return numeric(`Hi havia ${a*b} credencials formades per un prefix i un color, tots combinables. Afegir un color, sense canviar els prefixos, crea exactament ${a} credencials noves. Quants colors hi havia abans?`,b,'El creixement revela quants prefixos hi ha.',`Cada color aporta ${a} credencials. Abans n’hi havia ${a*b} ÷ ${a} = ${b} colors.`);}],
      ['repeticio-quadrada',()=>{const a=r(3,9);return numeric(`Un codi té dos símbols que es trien del mateix alfabet i es poden repetir. Hi ha ${a*a} codis. Quants símbols té l’alfabet?`,a,'Si hi ha k símbols, el total és k².',`k = √${a*a} = ${a}.`);}]
    ])
  ];
  root.MINumericComptatgeMastery4ESO=Object.freeze({tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),restart(){root.MIPracticeMastery.clear(key);return this.create();}});
})(window);

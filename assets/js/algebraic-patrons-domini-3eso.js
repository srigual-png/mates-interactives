(function(root){
  'use strict';
  const {task,bank,r,num,letter}=root.MIAlgebraic3ESO.course('patrons');
  const tasks=[
    task('llegir-termes',1,'conceptes',[
      ['posicio-index',1,()=>{const a=r(2,7),d=r(2,5);return num(`La successió comença ${a}, ${a+d}, ${a+2*d}, ${a+3*d}. Quin és el tercer terme?`,a+2*d,[a+d,a+3*d,3],'L’índex 3 correspon al tercer valor escrit.',`El tercer és ${a+2*d}.`);}],
      ['avaluar-regla',1,()=>{const a=r(2,6),b=r(3,8),n=r(2,6);return num(`Si aₙ = ${a}n + ${b}, quant val a₍${n}₎?`,a*n+b,[a+b,a*(n+b),a*n],'Substitueix n per l’índex indicat.',`${a} · ${n} + ${b} = ${a*n+b}.`);}],
      ['posicio-no-valor',1,()=>letter('En una successió, què vol dir que a₄ = 11? A: hi ha 11 termes; B: l’11 ocupa la quarta posició; C: el quart terme val 4; D: tots els termes valen 11.','B','L’índex és la posició, no el valor.','a₄ és el valor que es troba a la quarta posició.')]
    ]),
    task('progressio-aritmetica',1,'aritmetiques',[
      ['diferencia-positiva',1,()=>{const a=r(2,7),d=r(2,6);return num(`Quina diferència comuna té ${a}, ${a+d}, ${a+2*d}, ${a+3*d}, …?`,d,[a,a+d,2*d],'Resta un terme de l’immediatament posterior.',`${a+d} − ${a} = ${d}.`);}],
      ['pas-negatiu',2,()=>{const a=r(15,26),d=r(2,5);return num(`Continua la progressió aritmètica ${a}, ${a-d}, ${a-2*d}, … Escriu el terme següent.`,a-3*d,[a-d,a-4*d,a+3*d],'El pas és negatiu: en cada salt es resta la mateixa quantitat.',`El pas és −${d}; el terme següent és ${a-3*d}.`);}],
      ['terme-llunya',2,()=>{const a=r(3,8),d=r(2,5),n=r(6,10);return num(`Una progressió aritmètica comença amb ${a} i puja de ${d} en ${d}. Quant val el terme número ${n}?`,a+(n-1)*d,[a+n*d,n*d,(n-1)*d],'Des del primer terme fins al n-èsim hi ha n−1 salts.',`${a} + (${n} − 1)·${d} = ${a+(n-1)*d}.`);}]
    ]),
    task('progressio-geometrica',1,'geometriques',[
      ['rao-entera',3,()=>{const a=r(2,4),q=r(2,4);return num(`Troba la raó de la progressió ${a}, ${a*q}, ${a*q*q}, …`,q,[a,a*q,a*q-a],'Divideix un terme pel que té just abans.',`${a*q} ÷ ${a} = ${q}.`);}],
      ['rao-fraccionaria',3,()=>{const a=r(2,8)*8;return num(`A la progressió geomètrica ${a}, ${a/2}, ${a/4}, … quina és la raó?`,.5,[2,.25,1],'La raó és quocient, no diferència.',`${a/2} ÷ ${a} = 0,5.`);}],
      ['calcular-una-potencia',4,()=>{const a=r(2,5),q=r(2,4),n=r(4,6);return num(`La progressió geomètrica té primer terme ${a} i raó ${q}. Quin valor té el terme ${n}?`,a*q**(n-1),[a*q**n,a+(n-1)*q,q**(n-1)],'Multiplica n−1 vegades per la raó.',`${a} · ${q}^(${n-1}) = ${a*q**(n-1)}.`);}]
    ]),
    task('patrons-no-lineals',2,'altres',[
      ['quadrats-i-salts',5,()=>{const n=r(4,8);return num(`En la successió aₙ = n², quant augmenta el valor del terme ${n} al terme ${n+1}?`,2*n+1,[n,n*n,n+1],'Resta dos quadrats consecutius.',`${n+1}² − ${n}² = ${2*n+1}.`);}],
      ['segones-diferencies',5,()=>letter('Les diferències consecutives d’una successió són 3, 5, 7 i 9. Què tenen en comú? A: la diferència primera és constant; B: la segona diferència és constant i val 2; C: el quocient és constant; D: els termes sempre són primers.','B','Fes una segona ronda de restes entre diferències.','5−3, 7−5 i 9−7 valen 2.')],
      ['identificar-regla-per-contraexemple',5,()=>letter('Els primers termes són 2, 5, 10 i 17. Quina regla encaixa amb tots? A: aₙ = 2n; B: aₙ = 3n − 1; C: aₙ = n²; D: aₙ = n² + 1.','D','Comprova la regla en més d’una posició.','1²+1=2, 2²+1=5, 3²+1=10 i 4²+1=17.')]
    ]),
    task('recuperar-dades-i-index',2,'inversos',[
      ['trobar-index',6,()=>{const a=r(3,8),d=r(2,5),n=r(6,10);return num(`En una progressió aritmètica amb primer terme ${a} i diferència ${d}, a quina posició apareix ${a+(n-1)*d}?`,n,[n-1,n+1,(n-1)*d],'Troba els salts des del primer terme i suma-hi una posició.',`Hi ha ${n-1} salts, de manera que és la posició ${n}.`);}],
      ['trobar-primer-terme',6,()=>{const a=r(3,8),d=r(2,5),n=r(6,10);return num(`En una progressió aritmètica de diferència ${d}, el terme número ${n} és ${a+(n-1)*d}. Quin és el primer terme?`,a,[a+d,a-d,a+(n-1)*d],'Resta n−1 increments al terme conegut.',`${a+(n-1)*d} − (${n}−1)·${d} = ${a}.`);}],
      ['trobar-rao-a-partir-dos-termes',7,()=>{const a=r(2,6),q=r(2,4);return num(`En una progressió geomètrica de raó positiva, a₁ = ${a} i a₃ = ${a*q*q}. Quina és la raó?`,q,[q*q,q+1,a],'Entre les posicions 1 i 3 hi ha dos factors iguals.',`q² = ${a*q*q}/${a} = ${q*q}, així que q = ${q}.`);}]
    ]),
    task('comparar-models',2,'altres',[
      ['diferencia-o-rao',3,()=>letter('Per què 3, 6, 12, 24 és geomètrica però no aritmètica? A: sempre suma 3; B: la raó és 2 i les diferències canvien; C: la diferència és 2; D: no hi ha cap patró.','B','Compara quocients i diferències consecutives.', 'Els quocients valen 2; les diferències, 3, 6 i 12.')],
      ['prediccio-lineal-proporcional',8,()=>letter('Dos patrons comencen 2, 4. El primer continua sumant 2; el segon continua duplicant. En quin terme divergeixen per primer cop? A: primer; B: segon; C: tercer; D: mai.','C','Fes una predicció amb cadascuna de les regles.', 'El tercer és 6 si sumes 2 i 8 si dupliques.')],
      ['inferir-amb-pocs-valors',8,()=>letter('Amb només els dos valors inicials 2 i 4, què pots afirmar? A: és necessàriament aritmètica; B: és necessàriament geomètrica; C: cap regla pot generar-los; D: tant afegir 2 com duplicar encaixen amb aquests valors.','D','Un primer canvi pot ser compatible amb més d’una regla.', 'Cal més informació o una definició del patró.')]
    ]),
    task('interpretar-patro-en-context',2,'inversos',[
      ['estalvi-amb-fons-inicial',8,()=>{const a=r(15,30),d=r(3,7),n=r(3,7);return num(`Parteixes de ${a} € i afegeixes ${d} € cada setmana. Quants euros tens després de ${n} aportacions?`,a+n*d,[a+(n-1)*d,n*d,a*n],'La quantitat donada és abans de cap aportació.',`${a} + ${n}·${d} = ${a+n*d} €.`);}],
      ['creixement-des-de-temps-zero',8,()=>{const a=r(2,6),n=r(3,6);return num(`El dia 0 hi ha ${a} plantes. El nombre es duplica cada dia. Quantes plantes hi ha el dia ${n}?`,a*2**n,[a*2**(n-1),a+2*n,2**n],'Del dia zero al dia n hi ha n duplicacions.',`${a}·2^${n} = ${a*2**n} plantes.`);}],
      ['limit-daplicacio',8,()=>letter('Un patró de cadires es defineix com 4n + 2, amb n el nombre de taules senceres en fila. Per què n = 2,5 no és una entrada vàlida en el model? A: perquè 4n + 2 no es pot calcular; B: perquè n ha de ser un nombre enter de taules; C: perquè la fórmula té suma; D: perquè els nombres positius no hi entren.','B','Separa allò que la fórmula pot calcular del que té sentit en el context.', 'El model representa taules senceres, no fraccions de taula.')]
    ])
  ];
  root.MIAlgebraicMasteryPatrons3ESO=bank(tasks);
})(window);

(function(root){
  'use strict';
  const {task,bank,r,p,num,pair,letter}=root.MIAlgebraic3ESO.course('funcions8');
  const tasks=[
    task('identificar-tipus-de-model',1,'lineal',[
      ['lineal-proporcional',1,()=>letter('Quina funció representa proporcionalitat directa? A: y=3x; B: y=3x+1; C: y=3/x; D: y=x².','A','Una relació directament proporcional és y=kx i passa per l’origen.', 'El factor de proporcionalitat de l’opció A és 3.')],
      ['afi-no-proporcional',1,()=>letter('Quin model és afí però no directament proporcional? A: y=2x; B: y=2x+5; C: y=10/x; D: y=x².','B','Una funció afí pot tenir terme independent no nul.', 'Amb x=0 dona y=5; per tant no passa per l’origen.')],
      ['inversa',1,()=>letter('En una taula, quan x es duplica, y es redueix a la meitat. Quin model s’ajusta a aquest comportament per a totes les entrades positives? A: y=2x; B: y=x+1; C: y=k/x; D: y=x².','C','La relació manté constant el producte x·y.', 'És proporcionalitat inversa.')]
    ]),
    task('llegir-pendent-i-tall',1,'pendent',[
      ['pendent-formula',2,()=>{const m=r(2,7),b=r(3,8);return num(`Quina pendent té y=${m}x+${b}?`,m,[b,m+b,-m],'En y=mx+b, m multiplica x.',`La pendent és ${m}.`);}],
      ['ordenada-origen',2,()=>{const m=r(2,7),b=r(3,8);return num(`Quina ordenada a l’origen té y=${m}x−${b}?`,-b,[b,m,-m],'A l’eix vertical, x=0.',`Substituïm x=0: y=−${b}.`);}],
      ['canvi-per-unitat',2,()=>{const m=r(2,7),b=r(3,8);return num(`En y=−${m}x+${b}, quin és el canvi de y quan x puja 1 unitat?`,-m,[m,b,-b],'La pendent negativa indica disminució.',`y disminueix en ${m} unitats.`);}]
    ]),
    task('avaluar-models',1,'models',[
      ['preu-proporcional',3,()=>{const p=r(2,7),n=r(3,8);return num(`Un servei sense quota fixa cobra ${p} € per ús. Quant es paga per ${n} usos?`,p*n,[p+n,p*n+p,p],'Multiplica el preu unitari pel nombre d’usos.',`${p} · ${n} = ${p*n} €.`);}],
      ['preu-afi',3,()=>{const p=r(2,7),q=r(3,8),n=r(3,8);return num(`Un servei cobra ${q} € de quota i ${p} € per ús. Quant es paga per ${n} usos?`,q+p*n,[p*n,(p+q)*n,q+p],'Suma la quota una vegada i el preu variable n vegades.',`${q}+${p}·${n}=${q+p*n} €.`);}],
      ['model-invers',3,()=>{const x=r(3,7),y=r(4,8);return num(`Si y=${x*y}/x, quant val y quan x val ${x}?`,y,[x*y,x,y+1],'Substitueix el valor al denominador.',`${x*y} ÷ ${x} = ${y}.`);}]
    ]),
    task('construir-una-recta-amb-dades',2,'pendent',[
      ['pendent-amb-dos-punts',4,()=>{const a=r(2,6),b=r(1,6),d=r(2,5);return num(`La recta passa per (1; ${a+b}) i (${1+d}; ${a*(1+d)+b}). Quina pendent té?`,a,[a*d,d,b],'Divideix el canvi d’y pel canvi d’x.',`La pendent és ${a*d}/${d} = ${a}.`);}],
      ['ordenada-des-de-punt-i-pendent',4,()=>{const a=r(2,6),b=r(1,6),x=r(2,5);return num(`La recta té pendent ${a} i passa per (${x}; ${a*x+b}). Quina ordenada a l’origen té?`,b,[a,a*x,a*x+b],'Substitueix el punt a y=mx+b i aïlla b.',`b = ${a*x+b}−${a}·${x} = ${b}.`);}],
      ['tall-horitzontal',4,()=>{const a=r(2,6),x=r(2,5);return pair(`En quin punt talla l’eix X la recta y=${a}x−${a*x}?`,x,0,[[0,x],[0,-a*x],[-x,0]],'Al tall amb X, y = 0.',`${a}x−${a*x}=0. El punt és ${p(x,0)}.`);}]
    ]),
    task('comparar-models-i-costos',2,'models',[
      ['trobar-llindar',5,()=>{const a=r(2,6),b=a+r(1,4),x=r(2,6);return num(`A costa ${b} € per unitat. B costa ${(b-a)*x} € de quota i ${a} € per unitat. Amb quantes unitats tenen el mateix preu?`,x,[a,b,(b-a)*x],'Iguala les dues funcions de cost.',`${b}n=${(b-a)*x}+${a}n. Coincideixen a n=${x}.`);}],
      ['interpretar-abans-del-llindar',5,()=>letter('A costa 5 € per ús; B, 12 € de quota i 2 € per ús. Quin és més econòmic amb 3 usos? A: A; B: B; C: valen el mateix; D: no es pot calcular.','A','Calcula tots dos costos per a x=3.', 'A costa 15 € i B en costa 18.')],
      ['reconstruir-quota-des-del-total',5,()=>{const a=r(2,6),q=r(4,10),x=r(2,6);return num(`El cost és afí. Amb ${x} usos costa ${a*x+q} € i cada nou ús afegeix ${a} €. Quina és la quota fixa?`,q,[a*x,a*x+q,a],'Resta el cost variable del cost total.',`${a*x+q}−${a}·${x}=${q} €.`);}]
    ]),
    task('recuperar-constant-inversa',2,'inversa',[
      ['obtenir-k',6,()=>{const a=r(2,6),b=r(4,9);return num(`En una proporció inversa y=k/x, quan x=${a} obtenim y=${b}. Quin valor té k?`,a*b,[a+b,b/a,a],'En una proporció inversa es manté el producte x·y.',`k = ${a}·${b} = ${a*b}.`);}],
      ['preimatge-inversa',6,()=>{const a=r(2,6),b=r(4,9);return num(`Si y=${a*b}/x, quina x positiva dona y=${b}?`,a,[b,a*b,a+b],'Multiplica pels denominadors o divideix k per la imatge.',`x = ${a*b}/${b} = ${a}.`);}],
      ['justificar-restriccio-zero',6,()=>letter('Per què la gràfica de y=8/x no passa per cap punt amb x=0? A: perquè 8/0 és 0; B: perquè l’eix vertical no existeix; C: perquè la divisió per zero no està definida; D: perquè a x=0 totes les y són positives.','C','Comprova el denominador.', 'x=0 no pertany al domini de y=8/x.')]
    ]),
    task('validar-comportaments',2,'models',[
      ['pendent-vs-ordenada',7,()=>letter('En y=2x+7, què representa 7 en una situació de cost? A: augment per unitat; B: quota fixa; C: nombre d’unitats; D: l’únic cost possible.','B','Posa x=0; fixa’t en el terme que queda.', 'La quota fixa és el valor amb zero unitats.')],
      ['distincio-creixement-lineal-invers',7,()=>letter('Una mostra dona (1; 12), (2; 6), (3; 4). Quin model explica tots tres punts? A: y=12x; B: y=12/x; C: y=12−x; D: y=x+12.','B','Comprova si es conserva el producte x·y.', '1·12 = 2·6 = 3·4 = 12.')],
      ['sentit-del-resultat',7,()=>letter('En un model de temps per acabar una feina fixa, quina predicció és coherent en passar de 4 a 8 màquines iguals? A: triga el doble; B: triga la meitat, si totes treballen al mateix ritme; C: el temps suma 4 hores; D: hi ha més feina.','B','Relaciona el volum de feina fix amb la quantitat de màquines.', 'La feina total és la mateixa i el cabal de treball es duplica.')]
    ])
  ];
  root.MIAlgebraicMasteryFuncions83ESO=bank(tasks);
})(window);

(function(root){
  'use strict';
  const {task,bank,r,p,num,pair,letter}=root.MIAlgebraic3ESO.course('sistemes');
  const tasks=[
    task('significat-parella-solucio',1,'significat',[
      ['verificar-totes-dues',1,()=>{const x=r(2,7),y=r(2,7);return pair(`Quina parella (x; y) compleix alhora x = ${x} i x+y = ${x+y}?`,x,y,[[x,y+1],[y,x],[x+1,y-1]],'No n’hi ha prou que una parella compleixi només una equació.',`Si x=${x}, llavors y=${x+y}−${x}=${y}.`);}],
      ['nomes-una',1,()=>letter('P(2; 3) compleix x+y=5, però no compleix x−y=1. És una solució del sistema? A: sí, perquè compleix la primera; B: no, perquè ha de complir totes dues; C: sí, perquè x i y són positius; D: depèn de l’ordre.','B','Una solució ha de satisfer totes les condicions simultàniament.','La segona equació refuta que P sigui solució.')],
      ['llegir-ordre',1,()=>{const x=r(2,7),y=x+2;return pair(`La solució té y = ${y} i x = ${x}. Escriu-la en ordre (x; y).`,x,y,[[y,x],[-x,y],[x,-y]],'A la parella, posa primer x i després y.',`La solució és ${p(x,y)}.`);}]
    ]),
    task('resoldre-substitucio',1,'substitucio',[
      ['aillada-y',2,()=>{const x=r(2,6),b=r(2,6),y=x+b;return pair(`Resol el sistema y=x+${b}; 2x+y=${2*x+y}.`,x,y,[[y,x],[x+1,y+1],[x,y+1]],'Substitueix y per x+b a l’altra equació.',`3x+${b}=${2*x+y}; x=${x} i y=${y}.`);}],
      ['aillada-x',2,()=>{const y=r(2,6),b=r(2,6),x=2*y+b;return pair(`Resol x=2y+${b}; x+y=${x+y}.`,x,y,[[y,x],[x+1,y-1],[x-1,y+1]],'Substitueix la x ja aïllada i resol per y.',`3y+${b}=${x+y}; y = ${y} i x = ${x}.`);}],
      ['terme-amb-signe',2,()=>{const x=r(4,8),b=r(2,3),y=x-b;return pair(`Resol y=x−${b}; x+2y=${x+2*y}.`,x,y,[[y,x],[x,y+b],[x+b,y]],'En substituir 2y, multiplica tot el parèntesi, inclòs el menys.',`x+2(x−${b})=${x+2*y}; la solució és ${p(x,y)}.`);}]
    ]),
    task('resoldre-igualacio',2,'igualacio',[
      ['mateixa-incognita-aillada',3,()=>{const x=r(2,6),y=3*x;return pair(`Resol y=3x; y=x+${2*x}.`,x,y,[[y,x],[x+1,y+1],[x,y+1]],'Iguala les dues expressions de y.',`3x=x+${2*x}; 2x=${2*x}; x=${x}.`);}],
      ['coeficient-en-altre-membre',3,()=>{const x=r(2,6),y=r(2,6),b=y+x;return pair(`Resol y=${b}−x; 2y=2x+${2*(y-x)}. Escriu (x; y).`,x,y,[[y,x],[x+1,y-1],[x-1,y+1]],'Aïlla y a la segona, i iguala les expressions.',`y=x+(${y-x}) i y=${b}−x. En igualar resulta ${p(x,y)}.`);}],
      ['raonar-el-metode',3,()=>letter('Tens y = 2x + 1 i y = 5 − x. Quin pas correspon a igualació? A: 2x+1=5−x; B: 2x+1=0; C: y+y=2x; D: 2x+1 i 5−x no es poden relacionar.','A','Totes dues expressions representen el mateix valor y a la solució.', 'Cal igualar els membres drets.')]
    ]),
    task('resoldre-reduccio',2,'reduccio',[
      ['sumar-directe',4,()=>{const x=r(3,8),y=r(2,6);return pair(`Resol x+y=${x+y}; x−y=${x-y}.`,x,y,[[y,x],[x+y,0],[x-y,y]],'Suma les dues equacions: +y i −y es cancel·len.',`2x = ${2*x}; x = ${x}, y = ${y}.`);}],
      ['restar-directe',4,()=>{const x=r(3,8),y=r(2,6);return pair(`Resol 2x+y=${2*x+y}; x+y=${x+y}.`,x,y,[[y,x],[x+1,y-2],[x-1,y+2]],'Resta una equació de l’altra per eliminar y.',`La diferència és x = ${x}. Substitueix i obtens y = ${y}.`);}],
      ['multiplicar-abans',4,()=>{const x=r(3,8),y=r(2,6);return pair(`Resol x+y=${x+y}; 3x+2y=${3*x+2*y}.`,x,y,[[y,x],[x+1,y-1],[x-1,y+1]],'Multiplica la primera equació per 2, i resta-la de la segona.',`La diferència és x = ${x}; y = ${y}.`);}]
    ]),
    task('interpretar-solucions-geometriques',1,'geometria',[
      ['secants',5,()=>letter('Un sistema de dues rectes té un únic punt d’intersecció. Quantes solucions té? A: cap; B: una; C: dues; D: infinites.','B','Una solució és un punt que pertany a totes dues rectes.', 'Només el punt on es tallen és comú.')],
      ['paralleles',5,()=>letter('Dues rectes són paral·leles i diferents. Quin tipus de sistema defineixen? A: sense solució; B: una solució; C: dues solucions; D: infinites solucions.','A','Les dues rectes no tenen cap punt comú.', 'No hi ha parella que satisfaci totes dues equacions.')],
      ['coincidents',5,()=>letter('Dues equacions representen la mateixa recta sencera. Quantes solucions té el sistema? A: cap; B: una; C: només x=0; D: infinites.','D','Tots els punts d’una recta també són de l’altra.', 'Cada punt de la recta és solució.')]
    ]),
    task('modelar-sistemes-en-context',2,'problemes',[
      ['entrades-dos-preus',6,()=>{const a=r(3,8),b=r(2,7);return pair(`S’han venut ${a+b} entrades: les normals valen 5 € i les reduïdes 3 €. S’han recaptat ${5*a+3*b} €. Quantes n’hi ha de cada tipus, en ordre normals; reduïdes?`,a,b,[[b,a],[a+b,0],[a+1,b-1]],'Fes una equació de quantitat i una d’import.',`x+y=${a+b}, 5x+3y=${5*a+3*b}; resulta ${p(a,b)}.`);}],
      ['dos-valors-suma-i-diferencia',6,()=>{const a=r(6,10),b=r(2,5);return pair(`Dos nombres x i y sumen ${a+b}; x supera y en ${a-b}. Quin parell es busca?`,a,b,[[b,a],[a+b,a-b],[a+1,b-1]],'Planteja x+y = suma i x−y = diferència.',`En sumar-les s’obté x=${a}; per tant y=${b}.`);}],
      ['dimensions-perimetre',6,()=>{const a=r(8,12),b=r(3,7);return pair(`Un rectangle té perímetre ${2*(a+b)} cm. La llargada supera l’amplada en ${a-b} cm. Escriu (llargada; amplada).`,a,b,[[b,a],[a+1,b-1],[a+b,a-b]],'El semiperímetre és la suma de les dues dimensions.',`x+y=${a+b} i x−y=${a-b}, així que ${p(a,b)}.`);}]
    ]),
    task('validar-i-detectar-incompatibilitat',2,'reduccio',[
      ['incompatibilitat-algebraica',7,()=>letter('En reduir un sistema arribes a 0 = 5. Què indica? A: x=5; B: y=5; C: no té solució; D: en té infinites.','C','0 i 5 no poden ser iguals.', 'La contradicció implica que no hi ha cap parella vàlida.')],
      ['equacio-redundant',7,()=>letter('En restar el doble de la primera equació a la segona queda 0=0, i la primera era x+y=4. Què indica? A: x=0 i y=0; B: no hi ha cap solució; C: només (2; 2); D: totes les parelles de la recta x+y=4 són solucions.','D','La segona equació no afegeix cap restricció.', 'Queda una sola equació en dues variables.')],
      ['rebutjar-en-context',6,()=>letter('En un problema sobre el nombre d’entrades, un sistema dona x=−2 i y=9. Es pot acceptar? A: sí, sempre; B: no, perquè x no pot ser un recompte negatiu; C: sí, arrodoneix x a zero; D: sí, intercanvia les variables.','B','Les solucions algebraiques s’han de contrastar amb el context.', 'Un recompte de persones o entrades no pot ser negatiu.')]
    ])
  ];
  root.MIAlgebraicMasterySistemes3ESO=bank(tasks);
})(window);

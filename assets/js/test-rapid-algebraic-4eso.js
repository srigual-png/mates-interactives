(()=>{
'use strict';
const r=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const m=(q,v,s)=>[q,v,[v-3,v-1,v+2],s];
const pair=(a,b)=>`(${a}, ${b})`;
const reg={
patrons4t:['Patrons, expressions i modelització algebraica',[
['Identificar una regularitat de segon ordre','regularitat',()=>{let a=r(2,6),b=r(2,8);return m(`La successió és ${a+b}, ${4*a+b}, ${9*a+b}, ${16*a+b}, … Quina segona diferència constant té?`,2*a,'Resta termes consecutius, i després resta les diferències consecutives.')}],
['Construir un model amb dues variables','context',()=>{let a=r(2,6),b=r(7,11);return [`Compres x unitats a ${a} € i y unitats a ${b} €. Tens un descompte fix de 2 €. Quin model dona el total?`,`${a}x + ${b}y − 2`,[`${a}x + ${b}y + 2`,`${b}x + ${a}y − 2`,`${a}x + (${b-2})y`],'Resta el descompte una vegada al cost conjunt, no a cada unitat.']}],
['Reconèixer dos models equivalents','equivalencia',()=>{let a=r(2,6),b=r(2,8);return [`Quina expressió és equivalent a ${a}(x + ${b}) − ${a}x?`,String(a*b),[String(b),String(a*b+1),`${a*b}x`],'Distribueix el factor i cancel·la els dos termes amb x.']}],
['Validar una fórmula amb dades','validar',()=>{let a=r(2,6),b=r(3,8),x=r(4,9),d=r(2,7);return m(`El model C(n) = ${a}n + ${b} prediu el cost. Per n = ${x}, el cost real és ${a*x+b+d}. Quant li falta a la predicció respecte del valor real?`,d,'Substitueix n en el model i resta la predicció del cost observat.')}],
['Recuperar un canvi de ritme','regularitat',()=>{let a=r(3,8),b=r(4,9),c=r(2,6);return m(`Un patró creix amb increments ${a}, ${a+b}, ${a+2*b}, … Si el valor abans d’aquests increments era ${c}, quin valor té després del tercer increment?`,c+3*a+3*b,'Acumula els tres increments al valor inicial.')}]
]],
equacions2g4t:['Equacions de segon grau i problemes',[
['Resoldre una equació incompleta amb factor comú','incompletes',()=>{let a=r(2,7),b=r(2,9);return [`Resol ${a}x² + ${a*b}x = 0.`,`−${b} i 0`,[`${b} i 0`,`−${b} i ${b}`,`−${a*b} i 0`],`Extreu ${a}x i iguala cadascun dels factors a zero.`]}],
['Aplicar la relació entre arrels i coeficients','factoritzacio',()=>{let a=r(2,7),b=r(2,8);return m(`Una equació mònica de segon grau té arrels ${a} i −${b}. Quin terme independent té?`,-a*b,'El terme independent és el producte de les arrels: desenvolupa (x − arrel 1)(x − arrel 2).')}],
['Classificar amb el discriminant','discriminant',()=>{let a=r(2,8),d=r(-1,1),c=a*a+d;return [`Quantes arrels reals diferents té x² − ${2*a}x + ${c} = 0?`,d<0?2:d===0?1:0,[0,1,2],`El discriminant és ${-4*d}: si és positiu en té dues, si és zero una i si és negatiu cap.`]}],
['Trobar el valor per tenir una arrel doble','discriminant',()=>{let a=r(2,10);return m(`Quin valor de c fa que x² + ${2*a}x + c = 0 tingui una arrel doble?`,a*a,'Iguala a zero el discriminant b² − 4ac i aïlla c.')}],
['Interpretar una arrel en un problema geomètric','problemes',()=>{let a=r(3,11),b=r(2,7);return m(`Un rectangle té llargada ${b} cm més gran que l’amplada i àrea ${a*(a+b)} cm². Quina n’és l’amplada?`,a,'Si x és l’amplada, x(x + diferència) = àrea. La solució negativa no és una longitud.') }]
]],
sistemes4t:['Sistemes d’equacions i interpretació gràfica',[
['Substituir en una equació de dos passos','substitucio',()=>{let a=r(2,8),b=r(2,6),c=r(2,5);return m(`Si y = ${c}x − ${b} i x + y = ${(c+1)*a-b}, quin valor té x?`,a,'Substitueix y i agrupa els termes amb x abans d’aïllar-la.')}],
['Preparar la reducció multiplicant una equació','reduccio',()=>{let a=r(2,7),b=r(3,8);return m(`Les equacions comencen per 2x + ${a}y i 4x − ${b}y. Si restes la segona equació de la primera multiplicada per 2, quin coeficient de y queda?`,2*a+b,'En restar, també canvia el signe del terme amb y de la segona equació.')}],
['Distingir rectes coincidents i paral·leles','interpretacio',()=>{let a=r(2,8),b=r(2,8),d=r(0,1);return [`Les rectes 2y = ${2*a}x + ${2*b} i y = ${a}x + ${b+d} determinen quin sistema?`,d?'Incompatible':'Compatible indeterminat',['Incompatible','Compatible indeterminat','Compatible determinat'],d?'En aïllar y, tenen el mateix pendent i diferents ordenades.':'En aïllar y, dona exactament la mateixa recta.']}],
['Comprovar una parella en un sistema','comprovacio',()=>{let a=r(2,6),b=r(2,7);return [`Quina parella (x, y) compleix 2x + y = ${2*a+b} i x − y = ${a-b}?`,pair(a,b),[pair(a+1,b-2),pair(a+1,b+1),pair(a,b+1)],'Substitueix les coordenades a les dues equacions: han de complir totes dues.']}],
['Interpretar el resultat en un problema','problemes',()=>{let a=r(3,9),b=r(3,8);return m(`Hi ha ${a+b} entrades: les normals valen 5 € i les reduïdes 3 €. Es recapten ${5*a+3*b} €. Quantes entrades normals hi ha?`,a,'Si x és el nombre de normals, les reduïdes són el total menys x. Substitueix-ho a l’equació de la recaptació.') }]
]],
inequacions4t:['Inequacions i regions solució',[
['Invertir el signe quan es divideix per un negatiu','incognita',()=>{let a=r(2,6),b=r(2,8);return [`Resol −${a}x ≤ −${a*b}.`,`x ≥ ${b}`,[`x ≤ ${b}`,`x > ${b}`,`x ≥ −${b}`],'En dividir per un nombre negatiu es capgira la desigualtat; el límit es conserva inclòs.']}],
['Expressar la solució amb claudàtors','intervals',()=>{let a=r(2,8),b=r(2,8);return [`Quin interval representa −${a} < x ≤ ${b}?`,`(−${a}, ${b}]`,[`[−${a}, ${b}]`,`(−${a}, ${b})`,`[−${a}, ${b})`],'El límit esquerre queda exclòs i el dret inclòs.']}],
['Triar el tipus de frontera','semipla',()=>{let a=r(2,7),b=r(2,8),i=r(0,1);return [`Com es dibuixa la recta frontera de y ${i?'≥':'>'} ${a}x + ${b}?`,i?'Contínua':'Discontínua',['Contínua','Discontínua','No té frontera'],i?'La igualtat està inclosa; la recta forma part de la solució.':'La desigualtat és estricta; la recta no forma part de la solució.']}],
['Comprovar un punt en un semiplà','semipla',()=>{let a=r(2,7),b=r(2,7),x=r(2,5),y=a*x+b;return [`Quin punt compleix y < ${a}x + ${b}?`,pair(x,y-1),[pair(x,y),pair(x,y+1),pair(x,y+2)],`En x = ${x}, la frontera té y = ${y}. Només serveix una y estrictament inferior.`]}],
['Trobar un màxim enter sota un límit','incognita',()=>{let a=r(3,7),x=r(4,11);return m(`Cada tiquet costa ${a} €. Tens ${a*x+a-1} €. Quants tiquets sencers pots comprar com a màxim?`,x,'El cost total no ha de superar el pressupost. Pren la part entera del quocient.') }]
]],
funcionsRep4t:['Funcions i diferents representacions',[
['Trobar una imatge des d’una regla','imatge',()=>{let a=r(2,6),x=r(2,7);return m(`Si f(x) = x² − ${a}x, quant val f(−${x})?`,x*x+a*x,'El quadrat és positiu i el terme −ax també esdevé positiu.')}],
['Trobar les preimatges d’un valor','imatge',()=>{let a=r(2,8),b=r(2,8);return [`Si f(x) = (x − ${a})², quines són les preimatges de ${b*b}?`,`${a-b} i ${a+b}`,[`${a+b} només`,`${a-b} només`,`${a-b-1} i ${a+b}`],'Cal que x − a sigui igual a l’arrel positiva o a la negativa.']}],
['Detectar una fila incompatible amb una funció','funcio',()=>{let a=r(2,7),b=r(2,9);return [`Tenim les dades (${a}, ${b}) i (${a+1}, ${b+2}). Quina dada no es pot afegir sense perdre la propietat de funció?`,pair(a,b+1),[pair(a+2,b+1),pair(a+3,b),pair(a+4,b+2)],'Un mateix valor d’entrada no pot tenir dues sortides diferents.']}],
['Trobar l’inici del domini amb arrel quadrada','domini',()=>{let a=r(2,9);return [`Quin domini real té f(x) = √(x − ${a})?`,`x ≥ ${a}`,[`x > ${a}`,`x ≤ ${a}`,`x ≥ −${a}`],'El radicand ha de ser no negatiu, i el zero sí que és vàlid.']}],
['Descriure el recorregut d’una taula finita','domini',()=>{let a=r(2,7),b=r(2,8);return [`Si el gràfic consta només dels punts (0, ${b}), (1, ${b+a}) i (2, ${b}), quin n’és el recorregut?`,`{${b}, ${b+a}}`,['{0, 1, 2}',`{${b}, ${b+a+1}}`,`{${b+a}}`],'El recorregut recull les ordenades obtingudes, sense comptar valors repetits.']}]
]]
};
Object.assign(reg,{
linealsQuad4t:['Funcions lineals, afins i quadràtiques',[
['Distingir un model proporcional d’una recta afí','lineal',()=>{let a=r(2,7),b=r(2,8);return [`Quina expressió descriu un cost proporcional de ${a} € per unitat, sense quota inicial?`,`C(x) = ${a}x`,[`C(x) = ${a}x + ${b}`,`C(x) = ${a}/x`,`C(x) = ${a} + x`],'Quan x = 0 el cost és zero, i cada unitat afegeix el mateix import.']}],
['Trobar el pendent a partir de dos punts','pendent',()=>{let a=r(2,8),b=r(3,11),d=r(2,5),m0=r(2,7);return m(`Quin pendent té la recta que passa per (${a}, ${b}) i (${a+d}, ${b-d*m0})?`,-m0,'Divideix el canvi vertical pel canvi horitzontal, tenint en compte el signe.') }],
['Trobar el vèrtex sense la forma canònica','vertex',()=>{let a=r(2,8),b=r(2,9);return m(`Quina abscissa té el vèrtex de y = x² − ${2*a}x + ${b}?`,a,'Aplica x = −b/(2a) amb els coeficients del polinomi.') }],
['Trobar els zeros i el signe intermedi','zeros',()=>{let a=r(2,8),b=r(2,8);return [`Quin signe té (x − ${a})(x + ${b}) per a −${b} < x < ${a}?`,'Negatiu',['Positiu','Zero','Depèn del punt'],'Entre els dos zeros, el primer factor és negatiu i el segon positiu.']}],
['Trobar un màxim en un model de rendiment','models',()=>{let a=r(2,8),b=r(10,25);return m(`El rendiment és R(t) = ${b} − (t − ${a})². Per a quin t s’obté el rendiment màxim?`,a,'Per fer màxim el rendiment, el quadrat que restem ha de valer zero.') }]
]],
inversaExp4t:['Proporcionalitat inversa i funció exponencial',[
['Trobar la constant de la proporcionalitat inversa','inversa',()=>{let a=r(2,8),b=r(2,9);return m(`En un model invers y = k/x, sabem que per a x = ${a} es té y = ${b}. Quant val k?`,a*b,'En una proporcionalitat inversa, x · y és constant.')}],
['Predir una sortida en un model invers','inversa',()=>{let a=r(3,8),b=r(3,8);return m(`Si ${a} persones triguen ${4*b} hores al mateix ritme, quantes hores trigaran ${4*a} persones en un model invers?`,b,'Multiplicar les persones per 4 divideix la durada per 4.') }],
['Recuperar el factor exponencial a partir de la taula','taula',()=>{let a=r(2,8),b=r(2,6);return m(`Per a x = 0, 1, 2, una taula exponencial dona ${a}, ${a*b}, ${a*b*b}. Quin factor multiplica y a cada pas?`,b,'Divideix qualsevol sortida per l’anterior: el quocient es manté.') }],
['Interpretar un percentatge de decreixement','exp',()=>{let a=r(2,8),b=r(20,90);return m(`Una quantitat inicial de ${b} baixa un ${a*5} % cada any. Quin percentatge de la quantitat de l’any anterior queda cada any?`,100-a*5,'Resta la taxa de disminució del 100 %; aquest és el percentatge que es conserva.') }],
['Calcular el valor després de diversos passos','exp',()=>{let a=r(3,12),b=r(2,5);return m(`Una població inicial de ${a} individus es multiplica per ${b} a cada pas. Quants individus dona el model després de tres passos?`,a*b**3,'Multiplica pel mateix factor tres vegades; no el sumis.') }]
]],
analisiFunc4t:['Anàlisi i modelització de funcions',[
['Interpretar un domini amb un interval de temps','domini',()=>{let a=r(2,9),b=r(2,7);return [`Un sensor només registra des del minut ${a} fins al ${a+b}, amb tots dos instants inclosos. Quin domini temporal té el model?`,`[${a}, ${a+b}]`,[`(${a}, ${a+b})`,`[0, ${a+b}]`,`[${a}, ${a+b})`],'Els dos instants límit estan inclosos, així que s’escriuen claudàtors tancats.']}],
['Localitzar un canvi de monotonia','creixement',()=>{let a=r(2,7),b=r(3,8),u=r(3,9);return m(`La temperatura creix del minut ${a} al ${a+b}, i baixa des d’allà fins al ${a+b+u}. A quin minut canvia de créixer a baixar?`,a+b,'El canvi es produeix just en l’instant comú dels dos intervals.') }],
['Distingir màxim global de màxim local','maxims',()=>{let a=r(2,6),b=r(2,8);return m(`Els únics màxims locals d’un trajecte són de ${a+b} m i ${a} m; els extrems tenen menys alçada que tots dos. Quin és el màxim global?`,a+b,'Tria l’alçada més gran entre tots els punts candidats, inclosos els extrems.') }],
['Comparar prediccions a partir d’una dada inicial','models',()=>{let a=r(3,9),k=r(2,6);return [`El model A comença en ${a} i suma ${k} a cada pas. El B comença en ${a} i es multiplica per ${k+1} a cada pas. Quin prediu un valor més gran després d’un pas?`,'El model B',['El model A','El mateix valor'],'En aquest cas, multiplicar l’inici dona un augment més gran que sumar la quantitat fixa.'] }],
['Valorar el risc d’una extrapolació','validar',()=>{let a=r(2,8),b=r(12,20);return [`S’ha validat un model només de ${a} a ${b} dies. Què pots dir d’una predicció al dia ${b+7}?`,'És una extrapolació que cal validar',['És segura perquè el model ja s’ha validat','És una interpolació','No es pot calcular de cap manera'],'Fora del tram observat, es pot calcular la predicció però no s’ha verificat que el model hi funcioni.'] }]
]]
});
const topics={};
for(const [id,[label,items]] of Object.entries(reg)){const skills=items.map(([name,anchor,make])=>({name,anchor,make}));topics[id]={label,skills,generate({name,anchor,make}){const [question,v,other,why]=make(),correct=String(v),choices=[...new Set([v,...other].map(String))];for(let i=choices.length-1;i>0;i--){let j=r(0,i);[choices[i],choices[j]]=[choices[j],choices[i]];}return {name,anchor,question,correct,choices,solution:[why]};}};}
window.MIQuickSenseQuestions=Object.freeze(topics);
})();

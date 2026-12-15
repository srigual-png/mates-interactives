(()=>{
'use strict';
const r=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const n=(q,v,s)=>[q,v,[v-1,v+1,v+2],s];
const eq=(a,b)=>a+'x + '+b;
const reg={
patrons:['Patrons i terme general',[
['Identificar el pas','successio',()=>{let a=r(3,10),b=r(2,7);return n(`Quin és el pas de ${a}, ${a+b}, ${a+2*b}, …?`,b,`Resta dos termes consecutius: ${a+b} − ${a} = ${b}.`)}],
['Avaluar el terme general','terme-general',()=>{let a=r(2,6),b=r(1,7),x=r(6,15);return n(`Si a(n) = ${a}n + ${b}, quin és el terme de la posició ${x}?`,a*x+b,`Substitueix n per ${x}: ${a} × ${x} + ${b}.`)}],
['Reconèixer formes equivalents','formes-equivalents',()=>{let a=r(2,6),b=r(1,7);return [`Quina expressió és equivalent a ${a}(n + 1) + ${b}?`,`${a}n + ${a+b}`,[`${a}n + ${b}`,`${a}n + ${a+b+1}`,`${a+1}n + ${a+b}`],`Distribueix ${a} i suma les constants ${a} i ${b}.`]}],
['Trobar la figura a partir de la quantitat','taules-figures',()=>{let a=r(2,6),b=r(2,7),x=r(5,11);return n(`La figura n té ${a}n + ${b} peces. Quina figura té ${a*x+b} peces?`,x,`Resta les ${b} peces fixes i divideix per ${a}.`)}],
['Deduir la fórmula a partir de dues posicions','exemples',()=>{let a=r(2,6),b=r(2,7);return [`La successió creix sempre el mateix. El primer terme és ${a+b} i el segon ${2*a+b}. Quina és la fórmula?`,`${a}n + ${b}`,[`${a}n + ${a+b}`,`${a+1}n + ${b}`,`${a+b}n`],`El pas és ${a}; a la posició 1 cal afegir ${b} per obtenir ${a+b}.`]}],
]],
expressions:['Expressions algebraiques',[
['Reduir dues lletres sense barrejar-les','termes',()=>{let a=r(3,8),b=r(2,6);return [`Simplifica ${a}x + ${b}y − x.`,`${a-1}x + ${b}y`,[`${a}x + ${b-1}y`,`${a+b-1}x`,`${a+1}x + ${b}y`],`Només has de restar els coeficients dels termes amb x.`]}],
['Aplicar la distributiva','distributiva',()=>{let a=r(2,6),b=r(3,8);return [`Desenvolupa ${a}(x + ${b}).`,eq(a,a*b),[eq(a,b),eq(a+b,a*b),eq(a,a*b+1)],`Multiplica el factor ${a} pels dos termes.`]}],
['Treure un parèntesi precedit d’un menys','signes',()=>{let a=r(3,8),b=r(2,6);return [`Simplifica ${a}x − (x − ${b}).`,eq(a-1,b),[`${a-1}x − ${b}`,eq(a+1,b),`${a+1}x − ${b}`],`El menys canvia el signe de tots dos termes del parèntesi.`]}],
['Reconèixer un factor comú','equivalencia',()=>{let a=r(2,6),b=r(2,5);return [`Quina forma és equivalent a ${a}x + ${a*b}?`,`${a}(x + ${b})`,[`${a}(x − ${b})`,`${a}(x + ${a*b})`,`${a}(x + ${b+1})`],`El factor ${a} multiplica tant x com ${b}.`]}],
['Comprovar una equivalència amb un contraexemple','errors',()=>{let a=r(2,7);return n(`Algú afirma que ${a}(x + 2) = ${a}x + 2. Quin valor dona el costat esquerre si x = 0?`,2*a,`Amb x = 0, l’esquerra és ${a} × 2 = ${2*a}, però la dreta val 2.`)}]
]],
equacions:['Equacions de primer grau',[
['Mantenir una igualtat','equivalencia',()=>{let a=r(2,8),b=r(4,11);return [`En ${a}x + ${b} = 20, què obtens si restes ${b} als dos membres?`,`${a}x = ${20-b}`,[`${a}x = 20`,`${a}x = ${20+b}`,`${a}x + ${b} = ${20-b}`],`Resta el mateix als dos membres perquè l’equació sigui equivalent.`]}],
['Resoldre amb parèntesis','ordre',()=>{let a=r(2,5),b=r(2,6),x=r(3,9);return n(`Resol ${a}(x + ${b}) = ${a*(x+b)}.`,x,`Divideix per ${a}; després, resta ${b}.`)}],
['Resoldre amb x als dos membres','dos-membres',()=>{let b=r(2,5),d=r(2,6),x=r(2,9);return n(`Resol ${b+d}x = ${b}x + ${d*x}.`,x,`Resta ${b}x als dos membres i divideix per ${d}.`)}],
['Comprovar en els dos membres','comprovacio',()=>{let a=r(2,5),x=r(3,8);return n(`En l’equació ${a+1}x = ${a}x + ${x}, quant val el membre dret si x = ${x}?`,(a+1)*x,`El membre dret és ${a} × ${x} + ${x}.`)}],
['Resoldre quan la x té coeficient negatiu','exemples',()=>{let a=r(2,6),b=r(6,11),x=r(2,8);return n(`Resol ${b} − ${a}x = ${b-a*x}.`,x,`Resta ${b}; després divideix tots dos membres per −${a}.`) }]
]],
problemes:['Problemes amb equacions',[
['Triar la incògnita','incognita',()=>{let a=r(3,7),b=r(2,6);return [`Una quota fixa de ${a} € i ${b} € per sessió donen un total de T €. Què és raonable dir que representa x si volem saber quantes sessions s’han fet?`,'Les sessions fetes',['Els euros de quota fixa','El cost total','El preu per sessió'],'La incògnita ha de representar la quantitat que busquem.'] }],
['Traduir una relació a una equació','traduccio',()=>{let a=r(2,7),b=r(3,8),x=r(2,6),v=a*x+b;return [`Pagues ${v} € per ${a} entrades iguals i ${b} € de gestió. Si x és el preu d’una entrada, quina equació ho representa?`,`${eq(a,b)} = ${v}`,[`${eq(a+1,b)} = ${v}`,`${a}x − ${b} = ${v}`,`${a}x = ${v}`],`Les entrades costen ${a}x en total, més ${b} € de gestió.`]}],
['Resoldre un problema de nombres consecutius','resoldre',()=>{let a=r(4,20);return n(`Dos enters consecutius sumen ${2*a+1}. Quin és el menor?`,a,`Si el menor és x, el següent és x + 1. Resol 2x + 1 = ${2*a+1}.`)}],
['Interpretar quants objectes representa la solució','interpretar',()=>{let a=r(2,4),b=r(4,7),x=r(4,10);return n(`Tens ${x+b} monedes de ${a} € o d’1 €. En total sumen ${a*x+b} €. Quantes monedes de ${a} € hi ha?`,x,`Amb x monedes de ${a} € hi ha ${x+b} − x monedes d’1 €. La recaptació és ${a}x + (${x+b} − x).`)}],
['Detectar una solució no vàlida','errors',()=>{let a=r(4,9),b=r(2,8);return [`En un problema, x compta alumnes. Una equació dona x = ${a},5 en un grup de ${a+b} persones. Què cal fer?`,'Revisar el model o les dades',['Arrodonir sempre cap avall','Donar el decimal com a resposta','Canviar d’unitat a metres'],'El nombre d’alumnes ha de ser enter; no es pot arrodonir sense justificar que se satisfan les dades.'] }]
]],
relacions:['Relacions i funcions',[
['Identificar la variable independent','variables',()=>{let a=r(2,8),b=r(2,9);return [`En el cost de ${a} € fixos i ${b} € per quilo, quina és la variable independent?`,'Els quilos comprats',['El cost total','La quota fixa','El preu per quilo'],'El cost total depèn dels quilos comprats, no a l’inrevés.'] }],
['Decidir si una relació és funció','funcio',()=>{let a=r(2,6),b=r(2,9);return [`Els parells (${a}, ${b}), (${a}, ${b+1}) i (${a+2}, ${b}) defineixen una funció de x en y?`,'No, un mateix x té dues y',['Sí, hi ha tres parells','No, es repeteix una y'],'Una entrada no pot tenir dues sortides diferents.'] }],
['Completar una taula a partir de la regla','representacions',()=>{let a=r(2,8),b=r(3,9),x=r(2,7);return n(`En una taula de y = ${eq(a,b)}, quin valor de y correspon a x = ${x}?`,a*x+b,`Multiplica l’entrada per ${a} i afegeix ${b}.`)}],
['Llegir un parell ordenat','parelles',()=>{let a=r(2,9),b=r(3,8);return n(`La taula de f conté el parell (${a}, −${b}). Quant val f(${a})?`,-b,`La primera coordenada és l’entrada; la segona, la sortida.`)}],
['Veure si una entrada compleix una restricció real','exemples',()=>{let a=r(2,7),b=r(3,6);return [`Per plantar una parcel·la es permeten de ${a} a ${a+b} arbres sencers. Quina entrada és vàlida?`,a+1,[a-1,a+',5',a+b+1],'L’entrada ha de ser entera i estar entre els límits indicats.'] }]
]],
funcionslineals:['Funcions lineals i afins',[
['Calcular el pendent a partir de dos punts','pendent',()=>{let a=r(2,5),b=r(2,7),s=r(2,6),d=r(2,5);return n(`Quin pendent té la recta pels punts (${a}, ${b}) i (${a+d}, ${b+s*d})?`,s,`Divideix el canvi vertical ${s*d} pel canvi horitzontal ${d}.`)}],
['Trobar l’ordenada a l’origen des d’un punt','origen',()=>{let m=r(2,6),b=r(2,7),x=r(2,5);return n(`Una recta té pendent ${m} i passa per (${x}, ${m*x+b}). Quina és l’ordenada a l’origen?`,b,`Calcula b = y − mx = ${m*x+b} − ${m} × ${x}.`)}],
['Distingir una funció lineal d’una afí no proporcional','tipus',()=>{let a=r(2,5),b=r(2,7);return [`Quina afirmació és certa per a y = ${eq(a,b)}?`,'És afí i no passa per l’origen',['És proporcional i passa per l’origen','És constant'],'Quan x = 0, y no és zero; hi ha una ordenada a l’origen no nul·la.'] }],
['Predir un valor en un model de cost','context',()=>{let a=r(2,6),b=r(3,8),x=r(3,7);return n(`Una reserva costa ${b} € fixos i ${a} € per hora. Quant costa reservar ${x} hores?`,a*x+b,`Cost = quota fixa + preu per hora × hores.`)}],
['Predir si una recta puja o baixa','forma',()=>{let a=r(2,6),b=r(2,7);return [`De l’esquerra cap a la dreta, com es comporta y = −${a}x + ${b}?`,'Baixa',['Puja','No puja ni baixa'],'El pendent és negatiu: en augmentar x, y disminueix.'] }]
]],
computacional:['Pensament computacional',[
['Seguir un algorisme amb dues actualitzacions','algorismes',()=>{let a=r(2,7),b=r(2,6);return n(`Parteix de x = ${a}. Primer fes x ← 2x i després x ← x − ${b}. Quin x queda?`,2*a-b,`El segon pas utilitza el valor que ha deixat el primer: ${2*a} − ${b}.`)}],
['Aplicar una condició amb dos camins','condicionals',()=>{let a=r(2,10),b=r(2,8);return n(`Per a x = ${a}, si x ≤ ${b}, assigna y = 2x; si no, y = x + 1. Quant val y?`,a<=b?2*a:a+1,a<=b?'Es compleix el límit, així que es calcula el doble.':'No es compleix el límit, així que se suma 1.')}],
['Seguir una iteració amb acumulador','iteracions',()=>{let a=r(2,5),b=r(2,5);return n(`Un comptador val ${a}. Repeteix ${b} cops l’ordre «dobla el comptador». Amb quin valor acaba?`,a*2**b,`Multipliques per 2 un total de ${b} cops, no se sumen dos.`)}],
['Aplicar dues condicions amb I','logica',()=>{let a=r(2,6),b=r(9,17);return [`Quin x compleix alhora x > ${a} i x < ${b}?`,a+1,[a-1,a,b],'Amb I s’han de complir totes dues desigualtats estrictes.'] }],
['Depurar el límit d’un bucle','depuracio',()=>{let a=r(4,10);return [`Un bucle ha de sumar els enters de 1 a ${a}, inclòs. Comença a i = 1, suma i i incrementa i, però només mentre i < ${a}. Què cal corregir?`,`Canviar la condició per i ≤ ${a}`,['Fer que i comenci per 2','Restar i en lloc de sumar-lo','Treure l’increment de i'],`Amb <, el darrer nombre sumat és ${a-1}. Cal incloure ${a}.`] }]
]]
};
const topics={};
for(const [id,[label,items]] of Object.entries(reg)){const skills=items.map(([name,anchor,make])=>({name,anchor,make}));topics[id]={label,skills,generate({name,anchor,make}){const [question,v,other,why]=make(),correct=String(v),choices=[...new Set([v,...other].map(String))];for(let i=choices.length-1;i>0;i--){let j=r(0,i);[choices[i],choices[j]]=[choices[j],choices[i]];}return {name,anchor,question,correct,choices,solution:[why]};}};}
window.MIQuickSenseQuestions=Object.freeze(topics);
})();

(()=>{
'use strict';const r=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const m=(q,v,s)=>[q,v,[v-2,v-1,v+1],s];
const poly=(a,b)=>`x² ${a<0?'−':'+'} ${Math.abs(a)}x ${b<0?'−':'+'} ${Math.abs(b)}`;
const pair=(x,y)=>`(${x}, ${y})`;
const reg={
patrons:['Successions i patrons',[
['Identificar una successió aritmètica','conceptes',()=>{const a=r(3,9),d=r(2,5);const v=[a,a+d,a+2*d];return ['Quina successió és aritmètica?',v.join(', '),[[a,a*d,a*d*d],[a,a+d,a+3*d],[a,a+2*d,a+3*d]].map(x=>x.join(', ')),`La diferència entre termes consecutius sempre és ${d}.`]}],
['Calcular un terme aritmètic llunyà','aritmetiques',()=>{const a=r(2,8),d=r(3,8),n=r(10,18);return m(`Una successió aritmètica comença en ${a} amb pas ${d}. Quant val el terme ${n}?`,a+(n-1)*d,`Del terme 1 al ${n} hi ha ${n-1} increments de ${d}.`)}],
['Trobar la raó geomètrica','geometriques',()=>{const a=r(2,7),d=r(3,6);return m(`Quina raó té la successió geomètrica ${a}, ${a*d}, ${a*d*d}, …?`,d,`Cada terme és ${d} vegades l’anterior.`)}],
['Continuar un patró quadràtic','altres',()=>{const a=r(2,7),b=r(1,6);return m(`Si a(n) = ${a}n² + ${b}, quin és el valor d’a(4)?`,16*a+b,`Substitueix n per 4: ${a} × 16 + ${b}.`)}],
['Recuperar la posició d’un terme','inversos',()=>{const a=r(2,8),d=r(2,6),n=r(7,15);return m(`Una successió comença en ${a} i puja ${d} a cada pas. A quina posició trobem ${a+(n-1)*d}, si comencem a la posició 1?`,n,`Calcula quants salts de ${d} separen els dos valors i suma 1.`)}]
]],
expressions:['Llenguatge i expressions algebraiques',[
['Modelitzar amb dues variables','llenguatge',()=>{const a=r(2,5),b=r(6,9);return [`Compres x llibres de ${a} € i y llibretes de ${b} €. Quina expressió és el cost?`,`${a}x + ${b}y`,[`${b}x + ${a}y`,`${a}xy + ${b}`,`${a}x − ${b}y`],`Suma preu per quantitat per a cada producte.`]}],
['Trobar el grau d’un polinomi','polinomis',()=>{const a=r(2,9),d=r(3,7);return m(`Quin grau té ${a}x + x<sup>${d}</sup> − 2?`,d,'El grau és l’exponent més gran d’un terme no nul.') }],
['Substituir un nombre negatiu','valor',()=>{const a=r(2,7),b=r(2,5);return m(`Quant val x² − ${a}x quan x = −${b}?`,b*b+a*b,`Amb x negatiu, tant x² com −${a}x són positius.`)}],
['Reduir termes de diferents graus','reduccio',()=>{const a=r(3,7),b=r(2,7);return [`Redueix ${a}x² + ${b}x − x².`,`${a-1}x² + ${b}x`,[`${a}x² + ${b-1}x`,`${a+b-1}x²`,`${a+1}x² + ${b}x`],'Només s’agrupen termes amb el mateix exponent.'] }],
['Multiplicar un monomi per un binomi','operacions',()=>{const a=r(2,5),b=r(2,7);return [`Desenvolupa ${a}x(x + ${b}).`,`${a}x² + ${a*b}x`,[`${a}x² + ${b}x`,`${a}x + ${a*b}`,`${a}x² + ${a*b}`],`Multiplica cada terme del parèntesi per ${a}x.`]}]
]],
identitats:['Identitats notables',[
['Detectar el doble producte','idea',()=>{const a=r(2,7),b=r(2,8);return m(`Quin coeficient té xy en el desenvolupament de (${a}x + ${b}y)²?`,2*a*b,`El terme central és 2 · ${a}x · ${b}y.`)}],
['Desenvolupar el quadrat d’una suma','suma',()=>{const a=r(2,9);return [`Desenvolupa (x + ${a})².`,poly(2*a,a*a),[poly(a,a*a),poly(-2*a,a*a),poly(2*a,-a*a)],`El doble producte és ${2*a}x i el quadrat de ${a} és ${a*a}.`]}],
['Desenvolupar el quadrat d’una diferència','diferencia',()=>{const a=r(2,9);return [`Desenvolupa (x − ${a})².`,poly(-2*a,a*a),[poly(2*a,a*a),poly(-a,a*a),poly(-2*a,-a*a)],`El terme central és negatiu, però el terme independent és un quadrat positiu.`]}],
['Aplicar la suma per diferència','conjugats',()=>{const a=r(2,6),b=r(2,7);return [`Simplifica (${a}x + ${b})(${a}x − ${b}).`,`${a*a}x² − ${b*b}`,[`${a*a}x² + ${b*b}`,`${a}x² − ${b*b}`,`${a*a}x² − ${b}`],'Els productes creuats es cancel·len i queda la diferència de quadrats.'] }],
['Recuperar el valor que completa un quadrat','reconeixer',()=>{const a=r(2,9);return m(`Quin terme independent completa el quadrat perfecte x² + ${2*a}x + □?`,a*a,`Pren la meitat del coeficient de x i eleva-la al quadrat.`)}]
]],
factoritzacio:['Factorització',[
['Identificar un factor comú de termes','idea',()=>{const a=r(2,6),b=r(2,8);return [`Quina part literal es pot extreure de ${a}x²y + ${b}xy²?`,'xy',['x²','y²','x²y²'],'Els dos termes tenen com a mínim una x i una y.'] }],
['Extreure el factor comú màxim','factor-comu',()=>{const a=r(2,6),b=r(2,8);return [`Factoritza ${a}x² + ${a*b}x extraient el factor comú màxim.`,`${a}x(x + ${b})`,[`${a}(x + ${b})`,`${a}x(x − ${b})`,`${a}x(x + ${b+1})`],`Divideix cada terme per ${a}x per obtenir el contingut del parèntesi.`]}],
['Factoritzar un trinomi quadrat perfecte','quadrats',()=>{const a=r(2,9);return [`Factoritza ${poly(-2*a,a*a)}.`,`(x − ${a})²`,[`(x + ${a})²`,`(x − ${2*a})²`,`(x − ${a})(x + ${a})`],'El terme central és el doble producte negatiu i el terme independent és positiu.'] }],
['Factoritzar una diferència de quadrats','diferencia',()=>{const a=r(2,9);return [`Factoritza x² − ${a*a}.`,`(x − ${a})(x + ${a})`,[`(x − ${a})²`,`(x + ${a})²`,`(x − ${a*a})(x + 1)`],'Una diferència de quadrats és el producte de la suma i la diferència.'] }],
['Escollir l’ordre de factorització','estrategia',()=>{const a=r(2,5),b=r(2,8);return [`Quin primer pas convé per factoritzar ${a}x³ − ${a*b*b}x?`,`Treure ${a}x`,[`Treure ${a}x²`,'Aplicar directament el quadrat d’una diferència','Sumar els dos termes'],`Primer surt el factor comú ${a}x; després queda x² − ${b*b}.`]}]
]],
equacions2:['Equacions de segon grau',[
['Identificar els coeficients en ordre','forma',()=>{const a=r(2,6),b=r(2,8);return [`Quin és el coeficient de x en ${a}x² + ${b}x − 1 = 0?`,b,[a+10,-1,b+1],'El coeficient de x és el nombre que acompanya el terme de grau 1.'] }],
['Resoldre una incompleta pura','incompletes',()=>{const a=r(2,9);return [`Resol x² − ${a*a} = 0.`,`−${a} i ${a}`,[`${a} només`,`−${a} només`,`0 i ${a}`],'Un quadrat positiu té dues arrels oposades.'] }],
['Resoldre amb factor comú','factoritzacio',()=>{const a=r(2,9);return [`Resol x² − ${a}x = 0.`,`0 i ${a}`,[`−${a} i ${a}`,`0 i −${a}`,`${a} només`],`Escriu x(x − ${a}) = 0 i iguala cada factor a zero.`]}],
['Calcular el discriminant','formula',()=>{const a=r(2,5),b=r(2,9),c=r(2,6);return m(`Quin és el discriminant de ${a}x² + ${b}x + ${c} = 0?`,b*b-4*a*c,'Aplica Δ = b² − 4ac als tres coeficients.') }],
['Descartar una solució no física','problemes',()=>{const a=r(2,12);return m(`Un quadrat té àrea ${a*a} cm². De les solucions de x² = ${a*a}, quina dona la longitud del costat?`,a,'Una longitud no pot ser negativa: tria l’arrel positiva.') }]
]],
sistemes:['Sistemes d’equacions',[
['Comprovar una parella als dos membres','significat',()=>{const x=r(2,7),y=r(2,8);return [`Quina parella (x, y) compleix x + y = ${x+y} i x − y = ${x-y}?`,pair(x,y),[pair(x+1,y-1),pair(x-1,y+1),pair(x,y+1)],'La parella ha de complir totes dues igualtats simultàniament.'] }],
['Resoldre per substitució','substitucio',()=>{const x=r(2,8),d=r(2,5);return m(`Si y = x + ${d} i 2x + y = ${3*x+d}, quant val x?`,x,'Substitueix y per la seva expressió i resol l’equació que en resulta.') }],
['Igualar dues expressions de y','igualacio',()=>{const x=r(8,12),a=r(2,5),b=r(2,7);return m(`Si y = ${a}x + ${b} i també y = ${a+1}x − ${x-b}, quant val x?`,x,'Iguala les dues expressions i simplifica els termes amb x.') }],
['Eliminar una incògnita per suma','reduccio',()=>{const x=r(2,7),y=r(2,8);return m(`Si 2x + y = ${2*x+y} i x − y = ${x-y}, quant val x?`,x,'Suma les dues equacions: els termes y desapareixen.') }],
['Interpretar rectes paral·leles','geometria',()=>{const a=r(2,6),b=r(2,8);return [`Quantes solucions té el sistema y = ${a}x + ${b}, y = ${a}x + ${b+1}?`,'Cap',['Una','Dues','Infinites'],'Les rectes tenen el mateix pendent i ordenades a l’origen diferents: no es tallen.'] }]
]],
funcions:['Concepte de funció i representacions',[
['Detectar una entrada amb dues imatges','concepte',()=>{const a=r(2,8),b=r(2,9);return [`Quina dada afegida a {(${a}, ${b}), (${a+1}, ${b+2})} fa que deixi de ser una funció?`,pair(a,b+1),[pair(a+2,b+1),pair(a+3,b),pair(a+4,b+2)],'Un mateix valor d’entrada no pot tenir dues imatges diferents.'] }],
['Interpretar l’antimatge d’una sortida','imatges',()=>{const a=r(2,6),b=r(2,8),x=r(3,8);return m(`Si f(x) = ${a}x + ${b}, quin x té imatge ${a*x+b}?`,x,`Iguala f(x) a ${a*x+b}; resta ${b} i divideix per ${a}.`)}],
['Trobar un punt a partir de la fórmula','representacions',()=>{const a=r(2,5),b=r(2,6),x=r(2,7),y=a*x-b;return [`Quin punt del gràfic de f(x) = ${a}x − ${b} té abscissa ${x}?`,pair(x,y),[pair(x,y+1),pair(x,y-1),pair(x,y+b)],`Substitueix l’abscissa ${x} per obtenir l’ordenada.`]}],
['Identificar un valor admès pel denominador','domini',()=>{const a=r(2,9);return [`Quina entrada queda exclosa del domini de f(x) = 1/(x − ${a})?`,a,[a-1,a+1,-a],`Si x = ${a}, el denominador val zero. No es pot dividir per zero.`]}],
['Distingir entrades de sortides','variables',()=>{const a=r(2,8),b=r(3,9);return [`En el model C(n) = ${a}n + ${b}, on n és el nombre de visites, què representa la variable dependent?`,'El cost total',['El nombre de visites','El nombre fix de visites','El preu fix per visita'],'El cost és la sortida i varia en funció de n.'] }]
]],
funcions8:['Funcions lineals, afins i proporcionalitat inversa',[
['Comprovar una proporcionalitat directa','lineal',()=>{const a=r(2,8),b=r(2,9);return m(`Si y = ${a}x i x passa de ${b} a ${b*3}, per quin factor es multiplica y?`,3,'En una proporcionalitat directa es conserva el factor de canvi.') }],
['Trobar l’ordenada a l’origen amb un punt','afi',()=>{const a=r(2,6),x=r(2,7),b=r(2,9);return m(`Una recta té pendent ${a} i passa per (${x}, ${a*x+b}). Quina ordenada a l’origen té?`,b,'Calcula b = y − mx amb les dades del punt.') }],
['Calcular un pendent negatiu','pendent',()=>{const x=r(1,8),y=r(6,15),a=r(2,6),d=r(2,5);return m(`Quin pendent té la recta pels punts (${x}, ${y}) i (${x+d}, ${y-a*d})?`,-a,'Divideix el canvi d’y pel canvi d’x; si y baixa, és negatiu.') }],
['Aplicar un producte constant','inversa',()=>{const a=r(2,6),b=r(4,9),k=r(2,3);return m(`Si x i y són inversament proporcionals i per a x = ${a} tenim y = ${b*k}, quina y correspon a x = ${a*k}?`,b,'Quan multipliques x per un factor, divideixes y pel mateix factor.') }],
['Triar el model d’un repartiment','models',()=>{const a=r(12,50);return [`Es reparteixen ${a} € entre n persones a parts iguals. Quina fórmula dona l’import y per persona?`,`y = ${a}/n`,[`y = ${a}n`,`y = n/${a}`,`y = ${a} − n`],'Cada import és el total dividit pel nombre de persones.'] }]
]],
quadratica:['Funció quadràtica i paràbola',[
['Interpretar el signe del coeficient principal','forma',()=>{const a=r(2,7),b=r(1,8);return [`Com s’obre la paràbola y = −${a}x² + ${b}?`,'Cap avall',['Cap amunt','Cap a la dreta','Cap a l’esquerra'],'L’obertura és cap avall perquè el coeficient de x² és negatiu.'] }],
['Llegir el vèrtex en forma canònica','vertex',()=>{const a=r(2,7),b=r(2,8);return [`Quin és el vèrtex de y = (x − ${a})² + ${b}?`,pair(a,b),[pair(-a,b),pair(a,-b),pair(b,a+1)].filter(x=>x!==pair(a,b)),`El quadrat s’anul·la en x = ${a}; aleshores y = ${b}.`]}],
['Calcular els zeros amb una forma factoritzada','talls',()=>{const a=r(2,7),b=r(2,8);return [`Quins són els zeros de f(x) = (x − ${a})(x + ${b})?`,`−${b} i ${a}`,[`−${a} i ${b}`,`−${b} i −${a}`,`${b} i ${a}`].filter(x=>x!==`−${b} i ${a}`),'Cada factor s’iguala a zero per trobar un tall amb l’eix horitzontal.'] }],
['Distingir mínim de màxim','creixement',()=>{const a=r(2,7),b=r(2,8);return [`Quin extrem té la funció y = (x + ${a})² − ${b}?`,`Mínim: −${b}`,[`Màxim: −${b}`,`Mínim: ${b}`,`Màxim: ${b}`],'El quadrat no és mai negatiu; el valor més petit és la constant de fora.'] }],
['Trobar un punt simètric a un altre','lectura',()=>{const a=r(2,8),d=r(2,6);return m(`L’eix de simetria d’una paràbola és x = ${a}. Quina abscissa és simètrica de x = ${a+d}?`,a-d,`Basa’t en la mateixa distància ${d} a l’altre costat de l’eix.`)}]
]]
};
const topics={};
for(const [id,[label,items]] of Object.entries(reg)){const skills=items.map(([name,anchor,make])=>({name,anchor,make}));topics[id]={label,skills,generate({name,anchor,make}){const [question,v,other,why]=make(),correct=String(v),choices=[...new Set([v,...other].map(String))];for(let i=choices.length-1;i>0;i--){let j=r(0,i);[choices[i],choices[j]]=[choices[j],choices[i]];}return {name,anchor,question,correct,choices,solution:[why]};}};}
window.MIQuickSenseQuestions=Object.freeze(topics);
})();

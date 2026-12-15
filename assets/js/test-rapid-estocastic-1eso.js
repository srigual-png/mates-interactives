(()=>{
'use strict';
const r=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[r(0,a.length-1)],f=x=>String(x).replace('.',',');
const q=(question,answer,wrong,why)=>{
 const correct=f(answer),choices=[...new Set([correct,...wrong.map(f)])];
 if(choices.length<3)throw Error(question);
 for(let i=choices.length-1;i>0;i--){const j=r(0,i);[choices[i],choices[j]]=[choices[j],choices[i]];}
 return {question,correct,choices,solution:[why]};
};
const n=(s,a,why)=>q(s,a,[a+1,a+2,a+3],why);
const type=(s,a,opts,why)=>q(s,a,opts,why);
const styles=['Fruita preferida','Esport preferit','Color preferit','Mitjà de transport'];
const vars=['Nombre de germans','Gols marcats','Llibres llegits','Nombre de mascotes'];
const names=['A','B','C','D'];
const data=(a,b,c)=>`A: ${a}, B: ${b}, C: ${c}`;
function chart(a,b,c,lines=false){
 const v=[a,b,c], xs=[43,110,177], max=12;
 const grid=Array.from({length:max+1},(_,i)=>`<text x="15" y="${133-9*i}" font-size="8" text-anchor="end">${i}</text><line x1="20" y1="${130-9*i}" x2="205" y2="${130-9*i}" stroke="#d7e3ed"/>`).join('');
 const plot=lines?`<polyline points="${v.map((x,i)=>`${xs[i]},${130-x*9}`).join(' ')}" fill="none" stroke="#2466af" stroke-width="2"/>`+v.map((x,i)=>`<circle cx="${xs[i]}" cy="${130-9*x}" r="4" fill="#2466af"/>`).join(''):v.map((x,i)=>`<rect x="${xs[i]-9}" y="${130-x*9}" width="18" height="${9*x}" fill="#2466af"/>`).join('');
 return `<svg viewBox="0 0 220 153" role="img" aria-label="${v.map((x,i)=>`${lines?i+1:names[i]}: ${x}`).join(', ')}">${grid}${plot}${xs.map((x,i)=>`<text x="${x}" y="145" font-size="11" text-anchor="middle">${lines?i+1:names[i]}</text>`).join('')}</svg>`;
}
const groups={
recollida:['Recollida i inferència',[
['Identificar la població','poblacio',()=>{const x=r(20,40);return type(`Per saber què pensen tots els alumnes d’un institut, n’enquestes ${x}. Quina és la població?`,'Tot l’alumnat',['Només qui respon','Les preguntes','El professorat'],'La població és el conjunt complet sobre el qual vols arribar a una conclusió.');}],
['Distingir mostra i població','poblacio',()=>{const x=r(20,40),y=x*10;return n(`Dels ${y} alumnes del centre, ${x} responen una enquesta. Quants alumnes hi ha a la mostra?`,x,`La mostra està formada pels ${x} alumnes que responen, no pels ${y} del centre.`);}],
['Classificar una variable','variables',()=>{const yes=r(0,1),v=pick(yes?vars:styles);return type(`Quin tipus de variable és «${v}»?`,yes?'Quantitativa discreta':'Qualitativa',['Quantitativa discreta','Qualitativa','Quantitativa contínua'],yes?'Mesura un recompte i només pot prendre valors enters.':'Expressa una categoria, no una quantitat.');}],
['Detectar un biaix','biaix',()=>{const activity=pick(['música','bàsquet','teatre','dansa']);return type(`Vols saber si l’alumnat fa ${activity}. Quina mostra pot estar més esbiaixada?`,`Només el grup de ${activity}`,['Alumnes triats a l’atzar','Alumnes de tots els cursos'],`Seleccionar només qui ja fa ${activity} dona massa pes a aquest grup.`);}],
['Limitar una conclusió','inferir',()=>{const x=r(6,14);return type(`En una classe, ${x} alumnes d’una mostra de 20 venen a peu. Què pots afirmar amb seguretat?`,`${x} dels 20 venen a peu`,['Tot el centre ve a peu','Cap alumne més ve a peu'],'El recompte és cert per a la mostra. Estendre’l al centre requereix una mostra representativa.');}],
]],
taules:['Taules de freqüències',[
['Comptar la freqüència absoluta','absoluta',()=>{const a=r(2,7);return n(`Quina és la freqüència absoluta de A en la llista ${['B',...Array(a).fill('A'),'C','B'].join(', ')}?`,a,`A apareix exactament ${a} vegades.`);}],
['Obtenir el total','taula',()=>{const a=r(2,7),b=r(2,8),c=r(2,9);return n(`Les freqüències són ${data(a,b,c)}. Quantes dades hi ha?`,a+b+c,`El total és ${a} + ${b} + ${c} = ${a+b+c}.`);}],
['Calcular la freqüència relativa','relativa',()=>{const a=r(2,8);return q(`A apareix ${a} cops en un total de 10 dades. Quina n’és la freqüència relativa en forma decimal?`,a/10,[a/100,a,a/20],`Divideix ${a} entre 10: ${f(a/10)}.`);}],
['Trobar una freqüència que falta','falta',()=>{const a=r(2,6),b=r(2,8),c=r(3,8);return n(`De ${a+b+c} dades, ${a} són A i ${b} són B. Si la resta són C, quina és la seva freqüència?`,c,`Resta ${a} i ${b} al total: ${a+b+c} − ${a} − ${b} = ${c}.`);}],
['Passar del percentatge al recompte','passar',()=>{const a=r(2,9),b=pick([20,30,40]);return n(`En una taula amb ${b} observacions, A representa el ${a*10} %. Quantes observacions són A?`,a*b/10,`Multiplica el total per ${a*10}/100: ${a*b/10}.`);}],
]],
barres:['Diagrames de barres',[
['Llegir l’alçada d’una barra','llegir',()=>{const a=r(2,10),b=r(2,10),c=r(2,10);return n(`Quina freqüència té B?${chart(a,b,c)}`,b,`L’extrem superior de la barra B coincideix amb ${b} a l’eix vertical.`);}],
['Comparar dues barres','comparar',()=>{const a=r(5,12),b=r(1,4),c=r(3,9);return n(`Quantes observacions més té A que B?${chart(a,b,c)}`,a-b,`La diferència d’alçades és ${a} − ${b} = ${a-b}.`);}],
['Interpretar l’escala vertical','eixos',()=>{const step=pick([2,5,10]),m=r(2,5);return q(`L’eix vertical marca 0, ${step}, ${step*2}… Quina freqüència indica una barra que arriba a la marca ${m} després del zero?`,m*step,[m,(m+1)*step,step*(m-1)],`Cada increment val ${step}: ${m} × ${step} = ${m*step}.`);}],
['Triar les etiquetes dels eixos','construir',()=>{const s=pick(styles);return type(`En un diagrama de barres de «${s.toLowerCase()}», què poses a l’eix horitzontal?`,'Les categories',['Les freqüències','Els percentatges acumulats'],'L’eix horitzontal identifica les categories i l’alçada indica la freqüència.');}],
['Reconèixer la representació adequada','barres-hist',()=>{const s=pick(styles);return type(`Vols representar «${s.toLowerCase()}» amb l’alçada d’una barra per resposta. Quina representació correspon?`,'Barres separades',['Histograma d’intervals','Recta numèrica'],'Les categories són diferents i no són intervals numèrics consecutius.');}],
]],
sectors:['Diagrames de sectors',[
['Calcular un percentatge','percentatge',()=>{const a=r(1,8),t=pick([20,30,40]);return n(`Hi ha ${a*t/10} vots per A d’un total de ${t}. Quin percentatge li correspon?`,a*10,`${a*t/10} ÷ ${t} × 100 = ${a*10} %.`);}],
['Calcular l’angle d’un sector','graus',()=>{const a=pick([10,20,25,30,40,50,75]);return n(`Quants graus fa un sector que representa el ${a} %?`,a*36/10,`Multiplica 360° per ${a}/100: ${a*36/10}°.`);}],
['Inferir un percentatge a partir d’un angle','inversa',()=>{const p=pick([10,20,25,40,50,75]);return n(`Un sector té ${p*36/10}°. Quin percentatge del cercle ocupa?`,p,`Divideix per 360° i multiplica per 100: ${p} %.`);}],
['Trobar el sector que falta','cercle',()=>{const a=r(2,7)*15,b=r(2,8)*15;return n(`Els sectors A i B fan ${a}° i ${b}°. Si només hi ha un tercer sector, quants graus fa?`,360-a-b,`El cercle sencer fa 360°. Resta ${a}° i ${b}°.`);}],
['Comparar sectors','interpretar',()=>{const a=pick([30,45,60,90]),b=a*2;return type(`El sector A fa ${a}° i B fa ${b}°. Com és la freqüència de B respecte a A?`,'El doble',['La meitat','La mateixa'],'En un mateix cercle, els angles són proporcionals a les freqüències.');}],
]],
poligons:['Polígons de freqüències',[
['Formar un punt a partir de la taula','coordenades',()=>{const x=r(1,5),y=x+r(2,5);return q(`El valor ${x} té freqüència ${y}. Quin punt cal representar?`,`(${x}; ${y})`,[`(${y}; ${x})`,`(${x}; ${y+1})`,`(${x+1}; ${y})`],'La primera coordenada és el valor, i la segona, la freqüència.');}],
['Llegir un punt del polígon','llegir',()=>{const a=r(2,10),b=r(2,10),c=r(2,10);return n(`Quina freqüència té el valor 2?${chart(a,b,c,true)}`,b,`El punt sobre el 2 té altura ${b}.`);}],
['Reconèixer quin valor té més freqüència','llegir',()=>{const x=r(0,2),v=[r(1,4),r(1,4),r(1,4)];v[x]=r(6,12);return q(`Quin valor té més freqüència?${chart(...v,true)}`,x+1,[1,2,3],`El valor ${x+1} correspon al punt més alt (${v[x]}).`);}],
['Unir punts en l’ordre correcte','segments',()=>{const a=r(0,5),b=a+r(1,4),c=b+r(1,4);return q(`En quin ordre has d’unir els punts si els seus valors són ${b}, ${c} i ${a}?`,`${a}, ${b}, ${c}`,[`${b}, ${c}, ${a}`,`${a}, ${c}, ${b}`,`${b}, ${a}, ${c}`],'S’uneixen en l’ordre dels valors de l’eix horitzontal, d’esquerra a dreta.');}],
['Recuperar el total a partir dels punts','estrategia',()=>{const a=r(1,8),b=r(1,8),c=r(1,8);return n(`Quantes observacions representa el polígon?${chart(a,b,c,true)}`,a+b+c,`Suma les freqüències: ${a} + ${b} + ${c} = ${a+b+c}.`);}],
]],
mitjana:['Mitjana aritmètica',[
['Calcular una mitjana simple','calcular',()=>{const a=r(5,12),b=r(1,4);return n(`Quina és la mitjana de ${a-b}, ${a+b} i ${a}?`,a,`La suma val ${a*3}. Divideix-la per 3.`);}],
['Recuperar la suma a partir de la mitjana','suma',()=>{const a=r(3,10),b=r(4,9);return n(`La mitjana de ${a} dades és ${b}. Quant sumen totes les dades?`,a*b,`Suma = mitjana × nombre de dades = ${b} × ${a}.`);}],
['Trobar una dada que falta','manquant',()=>{const a=r(5,14),b=a-3,c=a+1;return n(`Tres dades tenen mitjana ${a}. Dues són ${b} i ${c}. Quina és la tercera?`,a+2,`La suma ha de ser ${3*a}. Si hi restes ${b} i ${c}, queda ${a+2}.`);}],
['Calcular la mitjana d’una taula','taula',()=>{const a=r(3,10),b=r(2,5);return n(`El valor ${a} surt ${b} cops i el valor ${a+6} surt ${b*2} cops. Quina és la mitjana?`,a+4,`La suma és ${a} × ${b} + ${a+6} × ${b*2}; divideix entre ${b*3} dades.`);}],
['Interpretar com canvia la mitjana','interpretar',()=>{const a=r(4,12),b=r(2,9);return n(`La mitjana és ${a}. Si sumes ${b} a cadascuna de les dades, quina és la nova mitjana?`,a+b,`Cada dada puja ${b}, així que la mitjana també puja ${b}.`);}],
]],
mediana:['Mediana',[
['Ordenar i trobar el terme central','senar',()=>{const a=r(5,15);return q(`Calcula la mediana: ${a+3}, ${a-2}, ${a}, ${a+1}, ${a-3}.`,a,[a-2,a+1,a+3],`Ordena les cinc dades: la tercera, ${a}, és la central.`);}],
['Fer la mitjana de dos valors centrals','parell',()=>{const a=r(4,12);return q(`Calcula la mediana: ${a-2}, ${a+4}, ${a}, ${a+2}.`,a+1,[a,a+2,a+3],`En ordre, els valors centrals són ${a} i ${a+2}. La seva mitjana és ${a+1}.`);}],
['Trobar la posició central','posicions',()=>{const a=r(4,13);return n(`Una llista ordenada té ${2*a+1} valors. A quina posició, comptant des d’1, hi ha la mediana?`,a+1,`Hi ha ${a} dades a cada costat de la posició ${a+1}.`);}],
['Llegir la mediana amb repeticions','estrategia',()=>{const a=r(1,7);return q(`Quina és la mediana si ${a} apareix 2 cops, ${a+2} apareix 4 cops i ${a+5} apareix 3 cops?`,a+2,[a,a+5,a+1],`De les 9 dades ordenades, la cinquena cau en el grup de ${a+2}.`);}],
['Distingir mediana i mitjana amb un extrem','mitjana',()=>{const a=r(2,8),b=r(12,18);return q(`A la llista ${a}, ${a+1}, ${a+2}, hi afegeixes ${a+b} i ${a+b+1}. Quina és ara la mediana?`,a+2,[a+1,a+b,a],`Ara hi ha cinc dades. La tercera és el valor central de la nova llista: ${a+2}.`);}],
]],
moda:['Moda',[
['Identificar el valor més repetit','comptar',()=>{const a=r(3,18);return q(`Quina és la moda de ${a+3}, ${a}, ${a-1}, ${a}, ${a+3}, ${a}?`,a,[a+3,a-1,3],`${a} apareix tres vegades; cap altre valor hi apareix tantes.`);}],
['Llegir la moda en una taula','taula',()=>{const a=r(2,6),b=a+r(2,5);return q(`Freqüències: ${data(a,b,a+1)}. Quina és la moda?`,'B',['A','C',String(b)],`La moda és B perquè té la freqüència més alta (${b}).`);}],
['Trobar la moda de categories','qualitativa',()=>{const a=r(3,7),b=pick(['Poma','Pera','Plàtan']),pool=['Poma','Pera','Plàtan'].filter(v=>v!==b);return q(`En una enquesta, ${pool[0]} té ${a} vots, ${b} té ${a+4} vots i ${pool[1]} té ${a+1} vots. Quina és la moda?`,b,pool,'Una categoria també pot ser la moda: cal buscar la més votada.');}],
['Reconèixer dues modes','multiples',()=>{const a=r(2,9),b=a+r(2,6);return q(`Quina és la moda de ${a}, ${b}, ${a}, ${b+1}, ${b}?`,`${a} i ${b}`,[String(a),String(b),'No hi ha moda'],`${a} i ${b} empaten amb dues aparicions, i superen la resta.`);}],
['Preveure un canvi de moda','canvi',()=>{const a=r(3,9),x=r(1,2);return q(`A té ${a+1} vots i B en té ${a}. Afegeixes ${x} vots a B. Quina és ara la moda?`,x===1?'A i B':'B',['A','A i B','B'],`B passa a ${a+x} vots i A es manté amb ${a+1}.`);}],
]],
probabilitat:['Probabilitat',[
['Identificar resultats possibles','espai',()=>{const a=r(3,8);return n(`Una ruleta té ${a} sectors numerats de l’1 al ${a}. Quants resultats hi ha a l’espai mostral si fas un sol gir?`,a,`Cada número d’1 a ${a} és un resultat diferent.`);}],
['Classificar un succés','qualitativa',()=>{const a=r(3,10),x=r(0,2),t=[0,a-1,a][x];return type(`Una bossa conté ${a} fitxes, ${t} de les quals són vermelles. Si en treus una, com és el succés «surt vermella»?`,['Impossible','Possible però no segur','Segur'][x],['Impossible','Possible però no segur','Segur'],'Compara el nombre de fitxes vermelles amb el total.');}],
['Aplicar la regla de Laplace','laplace',()=>{const a=r(1,8);return q(`Entre 10 fitxes amb la mateixa probabilitat de sortir, ${a} són verdes. Quina és la probabilitat de treure’n una de verda, en forma decimal?`,a/10,[a/100,a/20,1],`Divideix els ${a} casos favorables pels 10 casos possibles.`);}],
['Calcular una probabilitat experimental','experimental',()=>{const a=r(2,8);return n(`En 20 llançaments d’una moneda, surten ${2*a} cares. Quin percentatge de cares has observat?`,a*10,`La freqüència relativa observada és ${2*a}/20, és a dir, ${a*10} %. No és la probabilitat teòrica.`);}],
['Comparar probabilitats amb totals diferents','comparar',()=>{const a=r(2,7),x=r(-1,1),b=2*a+x;return q(`La bossa A té ${a} fitxes blaves de 10. La B, ${b} blaves de 20. Quina ofereix més probabilitat de treure una blava?`,x<0?'A':x>0?'B':'Són iguals',['A','B','Són iguals'],`A té ${2*a}/20 de probabilitat i B té ${b}/20; ara es poden comparar directament.`);}],
]],
};
const pages={recollida:'recollida-dades-inferencia',taules:'taules-frequencies',barres:'diagrames-barres',sectors:'diagrames-sectors',poligons:'poligons-frequencies',mitjana:'mitjana-aritmetica',mediana:'mediana',moda:'moda',probabilitat:'probabilitat'};
window.MIQuickSenseQuestions=Object.freeze(Object.fromEntries(Object.entries(groups).map(([id,[label,skills]])=>[id,Object.freeze({label,theoryPath:`teoria/estocastic/${pages[id]}-1r-eso.html`,skills:Object.freeze(skills),generate([name,anchor,make]){return {...make(),name,anchor};}})])));
})();

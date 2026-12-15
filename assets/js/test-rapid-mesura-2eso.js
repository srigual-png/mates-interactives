(()=>{
const pick=a=>a[Math.floor(Math.random()*a.length)],rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const fmt=x=>String(x).replace('.',',');
function num(question,c,step,unit='',wrong=[]){
 const render=x=>fmt(Number(x.toFixed(5)))+(unit?' '+unit:'');
 const v=[...new Set([c,...wrong,c+step,c+2*step,c+3*step].map(render))].slice(0,4);
 return {question,correct:render(c),choices:v};
}
const bank={
unitats:['Unitats i conversions',[
['Convertir longituds','longitud',n=>[`Passa ${n*125} cm a metres.`,1.25*n,.1,'m',`${n*125} ÷ 100 = ${fmt(1.25*n)} m.`,[n*12.5,n*.125]]],
['Convertir superfícies','superficie',n=>[`Passa ${fmt(n/2)} dm² a cm².`,50*n,10,'cm²',`Cada dm² són 10 × 10 = 100 cm².`,[5*n,500*n]]],
['Convertir volums','volum',n=>[`Passa ${n} dm³ a cm³.`,1000*n,100,'cm³',`El factor és 10³ = 1000, perquè hi ha tres dimensions.`,[10*n,100*n]]],
['Relacionar volum i capacitat','capacitat',n=>[`Un recipient té un volum de ${n*250} cm³. Quants litres hi caben?`,n/4,.5,'l',`1 cm³ equival a 1 ml; divideix ${n*250} ml per 1000.`,[n*2.5,n*25]]],
['Aplicar factors encadenats','factors',n=>[`Quants mil·límetres són ${fmt(n/4)} km?`,250000*n,1000,'mm',`Multiplica per 1000 per passar de km a m i per 1000 més per passar de m a mm.`,[250*n,2500*n]]],
]],
escales:['Escales i mesures indirectes',[
['Passar del plànol a la realitat','real',n=>[`Un passadís fa ${n} cm en un plànol a escala 1:250. Quants metres fa en realitat?`,2.5*n,.5,'m',`${n} × 250 dona ${250*n} cm reals. Divideix per 100.`,[25*n,.25*n]]],
['Trobar la longitud al dibuix','dibuix',n=>[`Una llargada real de ${2*n} m es dibuixa a escala 1:200. Quants centímetres farà al plànol?`,n,1,'cm',`${2*n} m són ${200*n} cm. Divideix per 200.`,[2*n,10*n]]],
['Deduir el denominador de l’escala','trobar',n=>[`Al mapa 4 cm representen ${20*n} m reals. Quin és el denominador de l’escala 1 : □?`,500*n,100,'',`Expressa ${20*n} m en cm i divideix ${2000*n} per 4.`,[5*n,50*n]]],
['Aplicar l’escala a una superfície','arees',n=>[`En un plànol a escala 1:200, una superfície ocupa ${n} cm². Quina àrea real té en m²?`,4*n,4,'m²',`1 cm del plànol equival a 2 m reals. Per a l’àrea, multiplica per 2².`,[2*n,n]]],
['Mesurar una alçada amb ombres','tales',n=>[`Una vara vertical de 2 m fa una ombra de 3 m. Al mateix moment, un arbre fa ${3*n} m d’ombra. Quina alçada té?`,2*n,2,'m',`Els triangles són semblants: l’ombra de l’arbre és ${n} vegades la de la vara.`,[3*n,n]]],
]],
pitagores:['Teorema de Pitàgores',[
['Trobar la hipotenusa','hipotenusa',n=>[`Un triangle rectangle té catets de ${3*n} cm i ${4*n} cm. Quant mesura la hipotenusa?`,5*n,1,'cm',`Calcula √(${3*n}² + ${4*n}²) = ${5*n}.`,[7*n,n]]],
['Trobar un catet','catet',n=>[`En un triangle rectangle la hipotenusa fa ${13*n} cm i un catet fa ${5*n} cm. Quant fa l’altre catet?`,12*n,1,'cm',`Resta els quadrats abans de fer l’arrel: √(${13*n}² − ${5*n}²).`,[18*n,8*n]]],
['Validar si un triangle és rectangle','validar',n=>[`Quin tercer costat fa rectangle un triangle de costats ${6*n} cm i ${10*n} cm, si ${10*n} cm és el més llarg?`,8*n,1,'cm',`${6*n}² + ${8*n}² = ${10*n}².`,[4*n,7*n]]],
['Modelitzar una escala recolzada','contextos',n=>[`Una escala de ${5*n} m està inclinada contra una paret, amb el peu a ${3*n} m de la paret. A quina altura arriba?`,4*n,1,'m',`L’escala és la hipotenusa. L’altura és √(${5*n}² − ${3*n}²).`,[2*n,8*n]]],
['Trobar la diagonal d’un rectangle','exemples',n=>[`Un terreny rectangular fa ${8*n} m per ${15*n} m. Quant mesura la diagonal?`,17*n,1,'m',`La diagonal és la hipotenusa del triangle amb els costats del rectangle com a catets.`,[23*n,7*n]]],
]],
perimetres:['Perímetres i àrees',[
['Calcular el perímetre d’un polígon regular','poligons',n=>[`Quin perímetre fa un hexàgon regular de costat ${n} cm?`,6*n,1,'cm',`Un hexàgon té sis costats: 6 × ${n}.`,[5*n,7*n]]],
['Calcular l’àrea d’un cercle','cercle',n=>[`Quina àrea té un cercle de radi ${n} cm? Fes servir π = 3,14.`,3.14*n*n,1,'cm²',`A = πr² = 3,14 × ${n}².`,[6.28*n,3.14*n*n/4]]],
['Restar una obertura d’una superfície','compostes',n=>[`D’un rectangle de ${n+6} m per 8 m es treu un quadrat de costat 3 m. Quina àrea queda?`,8*(n+6)-9,1,'m²',`Resta l’àrea de l’obertura: (${n+6} × 8) − (3 × 3).`,[8*(n+6),8*(n+6)+9]]],
['Deduir un costat a partir del perímetre','incognites',n=>[`Un rectangle té un perímetre de ${4*n+10} cm i una amplada de ${n} cm. Quina és la llargada?`,n+5,1,'cm',`Divideix el perímetre per 2 i resta l’amplada.`,[2*n+5,3*n+10]]],
['Unificar unitats abans de calcular l’àrea','unitats',n=>[`Un rectangle fa ${n} m per 75 cm. Quina àrea fa en m²?`,.75*n,.1,'m²',`75 cm equivalen a 0,75 m. Multiplica les dues longituds en metres.`,[75*n,7.5*n]]],
]],
superficies:['Superfícies i volums',[
['Trobar el volum d’un prisma','prismes',n=>[`Un prisma té una base triangular d’àrea ${3*n} cm² i altura ${n+1} cm. Quin volum té?`,3*n*(n+1),1,'cm³',`V = àrea de la base × altura.`,[6*n*(n+1),3*n+n+1]]],
['Calcular la superfície lateral','superficie-prisma',n=>[`Un prisma recte de base quadrada de costat ${n} cm té altura ${n+3} cm. Quina àrea lateral té, sense comptar les bases?`,4*n*(n+3),1,'cm²',`Suma l’àrea de les quatre cares laterals: 4 × ${n} × ${n+3}.`,[n*(n+3),4*n*(n+3)+2*n*n]]],
['Calcular el volum d’un cilindre','cilindre',n=>[`Quin volum té un cilindre de radi ${n} cm i altura 5 cm? Fes servir π = 3,14.`,3.14*n*n*5,1,'cm³',`V = πr²h = 3,14 × ${n}² × 5.`,[6.28*n*5,3.14*n*n]]],
['Trobar la capacitat d’un recipient','capacitat',n=>[`Una caixa té dimensions interiors de ${10*n} cm, 50 cm i 20 cm. Quants litres hi caben?`,10*n,1,'l',`El volum és ${10000*n} cm³. Divideix per 1000, ja que 1 l = 1000 cm³.`,[n,100*n]]],
['Trobar l’altura a partir del volum','incognites',n=>[`Un prisma té una base de 25 cm² i un volum de ${25*n} cm³. Quina altura té?`,n,1,'cm',`h = volum ÷ àrea de la base = ${25*n} ÷ 25.`,[25*n,5*n]]],
]],
estimacio:['Estimació, precisió i error',[
['Estimar amb mesures de referència','estimacio',n=>[`Una aula mesura aproximadament ${n} passes de llarg. Cada passa fa uns 60 cm. Quina llargada aproximada té l’aula?`,.6*n,.6,'m',`Multiplica ${n} × 60 cm i divideix per 100.`,[6*n,n/6]]],
['Triar instrument i resolució','instrument',n=>{const rows=[['el gruix d’una peça amb resolució de 0,01 mm','Peu de rei digital de 0,01 mm','Regle de mil·límetres','Cinta de centímetres'],['la massa d’un ingredient al gram','Balança amb resolució d’1 g','Balança amb resolució d’1 kg','Regle de mil·límetres'],['la durada d’una cursa a la dècima de segon','Cronòmetre amb dècimes','Rellotge amb minuts','Balança digital']];const [x,c,a,b]=rows[n%3];return {question:`Quin instrument és adequat per mesurar ${x}?`,correct:c,choices:[c,a,b],solution:['La magnitud de l’instrument ha de coincidir i la resolució ha de ser igual o més fina que la demanada.']};}],
['Calcular l’error absolut','absolut',n=>[`Una llargada de referència fa ${10*n} cm. Es mesuren ${11*n} cm. Quin és l’error absolut?`,n,1,'cm',`|${11*n} − ${10*n}| = ${n} cm.`,[21*n,11*n]]],
['Calcular l’error relatiu','relatiu',n=>[`Una mesura de ${100+n} cm té un valor de referència de 100 cm. Quin error relatiu percentual té?`,n,1,'%',`L’error absolut és ${n} cm; divideix per 100 cm i multiplica per 100.`,[n/100,100+n]]],
['Arrodonir d’acord amb la precisió demanada','arrodoniment',n=>[`Arrodoneix ${fmt(n+.76)} m a la dècima de metre.`,n+.8,.1,'m',`La centèsima és 6, així que la dècima puja de 7 a 8.`,[n+.7,n+.76]]],
]],
problemes:['Problemes de mesura',[
['Combinar unitats i calcular el cost','unitats',n=>[`Per vorejar un espai calen ${n} m i 75 cm de cinta. Si cada metre costa 4 €, quin preu té el tros exacte?`,4*n+3,1,'€',`75 cm són 0,75 m; multiplica (${n} + 0,75) per 4.`,[4*n,4*n+75]]],
['Modelitzar un recinte amb una entrada','model',n=>[`Un hort rectangular fa ${n} m per 12 m. Si es deixa una entrada de 3 m, quants metres de tanca calen?`,2*n+21,1,'m',`Cal tancar tot el perímetre, excepte l’entrada: 2 × (${n} + 12) − 3.`,[2*n+24,2*n+27]]],
['Restar superfícies i calcular un cost','etapes',n=>[`Una paret de ${n} m per 3 m té una finestra d’1 m². Si pintar costa 4 €/m², quin és el cost?`,12*n-4,1,'€',`L’àrea que cal pintar és ${3*n} − 1 m². Multiplica per 4.`,[12*n,12*n+4]]],
['Interpretar un arrodoniment en una compra','interpretar',n=>[`Cal cobrir ${4*n+1} m² amb paquets que cobreixen 4 m² cadascun. Quants paquets sencers cal comprar com a mínim?`,n+1,1,'',`${n} paquets només cobreixen ${4*n} m². Cal arrodonir el quocient cap amunt.`,[n,n-1]]],
['Comprovar una capacitat real','validar',n=>[`Un dipòsit de ${2*n} l ha d’omplir ${n} ampolles d’1,5 l. Quants litres quedaran al dipòsit?`,n/2,.5,'l',`Les ampolles consumeixen ${fmt(1.5*n)} l. Resta aquest volum dels ${2*n} l disponibles.`,[n,1.5*n]]],
]]
};
window.MIQuickSenseQuestions=Object.freeze(Object.fromEntries(Object.entries(bank).map(([id,[label,skills]])=>[id,{label,skills,generate([name,anchor,make]){const n=rnd(4,12),r=make(n);let q;if(Array.isArray(r)){const [question,c,d,unit,why,wrong]=r;q={...num(question,c,d,unit,wrong),solution:[why]};}else q=r;for(let i=q.choices.length-1;i>0;i--){const j=rnd(0,i);[q.choices[i],q.choices[j]]=[q.choices[j],q.choices[i]];}return{name,anchor,...q};}}])));
})();

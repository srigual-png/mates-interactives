(()=>{
const f=x=>String(Number(x.toFixed(5))).replace('.',',');
const d={
volum:['Volum i capacitat',[
['Convertir volums cúbics','unitats',n=>[`Passa ${f(n/4)} m³ a dm³.`,250*n,'dm³','Cada metre són 10 dm; en tres dimensions el factor és 10³.']],
['Relacionar volum amb capacitat','equivalencies',n=>[`Una proveta conté ${n*125} cm³. Quants litres són?`,n/8,'l','1 cm³ equival a 1 ml; divideix per 1000 per obtenir litres.']],
['Calcular la capacitat interior','calculs',n=>[`Un dipòsit rectangular fa ${n} dm per 4 dm i té 3 dm de fondària. Quants litres hi caben?`,12*n,'l','Multiplica les tres dimensions i identifica 1 dm³ amb 1 l.']],
['Trobar el nivell de líquid','problemes',n=>[`Un aquari amb base interior de 20 dm² conté ${20*n} l d’aigua. Quants decímetres fa l’altura de l’aigua?`,n,'dm','Converteix els litres en dm³ i divideix per l’àrea de la base.']],
['Trobar la capacitat lliure','problemes',n=>[`D’un dipòsit de ${n*50} l se n’ha omplert el 30 %. Quants litres encara hi caben?`,35*n,'l','La part lliure és el 70 % de la capacitat total.']],
]],
precisio:['Mesura i precisió',[
['Identificar la magnitud a partir de la unitat','magnitud',n=>[`En un inventari, una mesura s’anota com ${n} ${(n%3===0?'cm²':n%3===1?'g':'dm³')}. Quina magnitud s’ha mesurat?`,['Superfície','Massa','Volum'][n%3],'','En fixa la naturalesa la unitat, no el valor numèric.', ['Superfície','Massa','Volum']]],
['Triar un instrument que tingui prou abast','instruments',n=>[`Cal pesar una caixa de ${n+10} kg amb resolució de 100 g o millor. Quina balança serveix?`,'30 kg de màxim i 100 g de resolució','','La balança ha d’admetre el pes i distingir salts de 100 g o menys.',['10 kg de màxim i 1 g de resolució','30 kg de màxim i 1 kg de resolució']]],
['Llegir la resolució d’una escala','resolucio',n=>[`Entre les marques de ${4*n} ml i ${4*n+20} ml d’una proveta hi ha 4 intervals iguals. Quants ml val cada interval?`,5,'ml','Divideix la diferència de 20 ml entre els quatre intervals, no entre les marques.',[4,10,20]]],
['Expressar precisió sense afegir xifres','expressio',n=>[`Un aparell mostra la lectura amb resolució de 0,1 m. Quina escriptura de ${n} m mostra explícitament aquesta resolució?`,`${n},0 m`,'','Escriu una xifra decimal per indicar la resolució d’una dècima de metre.',[`${n} m`,`${n},000 m`,`${n},00 m`]]],
['Trobar el límit d’un interval de mesura','intervals',n=>[`Una mesura val ${n} ± 0,2 cm. Quin és el valor màxim compatible?`,n+.2,'cm','El límit superior és el valor central més el marge de 0,2 cm.',[n-.2,n,n+.4]]],
]],
arees:['Àrees i figures compostes',[
['Calcular un polígon amb apotema','formules',n=>[`Un polígon regular té perímetre ${12*n} cm i apotema 5 cm. Quina àrea té?`,30*n,'cm²','Multiplica el perímetre per l’apotema i divideix per 2.']],
['Sumar parts de formes diferents','estrategies',n=>[`Una figura és un rectangle de ${n} m per 6 m i un triangle exterior adossat de base 6 m i altura 4 m. Quina àrea total té?`,6*n+12,'m²','Suma l’àrea rectangular i la triangular: 6 × llargada + 6 × 4 ÷ 2.']],
['Restar àrees expressades en unitats diferents','unitats',n=>[`Una caixa de cartró de superfície ${n} dm² té una obertura de 125 cm². Quants cm² de cartró hi queden?`,100*n-125,'cm²','Cada dm² són 100 cm²; després resta l’obertura.']],
['Deduir la longitud auxiliar d’un retall','mesures',n=>[`Un rectangle de ${n+8} cm per 8 cm perd la cantonada superior dreta amb un retall rectangular que deixa ${n+3} cm de la vora superior i 5 cm de la vora dreta. Quina àrea queda?`,8*(n+8)-15,'cm²','El retall fa 5 cm i 3 cm: resta 15 cm² del rectangle original.']],
['Calcular material amb marge percentual','context',n=>[`Un terra rectangular fa ${n} m per 5 m. Si cal comprar un 10 % extra de material, quina superfície s’ha de comprar?`,5.5*n,'m²','Multiplica l’àrea del rectangle per 1,10.']],
]],
semblanca:['Semblança i mesures',[
['Trobar la raó de semblança','k',n=>[`Un segment de ${n} cm es transforma en un de ${3*n} cm en una ampliació. Quina és la raó nou ÷ original?`,3,'','Divideix la longitud nova per l’original.',[1/3,2,9]]],
['Transformar un perímetre','longitud',n=>[`Un polígon de perímetre ${4*n} cm es redueix amb raó 0,75. Quin perímetre té la figura nova?`,3*n,'cm','Multiplica el perímetre per 0,75: totes les longituds canvien en la mateixa proporció.']],
['Transformar una àrea','area',n=>[`Una figura d’àrea ${2*n} cm² s’amplia amb raó lineal 2,5. Quina àrea té la figura nova?`,12.5*n,'cm²','Per passar entre àrees aplica 2,5² = 6,25.']],
['Transformar un volum','volum',n=>[`El volum d’un cos és ${8*n} cm³. Quin volum té un cos semblant si la raó lineal és 0,5?`,n,'cm³','El volum canvia amb el cub de la raó: 0,5³ = 0,125.']],
['Recuperar la raó a partir d’àrees','inversa',n=>[`Dues figures semblants tenen àrees de ${n} cm² i ${n*(n%3+2)**2} cm². Quina és la raó lineal de la petita a la gran?`,n%3+2,'','La raó lineal s’obté fent l’arrel quadrada del quocient entre àrees.']],
]],
tales:['Tales i mesures indirectes',[
['Aplicar una paral·lela en un triangle','idea',n=>[`En el triangle ABC, D pertany a AB i E a AC, amb DE paral·lel a BC. Si AD = ${n} cm, AB = ${3*n} cm i AC = ${6*n} cm, quant mesura AE?`,2*n,'cm','La raó AD/AB és 1/3 i també val AE/AC.']],
['Relacionar costats corresponents','correspondencia',n=>[`Els triangles ABC i DEF són semblants en aquest ordre. Si AB = ${n} cm, DE = ${2*n} cm i BC = ${n+3} cm, quant fa EF?`,2*(n+3),'cm','BC correspon a EF, igual que AB correspon a DE. La raó és 2.']],
['Mesurar una altura amb una ombra','ombres',n=>[`Una persona d’1,6 m fa 2 m d’ombra. En el mateix instant, una torre fa ${n*5} m d’ombra. Quant fa d’alçada?`,4*n,'m','Aplica la mateixa raó altura/ombra, que és 1,6 ÷ 2 = 0,8.']],
['Interpretar el mètode del mirall','mirall',n=>[`Amb un mirall horitzontal alineat, uns ulls a 1,5 m de terra són a 2 m del mirall. L’edifici és a ${4*n} m del mirall. Quant fa d’alçada?`,3*n,'m','Els triangles de reflexió són semblants: altura = 1,5 × distància a l’edifici ÷ 2.']],
['Trobar la distància que encara falta','procediment',n=>[`D, sobre AB, és a ${n} m d’A; E, sobre AC, és a ${2*n} m d’A. Si DE és paral·lel a BC i AC fa ${6*n} m, quants metres fa DB?`,2*n,'m','AB/AD = AC/AE = 3. Un cop trobat AB, resta AD per obtenir DB.']],
]],
pitagores:['Pitàgores i mesures indirectes',[
['Comprovar si una cantonada és recta','teorema',n=>[`En angle candidat a recte, les dues marques, una a cada costat, són a ${6*n} cm i ${8*n} cm del vèrtex. A quina distància han de quedar les marques perquè sigui recte?`,10*n,'cm','La distància entre marques és la hipotenusa: arrel de la suma dels quadrats.']],
['Calcular la llargada d’una rampa','hipotenusa',n=>[`Una rampa supera ${5*n} cm de desnivell amb un recorregut horitzontal de ${12*n} cm. Quant mesura la rampa?`,13*n,'cm','El desnivell i l’avanç horitzontal són els catets.']],
['Trobar la distància horitzontal d’un cable','catet',n=>[`Un cable tibant de ${17*n} m va del capdamunt d’un pal de ${8*n} m fins a una anella a terra. A quina distància del peu es troba l’anella?`,15*n,'m','Resta el quadrat de l’altura del quadrat de la llargada del cable i fes l’arrel.']],
['Calcular una diagonal minimitzant el recorregut','aplicacions',n=>[`Es pot travessar en diagonal un pati rectangular de ${3*n} m per ${4*n} m. Quants metres s’estalvien respecte d’anar pels dos costats?`,2*n,'m','Pels costats recorres 7 vegades la unitat de base; la diagonal en fa 5. Resta les distàncies.']],
['Calcular la diagonal espacial','espai',n=>[`Una caixa fa ${2*n} cm, ${3*n} cm i ${6*n} cm d’arestes. Quant mesura la diagonal interior?`,7*n,'cm','Aplica Pitàgores dues vegades: l’arrel de la suma dels tres quadrats.']],
]],
piramides:['Piràmides i cons',[
['Calcular l’àrea lateral d’una piràmide','piramide',n=>[`Una piràmide regular de base quadrada de costat ${n} cm té apotema lateral de ${2*n} cm. Quina àrea lateral té?`,4*n*n,'cm²','Multiplica el perímetre de la base per l’apotema lateral i divideix per 2.']],
['Trobar l’apotema lateral','apotema',n=>[`Una piràmide quadrada regular té una altura de ${4*n} cm i una base de costat ${6*n} cm. Quant fa l’apotema lateral?`,5*n,'cm','L’apotema forma un triangle rectangle amb l’altura i la meitat del costat de la base.']],
['Calcular l’àrea total d’un con','con',n=>[`Un con de radi ${n} cm té generatriu de ${2*n} cm. Quina és l’àrea total? Fes servir π = 3,14.`,3.14*3*n*n,'cm²','Suma l’àrea lateral πrg i l’àrea de la base πr².']],
['Trobar la generatriu d’un con','generatriu',n=>[`Un con recte té radi ${5*n} cm i altura ${12*n} cm. Quina llargada té la generatriu?`,13*n,'cm','La generatriu és la hipotenusa del triangle format pel radi i l’altura.']],
['Trobar l’altura a partir del volum','volum',n=>[`Una piràmide de base de 24 cm² té un volum de ${8*n} cm³. Quina és l’altura?`,n,'cm','Del fet que V = base × altura ÷ 3 se’n dedueix que altura = 3V ÷ base.']],
]],
errorMesura:['Estimació, error i problemes de mesura',[
['Estimar una superfície amb quadrícula','estimar',n=>[`En una quadrícula de cel·les d’1 m² comptes ${4*n} cel·les completes i ${2*n} mitges cel·les. Quina àrea estimes?`,5*n,'m²','Dues mitges cel·les fan una cel·la completa.']],
['Inferir la mesura a partir de l’error absolut','absolut',n=>[`Una barra fa ${12*n} cm. L’error absolut és ${n} cm i la lectura ha quedat per sota. Quina lectura has obtingut?`,11*n,'cm','Com que la lectura és inferior, resta l’error absolut de la referència.']],
['Comparar errors relatius','relatiu',n=>[`La mesura A s’equivoca de ${n} cm respecte de ${40*n} cm. La B, de ${2*n} cm respecte de ${200*n} cm. Quina és relativament més precisa?`,'Mesura B','','L’error relatiu és del 2,5 % per a A i de l’1 % per a B.',['Mesura A','Són igual de precises']]],
['Arrodonir al final d’una conversió','arrodoniment',n=>[`Expressa ${n*100+76} cm en metres, arrodonit a la dècima.`,n+.8,'m','Divideix primer per 100 i mira la centèsima del resultat per arrodonir.',[n+.7,n+.76,n+1]]],
['Planificar una compra amb una tolerància','integrar',n=>[`La longitud necessària per a una instal·lació és ${n} ± 0,4 m. Si el material només es ven per metres sencers, quants metres cal comprar com a mínim per assegurar que n’hi hagi prou?`,n+1,'m','Parteix del màxim possible i arrodoneix cap amunt; l’enter inferior podria quedar curt.']],
]],
};
window.MIQuickSenseQuestions=Object.freeze(Object.fromEntries(Object.entries(d).map(([id,[label,skills]])=>[id,{label,skills,generate([name,anchor,make]){const n=4+Math.floor(Math.random()*9),[question,c,u,why,wrong]=make(n);
const fmt=x=>(typeof x==='number'?f(x):x)+(u?' '+u:'');
const spare=typeof c==='number'?[c+1,c+2,c+3].map(fmt):[];
const choices=[...new Set([fmt(c),...(wrong??(typeof c==='number'?[c/2,c*2,c+n]:[])).map(fmt),...spare])].slice(0,4);
for(let i=choices.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[choices[i],choices[j]]=[choices[j],choices[i]];}
return {name,anchor,question,correct:fmt(c),choices,solution:[why]};}}])));
})();

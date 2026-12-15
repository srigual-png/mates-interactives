(()=>{
const f=x=>String(Number(x.toFixed(5))).replace('.',',');
const d={
angles4t:['Mesura d’angles',[
['Passar graus i minuts a graus decimals','graus-decimals',n=>[`Expressa ${n}° 45′ en graus decimals.`,n+.75,'°','45 minuts equivalen a 45 ÷ 60 = 0,75 graus.']],
['Passar graus decimals a graus i minuts','graus-decimals',n=>[`Expressa ${f(n+.35)}° en graus i minuts.`,`${n}° 21′`,'','Multiplica la part decimal, 0,35, per 60.',[`${n}° 35′`,`${n}° 18′`,`${n}° 42′`]]],
['Sumar amb transport sexagesimal','operacions',n=>[`Suma ${n}° 46′ i ${n+3}° 28′.`,`${2*n+4}° 14′`,'','46′ + 28′ són 74′: 1° 14′. Suma el grau als graus inicials.',[`${2*n+3}° 14′`,`${2*n+4}° 24′`,`${2*n+3}° 44′`]]],
['Calcular el suplement','complementaris',n=>[`Quin és el suplement de ${6*n}°?`,180-6*n,'°','Els angles suplementaris sumen 180°.']],
['Llegir un angle en un rellotge','rellotge',n=>[`Quin és l’angle més petit entre les agulles a les ${n}:00?`,Math.min(n,12-n)*30,'°','Cada posició horària correspon a 30°. Compta les separacions pel camí més curt.',[n*15,n*30,360-Math.min(n,12-n)*30,Math.min(n,12-n)*30+15]]],
]],
radians4t:['Graus i radians',[
['Convertir graus a múltiples de π','graus-a-radians',n=>[`Converteix ${n*15}° a radians. Quin coeficient acompanya π? Arrodoneix a quatre decimals si cal.`,+((n/12).toFixed(4)),'','Divideix els graus per 180: els radians són el resultat multiplicat per π. Arrodonim el coeficient a quatre decimals si cal.']],
['Convertir múltiples de π en graus','radians-a-graus',n=>[`Quants graus són ${n}π/18 radians?`,10*n,'°','Multiplica el coeficient de π per 180.']],
['Trobar la longitud exacta d’un arc','longitud-arc',n=>[`Un arc de radi ${n} cm subtén 2,5 radians. Quina llargada té?`,2.5*n,'cm','Multiplica el radi per l’angle en radians.']],
['Deduir l’angle a partir de l’arc','longitud-arc',n=>[`Un arc fa ${3*n} cm en una circumferència de radi 6 cm. Quin angle central subtén, en radians?`,n/2,'rad','Divideix la longitud de l’arc pel radi.']],
['Relacionar un gir amb les voltes','roda',n=>[`Una roda gira ${n}π radians. Quantes voltes fa?`,n/2,'voltes','Una volta completa equival a 2π radians. Divideix l’angle per 2π.']],
]],
pitagores4t:['Triangles rectangles i Pitàgores',[
['Comprovar la condició de triangle rectangle','comprovar',n=>[`Un triangle té costats ${6*n}, ${8*n} i ${10*n+1} cm. Quin hauria de ser el costat llarg perquè fos rectangle sense canviar els altres dos?`,10*n,'cm','El quadrat del costat llarg ha de ser la suma dels quadrats dels altres dos.',[10*n+1,14*n,2*n]]],
['Deduir un catet a partir de la hipotenusa','teorema',n=>[`Un triangle rectangle té hipotenusa de ${25*n} cm i un catet de ${7*n} cm. Quant mesura l’altre catet?`,24*n,'cm','Resta els quadrats de la hipotenusa i del catet conegut, i fes-ne l’arrel.']],
['Trobar el costat a partir de la diagonal del quadrat','figures',n=>[`La diagonal d’un quadrat fa ${n}√2 cm. Quin és el seu perímetre?`,4*n,'cm','La diagonal d’un quadrat és costat × √2. Un cop trobat el costat, multiplica per quatre.']],
['Comparar una diagonal i el recorregut per les vores','figures',n=>[`En un rectangle de ${8*n} m per ${15*n} m, quants metres estalvies si segueixes la diagonal en lloc de les dues vores?`,6*n,'m','Pels dos costats són 23n metres i per la diagonal 17n, on n és el factor comú de les dimensions.']],
['Aplicar Pitàgores a un desplaçament en tres dimensions','figures',n=>[`Les dimensions d’una caixa són ${2*n}, ${6*n} i ${9*n} cm. Quina diagonal interior té?`,11*n,'cm','Aplica Pitàgores dues vegades: fes l’arrel de la suma dels tres quadrats.']],
]],
semblancaRaons4t:['Semblança i raons entre costats',[
['Trobar el factor d’ampliació','rao',n=>[`Un segment de ${2*n} cm es transforma en un de ${3*n} cm. Quina raó d’ampliació té?`,1.5,'','Divideix la mesura nova per l’original.',[2/3,3,2]]],
['Identificar el costat homòleg','homolegs',n=>[`ABC i DEF són semblants en aquest ordre. Si AB = ${n} cm, DE = ${2*n} cm i AC = ${n+4} cm, quant mesura DF?`,2*(n+4),'cm','AB correspon a DE i AC a DF. La raó és 2.']],
['Fer servir la invariant dins de cada triangle','homolegs',n=>[`En dos triangles semblants, els costats homòlegs a i b fan ${3*n} i ${5*n} cm en el primer. Si b fa ${10*n} cm en el segon, quant fa a?`,6*n,'cm','La raó a/b és 3/5 en tots dos triangles.']],
['Aplicar la raó a una diferència','rao',n=>[`En una ampliació de raó 1,5, la còpia d’un segment és ${n} cm més llarga que l’original. Quant mesura l’original?`,2*n,'cm','La diferència és 0,5 de l’original; divideix-la per 0,5.']],
['Deduir una altura amb ombres','ombres',n=>[`Una vara vertical d’1,2 m fa una ombra de 2 m. Un pal fa ${5*n} m d’ombra al mateix moment. Quina altura té?`,3*n,'m','La raó altura/ombra és 1,2/2 per a tots dos.']],
]],
trigRaons4t:['Sinus, cosinus i tangent',[
['Identificar la raó amb l’oposat i la hipotenusa','raons',n=>[`Pel que fa a un angle agut, divideixes el catet oposat de ${3*n} cm per la hipotenusa de ${5*n} cm. Quina raó calcules?`,'Sinus','','El sinus és catet oposat dividit per hipotenusa.',['Cosinus','Tangent']]],
['Escollir la raó sense la hipotenusa','triar',n=>[`Per a un angle agut coneixes el catet adjacent (${4*n} cm) i vols trobar el catet oposat. Quina raó no necessita conèixer la hipotenusa?`,'Tangent','','La tangent relaciona els dos catets.',['Sinus','Cosinus']]],
['Trobar un catet amb el cosinus','costat',n=>[`El cosinus de l’angle α és 0,8 i la hipotenusa fa ${5*n} cm. Quant mesura el catet adjacent a α?`,4*n,'cm','Cosinus = adjacent ÷ hipotenusa; multiplica per la hipotenusa.']],
['Recuperar un angle amb arctangent','angle',n=>[`El catet adjacent i l’oposat a α mesuren tots dos ${n} cm. Quin valor té l’angle agut α?`,45,'°','La tangent és 1; l’angle agut amb tangent 1 és 45°.']],
['Deduir la tangent amb sinus i cosinus','relacions',n=>[`Per a un angle agut, sin α = ${3*n}/${5*n} i cos α = ${4*n}/${5*n}. Quina és la tangent d’α?`,.75,'','Divideix el sinus pel cosinus: (3/5)/(4/5) = 3/4.']],
]],
resolTriangles4t:['Resolució de triangles rectangles',[
['Completar la suma d’angles','dades',n=>[`Un angle agut d’un triangle rectangle fa ${4*n}°. Quant fa l’altre?`,90-4*n,'°','Els dos angles aguts del triangle rectangle sumen 90°.']],
['Recuperar un angle des dels catets','dos-costats',n=>[`L’angle α d’un triangle rectangle té catet oposat de ${3*n} cm i adjacent de ${4*n} cm. Troba α arrodonit al grau.`,37,'°','Calcula arctan(3/4), aproximadament 36,87°.']],
['Trobar la hipotenusa des d’un angle i un catet','estrategia',n=>[`En un triangle rectangle, el catet oposat a l’angle de 30° mesura ${n} cm. Quina és la hipotenusa?`,2*n,'cm','sin 30° = 0,5. Divideix el catet oposat per 0,5.']],
['Detectar dades incompatibles','validacio',n=>[`En un triangle rectangle es proposa una hipotenusa de ${n} cm i un catet de ${n+2} cm. Quina afirmació és correcta?`,'Les dades són incompatibles','','La hipotenusa sempre és més llarga que cadascun dels catets.',['Cal sumar les dades','És un triangle rectangle isòsceles']]],
['Deduir la segona raó després de Pitàgores','estrategia',n=>[`Per a l’angle α, la hipotenusa fa ${13*n} cm i l’adjacent ${12*n} cm. Quina tangent té α, arrodonida a tres decimals?`,.417,'','Amb Pitàgores trobes el catet oposat proporcional a 5. La tangent és 5/12.']],
]],
mesuresIndirectes4t:['Mesures indirectes',[
['Trobar un desnivell amb l’angle d’elevació','elevacio',n=>[`A ${5*n} m en horitzontal del peu d’una torre, veus el cim amb un angle d’elevació de 45°. Quants metres hi ha entre el nivell d’observació i el cim?`,5*n,'m','La tangent de 45° és 1: el desnivell i la distància horitzontal coincideixen.']],
['Afegir l’altura dels ulls','ulls',n=>[`A ${4*n} m d’un edifici de terra pla, l’angle d’elevació és 45° des dels ulls, situats a 1,6 m del terra. Quina altura té l’edifici?`,4*n+1.6,'m','Calcula el desnivell des dels ulls i afegeix-hi els 1,6 m de l’altura dels ulls.']],
['Trobar una distància amb un angle de depressió','inaccessibles',n=>[`Des d’un mirador a ${5*n} m per damunt del mar, l’angle de depressió fins a una boia és de 30°. Quina distància horitzontal hi ha fins a la boia? Arrodoneix a dècimes.`,+(5*n*Math.sqrt(3)).toFixed(1),'m','L’angle de depressió coincideix amb l’angle d’elevació. Divideix l’altura per tan 30°.']],
['Restar distàncies amb observadors al mateix costat','dues-observacions',n=>[`Dues persones són al mateix costat d’una torre. La més propera és a ${3*n} m del peu i la més llunyana a ${7*n} m, totes tres alineades. Quants metres separen els punts d’observació?`,4*n,'m','Quan són al mateix costat, la separació és la diferència de les distàncies al peu.']],
['Sumar distàncies amb observadors en costats oposats','dues-observacions',n=>[`Dos observadors a nivell del terra estan alineats amb una torre de ${4*n} m situada entre ells. Cadascun observa el cim amb un angle de 45°. Quant els separa?`,8*n,'m','Cadascun és a una distància que coincideix amb l’altura, perquè tan 45° = 1. Suma les distàncies.']],
]],
precisioError4t:['Estimació, error i precisió',[
['Trobar una lectura sabent el sentit de l’error','error-absolut',n=>[`Una llargada de referència és de ${n*11} cm. La lectura la supera i té un error absolut de ${n} cm. Quina lectura has fet?`,12*n,'cm','Com que la sobreestima, suma l’error a la referència.']],
['Obtenir un error relatiu percentual','error-relatiu',n=>[`Una peça de referència fa ${50*n} cm i es mesura com ${47*n} cm. Quin percentatge d’error relatiu hi ha?`,6,'%','Divideix l’error absolut (3n) per la referència (50n) i multiplica per 100.']],
['Arrodonir a tres xifres significatives','xifres',n=>[`Arrodoneix ${f(n/100+.000876)} m a tres xifres significatives.`,Number((n/100+.000876).toPrecision(3)),'m','Els zeros inicials no són significatius. La quarta xifra significativa fa pujar la tercera.']],
['Decidir si una lectura compleix la tolerància','tolerancia',n=>[`Per a una llargada nominal de ${n} cm i tolerància ±0,3 cm, quin valor està dins del marge admès?`,n+.2,'cm','El rang admissible va del nominal menys 0,3 cm fins al nominal més 0,3 cm.',[n-.4,n+.4,n+.5]]],
['Estimar amb un model rectangular','estimar',n=>[`Una superfície gairebé rectangular fa uns ${n} m per 3,9 m. Si arrodoneixes 3,9 a 4 per estimar, quina àrea obtens?`,4*n,'m²','Multiplica les dimensions aproximades: llargada × 4 m.']],
]],
};
window.MIQuickSenseQuestions=Object.freeze(Object.fromEntries(Object.entries(d).map(([id,[label,skills]])=>[id,{label,skills,generate([name,anchor,make]){const n=4+Math.floor(Math.random()*9),[question,c,u,why,wrong]=make(n);
const fmt=x=>(typeof x==='number'?f(x):x)+(u?' '+u:'');
const spare=typeof c==='number'?[c+1,c+2,c+3].map(fmt):[];
const choices=[...new Set([fmt(c),...(wrong??(typeof c==='number'?[c/2,c*2,c+n]:[])).map(fmt),...spare])].slice(0,4);
for(let i=choices.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[choices[i],choices[j]]=[choices[j],choices[i]];}
return {name,anchor,question,correct:fmt(c),choices,solution:[why]};}}])));
})();

(()=>{
'use strict';
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),P=a=>a[R(0,a.length-1)],p=(a,b)=>`(${a}; ${b})`;
const Q=(question,c,a,b,why)=>({question,correct:String(c),choices:[c,a,b].map(String),solution:[why]});
const N=(q,c,w)=>Q(q,c,c+2,c+5,w);
const V=(q,a,b,w)=>Q(q,p(a,b),p(a+1,b),p(a,b-1),w);
const S=(...xs)=>()=>Q(...P(xs));
const bank={
figures4t:['Figures i raonament geomètric',[
['Aplicar la desigualtat triangular','triangles',()=>{let a=R(5,9),b=R(10,14);return Q(`Quina tercera longitud permet construir un triangle amb costats de ${a} i ${b} cm?`,a+b-1,a+b,a+b+1,`El tercer costat ha de ser menor que ${a+b} i major que ${b-a}.`)}],
['Relacionar angles entre paral·leles','paraleles',()=>{let a=R(30,75);return N(`Una secant talla dues paral·leles. Si un angle altern intern mesura ${a}°, quant mesura l’altre altern intern?`,a,'Els angles alterns interns entre dues rectes paral·leles són iguals.')}],
['Calcular la suma interior d’un polígon','poligons',()=>{let n=R(5,10),a=(n-2)*180;return N(`Quants graus sumen els angles interiors d’un polígon convex de ${n} costats?`,a,`Dividint-lo des d’un vèrtex s’obtenen ${n-2} triangles de 180°.`)}],
['Distingir angle central i inscrit','circumferencia',()=>{let n=R(25,75);return N(`Un angle central abasta un arc de ${2*n}°. Quant fa un angle inscrit que abasta el mateix arc?`,n,'L’angle inscrit mesura la meitat de l’angle central que abasta el mateix arc.') }],
['Comptar arestes d’un cos','cossos',()=>{let n=R(4,9);return N(`Quantes arestes té un prisma amb dues bases de ${n} costats?`,3*n,'Compta les arestes de les dues bases i les laterals: n + n + n.') }]
]],
vectors4t:['Vectors i representació',[
['Distingir origen i extrem','elements',S(['En un vector AB, quin punt és l’origen?','A','B','El punt mitjà','El vector AB va del punt A al punt B.'],['En un vector PQ, quin punt és l’extrem?','Q','P','El punt mitjà','El vector PQ va de P cap a Q.'])],
['Llegir un desplaçament al pla','elements',()=>{let a=R(2,7),b=R(2,7);return V(`Una fletxa avança ${a} unitats a la dreta i ${b} cap avall. Quin vector representa?`,a,-b,'Dreta és x positiva; avall és y negativa.')}],
['Reconèixer representants equipol·lents','equipollencia',()=>{let a=R(2,7),b=R(2,7),u=R(2,7);let c=p(u+a,b);return Q(`Des de l’origen, una fletxa arriba a ${p(a,b)}. Si volem representar el mateix vector des de ${p(u,0)}, quin és l’extrem?`,c,p(a,b),p(u+a,-b),'Els representants equipol·lents tenen les mateixes components, tot i tenir orígens diferents.')}],
['Identificar el vector oposat','oposat',()=>{let a=R(2,7),b=R(2,7);return V(`Quin vector és l’oposat de ${p(a,-b)}?`,-a,b,'L’oposat manté el mòdul i la direcció, però canvia el sentit: multiplica cada component per −1.')}],
['Comparar direcció, sentit i mòdul','oposat',()=>{let a=R(2,7),b=R(2,7);return Q(`Què tenen en comú els vectors ${p(a,b)} i ${p(-a,-b)}?`,'Direcció i mòdul','Sentit i mòdul','Direcció i sentit','Són oposats: la mateixa direcció i longitud, però sentits contraris.')}]
]],
components4t:['Components i mòdul d’un vector',[
['Calcular les components a partir de dos punts','components',()=>{let a=R(-4,4),b=R(-4,4),u=R(2,7),v=R(2,7);return V(`Quines són les components del vector de ${p(a,b)} a ${p(a+u,b-v)}?`,u,-v,'Fes extrem menys origen, coordenada a coordenada.')}],
['Recuperar l’extrem a partir del vector','components',()=>{let a=R(-4,4),b=R(-4,4),u=R(2,7),v=R(2,7);return V(`El vector ${p(u,-v)} s’aplica a ${p(a,b)}. Quin és l’extrem?`,a+u,b-v,'Suma les components del vector a les coordenades de l’origen.')}],
['Calcular el mòdul d’un vector oblic','modul',()=>{let [a,b,c]=P([[3,4,5],[5,12,13],[8,15,17],[7,24,25]]);return N(`Quin és el mòdul del vector ${p(a,-b)}?`,c,`Aplica Pitàgores a les components: √(${a}² + ${b}²) = ${c}.`)}],
['Comparar longituds sense arrels','modul',()=>{let a=R(2,7),b=R(2,7);return Q(`Quin vector té el mòdul més gran, u=${p(a,b)} o v=${p(a+1,b)}?`,'v','u','Tenen el mateix mòdul','Els quadrats de la segona component són iguals. Per a v, el quadrat de la primera component és més gran.')}],
['Recuperar una component positiva a partir del mòdul','modul',()=>{let [a,b,c]=P([[3,4,5],[5,12,13],[8,15,17],[7,24,25]]);return N(`El vector (${a}; y) té mòdul ${c} i y és positiva. Quin valor té y?`,b,`Aïlla y a ${a}² + y² = ${c}² i pren l’arrel positiva.`)}]
]],
operacionsVectors4t:['Operacions amb vectors',[
['Sumar dos vectors','suma',()=>{let a=R(2,8),b=R(2,8),u=R(2,8),v=R(2,8);return V(`Calcula ${p(a,b)} + ${p(u,-v)}.`,a+u,b-v,'Suma les components corresponents.') }],
['Restar dos vectors','suma',()=>{let a=R(2,8),b=R(2,8),u=R(2,8),v=R(2,8);return V(`Calcula ${p(a,b)} − ${p(u,-v)}.`,a-u,b+v,'Restar el segon vector és sumar-ne l’oposat.') }],
['Multiplicar un vector per un escalar negatiu','combinacions',()=>{let a=R(2,8),b=R(2,8),k=R(2,5);return V(`Calcula (−${k}) · ${p(a,-b)}.`,-k*a,k*b,'Multiplica cadascuna de les dues components per l’escalar negatiu.') }],
['Calcular una combinació lineal','combinacions',()=>{let a=R(2,8),b=R(2,8),u=R(2,8),v=R(2,8);return V(`Si u=${p(a,b)} i v=${p(u,v)}, quant és 2u − v?`,2*a-u,2*b-v,'Dobla cada component de u i resta-hi la component corresponent de v.') }],
['Trobar el vector que falta en una suma','suma',()=>{let a=R(2,8),b=R(2,8),u=R(2,8),v=R(2,8);return V(`Si u=${p(a,b)} i u + v=${p(a+u,b-v)}, quin és v?`,u,-v,'Resta el vector conegut del resultat de la suma.') }]
]]
};
Object.assign(bank,{
coordenadesVectors4t:['Coordenades i problemes geomètrics amb vectors',[
['Calcular la distància entre dos punts','mesures',()=>{let [a,b,c]=P([[3,4,5],[5,12,13],[8,15,17]]),x=R(-4,4),y=R(-4,4);return N(`Quina distància separa els punts ${p(x,y)} i ${p(x+a,y+b)}?`,c,`Les diferències de les coordenades són ${a} i ${b}. Aplica Pitàgores.`)}],
['Trobar el punt mitjà','mesures',()=>{let a=R(-4,4),b=R(-4,4),u=R(2,7),v=R(2,7);return V(`Quin és el punt mitjà entre ${p(a-u,b-v)} i ${p(a+u,b+v)}?`,a,b,'Fes la mitjana de les abscisses i la mitjana de les ordenades.') }],
['Comprovar l’alineació de tres punts','construccio',()=>{let a=R(2,7),b=R(2,7);return Q(`Quin punt està alineat amb (0; 0) i ${p(a,b)}?`,p(2*a,2*b),p(2*a,2*b+1),p(2*a,-2*b),'El vector cap al punt correcte és el doble de l’altre i tots dos tenen la mateixa direcció.') }],
['Completar un paral·lelogram','construccio',()=>{let a=R(2,7),b=R(2,7),u=R(2,7),v=R(2,7);return V(`A=(0; 0), B=${p(a,b)} i D=${p(-u,v)} són tres vèrtexs del paral·lelogram ABCD. Quines són les coordenades de C?`,a-u,b+v,'El desplaçament BC ha de ser igual a AD. Suma AD a B.') }],
['Trobar un simètric de centre donat','construccio',()=>{let a=R(2,7),b=R(2,7),u=R(2,7),v=R(2,7);return V(`Quin és el simètric de ${p(a+u,b-v)} respecte del centre ${p(a,b)}?`,a-u,b+v,'El centre ha de ser el punt mitjà entre les dues posicions.') }]
]],
homotecies4t:['Homotècies',[
['Relacionar signe i posició en una homotècia','rao',S(['Amb una homotècia de raó −2 i centre C, on són un punt diferent de C i la seva imatge?','En semirectes oposades amb origen C','En la mateixa semirecta d’origen C','En una recta que no passa per C','El signe negatiu situa la imatge al costat oposat del centre.'],['Amb una homotècia de raó 3 i centre C, on són un punt diferent de C i la seva imatge?','En la mateixa semirecta d’origen C','En semirectes oposades amb origen C','En una recta perpendicular al radi','Una raó positiva conserva el sentit respecte del centre.'])],
['Calcular una imatge sobre l’origen','coordenades',()=>{let a=R(2,7),b=R(2,7),k=R(2,4);return V(`Quina és la imatge de ${p(a,-b)} per una homotècia de centre (0; 0) i raó −${k}?`,-k*a,k*b,'Multiplica les dues coordenades del punt per la raó.')}],
['Calcular una imatge amb un centre desplaçat','coordenades',()=>{let a=R(2,7),b=R(2,7),d=R(2,6);return V(`Troba la imatge de ${p(a+d,b)} per una homotècia de centre ${p(a,b)} i raó 2.`,a+2*d,b,'Dobla el desplaçament des del centre, no les coordenades absolutes.')}],
['Recuperar el factor de longitud','rao',()=>{let a=R(2,9),k=R(2,5);return N(`Un segment de ${a} cm passa a ${a*k} cm en una homotècia. Quin és el valor absolut de la raó?`,k,'La raó de les longituds és el valor absolut de la raó d’homotècia.') }],
['Calcular el canvi d’àrea','arees',()=>{let k=R(2,5),a=R(3,9);return N(`Una figura té àrea ${a} cm². Quina àrea en cm² té la imatge per una homotècia de raó −${k}?`,a*k*k,'Les àrees es multipliquen pel quadrat de la raó; el signe no intervé.') }]
]],
geometriaFuncions4t:['Geometria de les funcions',[
['Relacionar pendent i creixement','rectes',()=>{let a=R(2,8),b=R(2,8),m=P([-a,a]);return Q(`La recta y = ${m}x + ${b} és creixent o decreixent?`,m<0?'Decreixent':'Creixent',m<0?'Creixent':'Decreixent','Constant','El signe del pendent indica el sentit del canvi quan x augmenta.') }],
['Identificar l’eix d’una paràbola','paraboles',()=>{let a=R(2,8),b=R(2,8);return Q(`Quin és l’eix de simetria de y = (x − ${a})² + ${b}?`,`x = ${a}`,`x = ${-a}`,`y = ${b}`,'El quadrat és simètric respecte del valor de x que fa zero x−a.') }],
['Identificar una asímptota vertical','hiperboles',()=>{let a=R(2,8),b=R(2,8);return Q(`Quina és l’asímptota vertical de y = ${b}/(x − ${a})?`,`x = ${a}`,`x = ${-a}`,'y = 0','El denominador s’anul·la quan x = a. La recta y = 0 és l’asímptota horitzontal.') }],
['Interpretar una translació vertical','translacions',()=>{let a=R(2,8);return Q(`Com s’obté y = f(x) − ${a} a partir de y = f(x)?`,`Baixant ${a} unitats`,`Pujant ${a} unitats`,`Anant ${a} unitats a la dreta`,'Restar a la sortida de f canvia només l’ordenada: cada punt baixa aquesta quantitat.') }],
['Interpretar una translació horitzontal','translacions',()=>{let a=R(2,8);return Q(`Com s’obté y = f(x − ${a}) a partir de y = f(x)?`,`Anant ${a} unitats a la dreta`,`Anant ${a} unitats a l’esquerra`,`Baixant ${a} unitats`,'El mateix argument original apareix quan x augmenta la quantitat indicada: el gràfic es mou a la dreta.') }]
]],
regions4t:['Zeros, interseccions i regions del pla',[
['Trobar el zero d’una funció','zeros',()=>{let a=R(2,6),b=R(2,9);return N(`Quin és el zero de f(x) = ${a}x − ${a*b}?`,b,'Al zero de la funció cal que f(x) = 0. Aïlla x.') }],
['Determinar una intersecció de gràfics','interseccions',()=>{let a=R(2,6),b=R(2,9);return V(`On es tallen y = ${a}x i y = ${a*b}?`,b,a*b,'Iguala les ordenades, resol l’equació per a x i substitueix per recuperar y.') }],
['Distingir quan s’inclou la frontera','fronteres',S(['Per representar y > 2x, s’inclou la recta y = 2x?','No, perquè la desigualtat és estricta','Sí, perquè la frontera és una recta','Sempre cal incloure l’origen','La igualtat no satisfà el signe >.'],['Per representar y ≤ 3x, s’inclou la recta y = 3x?','Sí, perquè la desigualtat admet igualtat','No, perquè la frontera és una recta','Només quan x és positiva','El signe ≤ inclou els punts amb igualtat.'])],
['Identificar el semiplà correcte','fronteres',()=>{let a=R(2,8),b=R(2,8),lim=a+b;return Q(`Quin punt compleix y > x + ${b} quan x = ${a}?`,p(a,lim+1),p(a,lim),p(a,lim-1),`Per a x = ${a}, cal una y estrictament superior a ${lim}.`)}],
['Comprovar un sistema d’inequacions','sistemes',()=>{let a=R(2,8),b=R(2,8);return Q(`Quin punt compleix x ≥ ${a} i y < ${b} alhora?`,p(a,b-1),p(a-1,b-1),p(a,b),'Un punt solució ha de satisfer totes dues desigualtats; la de y no admet la frontera.') }]
]]
});
Object.assign(bank,{
rectesAmpA:['Equacions de la recta',[
['Escriure una equació a partir del pendent i l’ordenada','formes',()=>{let m=R(2,8),b=R(2,8);return Q(`Quina recta té pendent ${m} i ordenada a l’origen −${b}?`,`y = ${m}x − ${b}`,`y = ${m}x + ${b}`,`y = −${m}x − ${b}`,'A y = mx + b, m és el pendent i b és l’ordenada a l’origen amb el seu signe.') }],
['Passar de la forma general a la reduïda','general',()=>{let m=R(2,8),b=R(2,8);return Q(`Quina és la forma reduïda de ${m}x − y + ${b} = 0?`,`y = ${m}x + ${b}`,`y = −${m}x + ${b}`,`y = ${m}x − ${b}`,'Aïlla y traslladant-la al segon membre: els altres dos termes són l’expressió de y.') }],
['Llegir la forma vectorial','vectorial',()=>{let a=R(2,8),b=R(2,8),u=R(2,8),v=R(2,8);return V(`En la recta (x; y) = ${p(a,b)} + t${p(u,v)}, quin punt s’obté per a t = 2?`,a+2*u,b+2*v,'Multiplica les components del vector director per 2 i suma les coordenades del punt de partida.') }],
['Construir la recta amb dos punts','construir',()=>{let m=R(2,8),b=R(2,8);return Q(`Quina equació té la recta que passa per ${p(0,b)} i ${p(2,2*m+b)}?`,`y = ${m}x + ${b}`,`y = ${m+1}x + ${b}`,`y = ${m}x + ${b+1}`,'El punt de x = 0 dona l’ordenada a l’origen. Divideix la diferència de les ordenades pel canvi d’abscissa per obtenir el pendent.') }],
['Descriure una recta vertical','formes',()=>{let a=R(2,8),b=R(2,8);return Q(`Quina equació té la recta que passa pels punts ${p(a,0)} i ${p(a,b)}?`,`x = ${a}`,`y = ${a}`,`y = ${b}x`,'Els dos punts tenen la mateixa abscissa: l’abscissa és constant.') }]
]],
elementsRectaAmpB:['Elements d’una recta',[
['Calcular el pendent de dos punts','pendent',()=>{let a=R(2,8),b=R(2,8),m=R(2,8);return N(`Quin pendent té la recta que passa per ${p(a,b)} i ${p(a+2,b+2*m)}?`,m,'Divideix el canvi d’ordenada pel canvi d’abscissa: Δy/Δx.') }],
['Deduir un vector director de la forma general','director',()=>{let a=R(2,8),b=R(2,8);return Q(`Quin vector és director de la recta ${a}x + ${b}y − 1 = 0?`,p(b,-a),p(a,b),p(a,b+1),'El vector normal és (a; b); (b; −a) és perpendicular al normal i, per tant, és director de la recta.') }],
['Localitzar el tall amb les abscisses','talls',()=>{let a=R(2,7),n=R(2,9);return V(`On talla l’eix x la recta y = ${a}x − ${a*n}?`,n,0,'Els punts de l’eix x tenen y = 0. Resol l’equació amb aquesta condició.') }],
['Reconèixer el pendent d’una perpendicular','relacions',()=>{let a=R(2,8);return Q(`Una recta té pendent ${a}. Quin pendent té una recta perpendicular?`,`−1/${a}`,`1/${a}`,`${a}`,'Dos pendents finits de rectes perpendiculars tenen producte −1.') }],
['Verificar si un punt pertany a la recta','talls',()=>{let a=R(2,8),b=R(2,8),x=R(2,5);return Q(`Quin punt pertany a la recta y = ${a}x + ${b}?`,p(x,a*x+b),p(x,a*x+b+2),p(x,a*x-b),'Substitueix l’abscissa a l’equació i comprova que el resultat és l’ordenada.') }]
]],
posicioRectesAmpC:['Posició relativa de rectes',[
['Reconèixer rectes paral·leles diferents','classificacio',()=>{let m=R(2,7),b=R(2,9);return Q(`Quina posició tenen y = ${m}x + ${b} i y = ${m}x − ${b}?`,'Paral·leles diferents','Coincidents','Secants','Tenen el mateix pendent, però ordenades a l’origen diferents.') }],
['Reconèixer rectes coincidents','coincidents',()=>{let a=R(2,8),b=R(2,8),k=R(2,4);return Q(`Les equacions ${a}x − y + ${b} = 0 i ${a*k}x − ${k}y + ${b*k} = 0 descriuen quina posició?`,'Coincidents','Paral·leles diferents','Perpendiculars','La segona equació s’obté multiplicant tota la primera per un mateix nombre no nul.') }],
['Reconèixer rectes perpendiculars','perpendiculars',()=>{let m=R(2,8);return Q(`Quina posició tenen y = ${m}x + 2 i y = (−1/${m})x − 3?`,'Perpendiculars','Paral·leles diferents','Coincidents','El producte dels pendents és −1.') }],
['Calcular un punt d’intersecció','interseccions',()=>{let m=R(2,8),x=R(2,8),b=R(2,5);return V(`Quin és el punt d’intersecció de y = ${m}x + ${b} i x = ${x}?`,x,m*x+b,'La segona recta fixa l’abscissa. Substitueix aquest valor a la primera equació per obtenir y.') }],
['Triar un paràmetre per obtenir paral·lelisme','parametres',()=>{let m=R(2,8),b=R(2,8);return N(`Quin valor de k fa que y = kx − ${b} i y = ${m}x + ${b} siguin paral·leles?`,m,'Dos pendents iguals donen paral·lelisme; en aquest cas les ordenades a l’origen són diferents.') }]
]]
});
window.MIQuickSenseQuestions=Object.freeze(Object.fromEntries(Object.entries(bank).map(([id,[label,skills]])=>[id,{label,skills,generate([name,anchor,make]){const q=make();for(let i=q.choices.length-1;i>0;i--){let j=R(0,i);[q.choices[i],q.choices[j]]=[q.choices[j],q.choices[i]];}return {...q,name,anchor};}}])));
})();

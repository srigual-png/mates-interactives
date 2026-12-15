(()=>{
'use strict';
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1)), P=a=>a[R(0,a.length-1)], pt=(a,b)=>`(${a}; ${b})`;
const Q=(question,c,a,b,why)=>({question,correct:String(c),choices:[c,a,b].map(String),solution:[why]});
const N=(q,c,w)=>Q(q,c,c+2,c+5,w);
const V=(q,a,b,w)=>Q(q,pt(a,b),pt(a+1,b),pt(a,b-1),w);
const S=(...xs)=>()=>Q(...P(xs));
const bank={
translacions:['Translacions',[
['Aplicar una translació','regles',()=>{let x=R(-6,6),y=R(-6,6),u=R(2,7),v=R(2,7);return V(`Trasllada ${pt(x,y)} pel vector ${pt(u,-v)}. Quin és el punt imatge?`,x+u,y-v,`Suma ${u} a la primera coordenada i resta ${v} a la segona.`)}],
['Trobar el vector','arr',()=>{let x=R(-6,6),y=R(-6,6),u=R(2,7),v=R(2,7);return V(`Una translació envia ${pt(x,y)} a ${pt(x-u,y+v)}. Quin és el vector?`,-u,v,'Resta les coordenades del punt inicial de les del punt imatge.')}],
['Invertir una translació','exemple',()=>{let x=R(-6,6),y=R(-6,6),u=R(2,7),v=R(2,7);return V(`El punt imatge és ${pt(x,y)} i el vector de translació és ${pt(-u,v)}. Quin era el punt inicial?`,x+u,y-v,'Resta el vector al punt imatge per desfer la translació.')}],
['Comprovar una correspondència','reconeixer',()=>{let a=R(2,8),b=R(2,8);return Q(`Un vector de translació porta l’origen al punt ${pt(a,-b)}. Quina imatge del punt (1; 2) és compatible amb la mateixa translació?`,pt(a+1,2-b),pt(a-1,2-b),pt(a+1,2+b),'En una translació, tots els punts reben exactament el mateix vector.')}],
['Reconèixer invariants','idea-clau',S(['Un triangle traslladat té un costat que abans feia 8 cm. Quant fa ara?','8 cm','Depèn del vector','Depèn del punt inicial','Una translació no canvia les longituds.'],['En traslladar un polígon sense girar-lo, què passa amb l’orientació dels seus costats?','Es conserva','S’inverteix','Gira 90°','La translació desplaça tots els punts igual i conserva l’orientació.'])]
]],
girs:['Girs',[
['Aplicar un gir de 90°','regles',()=>{let a=R(2,8),b=R(2,8);return V(`Quina és la imatge de ${pt(a,b)} després d’un gir de 90° antihorari al voltant de l’origen?`,-b,a,'El gir transforma (x; y) en (−y; x).')}],
['Identificar el sentit','arr',()=>{let n=R(2,9);return Q(`Amb centre a l’origen, quin gir porta ${pt(n,0)} a ${pt(0,-n)}?`,'90° horari','90° antihorari','180°','Des del semieix positiu de les x fins al negatiu de les y hi ha un quart de volta en sentit horari.')}],
['Girar sobre un centre desplaçat','centre',()=>{let a=R(2,7),b=R(2,8),d=R(2,6);return V(`Fes un gir de 180° al voltant de ${pt(a,b)} del punt ${pt(a+d,b)}.`,a-d,b,`El punt acaba a l’altre costat del centre, a una distància de ${d} unitats.`)}],
['Compondre angles de gir','exemple',()=>{let a=P([90,180]),b=P([90,180]),c=(a+b)%360;return Q(`Dos girs antihoraris amb el mateix centre són de ${a}° i ${b}°. Quants graus, entre 0 i 359, fa el gir equivalent?`,c,(c+90)%360,(c+180)%360,'Suma els angles i, si completes una volta, resta 360°.')}],
['Identificar el punt fix','idea-clau',()=>{let a=R(2,8),b=R(2,8),ang=P([90,120,180]);return V(`Un gir de ${ang}° té centre ${pt(a,b)}. Quin punt es manté fix?`,a,b,'En un gir no nul, només el centre queda fix.')}]
]],
simetriaAxial:['Simetria axial',[
['Reflectir sobre l’eix d’ordenades','regles',()=>{let a=R(2,8),b=R(2,8);return V(`Reflecteix ${pt(a,b)} respecte de l’eix y.`,-a,b,'Respecte de l’eix y només canvia el signe de l’abscissa.')}],
['Reflectir sobre una recta horitzontal','regles',()=>{let a=R(2,8),b=R(2,8),d=R(2,6);return V(`Reflecteix ${pt(a,b+d)} respecte de y = ${b}.`,a,b-d,`El punt manté l’abscissa i passa a ${d} unitats per sota de l’eix.`)}],
['Deduir l’eix de dos punts','eix',()=>{let k=R(3,8),d=R(2,5),y=R(2,8);return Q(`Els punts ${pt(k-d,y)} i ${pt(k+d,y)} són simètrics. Quin n’és l’eix?`,`x = ${k}`,`y = ${y}`,`x = ${k+d}`,'L’eix és la mediatriu del segment: és vertical i passa pel punt mig.')}],
['Reconèixer punts fixos','idea-clau',()=>{let k=R(2,8),a=R(2,7);return Q(`Quin punt queda fix en la simetria d’eix y = ${k}?`,pt(a,k),pt(a,k+1),pt(a,k-1),'Només queden fixos els punts de l’eix.')}],
['Entendre l’orientació en el mirall','exemple',S(['Els vèrtexs A, B i C d’un triangle se segueixen en sentit horari. Quin sentit segueixen les seves imatges per simetria axial?','Antihorari','Horari','Depèn de la longitud dels costats','Una reflexió inverteix l’orientació.'],['Els vèrtexs P, Q i R d’un triangle se segueixen en sentit antihorari. Quin sentit segueixen després d’una reflexió?','Horari','Antihorari','Depèn de l’eix','Una reflexió inverteix l’orientació.'])]
]],
simetriaCentral:['Simetria central i composicions',[
['Trobar el centre de simetria','regles',()=>{let a=R(2,8),b=R(2,8),u=R(2,6),v=R(2,6);return V(`Quin és el centre de simetria entre els punts ${pt(a-u,b-v)} i ${pt(a+u,b+v)}?`,a,b,'El centre és el punt mig del segment entre els dos punts.')}],
['Reflectir en un centre desplaçat','exemple',()=>{let a=R(2,8),b=R(2,8),u=R(2,6),v=R(2,6);return V(`Quina és la imatge de ${pt(a+u,b-v)} per simetria central de centre ${pt(a,b)}?`,a-u,b+v,'Des del centre, inverteix els dos desplaçaments: (u; −v) passa a (−u; v).')}],
['Compondre simetries de centres diferents','arr',()=>{let d=R(2,8);return Q(`Aplica primer la simetria central de centre (0; 0) i després la de centre (${d}; 0). Quina transformació global obtens?`,`Translació ${pt(2*d,0)}`,`Translació ${pt(-2*d,0)}`,`Gir de 180° amb centre (${d}; 0)`,'Cada simetria canvia el signe del desplaçament respecte del seu centre. Per a x, primer fem −x i després 2d − (−x) = x + 2d.')}],
['Reconèixer una composició que s’anul·la','idea-clau',()=>{let a=R(2,8),b=R(2,8);return Q(`Aplica dues vegades la simetria central de centre ${pt(a,b)}. Quina transformació equival a la composició?`,'La identitat','Una translació no nul·la','Un únic gir de 180°','Dues mitges voltes al mateix centre fan una volta completa.')}],
['Distingir simetria central d’axial','distingir',S(['Què queda fix en una simetria central?','Només el centre','Tota una recta','Tots els punts d’una circumferència','En una simetria central, tots els punts diferents del centre passen a l’altre costat.'],['Quin moviment és equivalent a la simetria central?','Un gir de 180°','Un gir de 90°','Una reflexió respecte d’una recta','La simetria central és una mitja volta al voltant del centre.'])]
]]
};
Object.assign(bank,{
mosaics:['Mosaics i recobriments',[
['Calcular la suma al vèrtex','regles',()=>{let [a,b,c]=P([[60,90,120],[90,90,90],[60,60,120],[90,120,120]]);return N(`Tres peces aporten al mateix vèrtex angles de ${a}°, ${b}° i ${c}°. Quants graus queden fins a completar una volta?`,360-a-b-c,`Resta la suma de les peces de 360°: falten ${360-a-b-c}°.`)}],
['Reconèixer recobriments regulars','idea-clau',S(['Quin dels següents polígons regulars pot recobrir el pla tot sol, costat amb costat?','Triangle equilàter','Pentàgon regular','Octàgon regular','Sis angles de 60° d’un triangle equilàter completen 360°.'],['Quin dels següents polígons regulars permet un recobriment regular tot sol?','Hexàgon regular','Heptàgon regular','Decàgon regular','Tres angles de 120° d’un hexàgon regular completen 360°.'])],
['Comptar peces iguals al vèrtex','exemple',()=>{let [p,a]=P([['quadrats',90],['triangles equilàters',60],['hexàgons regulars',120]]);return N(`En un recobriment regular amb ${p}, cada peça aporta ${a}° a un vèrtex interior. Quantes peces hi coincideixen?`,360/a,`Divideix la volta completa per l’angle interior: 360 ÷ ${a} = ${360/a}.`)}],
['Justificar per què no encaixa una peça','justificar',()=>{let [p,a]=P([['pentàgons',108],['octàgons',135],['decàgons',144]]);return Q(`Cada angle interior dels ${p} regulars fa ${a}°. Per què no recobreixen el pla tots sols, costat amb costat?`,'360° no és múltiple de l’angle','Els seus costats tenen longituds diferents','Perquè l’angle és menor que 180°',`Amb un nombre enter de peces iguals no pots obtenir exactament 360° a cada vèrtex.`)}],
['Completar una combinació de peces','justificar',()=>{let [a,b,p,c]=P([[90,135,'octàgon regular',135],[60,60,'hexàgon regular',120],[60,120,'hexàgon regular',120]]),rest=360-a-b-c;return Q(`Al voltant d’un vèrtex hi ha angles de ${a}°, ${b}° i ${c}°. Quina afirmació és certa?`,rest===0?'Completen els 360°':`Falta un angle de ${rest}°`,rest===0?'Falta un angle de 30°':'Completen els 360°','Superen els 360°',`Els angles sumen ${a+b+c}°; el criteri local exigeix exactament 360°.`)}]
]],
transformacionsCoord:['Transformacions i coordenades',[
['Classificar la regla analítica','regles',S(['Quin moviment correspon a (x; y) ↦ (−x; y)?','Simetria respecte de l’eix y','Simetria respecte de l’eix x','Gir de 180°','Canvia el signe de x i conserva y; és el reflex lateral respecte de l’eix y.'],['Quin moviment correspon a (x; y) ↦ (−x; −y)?','Gir de 180° al voltant de l’origen','Simetria respecte de l’eix x','Translació','Canvien els dos signes: és una mitja volta al voltant de l’origen.'])],
['Trobar la preimatge d’una regla','estrategia',()=>{let a=R(2,8),b=R(2,8),v=R(2,6);return V(`La regla és (x; y) ↦ (y + ${v}; x). Si la imatge és ${pt(a+v,b)}, quina n’és la preimatge?`,b,a,`La x original és la segona coordenada de la imatge. Per recuperar y, resta ${v} a la primera.`)}],
['Aplicar una composició ordenada','arr',()=>{let a=R(2,8),b=R(2,8),u=R(2,6);return V(`A ${pt(a,b)} aplica primer la translació ${pt(u,0)} i després la simetria respecte de l’eix y. On arriba?`,-a-u,b,'Primer suma el vector: (x+u; y). Després canvia el signe de l’abscissa.') }],
['Distingir quan importa l’ordre','exemple',()=>{let a=R(2,8);return Q(`Considera una translació ${pt(a,0)} i la reflexió sobre l’eix y. Si n’inverteixes l’ordre, obtens el mateix moviment?`,'No, perquè es canvia el signe del desplaçament horitzontal en un ordre i no en l’altre','Sí, perquè tots dos conserven longituds','Sí, perquè una translació i una reflexió sempre commuten','Reflectir després de traslladar dona −x−a; traslladar després de reflectir dona −x+a.') }],
['Verificar una regla amb una correspondència','estrategia',()=>{let a=R(2,8),b=R(2,8);if(a===b)b++;return Q(`Quina regla envia ${pt(a,b)} a ${pt(a,b)} i ${pt(a,-b)} a ${pt(a,-b)}?`,'(x; y) ↦ (x; y)','(x; y) ↦ (y; x)','(x; y) ↦ (x; −y)','La identitat deixa cada punt al seu lloc; les altres dues regles no passen la comprovació.') }]
]],
geoAlgebra:['Geometria i àlgebra',[
['Expressar un perímetre','expressio',()=>{let a=R(2,8);return Q(`Un rectangle té costats x i x + ${a}. Quina expressió és el seu perímetre?`,`4x + ${2*a}`,`2x + ${2*a}`,`4x + ${a}`,`El perímetre és 2x + 2(x + ${a}).`) }],
['Desenvolupar una àrea rectangular','regles',()=>{let a=R(2,8);return Q(`Un rectangle té costats x i x + ${a}. Quina expressió és la seva àrea?`,`x² + ${a}x`,`x² + ${a}`,`${a}x² + x`,`Distribueix x sobre els dos termes de x + ${a}.`) }],
['Identificar el terme mixt d’un quadrat','exemple',()=>{let a=R(2,8);return N(`Un quadrat té costat x + ${a}. Quin coeficient té el terme en x quan desenvolupes l’àrea?`,2*a,`Hi ha dos rectangles de x per ${a}; el terme mixt és ${2*a}x.`)}],
['Factoritzar una diferència de quadrats','regles',()=>{let a=R(2,8);return Q(`Quina factorització correspon a x² − ${a*a}?`,`(x − ${a})(x + ${a})`,`(x − ${a})(x − ${a})`,`x(x − ${a})`,'La diferència de quadrats és el producte de la diferència per la suma.') }],
['Distingir àrea i perímetre','distingir',S(['Si dobles els dos costats d’un rectangle, per quant es multiplica la seva àrea?','4','2','8','Àrea = llargada × amplada. Cada factor es dobla, de manera que l’àrea es multiplica per 4.'],['Si triples els dos costats d’un rectangle, per quant es multiplica el seu perímetre?','3','6','9','El perímetre suma longituds, i totes es multipliquen per 3.'])]
]],
visualitzacio:['Visualització i modelització',[
['Modelitzar un patró triangular','regles',()=>{let n=R(5,12);return N(`Una figura de punts té ${n} files: 1 punt a la primera, 2 a la segona, i així fins a ${n}. Quants punts té?`,n*(n+1)/2,`Emparella la figura amb una còpia per formar un rectangle de ${n} × ${n+1}. Pren-ne la meitat.`)}],
['Relacionar nombres quadrats amb un patró','visual',()=>{let n=R(5,12);return N(`Una figura quadrada de ${n} × ${n} punts creix un nivell i passa a (${n} + 1) × (${n} + 1). Quants punts nous hi entren?`,2*n+1,`La diferència entre els dos quadrats és 2 × ${n} + 1.`)}],
['Localitzar una intersecció','arr',()=>{let a=R(2,8),b=R(2,8);return V(`Quin és el punt d’intersecció de les rectes y = x + ${a} i y = ${a+b}?`,b,a+b,`Iguala les expressions de y: x + ${a} = ${a+b}. Resulta x = ${b}.`)}],
['Reconèixer el vèrtex d’una paràbola','modelitzar',()=>{let a=R(2,8),b=R(2,8);return V(`Quin és el vèrtex de la paràbola y = (x − ${a})² + ${b}?`,a,b,`El quadrat és mínim, igual a zero, quan x = ${a}. Llavors y = ${b}.`)}],
['Interpretar una relació inversa','exemple',()=>{let a=R(2,7),b=R(2,8);return N(`En una hipèrbola y = ${a*b}/x, quin valor té y quan x = ${a}?`,b,`El producte x·y es manté igual a ${a*b}. Divideix-lo per ${a}.`)}]
]]
});
window.MIQuickSenseQuestions=Object.freeze(Object.fromEntries(Object.entries(bank).map(([id,[label,skills]])=>[id,{label,skills,generate([name,anchor,make]){const q=make();for(let i=q.choices.length-1;i>0;i--){let j=R(0,i);[q.choices[i],q.choices[j]]=[q.choices[j],q.choices[i]];}return {...q,name,anchor};}}])));
})();

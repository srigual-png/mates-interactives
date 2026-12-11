/* Pitàgores i mesures indirectes de 3r ESO: 7 famílies / 21 casos. */
(function(root){
  'use strict';
  const id='pitagores',key='mi.3eso.mesura.pitagores.domini.v1';
  const r=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  const triples=[[3,4,5],[5,12,13],[8,15,17],[7,24,25],[20,21,29]];
  const trip=(scaled=false)=>{const a=triples[r(0,triples.length-1)],k=scaled?r(1,3):1;return a.map(v=>v*k);};
  const f=n=>String(Number(n.toFixed(5))).replace('.',',');
  const norm=s=>String(s).trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[−–]/g,'-').replace(/\s+/g,'');
  const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=r(0,i);[a[i],a[j]]=[a[j],a[i]];}return a;};
  function ex(question,correct,others,guide,solution,hint,coverageOpenCheck=x=>norm(x)===norm(correct)){
    const wrong=[...new Set(others)].filter(s=>!coverageOpenCheck(s));if(wrong.length<3||!coverageOpenCheck(correct))throw Error(question);
    return {question,correct,options:mix([correct,...wrong.slice(0,3)]),guide:[guide],solution:[solution],openHint:hint,coverageOpenCheck};
  }
  function num(q,n,unit,values,g,s){
    const c=f(n),v=Number(c.replace(',','.')),step=v>=1?1:.05;
    return ex(q,c,[...values,v+step,v-step,v+2*step,v*10].map(f),g,s,'Dona el valor en '+unit+'; pots escriure’n només el nombre.',x=>{
      let z=norm(x);if(z.endsWith(norm(unit)))z=z.slice(0,-norm(unit).length);
      return /^-?\d+(?:[.,]\d+)?$/.test(z)&&Number(z.replace(',','.'))===v;
    });
  }
  function letter(q,c,g,s){return ex(q,c,['A','B','C','D'],g,s,'Escriu A, B, C o D.');}
  const task=(name,level,anchor,rows)=>({id:name,family:name,level,cases:rows.map(([variant,type,make])=>({id:variant,make:()=>({...make(),type,topicId:id,course:'3r',familyAnchor:anchor,allowOpen:true})}))});
  const tasks=[
    task('identificar-hipotenusa-i-catets',1,'teorema',[
      ['angle-recte',1,()=>letter('En un triangle ABC l’angle recte és a B. Quin costat és la hipotenusa? A: AB; B: BC; C: AC; D: tots tres costats.','C','La hipotenusa és el costat oposat a l’angle recte.', 'B no és cap extrem de la hipotenusa: el costat és AC.')],
      ['model-rampa',5,()=>letter('Una rampa recta uneix el terra amb una plataforma. Quin segment és la hipotenusa del triangle format amb el desnivell i l’avanç horitzontal? A: la rampa; B: l’altura; C: l’avanç horitzontal; D: cap d’aquests.','A','Busca el costat inclinat oposat a l’angle entre el terra i la vertical.','La rampa uneix els extrems dels dos catets.')],
      ['costat-mes-llarg',1,()=>letter('En un triangle rectangle els costats fan 8, 15 i 17 cm. Quina mesura és necessàriament la hipotenusa? A: 8 cm; B: 15 cm; C: 23 cm; D: 17 cm.','D','La hipotenusa és el costat més llarg del triangle rectangle.','17 cm supera tots dos catets.')]
    ]),
    task('calcular-hipotenusa',1,'hipotenusa',[
      ['catets-coneguts',1,()=>{const [a,b,c]=trip(true);return num(`Calcula la hipotenusa d’un triangle rectangle amb catets de ${a} i ${b} cm.`,c,'cm',[a+b,b-a,a*a+b*b],'Suma els quadrats i fes l’arrel.',`La hipotenusa és √(${a*a} + ${b*b}) = ${c} cm.`);}],
      ['catet-expressat-en-decimetres',3,()=>{const [a,b,c]=trip();return num(`Un rectangle fa ${a} dm d’amplada i ${10*b} cm de llargada. Quina diagonal té en dm?`,c,'dm',[a+b,a*a+b*b,c*10],'Expressa les dues longituds en la mateixa unitat abans de calcular la diagonal.',`${10*b} cm = ${b} dm, així que la diagonal és √(${a*a} + ${b*b}) = ${c} dm.`);}],
      ['hipotenusa-no-entera',5,()=>{const a=r(2,7),b=a+1,c=Math.sqrt(a*a+b*b);return num(`Un triangle rectangle té catets ${a} i ${b} m. Quant mesura la hipotenusa, arrodonida a les centèsimes?`,Number(c.toFixed(2)),'m',[a+b,b-a,Number(c.toFixed(1))],'Fes l’arrel de la suma dels quadrats i arrodoneix només al final.',`√(${a*a} + ${b*b}) ≈ ${f(Number(c.toFixed(2)))} m.`);}]
    ]),
    task('recuperar-catets',1,'catet',[
      ['hipotenusa-i-catets',2,()=>{const [a,b,c]=trip();return num(`La hipotenusa d’un triangle rectangle mesura ${c} cm i un catet mesura ${a} cm. Quant mesura l’altre catet?`,b,'cm',[c-a,c+a,c*c-a*a],'Resta el quadrat del catet conegut del de la hipotenusa i fes l’arrel.',`√(${c*c} − ${a*a}) = ${b} cm.`);}],
      ['amplada-desconeguda',4,()=>{const [a,b,c]=trip(true);return num(`Un rectangle té diagonal ${c} cm i llargada ${b} cm. Quant mesura l’amplada?`,a,'cm',[b,c-b,c+b],'La diagonal és la hipotenusa. L’amplada és un catet.',`√(${c*c} − ${b*b}) = ${a} cm.`);}],
      ['comparar-amb-limit',2,()=>{const [a,b,c]=trip();return num(`Una escala de ${c} m arriba a una altura de ${b} m. A quina distància de la paret hi ha el peu de l’escala?`,a,'m',[c-b,c+b,b],'L’altura i la distància són els catets.',`√(${c*c} − ${b*b}) = ${a} m.`);}]
    ]),
    task('determinar-si-es-rectangle',1,'teorema',[
      ['triple-compleix',3,()=>letter('Els costats fan 6, 8 i 10 cm. Quina igualtat confirma que el triangle és rectangle? A: 6 + 8 = 10; B: 6² + 8² = 10²; C: 6² + 10² = 8²; D: 6 · 8 = 10².','B','Situa el costat més gran on correspon la hipotenusa.', '36 + 64 = 100.')],
      ['no-compleix',3,()=>letter('Els costats fan 6, 8 i 11 cm. Quina prova mostra que no és rectangle? A: 6² + 8² = 11²; B: 6 + 8 és superior a 11; C: 6² + 8² és diferent d’11²; D: 11 és el costat més llarg.','C','Compara la suma de quadrats dels dos costats petits amb el quadrat del gran.', '36 + 64 = 100, que no és 121.')],
      ['escala-conserva-rectitud',3,()=>{const [a,b,c]=trip(),k=r(2,4);return num(`Els catets d’un triangle rectangle de costats ${a}, ${b} i ${c} cm es multipliquen tots dos per ${k}. Quina serà la nova hipotenusa?`,c*k,'cm',[c+k,c*k*k,a*k+b*k],'Si s’escala tot el triangle, també s’escala la hipotenusa amb el mateix factor.',`${c} · ${k} = ${c*k} cm.`);}]
    ]),
    task('modelar-mesures-indirectes',2,'aplicacions',[
      ['rampa-amb-perllongament',5,()=>{const [a,b,c]=trip(),d=r(2,4);return num(`Una rampa avança ${b} m horitzontalment i puja ${a} m. Després hi ha un tram horitzontal recte de ${d} m. Quina longitud total té el recorregut?`,c+d,'m',[a+b+d,c+d*d,c],'Calcula el tram inclinat i suma només després el tram horitzontal.',`Rampa: √(${a*a} + ${b*b}) = ${c} m. Recorregut: ${c} + ${d} = ${c+d} m.`);}],
      ['cable-amb-alcada-auxiliar',6,()=>{const [a,b,c]=trip(),d=r(2,4);return num(`El punt alt d’un cable és a ${a+d} m d’altura i el seu ancoratge és a ${d} m d’altura. La separació horitzontal és ${b} m. Quina llargada té el cable tens?`,c,'m',[a+b+d,c+d,a+b],'La diferència d’altures és el catet vertical, no l’altura de l’extrem superior.',`Desnivell: ${a+d} − ${d} = ${a} m. Cable: √(${a*a} + ${b*b}) = ${c} m.`);}],
      ['verificar-discorregut',4,()=>{const [a,b,c]=trip();return num(`Una barra de ${c} m ha de cabre en diagonal en un rectangle que fa ${b} m de llarg. Quina és l’amplada mínima del rectangle, en m?`,a,'m',[c-b,c+b,b],'A l’amplada mínima la diagonal coincideix amb la llargada de la barra.',`Amplada mínima: √(${c*c} − ${b*b}) = ${a} m.`);}]
    ]),
    task('diagonals-en-lespai',2,'espai',[
      ['diagonal-espacial',7,()=>{const k=r(2,5);return num(`Una capsa rectangular té dimensions ${k}, ${2*k} i ${2*k} dm. Quina distància recta hi ha entre els dos vèrtexs oposats de la capsa?`,3*k,'dm',[5*k,2*k,9*k*k],'Aplica Pitàgores primer en una cara i després amb l’altra aresta.',`√(${k*k} + ${4*k*k} + ${4*k*k}) = ${3*k} dm.`);}],
      ['aresta-a-partir-de-diagonal',7,()=>{const k=r(2,5);return num(`La diagonal espacial d’una capsa és de ${3*k} dm. Dues arestes perpendiculars fan ${2*k} dm cadascuna. Quina mesura té la tercera aresta?`,k,'dm',[2*k,3*k,5*k],'Resta de d² els quadrats de les dues arestes conegudes.',`√(${9*k*k} − ${4*k*k} − ${4*k*k}) = ${k} dm.`);}],
      ['classe-de-diagonal',7,()=>{const k=r(2,4);return letter(`Una capsa té una cara rectangular de ${3*k} × ${4*k} cm, i la seva profunditat és positiva. Quina diagonal és més llarga? A: la de la cara; B: la de la capsa; C: sempre iguals; D: la meitat de la de la cara.`,'B','La diagonal de la cara i la profunditat són catets d’un triangle nou.',`En afegir la profunditat al quadrat, la diagonal espacial és més llarga que ${5*k} cm.`);}]
    ]),
    task('validar-solucions-i-limitacions',2,'aplicacions',[
      ['rampa-impossible',5,()=>letter('Algú afirma que la rampa mesura 4 m però el seu avanç horitzontal és de 5 m. Què falla? A: la hipotenusa no pot ser més curta que un catet; B: l’avanç és sempre vertical; C: una rampa no forma mai un triangle rectangle; D: no es pot deduir res.','A','Compara la llargada de la hipotenusa amb cadascun dels catets.','Una rampa recta ha de ser com a mínim tan llarga com el seu avanç horitzontal.')],
      ['unitat-revisada',4,()=>letter('Per calcular una diagonal s’ha pres un costat de 2 m i l’altre de 150 cm, però s’han elevat 2 i 150 al quadrat sense convertir. Quina correcció cal? A: sumar les mides abans d’elevar; B: treure una arrel abans de convertir; C: expressar tots dos costats en la mateixa unitat abans d’elevar; D: no cal cap canvi.','C','Una suma de quadrats només té sentit si les longituds s’expressen en la mateixa unitat.','Amb metres, cal elevar 2 i 1,5, no 2 i 150.')],
      ['triar-resta',2,()=>letter('Per trobar un catet d’un triangle rectangle coneixes una hipotenusa de 13 cm i l’altre catet de 5 cm. Quin plantejament és correcte? A: √(13² + 5²); B: 13 − 5; C: 13² + 5²; D: √(13² − 5²).','D','El quadrat del catet desconegut és el que resta del quadrat de la hipotenusa.', 'Cal restar els quadrats i després fer l’arrel.')]
    ])
  ];
  root.MIMesuraMasteryPitagores3ESO=Object.freeze({tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),restart(){root.MIPracticeMastery.clear(key);return this.create();}});
})(window);

(function(root){
  'use strict';
  const topicId='figures4t',key='mi.4eso.espacial.figures4t.domini.v1';
  const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  const norm=s=>String(s).trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/°/g,'').replace(/\s+/g,'');
  function qa(question,correct,wrong,guide,explain,alts=[]){
    const val=String(correct),options=[val,...wrong.map(String)];
    for(let i=options.length-1;i>0;i--){const j=R(0,i);[options[i],options[j]]=[options[j],options[i]];}
    return {question,correct:val,options,guide:[guide],solution:[explain],allowOpen:true,openHint:'Escriu el resultat en la forma demanada.',
      coverageOpenCheck:s=>[val,...alts].some(a=>norm(a)===norm(s))};
  }
  const n=(q,v,g,s,delta=1)=>qa(q,v,[v-delta,v+delta,v+2*delta],g,s);
  const family=(id,level,familyAnchor,entries)=>({id,family:id,level,cases:entries.map(([key,make])=>({id:key,make:()=>({...make(),type:id,topicId,course:'4t',familyAnchor:({'arestes-prisma':'cossos','reconstruir-prisma':'cossos','euler-invers':'cossos'})[key]||familyAnchor})}))});
  const tasks=[
    family('angles-de-triangles',1,'triangles',[
      ['angle-que-falta',()=>{const a=R(31,53),b=R(51,72),x=180-a-b;return n(`Dos angles d’un triangle fan ${a}° i ${b}°. Quant fa el tercer, en graus?`,x,'Els tres angles interiors sumen 180°.',`180° − ${a}° − ${b}° = ${x}°.`,3);}],
      ['base-isosceles',()=>{const x=R(51,68),a=180-2*x;return n(`En un triangle isòsceles, l’angle comprès entre els costats iguals fa ${a}°. Quant fa cadascun dels angles de la base, en graus?`,x,'Els dos angles de la base són iguals.',`(180° − ${a}°) ÷ 2 = ${x}°.`,3);}],
      ['angle-exterior',()=>{const a=R(29,48),b=R(51,64),x=a+b;return n(`En allargar un costat d’un triangle, es forma un angle exterior. Els dos angles interiors no adjacents a aquest exterior fan ${a}° i ${b}°. Quant fa l’exterior, en graus?`,x,'L’exterior és suplementari de l’interior adjacent.',`180° − (180° − ${a}° − ${b}°) = ${x}°.`,3);}]
    ]),
    family('figures-regulars-i-cossos',1,'poligons',[
      ['costats-des-delexterior',()=>{const x=[5,6,8,9,10,12][R(0,5)],a=360/x;return n(`Un polígon regular té un angle exterior de ${a}°. Quants costats té?`,x,'Els exteriors sumen 360°.',`360° ÷ ${a}° = ${x} costats.`);}],
      ['diagonals-i-triangles',()=>{const k=R(5,9),x=(k-2)*180;return n(`Dividim un polígon convex de ${k} costats traçant totes les diagonals des d’un vèrtex. Quants graus sumen els angles interiors del polígon?`,x,'La triangulació té dos triangles menys que costats.',`Hi ha ${k-2} triangles, per tant el total és ${x}°.`,180);}],
      ['arestes-prisma',()=>{const k=R(4,8),x=3*k;return n(`Un prisma té dues bases de ${k} costats cadascuna. Quantes arestes té en total?`,x,'Compta les arestes de les dues bases i les laterals.',`${k} + ${k} + ${k} = ${x}.`);}]
    ]),
    family('encadenar-propietats-angulars',2,'paraleles',[
      ['paraleles-i-linia',()=>{const a=R(41,68),x=180-a;return n(`Una transversal talla dues rectes paral·leles. En una intersecció hi ha un angle de ${a}°. A l’altra intersecció, quant fa l’angle adjacent al seu corresponent i que amb ell forma una recta? Dona’l en graus.`,x,'Trasllada la mesura a l’angle corresponent i busca el suplement.',`El corresponent fa ${a}° i el seu suplement fa ${x}°.`,4);}],
      ['paraleles-en-triangle',()=>{const a=R(33,47),b=R(55,69),x=180-a-b;return n(`En el triangle ABC tracem per A una recta paral·lela a BC. Els angles d’aquesta recta amb AB i AC, al costat on queda el triangle, fan ${a}° i ${b}° (no són ∠BAC). Quant fa ∠BAC en graus?`,x,'Els dos angles donats i l’angle a A completen un angle pla.',`∠BAC = 180° − ${a}° − ${b}° = ${x}°.`,4);}],
      ['isoceles-amb-exterior',()=>{const x=R(23,38),a=180-x;return n(`L’angle exterior adjacent a un angle de la base d’un triangle isòsceles fa ${a}°. Quant fa en graus l’angle interior comprès entre els dos costats iguals?`,180-2*x,'Primer obtén l’angle interior de la base; després, usa’l dos cops.',`La base fa 180° − ${a}° = ${x}°. El vèrtex fa 180° − 2·${x}° = ${180-2*x}°.`,4);}]
    ]),
    family('circumferencia-i-tangencia',2,'circumferencia',[
      ['inscrit-i-un-altre-arc',()=>{const a=R(22,41),x=180-a;return n(`Un angle inscrit que abraça l’arc menor AB fa ${a}°. Quant fa, en graus, l’angle inscrit que abraça l’arc major AB?`,x,'Els dos arcs sumen 360°; un angle inscrit en mesura la meitat.',`L’arc menor fa ${2*a}° i el major ${360-2*a}°. L’angle demanat fa ${x}°.`,4);}],
      ['triangle-radis',()=>{const a=2*R(28,57),x=(180-a)/2;return n(`L’angle central AOB mesura ${a}°. En el triangle AOB, quant fa ∠OAB, en graus, si A i B són punts de la circumferència amb centre O?`,x,'OA i OB són radis: els angles en A i B són iguals.',`(180° − ${a}°) ÷ 2 = ${x}°.`,4);}],
      ['dues-tangents',()=>{const a=R(73,121),x=180-a;return n(`Les tangents a una circumferència de centre O en A i B es tallen en P. Si l’angle central ∠AOB fa ${a}°, quant fa ∠APB, en graus?`,x,'Els angles en A i B del quadrilàter AOBP són rectes.',`360° − 90° − 90° − ${a}° = ${x}°.`,4);}]
    ]),
    family('classificacio-i-recompte-invers',2,'classificacio',[
      ['classificar-per-costats',()=>{const k=R(1,4),variants=[[6,8,10,'rectangle'],[6,8,9,'acutangle'],[6,8,11,'obtusangle']],v=variants[R(0,2)],a=k*v[0],b=k*v[1],c=k*v[2];return qa(`Un triangle té costats ${a}, ${b} i ${c}. Segons el seu angle més gran, és rectangle, acutangle, obtusangle o no pot existir?`,v[3],['rectangle','acutangle','obtusangle','no pot existir'].filter(x=>x!==v[3]),'Identifica el costat més llarg i compara el seu quadrat amb la suma dels altres.',`Comparem ${c*c} i ${a*a+b*b}. L’angle més gran el classifica com a ${v[3]}.`);}],
      ['reconstruir-prisma',()=>{const nSides=R(4,10),x=3*nSides;return n(`Un prisma té ${2*nSides} vèrtexs. Quantes arestes té?`,x,'La meitat dels vèrtexs són en cada base. Hi ha tres grups d’arestes iguals en nombre.',`Cada base té ${nSides} costats. Hi ha ${nSides} arestes a cada base i ${nSides} laterals: ${x}.`);}],
      ['euler-invers',()=>{const nSides=R(3,8),v=nSides+1,c=nSides+1;return n(`Un poliedre convex té ${v} vèrtexs i ${c} cares. Quantes arestes té segons la relació d’Euler?`,v+c-2,'En un poliedre convex, V − A + C = 2.',`A = ${v} + ${c} − 2 = ${v+c-2}.`);}]
    ])
  ];
  root.MIEspacialFiguresMastery4ESO=Object.freeze({tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),restart(){root.MIPracticeMastery.clear(key);return this.create();}});
})(window);

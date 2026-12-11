/* Deu famílies auditades de Triangles, tres casos acreditables per família. */
(function(root){
  'use strict';
  const key='mi.1eso.espacial.triangles.domini.v1';
  const rand=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  const shuffle=a=>{const out=[...a];for(let i=out.length-1;i>0;i--){const j=rand(0,i);[out[i],out[j]]=[out[j],out[i]];}return out;};
  const normalize=s=>String(s).toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu,'').replace(/[’'.,;:!?–—-]/g,' ').replace(/\s+/g,' ').trim();
  const lines=['Mediatriu','Bisectriu','Mediana','Altura'];
  const centers=['Circumcentre','Incentre','Baricentre','Ortocentre'];
  const bySide=['Equilàter','Isòsceles','Escalè','No es pot classificar'];
  const byAngle=['Acutangle','Rectangle','Obtusangle','No es pot classificar'];
  function item(question,correct,wrong,guide,solution,{svg='',aliases=[],unit='',hint=''}={}){
    const number=typeof correct==='number', answer=number?correct+(unit==='graus'?'°':' cm'):correct;
    const valid=new Set([answer,...aliases].map(normalize));
    const pattern=unit==='graus'?/^([+]?\d+(?:[.,]\d+)?)\s*(?:°|graus?)?$/iu:/^([+]?\d+(?:[.,]\d+)?)\s*(?:cm|cent[ií]metres?)?$/iu;
    const check=number?value=>{const m=String(value).trim().match(pattern);return !!m&&Number(m[1].replace(',','.'))===correct;}:value=>valid.has(normalize(value));
    const distractors=[...new Set(wrong.filter(x=>x!==correct&&(!number||x>=0)))];
    if(distractors.length<3)throw new Error('Falten distractors: '+question);
    return {topicId:'triangles',question,correct:answer,options:shuffle([answer,...distractors.slice(0,3).map(x=>number?x+(unit==='graus'?'°':' cm'):x)]),
      guide,solution,svg,answer:{val:answer,check},masteryOpenCheck:check,coverageHint:hint||(number?(unit==='graus'?'Escriu la mesura en graus. Pots ometre el símbol °.':'Escriu la longitud en centímetres. Pots ometre «cm».'):'Escriu el terme geomètric.')};
  }
  const task=(family,level,rows)=>({id:family,family,level,cases:rows.map(([id,make])=>({id,make}))});
  const line=(a,b,dash=false)=>`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}"${dash?' stroke-dasharray="6 4" stroke-width="2.8"':''}/>`;
  const label=(x,y,t)=>`<text x="${x}" y="${y}" text-anchor="middle" fill="currentColor" stroke="none">${t}</text>`;
  const dot=(x,y)=>`<circle cx="${x}" cy="${y}" r="2.8" fill="currentColor"/>`;
  const path=d=>`<path d="${d}"/>`;
  const mark=x=>path(`M${x} 125 v10`);
  const right=(x,y)=>path(`M${x+12} ${y} v-12 h-12`);
  const poly=ps=>`<polygon points="${ps.map(p=>p.join(',')).join(' ')}"/>`;
  const art=(description,items)=>`<svg class="mi-elements-diagram" viewBox="0 0 300 160" role="img" aria-label="${description}" xmlns="http://www.w3.org/2000/svg"><g fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">${items.join(' ')}</g></svg>`;
  const A=[92,25], B=[34,130], C=[254,130], M=[144,130], F=[92,130];
  const baseLabels=[label(92,18,'A'),label(28,150,'B'),label(260,150,'C')];
  const tri=(description,items)=>art(description,[poly([A,B,C]),...baseLabels,...items]);
  const triangleRight=(a)=>art(`Triangle amb angle recte al vèrtex B,${a===undefined?' marcat amb un quadradet al dibuix.':` angle de ${a} graus al vèrtex A i angle x al vèrtex C.`}`,[
    poly([[64,26],[64,126],[245,126]]),right(64,126),label(58,18,'A'),label(57,146,'B'),label(253,146,'C'),
    ...(a===undefined?[]:[label(88,65,a+'°'),label(208,118,'x')])
  ]);
  const sideType=(q,a,why,svg='')=>item(q,a,bySide,['Compta quants costats tenen la mateixa longitud.'],[why],{svg,aliases:[`Triangle ${a}`,`Un triangle ${a}`]});
  const angleType=(q,a,why,svg='')=>item(q,a,byAngle,['Compara l’angle més gran amb 90°.'],[why],{svg,aliases:[`Triangle ${a}`,`Un triangle ${a}`,...(a==='Rectangle'?['Triangle recte','Recte']:a==='Acutangle'?['Agut','Triangle agut']:['Obtús','Triangle obtús'])]});
  const notable=(q,a,why,svg='')=>item(q,a,lines,['Comprova si la construcció parteix d’un vèrtex, què divideix i si és perpendicular.'],[why],{svg,aliases:[`La ${a}`,`Una ${a}`,...(a==='Altura'?['Alçada','L’altura','L’alçada','Una alçada']:[])]});
  const chooseLabel=(q,a,guide,why,svg)=>item(q,a,['D','E','F','G'],[guide],[why],{svg,aliases:[`Punt ${a}`,`El punt ${a}`,`A${a}`,`Segment A${a}`],hint:'Escriu la lletra del punt.'});
  const center=(q,a,why)=>item(q,a,centers,['Recorda quines rectes tenen la propietat que es descriu.'],[why],{aliases:[`El ${a}`,`L’${a}`,`És el ${a}`,`És l’${a}`]});
  const tasks=[
    task('classificar-costats-triangle',1,[
      ['tres-costats-iguals',()=>{const a=rand(4,11);return sideType(`Un triangle té tres costats de <b>${a} cm</b>. Com es classifica segons els costats?`,'Equilàter','Tots tres costats tenen la mateixa longitud.');}],
      ['dues-marques-iguals',()=>{const p=[[145,25],[57,130],[233,130]];
        return sideType('Al dibuix, els costats amb la mateixa ratlla tenen la mateixa longitud; la base té una longitud diferent. Quin tipus de triangle és segons els costats?','Isòsceles','Només els dos costats marcats tenen la mateixa longitud.',art('Triangle amb una marca igual a cadascun dels dos costats inclinats. La base és de longitud diferent.',[poly(p),path('M95 74 l13 11 M183 85 l13 -11')]));}],
      ['cap-parella-igual',()=>{const a=rand(4,7),b=a+2,c=a+3;return sideType(`Segons els costats, com es classifica un triangle de <b>${a} cm, ${b} cm i ${c} cm</b>?`,'Escalè','Les tres longituds són diferents.');}]
    ]),
    task('classificar-angles-triangle',1,[
      ['tres-angle-aguts',()=>{const a=rand(43,49),b=rand(57,63),c=180-a-b;return angleType(`Un triangle té angles de <b>${a}°, ${b}° i ${c}°</b>. Com es classifica segons els angles?`,'Acutangle','Tots tres angles són estrictament menors que 90°.');}],
      ['marca-angle-recte',()=>angleType('Com es classifica el triangle del dibuix segons els angles?', 'Rectangle','El quadradet indica un angle de 90°; és un triangle rectangle.',triangleRight())],
      ['un-angle-obtus',()=>{const a=rand(102,128);return angleType(`Un dels angles interiors d’un triangle fa <b>${a}°</b>. Com es classifica segons els angles?`,'Obtusangle','Ja n’hi ha prou amb un angle superior a 90° perquè el triangle sigui obtusangle.');}]
    ]),
    task('angle-que-falta',1,[
      ['dos-angles-coneguts',()=>{const a=rand(38,59),b=rand(61,77),c=180-a-b;return item(`Dos angles d’un triangle mesuren <b>${a}°</b> i <b>${b}°</b>. Quant mesura el tercer?`,c,[a+b,360-a-b,180-a,180-b,a],['Els tres angles interiors sumen 180°. Resta’n les dues mesures conegudes.'],[`180° − ${a}° − ${b}° = ${c}°.`],{unit:'graus'});}],
      ['angle-recte-implicit',()=>{const a=rand(48,58),x=90-a;return item('Quant mesura l’angle x del triangle del dibuix?',x,[a,90,180-a,a-15],['El quadradet indica 90°.','Els dos angles restants sumen 90°.'],[`180° − 90° − ${a}° = ${x}°.`],{unit:'graus',svg:triangleRight(a)});}],
      ['revisar-suma-impossible',()=>{const c=rand(56,62);return item(`Algú proposa angles de <b>70°, 65° i ${c}°</b> per a un triangle. Què falla en aquestes dades?`,'Sumen més de 180°',['Sumen menys de 180°','Tots tres haurien de ser iguals','Hauria de tenir un angle recte'],['Comprova primer la suma de les tres mesures.'],[`70° + 65° + ${c}° = ${135+c}°, que supera 180°. No poden ser els angles d’un triangle.`],{aliases:['Mes de 180','Més de 180°','Superen els 180 graus','La suma supera 180°','La suma és superior a 180°','Sumen més de 180 graus','Sumen més de 180','La suma és superior a 180 graus'],hint:'Escriu si la suma supera els 180° o hi queda per sota.'});}]
    ]),
    task('mediatriu-segment',1,[
      ['perpendicular-pel-punt-mig',()=>notable('Quina recta és la perpendicular a BC que en passa pel punt mig?','Mediatriu','La mediatriu passa pel punt mig del costat i hi fa 90°; no necessita passar per un vèrtex.')],
      ['reconeixer-marques-del-dibuix',()=>notable('Quina recta notable és la discontínua del dibuix?','Mediatriu','Les dues parts de BC són iguals i el quadradet marca 90°: és la mediatriu de BC.',tri('Recta vertical discontínua que travessa el punt mig M de BC. Les marques a les dues meitats són iguals i la recta fa un angle recte amb BC.',[line([144,32],[144,150],true),mark(90),mark(200),right(144,130),label(146,153,'M')]))],
      ['punts-equidistants',()=>notable('En quina recta es troben tots els punts que són a la mateixa distància de B i de C?','Mediatriu','Els punts de la mediatriu de BC són equidistants de B i C.') ]
    ]),
    task('bisectriu-angle',1,[
      ['parts-iguals-en-un-vertex',()=>notable('Què és la semirecta que surt d’A i divideix l’angle d’A en dues parts iguals?','Bisectriu','La bisectriu divideix l’angle en dues amplituds iguals.')],
      ['triar-el-raig-amb-arcs-iguals',()=>{const r=Math.hypot(A[0]-B[0],A[1]-B[1]),s=Math.hypot(A[0]-C[0],A[1]-C[1]),x=(s*B[0]+r*C[0])/(r+s),D=[x,130];
        const dirs=[B,D,C].map(p=>Math.atan2(p[1]-A[1],p[0]-A[0]));
        const pt=(t,radius)=>[A[0]+radius*Math.cos(t),A[1]+radius*Math.sin(t)];
        const p=pt(dirs[2],33),m=pt(dirs[1],33),q=pt(dirs[0],33);
        const ticks=[(dirs[2]+dirs[1])/2,(dirs[1]+dirs[0])/2].map(t=>line(pt(t,29),pt(t,37)));
        return chooseLabel('A quin punt de la base arriba la bisectriu de l’angle A?', 'D','Busca la semirecta que deixa una marca d’angle igual a cada banda.','AD divideix l’angle A en dues parts iguals.',tri('D és el punt de la base on arriba el traç que separa dos arcs amb una marca igual. Els altres punts de la base són E, F i G.',[line(A,D,true),path(`M${p.join(' ')} A33 33 0 0 1 ${m.join(' ')} A33 33 0 0 1 ${q.join(' ')}`),...ticks,...[x,61,165,215].map(k=>dot(k,130)),label(x,150,'D'),label(61,150,'E'),label(165,150,'F'),label(215,150,'G')]));
      }],
      ['mesura-amb-una-meitat',()=>{const a=rand(22,34);return item(`La bisectriu de l’angle A deixa una part de <b>${a}°</b>. Quant mesura l’angle A sencer?`,2*a,[a,90-a,180-a,2*a+10,90],['Les dues parts tenen la mateixa amplitud.'],[`L’angle sencer fa ${a}° + ${a}° = ${2*a}°.`],{unit:'graus'});}]
    ]),
    task('mediana-triangle',1,[
      ['vertex-al-punt-mig',()=>notable('Com s’anomena el segment que uneix A amb el punt mig del costat BC?','Mediana','Una mediana uneix un vèrtex amb el punt mig del costat oposat; no ha de ser perpendicular.')],
      ['distingir-de-laltura',()=>chooseLabel('Quin punt de la base s’uneix amb A per formar una mediana?', 'E','Busca el punt que deixa dues longituds iguals sobre BC.','E és el punt mig. D és el peu de la perpendicular, no el punt mig.',tri('Sobre la base BC, E divideix el costat en dues parts marcades iguals. El traç AD fa 90° amb BC. Hi ha dos punts més marcats: F i G.',[line(A,F,true),line(A,M,true),right(92,130),mark(72),mark(200),...[92,144,173,223].map(k=>dot(k,130)),label(91,150,'D'),label(144,150,'E'),label(173,150,'F'),label(223,150,'G')]))],
      ['deduir-mida-de-la-base',()=>{const b=rand(5,11);return item(`El segment AM és una <b>mediana</b> d’ABC. Si BM fa <b>${b} cm</b>, quant mesura tot el costat BC?`,2*b,[b,b+1,3*b,2*b+1],['M és el punt mig del costat oposat a A.'],[`MC també fa ${b} cm. Per tant, BC = ${b} + ${b} = ${2*b} cm.`],{unit:'cm'});}]
    ]),
    task('altura-triangle',1,[
      ['vertex-i-angle-recte',()=>notable('Quin segment notable surt d’un vèrtex i forma un angle recte amb el costat oposat o amb la seva prolongació?','Altura','Una altura surt del vèrtex i és perpendicular al costat oposat o a la recta que el conté.')],
      ['alt-banda-exterior',()=>notable('Quina recta notable és el segment discontinu AH?', 'Altura','AH surt d’A i és perpendicular a la prolongació de BC: l’altura pot quedar fora del triangle.',art('Triangle obtusangle amb base BC. H queda a l’esquerra de B, sobre la prolongació de BC; AH és vertical i fa 90° amb la prolongació.',[poly([[58,26],[106,130],[248,130]]),line([40,130],[106,130],true),line([58,26],[58,130],true),right(58,130),label(58,18,'A'),label(105,151,'B'),label(250,151,'C'),label(57,151,'H')]))],
      ['altura-en-un-triangle-rectangle',()=>item('ABC és rectangle a B. Prenem BC com a base. Quin costat és l’altura que surt d’A?', 'AB',['BC','AC','Cap dels tres'],['L’altura des d’A ha de passar per A i formar 90° amb BC.'],['AB i BC són perpendiculars al vèrtex B: en aquest cas AB és l’altura.'],{svg:triangleRight(),aliases:['Costat AB','El costat AB','Segment AB','El segment AB','BA','Costat BA','Segment BA'],hint:'Escriu les lletres del segment.'})]
    ]),
    task('centres-rectes-notables-triangle',1,[
      ['centre-de-la-circumferencia-exterior',()=>center('Busca el centre d’una circumferència que passi pels tres vèrtexs del triangle. Quin punt notable és?','Circumcentre','Les mediatrius es tallen en un punt equidistant dels tres vèrtexs: el circumcentre.')],
      ['centre-de-la-circumferencia-interior',()=>center('Quin punt notable és el centre de la circumferència que toca els tres costats del triangle des de dins?','Incentre','Les bisectrius es tallen en un punt equidistant dels tres costats: l’incentre.')],
      ['dues-interseccions',()=>item('Quins són, en aquest ordre, el punt on es tallen les <b>medianes</b> i el punt on es tallen les <b>altures</b>?','Baricentre i ortocentre',['Ortocentre i baricentre','Incentre i ortocentre','Baricentre i circumcentre'],['Mira cada família de rectes per separat i mantén l’ordre que indica la pregunta.'],['Les medianes es tallen al baricentre; les altures, a l’ortocentre.'],{aliases:['baricentre ortocentre','baricentre i l’ortocentre','el baricentre i l’ortocentre','baricentre i el ortocentre'],hint:'Escriu els dos noms, en l’ordre indicat.'})]
    ]),
    task('desigualtat-triangular',2,[
      ['menor-estricte',()=>{const a=rand(4,8),b=a+2,c=a+b;return item(`Poden les longituds <b>${b} cm, ${c} cm i ${a} cm</b> formar un triangle no pla?`,'No, formen una línia recta',['Sí, formen un triangle','No, el costat més llarg supera la suma dels altres','No, perquè són de longituds diferents'],['Ordena les longituds: cal que el costat més llarg sigui estrictament menor que la suma dels altres.'],[`${c} = ${b} + ${a}. Els segments només es poden alinear; no formen un triangle amb àrea.`],{aliases:['No','No formen un triangle','No perquè formen una línia recta','Queden alineats','No perquè el costat més llarg és igual a la suma dels altres dos'],hint:'Escriu si es pot formar o no un triangle.'});}],
      ['longitud-entera-minima',()=>{const b=rand(5,9),a=b+3;return item(`Dos costats d’un triangle fan <b>${a} cm</b> i <b>${b} cm</b>. Quina és la longitud entera més petita que pot tenir el tercer costat?`,a-b+1,[a-b,a-b-1,a+b,a+b+1],['El costat petit ha de sumar amb el mitjà més que el gran.','Comença per la diferència entre els dos costats coneguts i comprova el següent enter.'],[`${a} − ${b} = ${a-b} i la igualtat no val.`,`El primer enter més gran és ${a-b+1}; també és menor que ${a+b}.`],{unit:'cm'});}],
      ['escollir-longitud-possible',()=>{const b=rand(5,9),a=b+4,n=a+b-1;return item(`Dos costats fan <b>${a} cm</b> i <b>${b} cm</b>. Entre ${a-b-1} cm, ${a-b} cm, ${n} cm i ${a+b} cm, quina longitud pot tenir el tercer costat?`,n,[a-b-1,a-b,a+b],['El tercer costat ha de ser estrictament més gran que la diferència i més petit que la suma.'],[`La diferència és ${a-b} cm i la suma és ${a+b} cm.`,`Només ${n} cm és estrictament entre aquests dos valors.`],{unit:'cm'});}]
    ]),
    task('angles-base-isosceles',2,[
      ['repartir-angles-de-la-base',()=>{const a=2*rand(20,36),x=(180-a)/2;return item(`En un triangle isòsceles, l’angle entre els dos costats iguals fa <b>${a}°</b>. Quant fa cadascun dels dos angles de la base?`,x,[180-a,a,90-a,90,2*a],['Resta l’angle del vèrtex de 180° i reparteix la resta en dues parts iguals.'],[`(180° − ${a}°) ÷ 2 = ${x}°.`],{unit:'graus'});}],
      ['reconstruir-langle-del-vertex',()=>{const b=rand(50,58),a=180-2*b;return item(`En un triangle isòsceles, un dels angles de la base fa <b>${b}°</b>. Quant fa l’angle entre els dos costats iguals?`,a,[b,180-b,90-b,2*b],['L’altre angle de la base també mesura el mateix.'],[`Els dos angles de la base sumen 2 × ${b}° = ${2*b}°. El del vèrtex és 180° − ${2*b}° = ${a}°.`],{unit:'graus'});}],
      ['relacio-vertex-base',()=>{const d=3*rand(4,9),b=(180-d)/3,a=b+d;return item(`En un triangle isòsceles, l’angle entre els costats iguals fa <b>${d}° més</b> que cadascun dels angles de la base. Quant fa l’angle del vèrtex?`,a,[b,60+d,2*b,180-d],['Treu provisionalment els graus de més del vèrtex.','Reparteix la resta en tres parts iguals i torna a sumar la diferència al vèrtex.'],[`Si restem els ${d}° de més, queden ${180-d}° dividits en tres angles iguals.`,`${180-d}° ÷ 3 = ${b}° per angle de la base; el del vèrtex fa ${b}° + ${d}° = ${a}°.`],{unit:'graus'});}]
    ])
  ];
  root.MITrianglesMastery=Object.freeze({key,tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),restart:()=>{
    root.MIPracticeMastery.clear(key);return root.MIPracticeMastery.create(tasks,{key});
  }});
})(window);

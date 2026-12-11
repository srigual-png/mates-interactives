/* Cinc famílies auditades de Quadrilàters, tres casos acreditables per família. */
(function(root){
  'use strict';
  const key='mi.1eso.espacial.quadrilaters.domini.v1';
  const rand=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  const shuffle=a=>{const out=[...a];for(let i=out.length-1;i>0;i--){const j=rand(0,i);[out[i],out[j]]=[out[j],out[i]];}return out;};
  const normalize=s=>String(s).toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu,'').replace(/[’'.,;:!?–—-]/g,' ').replace(/\s+/g,' ').trim();
  function item(theoryAnchor,question,correct,wrong,guide,solution,{svg='',aliases=[],unit='',hint=''}={}){
    const number=typeof correct==='number';
    const render=v=>number?String(v)+(unit==='graus'?'°':unit==='cm'?' cm':''):v;
    const answer=render(correct), valid=new Set([answer,...aliases].map(normalize));
    const patterns={
      graus:/^([+]?\d+(?:[.,]\d+)?)\s*(?:°|graus?)?$/iu,
      cm:/^([+]?\d+(?:[.,]\d+)?)\s*(?:cm|cent[ií]metres?)?$/iu
    };
    const check=number&&patterns[unit]?v=>{const m=String(v).trim().match(patterns[unit]);return !!m&&Number(m[1].replace(',','.'))===correct||valid.has(normalize(v));}:v=>valid.has(normalize(v));
    const distractors=[...new Set(wrong.filter(v=>v!==correct&&(!number||v>=0)))];
    if(distractors.length<3)throw new Error('Falten distractors: '+question);
    return {topicId:'quadrilaters',theoryAnchor,question,correct:answer,options:shuffle([answer,...distractors.slice(0,3).map(render)]),
      guide,solution,svg,answer:{val:answer,check},masteryOpenCheck:check,
      coverageHint:hint||(number?(unit==='graus'?'Escriu la mesura en graus. Pots ometre el símbol °.':unit==='cm'?'Escriu la longitud en centímetres. Pots ometre «cm».':'Escriu un nombre.'):'Escriu el terme geomètric.')};
  }
  const task=(family,level,rows)=>({id:family,family,level,cases:rows.map(([id,make])=>({id,make}))});
  const line=(a,b,dash=false)=>`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}"${dash?' stroke-dasharray="6 4"':''}/>`;
  const label=(x,y,t)=>`<text x="${x}" y="${y}" text-anchor="middle" fill="currentColor" stroke="none">${t}</text>`;
  const path=d=>`<path d="${d}"/>`;
  const poly=ps=>`<polygon points="${ps.map(p=>p.join(',')).join(' ')}"/>`;
  const art=(description,items)=>`<svg class="mi-elements-diagram" viewBox="0 0 300 160" role="img" aria-label="${description}" xmlns="http://www.w3.org/2000/svg"><g fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">${items.join(' ')}</g></svg>`;
  const A=[87,37],B=[245,37],C=[213,122],D=[55,122],O=[150,79.5];
  const vertices=[label(78,28,'A'),label(252,28,'B'),label(223,144,'C'),label(46,144,'D')];
  const diagram=(description,extras=[])=>art(description,[poly([A,B,C,D]),...vertices,...extras]);
  const figures=['Quadrat','Rectangle','Rombe','Romboide'];
  const classify=(anchor,question,correct,wrong,guide,why,svg='')=>item(anchor,question,correct,wrong,[guide],[why],{svg,aliases:[`Un ${correct}`,`És un ${correct}`,...(anchor==='families'||anchor==='trapezis'?[`${correct}s`,`Els ${correct}s`,`Família dels ${correct}s`]:[])]});
  const totals=[180,270,360,540,720];
  const angle=(question,correct,wrong,guide,solution,svg='')=>item('angles',question,correct,wrong,guide,solution,{svg,unit:'graus'});
  const tasks=[
    task('classificar-quadrilaters-per-propietats',1,[
      ['nom-mes-especific',()=>{
        const i=rand(0,3),correct=figures[i];
        const facts=['té quatre costats iguals i quatre angles rectes','té quatre angles rectes, però els costats consecutius tenen longituds diferents',
          'té quatre costats iguals i un angle de 60°','té dos parells de costats oposats paral·lels, però els costats consecutius tenen longituds diferents i cap angle és recte'][i];
        const guide=['Comprova conjuntament els costats i els angles.','No tots els rectangles són quadrats: compara dos costats consecutius.',
          'La igualtat dels quatre costats no implica que els angles siguin rectes.','Amb dos parells paral·lels és un paral·lelogram. Descarta els que tenen angles rectes o quatre costats iguals.'][i];
        const why=['El quadrat combina quatre costats iguals i quatre angles rectes.',
          'És un rectangle no quadrat: els quatre angles són rectes, però no els quatre costats iguals.',
          'És un rombe no quadrat: té quatre costats iguals, però un angle no és recte.',
          'És un romboide: té dos parells paral·lels, no és rectangle i tampoc té quatre costats iguals.'][i];
        return classify('parallelograms',`Un quadrilàter ${facts}. Quin és el seu nom <b>més específic</b>?`,correct,figures,guide,why);
      }],
      ['parell-segons-marques',()=>classify('trapezis','En el dibuix, només són paral·lels els costats que porten la mateixa fletxa. A quina família pertany el quadrilàter?',
        'Trapezi',['Quadrat','Paral·lelogram','Trapezoide'],'Compta els parells de costats paral·lels, no el nombre de costats marcats.',
        'Les dues bases formen exactament un parell de costats paral·lels; és un trapezi.',
        art('Quadrilàter amb una fletxa igual en cadascun dels dos costats horitzontals. Els costats inclinats no són paral·lels.',
          [poly([[104,38],[199,38],[245,119],[57,119]]),path('M146 32 l8 6 -8 6 M146 113 l8 6 -8 6')]))],
      ['familia-general',()=>classify('families','Un quadrat és també membre d’una família més àmplia, perquè té dos parells de costats oposats paral·lels. Quina família és?',
        'Paral·lelogram',['Trapezi','Trapezoide','Cap família més àmplia'],'Aquí es demana la família general segons els parells paral·lels, no el nom més específic.',
        'Qualsevol figura amb dos parells de costats oposats paral·lels és un paral·lelogram; un quadrat els té.')],
    ]),
    task('suma-angles-quadrilater',1,[
      ['suma-fixa',()=>angle('Quant sumen els quatre angles interiors de qualsevol quadrilàter?',360,totals,
        ['Pensa en les dues parts triangulars que pots obtenir amb una diagonal interior.'],['Cada triangle suma 180° i n’hi ha dos. En total: 360°.'])],
      ['triangulacio-dibuixada',()=>item('angles','La diagonal discontínua divideix el quadrilàter en triangles. Quants n’has de sumar per obtenir els 360°?',
        2,[1,3,4],['Compta les regions interiors que deixa la diagonal.'],['La diagonal separa dos triangles. Cada triangle aporta 180°.'],
        {svg:diagram('Quadrilàter ABCD amb una diagonal discontínua de A a C.',[line(A,C,true)]),aliases:['Dos','Dos triangles']})],
      ['comparar-convex-i-concau',()=>item('angles','Un quadrilàter convex i un quadrilàter còncau tenen formes diferents. Quina diferència hi ha entre les seves sumes d’angles interiors?',
        0,[90,180,360],['Canviar la forma no canvia el nombre de costats.'],['En tots dos casos una diagonal interior permet obtenir dos triangles: les dues sumes són de 360°, amb una diferència de 0°.'],
        {unit:'graus',aliases:['Cap','Cap diferència','La mateixa suma'],hint:'Escriu la diferència en graus.'})],
    ]),
    task('elements-quadrilater',1,[
      ['reconeixer-diagonal',()=>item('diagonals','En el quadrilàter ABCD del dibuix, quin d’aquests segments és una diagonal?','BD',['AB','BC','CD'],
        ['Una diagonal uneix dos vèrtexs no consecutius.'],['B i D són oposats. Els altres segments proposats són costats.'],
        {svg:diagram('Quadrilàter amb els vèrtexs A, B, C i D en ordre.'),aliases:['DB','Segment BD','Segment DB'],hint:'Escriu les lletres del segment.'})],
      ['contar-costats-amb-diagonals',()=>item('families','Quants <b>costats del contorn</b> té la figura, sense comptar les línies discontínues?',
        4,[2,6,8],['Segueix només la línia exterior.'],['El contorn té quatre costats. Les dues línies discontínues són diagonals, no costats.'],
        {svg:diagram('Quadrilàter ABCD amb dues diagonals interiors discontínues.',[line(A,C,true),line(B,D,true)]),aliases:['Quatre','Quatre costats']})],
      ['vertex-encreuament',()=>item('families','Quants <b>vèrtexs del quadrilàter</b> hi ha al dibuix? El punt O marca l’encreuament de les diagonals.',
        4,[3,5,6],['Busca on es troben dos costats del contorn.'],['Només A, B, C i D són vèrtexs. O és un punt interior.'],
        {svg:diagram('Quadrilàter ABCD. Les diagonals discontínues es tallen al punt interior O.',[line(A,C,true),line(B,D,true),label(151,99,'O')]),aliases:['Quatre','Quatre vèrtexs']})],
    ]),
    task('propietats-diagonals-quadrilaters',2,[
      ['regla-universal-punt-mig',()=>item('diagonals','Quina propietat de les diagonals es compleix en <b>tots</b> els paral·lelograms, també en un romboide?',
        'Es tallen pel punt mig',['Tenen sempre la mateixa longitud','Sempre són perpendiculars','Només es tallen pel punt mig si són perpendiculars'],
        ['Busca la propietat compartida pel rectangle, el rombe, el quadrat i el romboide.'],
        ['El punt de tall divideix cada diagonal en dues parts iguals. En un paral·lelogram qualsevol, no cal que les dues diagonals siguin iguals ni que formin un angle recte.'],
        {aliases:['Es tallen pel punt mig de cadascuna','Es parteixen per la meitat','Es tallen per la meitat','Es tallen en el seu punt mig','Punt mig','Es divideixen en dues parts iguals','Cadascuna parteix l’altra per la meitat'],hint:'Descriu què fa el punt de tall a cada diagonal.'})],
      ['reconstruir-diagonal-des-duna-meitat',()=>{
        const a=rand(4,9),b=a+3;
        return item('diagonals',`En el romboide ABCD, les diagonals es tallen a O. Si AO fa <b>${a} cm</b> i BO fa <b>${b} cm</b>, quant fa la diagonal sencera AC?`,
          2*a,[a,2*b,a+b,2*a+1],['A, O i C són de la mateixa diagonal: no barregis AO amb BO.','O és el punt mig d’AC.'],
          [`OC també fa ${a} cm. Per tant, AC = ${a} + ${a} = ${2*a} cm.`],{unit:'cm',svg:diagram('Romboide ABCD i diagonals discontínues que es creuen a O.',[line(A,C,true),line(B,D,true),label(O[0],99,'O')])});
      }],
      ['separar-longitud-i-perpendicularitat',()=>item('diagonals','Les diagonals d’un <b>rectangle que no és quadrat</b> i les d’un <b>rombe que no és quadrat</b> es tallen pel punt mig. En quina de les dues figures tenen la mateixa longitud?',
        'Rectangle',['Rombe','En totes dues','En cap de les dues'],['No confonguis igualtat de longituds amb perpendicularitat.'],
        ['En un rectangle les diagonals tenen la mateixa longitud. En un rombe no quadrat són perpendiculars, però de longituds diferents.'],
        {aliases:['El rectangle','En el rectangle','En el rectangle no quadrat','Rectangle no quadrat'],hint:'Escriu el nom de la figura.'})],
    ]),
    task('angle-interior-quadrilater',2,[
      ['restar-tres-mesures',()=>{
        const a=rand(65,84),b=rand(88,97),c=rand(102,110),x=360-a-b-c;
        return angle(`Tres angles d’un quadrilàter mesuren <b>${a}°, ${b}° i ${c}°</b>. Quant mesura el quart?`,x,[360-a-b,180-a,360-b-c,360-a-c],
          ['Suma els tres angles donats i resta el resultat de 360°.'],[`${a}° + ${b}° + ${c}° = ${a+b+c}°; 360° − ${a+b+c}° = ${x}°.`]);
      }],
      ['repartir-dos-angles-iguals',()=>{
        const a=2*rand(33,38),b=2*rand(50,56),x=(360-a-b)/2;
        return angle(`En un quadrilàter, un angle mesura <b>${a}°</b> i un altre <b>${b}°</b>. Els dos angles restants són iguals. Quants graus fa <b>cadascun</b>?`,
          x,[2*x,180-a,180-b,a,b],['Resta de 360° la suma dels dos angles coneguts i reparteix el que queda en dues parts iguals.'],
          [`Queden 360° − ${a}° − ${b}° = ${2*x}° per als dos angles. Cadascun mesura ${2*x}° ÷ 2 = ${x}°.`]);
      }],
      ['validar-proposta-quart-angle',()=>{
        const a=rand(58,74),b=rand(98,114),c=rand(106,122),delta=rand(8,16),d=360-a-b-c+delta;
        return angle(`Per a un quadrilàter s’han anotat <b>${a}°, ${b}°, ${c}° i ${d}°</b>. Només l’última anotació és errònia. Quants graus cal <b>restar</b> de l’última anotació perquè la suma sigui la correcta?`,
          delta,[d,360-d,delta+10,delta+20],['Suma les quatre anotacions. Compara aquest total amb 360°: es demana la correcció, no el quart angle.'],
          [`Les anotacions sumen ${360+delta}°. El total supera 360° en ${delta}°; cal restar ${delta}° a l’última mesura.`]);
      }],
    ])
  ];
  root.MIQuadrilatersMastery=Object.freeze({key,tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),restart:()=>{
    root.MIPracticeMastery.clear(key);return root.MIPracticeMastery.create(tasks,{key});
  }});
})(window);

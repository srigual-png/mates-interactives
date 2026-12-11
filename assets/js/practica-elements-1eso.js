/* Banc del pilot. Les 3 situacions de cada tasca són crèdits diferents, no plantilles cosmètiques. */
(function(root){
  'use strict';
  const key='mi.1eso.espacial.elements.domini.v1';
  const randomInt=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  const choose=a=>a[randomInt(0,a.length-1)];
  const shuffle=a=>{const out=a.slice();for(let i=out.length-1;i>0;i--){const j=randomInt(0,i);[out[i],out[j]]=[out[j],out[i]];}return out;};
  const normalize=s=>String(s).toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu,'').replace(/[·.,;:!?–—-]/g,' ').replace(/\s+/g,' ').trim();
  const elements=['Punt','Recta','Segment','Semirecta'];
  const relations=['Paral·leles','Perpendiculars','Secants obliqües','Coincidents'];
  const relationAlts={
    'Paral·leles':['paraleles','rectes paral·leles','són paral·leles'],
    'Perpendiculars':['rectes perpendiculars','són perpendiculars'],
    'Secants obliqües':['obliqües','rectes secants obliqües'],
    'Coincidents':['rectes coincidents','són coincidents']
  };
  const labelsFor={Punt:['un punt'],Recta:['una recta'],Segment:['un segment'],Semirecta:['una semirecta']};
  const elGuide='Fixa’t si té extrems i si continua indefinidament.';
  const relGuide='Observa si les rectes coincideixen, si es tallen i quin angle formen.';
  const chainGuide='Segueix les dades que comparteixen una recta i dedueix primer la relació intermèdia.';
  const line=(x,y,a,b)=>'<line x1="'+x+'" y1="'+y+'" x2="'+a+'" y2="'+b+'"/>';
  const dot=(x,y)=>'<circle cx="'+x+'" cy="'+y+'" r="4" fill="currentColor"/>';
  const label=(x,y,t)=>'<text x="'+x+'" y="'+y+'" fill="currentColor" stroke="none">'+t+'</text>';
  const path=d=>'<path d="'+d+'"/>';
  const svg=(description,items)=>'<svg class="mi-elements-diagram" viewBox="0 0 300 150" role="img" aria-label="'+description+'" xmlns="http://www.w3.org/2000/svg"><g fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">'+items.join('')+'</g></svg>';
  const right=(x,y)=>path('M'+(x+10)+' '+y+' v-10 h-10');
  const angle=(kind)=>{
    const vertex=[65,115],low=[250,115],high=[150,35],center=[238,47],off=[243,80];
    const equal=kind!=='off';
    return svg(equal?'Tres semirectes amb el mateix origen i dos arcs amb una marca igual.':'Tres semirectes amb el mateix origen. Un arc té una marca i l’altre en té dues.',[
      line(...vertex,...low),line(...vertex,...high),line(...vertex,...(equal?center:off)),dot(...vertex),
      path(equal?'M105 115 A40 40 0 0 0 102 101 M102 101 A40 40 0 0 0 94 87':'M105 115 A40 40 0 0 0 104 107 M104 107 A40 40 0 0 0 94 87'),
      path(equal?'M104 108 l5 -1 M99 95 l5 -4':'M104 111 l5 -1 M100 98 l5 -4 M97 92 l5 -4'),
      label(54,130,'O'),label(252,120,'A'),label(155,35,'B'),label(equal?240:247,equal?47:80,'OC')
    ]);
  };
  function item(question,correct,choices,guide,solution,{art='',alts=[],num,unit='',hint='',aliases=true}={}){
    const normSet=new Set([correct,...alts,...(aliases?(labelsFor[correct]||relationAlts[correct]||[]):[])].map(normalize));
    const check=num===undefined?v=>normSet.has(normalize(v)):v=>{
      const s=String(v).trim().toLowerCase();
      const m=s.match(/^([+-]?\d+(?:[.,]\d+)?)\s*(cm|m|°)?$/u);
      return !!m&&(!m[2]||m[2]===unit)&&Number(m[1].replace(',','.'))===num;
    };
    return {topicId:'elements',question,correct,options:shuffle([...new Set([correct,...choices])]),
      guide:[guide],solution:Array.isArray(solution)?solution:[solution],svg:art,
      answer:{val:correct,check},masteryOpenCheck:check,coverageHint:hint||(num===undefined?'Escriu el nom o la relació geomètrica.':'Pots escriure la quantitat amb la unitat o sense.')};
  }
  const task=(id,level,family,cases)=>({id,level,family,cases:cases.map(([id,make])=>({id,make}))});
  const kind=(q,a,art='')=>item(q,a,elements,elGuide,{
    Punt:'Un punt indica una posició i no té longitud.',Recta:'Una recta continua indefinidament en tots dos sentits.',
    Segment:'Un segment té dos extrems i longitud finita.',Semirecta:'Una semirecta té un origen i continua indefinidament en un sol sentit.'
  }[a],{art});
  const relation=(q,a,why,art='',guide=relGuide)=>item(q,a,relations,guide,why,{art});
  const phrase='En un mateix pla, les rectes són diferents. ';
  const medium=(q,a,s,art='')=>relation(phrase+q,a,s,art,chainGuide);
  function half(segment,view){
    const n=randomInt(5,14),total=2*n,unit=view==='context'?'m':segment?'cm':'°';
    const cm=x=>x+(unit==='°'?'°':' '+unit);
    let art='',q;
    if(segment){
      if(view==='text')q='M és el punt mig del segment AB, que mesura <b>'+cm(total)+'</b>. Quant mesura AM?';
      if(view==='visual'){
        art=svg('Segment inclinat amb els extrems A i B i M al mig. Longitud total: '+cm(total)+'.',[line(53,110,239,40),dot(53,110),dot(146,75),dot(239,40),label(37,131,'A'),label(144,98,'M'),label(244,43,'B'),label(101,35,cm(total)+' en total')]);
        q='M és el punt mig. Quant mesura el tram MB del dibuix?';
      }
      if(view==='context')q='Una passarel·la recta fa <b>'+cm(total)+'</b>. Hi ha un senyal just al mig. Quants metres hi ha des del senyal fins a un extrem?';
    }else{
      const degrees=total+40;
      if(view==='text')q='La bisectriu divideix un angle de <b>'+cm(degrees)+'</b>. Quant mesura cadascun dels dos angles?';
      if(view==='visual'){
        art=angle('equal');
        q='L’angle AOB mesura <b>'+cm(degrees)+'</b>. Les marques indiquen que OC el divideix en dues parts iguals. Quant mesura AOC?';
      }
      if(view==='other')q='L’angle BOC mesura <b>'+cm(degrees)+'</b> i OD n’és la bisectriu. Quant mesura la part que queda entre OD i OC?';
      return item(q,cm(degrees/2),[cm(degrees),cm(degrees/2+5),cm(degrees/2-5)],'Divideix l’amplitud total en dues parts iguals.',cm(degrees)+' ÷ 2 = '+cm(degrees/2)+'.',{art,num:degrees/2,unit});
    }
    return item(q,cm(n),[cm(total),cm(n+1),cm(n-1)],'Divideix la longitud total en dues parts iguals.',cm(total)+' ÷ 2 = '+cm(n)+'.',{art,num:n,unit});
  }
  function notable(q,a,why,art='',hint=''){
    const opts=a.length===1?['A','B','C','Cap']:['Bisectriu','Mediatriu','Recta paral·lela','Segment'];
    const alts=a.length===1?['recta '+a,'opció '+a,'dibuix '+a]:['la '+a];
    return item(q,a,opts,'Comprova la propietat que ha de complir la construcció.',why,{art,alts,hint});
  }
  function diagnosis(caseId){
    const cases={
      'correcta':{facts:'r ∥ s i t ⟂ s',claim:'r i t són perpendiculars',actual:'Perpendiculars',yes:true,why:'t és perpendicular a s i també a r, perquè r ∥ s.'},
      'relacio-equivocada':{facts:'r ⟂ t i s ⟂ t',claim:'r i s són perpendiculars',actual:'Paral·leles',yes:false,why:'r i s són dues rectes diferents perpendiculars a t: són paral·leles.'},
      'confusio-coincidents':{facts:'r ∥ s i s ∥ t',claim:'r i t coincideixen',actual:'Paral·leles',yes:false,why:'r i t tenen la mateixa direcció, però són diferents. Són paral·leles, no coincidents.'}
    };
    const f=cases[caseId],verdict=f.yes?'Sí':'No',name=f.actual.toLowerCase(),a=verdict+', '+name;
    return item(phrase+'Sabem que <b>'+f.facts+'</b>. La Jana afirma que <b>'+f.claim+'</b>. És correcta la conclusió i quina és la relació real?',a,
      [(f.yes?'No':'Sí')+', '+name,verdict+', '+(f.actual==='Paral·leles'?'perpendiculars':'paral·leles'),verdict+', coincidents'],
      chainGuide,f.why,{hint:'Escriu «sí» o «no» i la relació real, separats per una coma.',alts:[verdict+' són '+name,verdict+' rectes '+name,verdict+' '+name.replace('l·','l')],aliases:false});
  }
  const tasks=[
    task('identificar-elements',1,'elements-geometria-bàsics',[
      ['definicio',()=>{const v=choose([['indica una posició i no té dimensions','Punt'],['té dos extrems i longitud finita','Segment'],['continua indefinidament en els dos sentits','Recta']]);return kind('Quin element '+v[0]+'?',v[1]);}],
      ['propietat',()=>item('Quina propietat distingeix una <b>semirecta</b> d’una recta?','Té un origen',['Té dos extrems','Té una longitud fixa','No conté punts'],elGuide,'La semirecta té un origen; la recta no té cap extrem.',{alts:['un origen','un extrem inicial','té un extrem inicial'],hint:'Escriu la propietat que la distingeix.'})],
      ['dibuix',()=>kind('Quin element representa el traç blau?', 'Semirecta',svg('Traç des d’un punt ple fins a una fletxa a l’altre extrem.',[dot(62,78),line(62,78,244,78),path('M231 71 L244 78 L231 85')]))]
    ]),
    task('classificar-rectes',1,'posicions-relatives-rectes',[
      ['sense-encreuament',()=>{const same=randomInt(0,1)===1;return relation(same?'r i s comparteixen exactament tots els punts. Com són?':'r i s són diferents i no es tallen, encara que les allarguis. Com són?',same?'Coincidents':'Paral·leles',same?'Ocupen la mateixa recta.':'No es tallen i mantenen la mateixa direcció.');}],
      ['angle-recte',()=>relation('Com són r i s entre elles?', 'Perpendiculars','La marca de quadrat indica un angle recte.',svg('r i s es tallen. Hi ha un quadradet al punt de tall.',[line(35,78,265,78),line(145,20,145,128),right(145,78),label(269,82,'r'),label(152,23,'s')]))],
      ['angle-oblic',()=>relation('Classifica les dues rectes del dibuix. L’angle marcat fa 45°.', 'Secants obliqües','Es tallen però no formen un angle recte.',svg('Dues rectes es tallen amb un angle marcat de 45 graus.',[line(34,80,265,80),line(94,132,205,20),path('M173 80 A27 27 0 0 0 165 61'),label(182,65,'45°')]))]
    ]),
    task('calcular-meitat',1,'punt-mig-segment',[
      ['longitud-escrita',()=>half(true,'text')],['esquema-inclinat',()=>half(true,'visual')],['passarella',()=>half(true,'context')]
    ]),
    task('identificar-mediatriu',1,'mediatriu-segment',[
      ['equidistancia',()=>notable('Quina recta conté els punts que són a la mateixa distància dels extrems A i B?','Mediatriu','Els punts de la mediatriu són equidistants d’A i B.')],
      ['dues-condicions',()=>notable('Quina recta passa pel punt mig d’AB i és perpendicular al segment?','Mediatriu','La mediatriu compleix les dues condicions: punt mig i angle recte.')],
      ['tria-visual',()=>notable('Quina de les rectes A, B i C és la mediatriu de PQ?','B','B passa pel punt mig M de PQ i forma un angle recte. A no passa per M i C no és perpendicular.',svg('En el segment PQ, A el talla a l’esquerra del punt mig M i té marca de 90 graus; B talla a M i té la mateixa marca; C talla a M de manera inclinada.',[
        line(35,76,263,76),dot(35,76),dot(263,76),dot(149,76),line(89,25,89,121),line(149,25,149,121),line(97,120,204,29),right(89,76),right(149,76),label(81,19,'A'),label(143,19,'B'),label(203,25,'C'),label(146,98,'M'),label(25,99,'P'),label(263,99,'Q')
      ]),'Escriu A, B o C.')]
    ]),
    task('reconeixer-bisectriu',1,'bisectriu-angle',[
      ['propietat',()=>notable('Quina construcció divideix un angle en dues parts iguals?','Bisectriu','La bisectriu reparteix l’angle en dues amplituds iguals.')],
      ['marques-iguals',()=>notable('Com s’anomena OC en aquest dibuix?','Bisectriu','Les marques indiquen que els dos angles són iguals.',angle('equal'))],
      ['descartar',()=>item('Les marques indiquen que els dos angles resultants són diferents. OC és la bisectriu?', 'No',['Sí','Només si l’angle és recte','No es pot saber'],'La bisectriu exigeix dues amplituds iguals.','OC és interior, però no és la bisectriu perquè no divideix l’angle en dues parts iguals.',{art:angle('off'),alts:['no és la bisectriu','no es bisectriu'],hint:'Escriu sí o no.'})]
    ]),
    task('calcular-bisectriu',1,'bisectriu-angle',[
      ['angle-total',()=>half(false,'text')],['llegir-angle',()=>half(false,'visual')],['altra-part',()=>half(false,'other')]
    ]),
    task('punts-i-rectes',1,'alineacio-i-incidencia',[
      ['alineacio',()=>item('Quin punt no està alineat amb A i B?','D',['A','B','C'],'Comprova quin punt queda fora de la recta que passa per A i B.','D queda fora de la recta on hi ha A, C i B.',{art:svg('A, C i B són al mateix traç; D queda a sobre.',[line(25,96,274,96),dot(59,96),dot(143,96),dot(221,96),dot(194,48),label(54,117,'A'),label(139,117,'C'),label(218,117,'B'),label(191,36,'D')]),alts:['punt d','el punt d'],hint:'Escriu la lletra del punt.'})],
      ['pertinenca',()=>item('A és sobre la recta r i B n’és fora. Quin punt pertany a r?','A',['B','Tots dos','Cap'],'Un punt pertany a la recta si hi està situat.','A forma part de la recta r; B no.',{alts:['punt a','el punt a'],hint:'Escriu la lletra del punt.'})],
      ['recta-unica',()=>item('Quants punts diferents calen com a mínim per determinar una única recta?', '2',['0','1','3'],'Amb un sol punt es poden dibuixar moltes direccions.','Per dos punts diferents només hi passa una recta.',{alts:['dos','dos punts','2 punts'],hint:'Escriu el nombre de punts.'})]
    ]),
    task('deduir-dues-dades',2,'compondre-relacions-entre-rectes',[
      ['dues-paralleles',()=>medium('r ∥ s i s ∥ t. Com són r i t?', 'Paral·leles','r i t són paral·leles a s. Tenen la mateixa direcció i són diferents.')],
      ['parallela-i-perpendicular',()=>medium('Al dibuix, r ∥ s i la marca indica que t ⟂ s. Com són r i t?', 'Perpendiculars','t forma un angle recte amb s i també amb r, perquè r ∥ s.',svg('Dues rectes horitzontals r i s. Una tercera recta t les talla. A la intersecció de t amb s hi ha el quadradet.',[line(35,48,266,48),line(35,101,266,101),line(148,18,148,128),right(148,101),label(270,51,'r'),label(270,106,'s'),label(155,23,'t')]))],
      ['dues-perpendiculars',()=>medium('r ⟂ t i s ⟂ t. Com són r i s?', 'Paral·leles','Dues rectes diferents perpendiculars a una mateixa recta són paral·leles.')]
    ]),
    task('encadenar-tres-dades',2,'compondre-relacions-entre-rectes',[
      ['cadena-parallela',()=>medium('r ∥ s, s ∥ t i t ∥ u. Com són r i u?', 'Paral·leles',['De r ∥ s i s ∥ t deduïm r ∥ t.','Com que t ∥ u, r també és paral·lela a u.'])],
      ['perpendicularitat-transferida',()=>medium('r ∥ s, t ⟂ r i u ∥ t. Com són u i s?', 'Perpendiculars',['t ⟂ r i r ∥ s, així que t ⟂ s.','u ∥ t, per tant u també és perpendicular a s.'])],
      ['dues-perpendiculars-i-parallela',()=>medium('r ⟂ s, t ⟂ s i u ∥ t. Com són r i u?', 'Paral·leles',['r i t són perpendiculars a s, així que r ∥ t.','Com que u ∥ t, r i u són paral·leles.'])]
    ]),
    task('comprovar-conclusio',2,'compondre-relacions-entre-rectes',[
      ['correcta',()=>diagnosis('correcta')],['relacio-equivocada',()=>diagnosis('relacio-equivocada')],['confusio-coincidents',()=>diagnosis('confusio-coincidents')]
    ])
  ];
  root.MIElementsMastery=Object.freeze({key,tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),restart:()=>{
    root.MIPracticeMastery.clear(key);return root.MIPracticeMastery.create(tasks,{key});
  }});
})(window);

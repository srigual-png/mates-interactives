/* Problemes de mesura de Mesura de 2n: nuclis didàctics revisats, sense afegir N3. */
(function(root){
  'use strict';
  const key='mi.2eso.mesura.problemes.domini.v1',r=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  const dec=x=>String(Number(x.toFixed(8))).replace('.',',');
  const norm=x=>String(x).trim().toLowerCase().replace(/([a-z])\^?2/g,'$1²').replace(/([a-z])\^?3/g,'$1³');
  function mix(a){const out=a.slice();for(let i=out.length-1;i>0;i--){const j=r(0,i);[out[i],out[j]]=[out[j],out[i]];}return out;}
  const task=(id,level,rows)=>({id,family:id,level,cases:rows.map(([caseId,make])=>({id:caseId,make:()=>({...make(),familyId:id,diff:level})}))});
  function ex(type,q,c,wrong,guide,solution,check,facts,openHint,anchor){
    c=String(c);
    const choices=[...new Set(wrong.map(String))].filter(v=>!check(v));
    if(choices.length<3||!check(c))throw Error('Cas no vàlid: '+q);
    return {topicId:'problemes',course:'2n',type,question:q,correct:c,options:mix([c,...choices.slice(0,3)]),
      guide:[guide],solution:Array.isArray(solution)?solution:[solution],allowOpen:true,coverageOpenCheck:check,facts,openHint,familyAnchor:anchor};
  }
  function num(t,q,v,u,h,s,f,a){
    v=Number(v.toFixed(8));
    const show=x=>dec(x)+(u?' '+u:'');
    const check=x=>{
      const m=norm(x).match(/^(\d+(?:[,.]\d+)?)\s*([a-z²³%€]*)$/);
      return !!m&&Number(m[1].replace(',','.'))===v&&m[2]===u.toLowerCase();
    };
    const wrong=t===7?[v*100,v/10,v*2,v*10]:u==='%'?[v/100,v*2,v/2,v*10]:[v+1,v+2,v*10,v/10,v+3];
    return ex(t,q,show(v),wrong.map(show),h,s+' Resultat: '+show(v)+'.',check,f,
      u?'Escriu el valor i la unitat '+u+'.':'Escriu només el valor numèric.',a);
  }
  function choice(t,q,opts,i,h,s,f,a){
    const l=['A','B','C','D'];return ex(t,q+'<br>'+opts.map((v,j)=>'<b>'+l[j]+'.</b> '+v).join('<br>')+'<br>Escriu o tria la lletra.',
      l[i],l,h,s,x=>norm(x)===l[i].toLowerCase(),f,'Indica només la lletra.',a);
  }
  const tasks=[], pi=3.14, PI=' Fes servir π = 3,14.';
  // Cada fila canvia la decisió o les operacions, no només les dimensions.
  function group(id,level,anchor,rows){
    tasks.push(task(id,level,rows.map(([id,t,make])=>[id,()=>{
      const a=r(2,5),b=r(6,8),c=r(10,13);
      const [q,v,u,g]=make(a,b,c);
      return num(t,q,v,u,g,g,{id,a,b,c},anchor);
    }])));
  }
  group('capacitat-cilindre-directa',1,'model',[
    ['radi-cilindre',4,(a,b)=>['Un dipòsit cilíndric té radi '+a+' dm i altura '+b+' dm. Quants litres hi caben?'+PI,pi*a*a*b,'L','Calcula el volum en dm³ i recorda que cada dm³ és un litre.']],
    ['diametre-cilindre',4,(a,b)=>['Un dipòsit cilíndric té diàmetre '+2*a+' dm i altura '+b+' dm. Quants litres hi caben?'+PI,pi*a*a*b,'L','El radi és la meitat del diàmetre. Calcula πr²h en dm³.']],
    ['base-cilindre',4,(a,b)=>['La base d’un dipòsit cilíndric té àrea '+a*b+' dm². L’altura és '+b+' dm. Quants litres hi caben?',a*b*b,'L','Multiplica l’àrea de la base per l’altura i converteix de dm³ a litres.']]
  ]);
  group('comparar-mesures-mateixa-referencia',1,'validar',[
    ['diferencia-errors-absoluts',16,(a,b,c)=>['Una peça ha de fer '+c+' cm. A mesura '+(c-a)+' cm i B mesura '+(c+b)+' cm. En quants centímetres supera l’error absolut de B el d’A?',b-a,'cm','La referència és la mateixa. Resta les dues distàncies a la referència.']],
    ['relacio-errors',16,(a,b,c)=>['La referència és '+c+' cm. A mesura '+(c+a)+' cm i B mesura '+(c+2*a)+' cm. Per quin factor cal multiplicar l’error relatiu d’A per obtenir el de B?',2,'','Tots dos errors relatius tenen el mateix denominador; compara els errors absoluts.']],
    ['mateix-error-costats-oposats',16,(a,b,c)=>['La referència és '+c+' cm. A mesura '+(c-a)+' cm. B se situa per sobre de la referència però té el mateix error relatiu que A. Quina lectura ha fet B?',c+a,'cm','Amb la mateixa referència, el mateix error relatiu implica igual distància a la referència.']]
  ]);
  const est=[
    ['escala-alcada','Quina alçada és raonable per a una porta de classe?',['2 m','2 cm','2 dm','20 m'],0,'Una porta ha de permetre el pas d’una persona dreta.'],
    ['mida-una-pista','Quin ordre de mida té la llargada d’una pista d’handbol escolar?',['Mil·límetres','Desenes de metres','Desenes de quilòmetres','Centenars de quilòmetres'],1,'Una pista de joc fa diverses desenes de metres.'],
    ['capacitat-casso','Quina capacitat és raonable per a un cassó de cuina domèstic?',['2 mL','20 mL','2 L','200 L'],2,'La capacitat d’un cassó domèstic sol ser d’uns pocs litres.']
  ];
  tasks.push(task('estimar-resultat-context',1,est.map(([id,q,opts,i,g])=>[id,()=>choice(17,q,opts,i,g,g,{id},'validar')])));
  group('passar-unitats-superficie',1,'unitats',[
    ['metres-a-centimetres',18,a=>['Una làmina té '+a+' m² de superfície. Quants cm² són?',a*10000,'cm²','Com que 1 m són 100 cm, 1 m² són 10.000 cm².']],
    ['centimetres-a-metres',18,a=>['Una tela té '+a*1000+' cm² de superfície. Quants m² són?',a/10,'m²','Divideix els centímetres quadrats per 10.000.']],
    ['area-dimensions-mixtes',18,(a,b)=>['Una peça rectangular fa '+a+' m per '+10*b+' cm. Quina superfície té en m²?',a*b/10,'m²','Converteix el segon costat a metres abans de calcular l’àrea.']]
  ]);
  group('aigua-pluja',1,'interpretar',[
    ['recollida-directa',19,(a,b)=>['Cauen '+a+' mm de pluja sobre '+b+' m² de teulada. Si es recull tota l’aigua, quants litres s’obtenen?',a*b,'L','Cada mil·límetre sobre un metre quadrat equival a un litre.']],
    ['deduir-pluja',19,(a,b)=>['Una terrassa de '+b+' m² recull '+a*b+' L d’aigua uniformement. Quants mil·límetres de pluja han caigut?',a,'mm','Divideix els litres recollits per la superfície en metres quadrats.']],
    ['recollida-dues-teulades',19,(a,b,c)=>['Cauen '+a+' mm sobre dues teulades de '+b+' m² i '+c+' m². Quants litres es recullen si s’aprofita tota l’aigua?',a*(b+c),'L','Aplica la mateixa pluja a la suma de les dues àrees.']]
  ]);
  group('pintura-i-compra',2,'etapes',[
    ['paret-amb-finestra',1,(a,b)=>['Una paret fa '+b+' m × '+a+' m i té una finestra d’1 m². Un pot cobreix '+a+' m². Quants pots sencers cal comprar per a una capa?',b,'','Resta la finestra i divideix pel rendiment; arrodoneix la quantitat de pots cap amunt.']],
    ['dues-capes-de-pintura',1,(a,b)=>['Pintem dues capes sobre '+(a*b+1)+' m². Un pot cobreix '+a+' m² en una capa. Quants pots sencers necessitem?',2*b+1,'','Duplica la superfície, divideix pel rendiment i arrodoneix cap amunt.']],
    ['superficie-coberta',1,(a,b)=>['Tenim '+b+' pots que cobreixen '+a+' m² cadascun. Una paret té una obertura de 2 m². Quina superfície total màxima pot tenir la paret si només la part opaca rep una capa?',a*b+2,'m²','Multiplica el nombre de pots pel rendiment i torna a afegir la part que no es pinta.']]
  ]);
  group('recompte-de-rajoles',2,'unitats',[
    ['quadrades-paviment',2,(a,b)=>['Un rectangle fa '+a+' m × '+b+' m. Es cobreix amb rajoles de 50 cm × 50 cm sense juntes. Quantes rajoles calen?',4*a*b,'','Passa les mides a la mateixa unitat. Calcula quantes peces caben per fila i quantes files.']],
    ['rectangulars-orientacio',2,(a,b)=>['Un terra fa '+a+' m d’ample i '+b+' m de llarg. La rajola fa 25 cm d’ample i 50 cm de llarg i totes es col·loquen en aquest sentit, sense juntes. Quantes en calen?',8*a*b,'','Per l’amplada hi caben quatre rajoles per metre; per la llargada, dues.']],
    ['compra-caixes-rajoles',2,(a,b)=>['Un terra de '+a+' m × '+b+' m es cobreix amb rajoles de 50 cm × 50 cm sense juntes ni pèrdues. Les venen en caixes de 8. Quantes caixes senceres cal comprar?',Math.ceil(a*b/2),'','Troba les rajoles necessàries i arrodoneix cap amunt en dividir entre vuit.']]
  ]);
  group('diposit-parcial',2,'etapes',[
    ['capacitat-mig-ple',3,(a,b,c)=>['Un aquari de '+a+' × '+b+' × '+c+' dm és mig ple. Quants litres d’aigua conté?',a*b*c/2,'L','Multiplica les tres dimensions per obtenir la capacitat, i pren-ne la meitat.']],
    ['litres-que-falten',3,(a,b,c)=>['Un dipòsit rectangular de '+a+' × '+b+' × '+c+' dm és al 75% de la capacitat. Quants litres falten per omplir-lo?',a*b*c/4,'L','Troba la capacitat i pren la quarta part, que és el 25% restant.']],
    ['percentatge-ocupat',3,(a,b,c)=>['Un aquari de '+a+' × '+b+' × '+c+' dm conté '+dec(a*b*c/5)+' L. Quin percentatge de la capacitat està ocupat?',20,'%','Divideix els litres d’aigua pels litres de capacitat i multiplica per 100.']]
  ]);
  group('etiqueta-cilindrica',2,'model',[
    ['volta-completa',5,(a,b)=>['Un pot cilíndric té diàmetre '+2*a+' cm. Una etiqueta fa '+b+' cm d’alt i l’envolta just una vegada. Quina àrea té?'+PI,2*pi*a*b,'cm²','L’amplada és el perímetre de la base. Multiplica-la per l’altura de l’etiqueta.']],
    ['mitja-volta',5,(a,b)=>['Una etiqueta de '+b+' cm d’alt cobreix només mitja volta d’un pot de diàmetre '+2*a+' cm. Quina àrea té?'+PI,pi*a*b,'cm²','L’amplada és mitja circumferència. Multiplica-la per l’altura.']],
    ['altura-etiqueta',5,(a,b)=>['Una etiqueta envolta exactament un pot de diàmetre '+2*a+' cm i té '+dec(2*pi*a*b)+' cm² d’àrea. Quina altura té?'+PI,b,'cm','Divideix l’àrea per l’amplada, que és la longitud de la circumferència.']]
  ]);
  group('pitagores-en-context',2,'model',[
    ['diagonal-terra',6,a=>['Un terra rectangular de '+3*a+' m × '+4*a+' m té una junta diagonal que uneix vèrtexs oposats. Quant mesura?',5*a,'m','Aplica Pitàgores amb els costats com a catets i la diagonal com a hipotenusa.']],
    ['escala-llargada',7,a=>['Una escala recolzada arriba a '+4*a+' dm d’altura i té el peu a '+3*a+' dm de la paret. Quant mesura l’escala?',5*a,'dm','L’escala és la hipotenusa del triangle que formen la paret i el terra.']],
    ['escala-distancia-paret',7,a=>['Una escala de '+5*a+' dm arriba a '+4*a+' dm d’altura. A quina distància és el peu de la paret?',3*a,'dm','El peu és a la distància corresponent al catet que falta: arrel de la diferència de quadrats.']]
  ]);
  group('escala-en-context',2,'unitats',[
    ['mapa-a-realitat',8,(a,b)=>['En un mapa a escala 1:100.000, dos llocs són a '+a+' cm. Quants quilòmetres els separen?',a,'km','Multiplica per 100.000 en centímetres i divideix per 100.000 per passar a quilòmetres.']],
    ['realitat-a-mapa',8,(a,b)=>['Dos pobles són a '+2*a+' km. En un mapa a 1:200.000, quants centímetres els separen?',a,'cm','Converteix la distància real a centímetres i divideix-la pel denominador de l’escala.']],
    ['deduir-denominador',9,(a,b)=>['Una paret de '+a*b+' m ocupa '+a+' cm al plànol. A l’escala 1:n, quant val n?',100*b,'','Converteix els metres reals a centímetres i divideix pels centímetres al plànol.']]
  ]);
  group('ombres-en-context',2,'model',[
    ['trobar-alcada',10,(a,b)=>['Un pal de '+a+' m fa '+b+' m d’ombra. Al mateix instant un arbre fa '+2*b+' m d’ombra. Quina altura té l’arbre?',2*a,'m','Al mateix instant el quocient entre altura i ombra és el mateix.']],
    ['trobar-ombra',10,(a,b)=>['Un pal de '+a+' m fa '+b+' m d’ombra. Al mateix instant un arbre de '+3*a+' m quina llargada d’ombra fa?',3*b,'m','Si l’altura es triplica i l’angle del Sol és el mateix, l’ombra també.']],
    ['trobar-pal-referencia',10,(a,b)=>['Un arbre de '+4*a+' m fa '+4*b+' m d’ombra. Al mateix instant un pal fa '+b+' m d’ombra. Quina altura té el pal?',a,'m','L’ombra del pal és una quarta part de la de l’arbre; aplica el mateix factor a l’altura.']]
  ]);
  group('marcs-i-corones',2,'etapes',[
    ['franja-rectangular',11,(a,b)=>['Un jardí de '+a+' × '+b+' m es voreja exteriorment amb un camí d’1 m d’amplada. Quina àrea ocupa el camí?',(a+2)*(b+2)-a*b,'m²','Afegeix 2 m a cada dimensió externa i resta l’àrea del jardí.']],
    ['corona-radi-i-amplada',12,(a,b)=>['Una font circular de radi '+a+' m té un camí exterior d’1 m d’amplada. Quina àrea té el camí?'+PI,pi*((a+1)**2-a*a),'m²','Resta l’àrea interior de l’àrea del cercle amb radi un metre més gran.']],
    ['corona-dos-diametres',12,(a,b)=>['Un anell té diàmetres interior '+2*a+' cm i exterior '+2*b+' cm. Quina àrea ocupa?'+PI,pi*(b*b-a*a),'cm²','Divideix els diàmetres per dos i resta les àrees dels cercles.']]
  ]);
  group('capsa-sense-tapa',2,'model',[
    ['base-i-quatre-parets',13,(a,b,c)=>['Construïm una capsa sense tapa, de base '+a+' × '+b+' cm i altura '+c+' cm. Quants cm² de material fan falta?',a*b+2*c*(a+b),'cm²','Suma l’àrea de la base i la de les dues parelles de parets.']],
    ['falta-pintar-base',13,(a,b,c)=>['Una safata sense tapa fa '+a+' cm d’ample per '+b+' cm de llarg. Ja hem pintat les quatre parets interiors. Quina superfície interior queda per pintar?',a*b,'cm²','Només queda la base rectangular.']],
    ['afegir-tapa',13,(a,b,c)=>['Una capsa sense tapa té superfície exterior '+(a*b+2*c*(a+b))+' cm². La base fa '+a+' × '+b+' cm. Quina superfície exterior tindrà amb una tapa de la mida de la base?',2*a*b+2*c*(a+b),'cm²','Suma a la superfície inicial l’àrea rectangular de la tapa.']]
  ]);
  group('contorn-amb-obertures',2,'interpretar',[
    ['socol-i-porta',15,(a,b)=>['Una habitació rectangular fa '+a+' × '+b+' m i té una porta d’1 m. Quants metres de sòcol calen si no se’n posa on hi ha la porta?',2*(a+b)-1,'m','Calcula el perímetre i resta l’amplada de l’obertura.']],
    ['pressupost-tanca',14,(a,b,c)=>['Un hort de '+a+' × '+b+' m té una entrada de 2 m. La tanca val '+c+' euros per metre. Quant costa tancar la resta del contorn?',(2*(a+b)-2)*c,'€','Resta l’obertura del perímetre i multiplica pel preu per metre.']],
    ['dues-obertures',15,(a,b)=>['Una sala de '+a+' × '+b+' m té dues portes: una d’1 m i l’altra d’1,5 m. Quants metres de sòcol calen si no n’hi ha a les portes?',2*(a+b)-2.5,'m','Resta del perímetre la suma de les dues obertures.']]
  ]);
  group('altura-diposit-cilindric',2,'etapes',[
    ['altura-amb-radi',20,(a,b)=>['Un dipòsit cilíndric de radi '+a+' dm pot contenir '+dec(pi*a*a*b)+' L. Quina és l’altura útil en decímetres?'+PI,b,'dm','Converteix a dm³ i divideix per l’àrea de la base circular.']],
    ['altura-amb-diametre',20,(a,b)=>['Una cisterna cilíndrica de diàmetre '+2*a+' dm conté '+dec(pi*a*a*b)+' L quan és plena. Quina altura interior té?'+PI,b,'dm','Divideix el diàmetre per dos i utilitza l’àrea de la base per trobar l’altura.']],
    ['altura-nivell-aigua',20,(a,b)=>['En un dipòsit cilíndric vertical de radi '+a+' dm hi ha '+dec(pi*a*a*b/2)+' L d’aigua. A quina altura arriba?'+PI,b/2,'dm','El volum és el de l’aigua, no el del dipòsit sencer. Divideix pels dm² de la base.']]
  ]);
  root.MIMesuraMasteryProblemes2ESO=Object.freeze({key,tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),
    restart:()=>{root.MIPracticeMastery.clear(key);return root.MIPracticeMastery.create(tasks,{key});}});
})(window);

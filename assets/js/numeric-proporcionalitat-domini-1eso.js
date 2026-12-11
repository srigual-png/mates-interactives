/* Proporcionalitat directa: nou famílies validades, tres casos cadascuna. */
(function(root){
  'use strict';
  const key='mi.1eso.numeric.proporcionalitat.domini.v1';
  const P=root.MIProporcionalitat;
  const r=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  const fmt=x=>String(x).replace('.',',');
  const task=(family,level,rows)=>({id:family,family,level,cases:rows.map(([id,make])=>({id,make}))});
  function mix(a){const out=a.slice();for(let i=out.length-1;i>0;i--){const j=r(0,i);[out[i],out[j]]=[out[j],out[i]];}return out;}
  const decorate=(q,facts)=>({...q,topicId:'proporcionalitat',facts,theoryAnchor:q.proportionTheory,masteryOpenCheck:s=>P.matches(q.proportionAnswer,s)});
  function native(id,...fixed){
    return ()=>{
      let i=0;
      const ex=P.generate(id,(a,b)=>{
        const v=fixed[i++];if(v===undefined)return r(a,b);
        if(v<a||v>b)throw Error('Cas proporcional fora de rang: '+id);return v;
      });
      return decorate(ex,{oracle:id,values:ex.proportionData.values,data:ex.proportionData.reasoningData});
    };
  }
  function custom(type,q,answer,wrong,hint,sol,facts,{kind='number',label='Resultat',anchor=P.anchors[Number(type.slice(1,3))-1]}={}){
    const value=fmt(answer),model={kind,value:kind==='number'?String(answer):value};
    const reserve=kind==='number'?[1,-1,2,-2,3].map(x=>Number(answer)+x):[];
    const ex=[...new Set([...wrong,...reserve].map(fmt))].filter(v=>!P.matches(model,v));
    if(ex.length<3)throw Error('Distractors insuficients: '+q);
    const options=mix([value,...ex.slice(0,3)]);
    return decorate({type,familyId:type,question:q,correct:value,options,proportionAnswer:model,proportionTheory:anchor,theorySection:anchor,
      proportionFields:[{label,options:kind==='choice'?options:undefined}],guide:[hint],solution:Array.isArray(sol)?sol:[sol]},facts);
  }
  function choice(type,q,opts,answer,hint,sol,facts){return custom(type,q,opts[answer],opts,hint,sol,facts,{kind:'choice',label:'Resposta'});}
  function factor(mode){
    const a=r(2,7),y=r(3,8),k=r(2,5);
    const q=mode==='grow'?'Si x passa de '+a+' a '+a*k+' i inicialment y és '+y+', quin serà el nou valor de y?':
      mode==='shrink'?'Si x passa de '+a*k+' a '+a+' i inicialment y és '+y*k+', quin serà el nou valor de y?':
      'Si x passa de '+a+' a '+a*k+' i el nou valor de y és '+y*k+', quin era el valor inicial de y?';
    return custom('P02-factor','Dues magnituds són directament proporcionals. '+q,mode==='grow'?y*k:y,[y*k,y,y+k],
      'Aplica a les dues magnituds el mateix factor en el mateix sentit.',
      mode==='grow'?'x s’ha multiplicat per '+k+'; y també: '+y*k+'.':
      'Per recuperar el valor petit cal dividir el valor gran per '+k+': '+y*k+' ÷ '+k+' = '+y+'.',
      {oracle:'factor',x0:mode==='shrink'?a*k:a,x1:mode==='shrink'?a:a*k,y0:mode==='reverse'?null:mode==='shrink'?y*k:y,y1:mode==='reverse'?y*k:null},
      {anchor:'factor-i-taules'});
  }
  function table(xs,ys){
    return '<table class="mi-proportion-table"><caption>Magnituds x i y</caption><tbody><tr><th scope="row">x</th>'+
      xs.map(v=>'<td>'+v+'</td>').join('')+'</tr><tr><th scope="row">y</th>'+ys.map(v=>'<td>'+v+'</td>').join('')+'</tr></tbody></table>';
  }
  function optimize(mode){
    const A=r(6,10),B=r(11,15),a=r(3,5),b=r(6,8),u=4,v=3,H=5,goal=2*A+2*B,budget=r(20,33);
    const cost=mode==='cost';
    let best=cost?Infinity:0;
    for(let x=0;x<=u;x++){
      const y=cost?Math.max(0,Math.ceil((goal-x*A)/B)):Math.min(v,H-x,Math.floor((budget-a*x)/b));
      if(y<0||y>v)continue;
      best=cost?Math.min(best,a*x+b*y):Math.max(best,A*x+B*y);
    }
    const intro='La màquina A fabrica '+A*2+' peces en 2 h i costa '+a+' €/h; la B fabrica '+B*3+' peces en 3 h i costa '+b+' €/h. Totes dues treballen a ritme constant. Es poden usar fins a '+u+' h d’A i '+v+' h de B, sempre hores senceres, inclòs el zero. ';
    const q=cost?'Quin és el cost mínim per fabricar almenys '+goal+' peces?':
      'La suma de les hores de les dues màquines no pot passar de '+H+' i el pressupost és '+budget+' €. Quantes peces com a màxim es poden fabricar?';
    const rows=Array.from({length:u+1},(_,x)=>{
      const y=cost?Math.max(0,Math.ceil((goal-x*A)/B)):Math.min(v,H-x,Math.floor((budget-a*x)/b));
      return 'A = '+x+' h: '+(y<0||y>v?'cap opció':'B = '+y+' h; '+(cost?a*x+b*y+' €':A*x+B*y+' peces'))+'.';
    });
    return custom('P05',intro+q,best,[goal,budget,best+2],
      'Calcula els ritmes unitaris i prova les hores possibles d’A; per a cadascuna, dedueix les hores de B.',
      ['Els ritmes són '+A+' peces/h i '+B+' peces/h.',...rows,(cost?'Menor cost: ':'Major producció: ')+best+'.'],
      {oracle:'optimize',mode,A,B,a,b,u,v,H,goal,budget});
  }
  function sumCase(mode){
    const k=r(2,7),a=r(2,5),b=r(6,9),c=r(10,14),sx=a+b+c,sy=sx*k;
    return mode==='constant'?
      custom('P09','En una relació directament proporcional, la suma dels tres valors de x és '+sx+' i la dels tres valors corresponents de y és '+sy+'. Quina és la constant k = y/x?',k,[sx,sy,sy-sx],
        'Suma les tres igualtats y = k × x i aïlla k.','La suma de y és k vegades la suma de x: '+sy+' ÷ '+sx+' = '+k+'.',{oracle:'unit',x:sx,y:sy}):
      custom('P09','En una taula directament proporcional, els valors de x són '+a+', '+b+' i un desconegut. La suma de les y és '+sy+' i per x = '+a+', y = '+a*k+'. Quin és el valor desconegut de x?',c,[sx,sy,sx-a],
        'Calcula la constant i recupera la suma de les x.','k = '+k+'; la suma de x és '+sy+' ÷ '+k+' = '+sx+'. En restar '+a+' i '+b+' queda '+c+'.',
        {oracle:'xMissing',a,b,knownY:a*k,sumY:sy});
  }
  const tasks=[
    task('P01',1,[['reconeixer-preu-per-unitat-sense-quota',native('P01',undefined,undefined,undefined,0)],
      ['descartar-proporcionalitat-amb-quota-fixa',native('P01',undefined,undefined,undefined,1)],
      ['detectar-canvi-de-tarifa-segons-el-volum',()=>{
        const a=r(2,5),k=r(3,7),p=a*k,q=p+(a*(k-1));
        return choice('P01','La botiga cobra '+p+' € per '+a+' kg i '+q+' € pel doble de kg. Els imports indicats són compatibles amb proporcionalitat directa?',
          ['Sí, perquè els imports creixen','No, perquè el doble de kg no costa el doble','Sí, perquè els kg s’han duplicat','No, perquè un preu no pot dependre dels kg'],1,
          'Si una magnitud es duplica, l’altra també s’hauria de duplicar.','El doble de '+p+' € seria '+p*2+' €, no '+q+' €.',{oracle:'twice',a,p,q});
      }]]),
    task('P03',1,[['calcular-constant-amb-un-quocient-enter',native('P03')],['explicar-la-unitat-de-la-constant',native('P06')],
      ['calcular-una-constant-no-entera',()=>{
        const a=r(2,8)*2,k=r(2,5)+0.5,b=a*k;
        return custom('P03','En una relació directament proporcional, x = '+a+' correspon a y = '+b+'. Quina constant k = y/x s’hi aplica?',k,[a,b,k-0.5],
          'Divideix y entre x encara que el quocient no sigui enter.',b+' ÷ '+a+' = '+fmt(k)+'.',{oracle:'unit',x:a,y:b});
      }]]),
    task('P02-factor',1,[['escalar-cap-amunt',()=>factor('grow')],['reduir-les-dues-magnituds',()=>factor('shrink')],['recuperar-el-valor-anterior',()=>factor('reverse')]]),
    task('P02',2,[['obtenir-un-import-a-partir-del-valor-unitari',native('P02')],['traslladar-distancia-per-litre',native('P02-consum')],['comparar-preus-amb-quantitats-diferents',native('P07')]]),
    task('P04',2,[['validar-totes-les-columnes',native('P04')],['reparar-la-y-de-la-parella-erronia',native('P08')],
      ['reconstruir-la-x-duna-parella',()=>{
        const a=r(2,5),b=r(6,10),x=r(11,15),k=r(2,6);
        return custom('P04','Completa la x de l’última columna perquè la taula sigui directament proporcional.'+table([a,b,'□'],[a*k,b*k,x*k]),x,
          [x*k,x+k,x-k],'Les columnes completes donen el quocient y/x.','La constant és '+k+'; x = '+x*k+' ÷ '+k+' = '+x+'.',
          {oracle:'missingTable',a,y:a*k,target:x*k});
      }]]),
    task('P10',2,[['detectar-que-se-suma-en-lloc-descalar',native('P10')],
      ['corregir-el-resultat-de-lerror-additiu',()=>{
        const a=r(2,6),b=r(2,7),k=r(2,8);
        return custom('P10',a+' quaderns costen '+a*k+' €. Algú suma '+b+' als quaderns i també '+b+' euros al preu. Quant costen realment '+(a+b)+' quaderns al mateix preu unitari?',
          (a+b)*k,[a*k+b,a*k,a+b],'Cada quadern afegit costa el preu unitari, no un euro.','El preu unitari és '+k+' €; total '+(a+b)*k+' €.',
          {oracle:'extraCost',a,price:a*k,b});
      }],
      ['mesurar-quant-falla-lestimacio-additiva',()=>{
        const a=r(2,6),b=r(2,7),k=r(2,8);
        return custom('P10',a+' quaderns costen '+a*k+' €. Per a '+(a+b)+' quaderns algú prediu '+(a*k+b)+' € sumant el mateix increment. Quants euros de més cal pagar respecte d’aquesta predicció?',
          b*(k-1),[b*k,b,k],'Compara el cost proporcional amb el cost predit.','El preu correcte és '+(a+b)*k+' €. La diferència és '+b*(k-1)+' €.',
          {oracle:'errorCost',a,price:a*k,b});
      }]]),
    task('P05',3,[['maximitzar-produccio-amb-pressupost',native('P05')],['minimitzar-cost-amb-una-produccio-minima',()=>optimize('cost')],['maximitzar-amb-limit-dhores-i-pressupost',()=>optimize('max')]]),
    task('P09',3,[['reconstruir-una-y-a-partir-de-la-suma',native('P09')],['inferir-la-constant-de-dues-sumes',()=>sumCase('constant')],['reconstruir-una-x-des-de-la-suma-de-y',()=>sumCase('missing')]]),
    task('P11',3,[['una-parella-amb-model-proporcional-explicit',native('P11',undefined,undefined,undefined,1)],
      ['una-parella-sense-coneixer-el-model',native('P11',undefined,undefined,undefined,0)],
      ['dues-parelles-incompatibles-amb-proporcionalitat',()=>{
        const a=r(2,5),b=r(6,9),k=r(2,5),p=a*k,q=b*k+1;
        return choice('P11','En una tarifa desconeguda, '+a+' km costen '+p+' € i '+b+' km costen '+q+' €. Quina conclusió es pot treure abans d’intentar predir el cost d’un altre trajecte?',
          ['Les dades no poden correspondre a una tarifa directament proporcional','Les dades demostren que el preu per km és constant','El cost d’un altre trajecte s’obté sempre multiplicant per '+k,'Les dades fixen necessàriament una quota fixa de '+k+' €'],0,
          'Determina la constant que dona cada parella i comprova si coincideixen.',
          p+' ÷ '+a+' = '+k+', però '+q+' ÷ '+b+' no és '+k+'. Aquest model proporcional no funciona.',
          {oracle:'incompatible',a,b,p,q});
      }]])
  ];
  root.MINumericMasteryProportion=Object.freeze({key,tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),
    restart:()=>{root.MIPracticeMastery.clear(key);return root.MIPracticeMastery.create(tasks,{key});}});
})(window);

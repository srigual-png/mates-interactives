/* Vint famílies de Nombres decimals: tres casos estructurals per família. */
(function(root){
  'use strict';
  const key='mi.1eso.numeric.decimals.domini.v1';
  const D=root.MIDecimals,F=D.fmt;
  const r=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  const field=(label,value,extra={})=>({label,value:String(value),...extra});
  const fields=(...f)=>({kind:'fields',fields:f});
  const positions=['unitats','dècimes','centèsimes','mil·lèsimes'];
  function shuffle(xs){
    const out=xs.slice();for(let i=out.length-1;i>0;i--){const j=r(0,i);[out[i],out[j]]=[out[j],out[i]];}return out;
  }
  function decorate(q,facts){
    return {...q,topicId:'decimals',theoryAnchor:q.decimalsTheory,masteryOpenCheck:x=>D.matches(q.decimalsAnswer,x),facts};
  }
  function generated(id,...fixed){
    const code='D'+String(id).padStart(2,'0');
    return ()=>{
      let i=0;
      const q=D.generate(code,(a,b)=>{
        const v=fixed[i++];if(v===undefined)return r(a,b);
        if(v<a||v>b)throw Error('Cas decimal fora de rang: '+code);return v;
      });
      return decorate(q,{oracle:code,data:JSON.parse(q.practiceKey.slice(q.practiceKey.indexOf(':'+code+':')+5))});
    };
  }
  function ex(n,question,correct,options,hint,solution,facts,model,anchor=D.anchors[n-1]){
    correct=String(correct);model??=fields(field('Resultat',correct));
    const p=D.parse(correct),reserve=p?[1,-1,2,10,100].map(d=>F(p.n+d,p.p)):[];
    const valid=x=>D.matches(model,x);
    const wrong=[...new Set([...options,...reserve].map(String))].filter(x=>!valid(x));
    if(wrong.length<3||!valid(correct))throw Error('Cas decimal mal definit: '+question);
    const controls=model.fields?.length>1||model.fields?.[0]?.options?model.fields:undefined;
    return decorate({
      type:'D'+String(n).padStart(2,'0'),question,correct,options:shuffle([correct,...wrong.slice(0,3)]),
      guide:[hint],solution:Array.isArray(solution)?solution:[solution],decimalsTheory:anchor,decimalsAnswer:model,
      decimalsFields:controls,decimalsOptionLabels:controls?.length>1?controls.map(f=>f.label):undefined
    },facts);
  }
  function numCase(n,question,value,p,hint,proof,facts,wrong=[],model,anchor){
    return ex(n,question,F(value,p),wrong,hint,proof,facts,model,anchor);
  }
  const task=(family,level,rows)=>({id:family,family,level,cases:rows.map(([id,make])=>({id,make}))});
  function money(mode){
    const a=r(240,320),b=r(170,215),c=r(65,90),price=a+b+c;
    if(mode==='missing'){
      const paid=400;return numCase(6,'Els preus són '+[a,b,c].map(x=>F(x,2)+' €').join(', ')+'. Tens '+F(paid,2)+' €. Quants euros et falten?',price-paid,2,
        'Suma els preus i compara amb el pressupost.','Total: '+F(price,2)+' €. Et falten '+F(price-paid,2)+' €.',
        {oracle:'currency',values:[a,b,c],paid,mode});
    }
    const paid=1000,target=paid-a-b-c;
    return numCase(6,'Pagues 10 € per tres productes. Els dos primers costen '+F(a,2)+' € i '+F(b,2)+' € i et tornen '+F(c,2)+' €. Quant costava el tercer producte?',target,2,
      'Resta el canvi de la quantitat pagada abans de deduir el preu que falta.',
      'Has gastat '+F(paid-c,2)+' €. Resta els dos preus coneguts: '+F(target,2)+' €.',
      {oracle:'currency',values:[a,b,c],paid,mode});
  }
  function guarantee(mode){
    const a=r(45,76),e=r(1,4),n=r(4,8),lo=a-e,hi=a+e;
    const need=mode==='boundary'?n*lo:n*lo-1,capacity=mode==='none'?(n-1)*hi:n*hi+r(1,hi-1);
    const min=Math.ceil(need/lo),max=Math.floor(capacity/hi);
    const statement='Cada ampolla té '+F(a,2)+' L amb un error màxim de '+F(e,2)+' L. Cal garantir almenys '+F(need,2)+' L abocant ampolles senceres en un dipòsit de '+F(capacity,2)+' L sense vessar. ';
    const proof='Mínim garantit per ampolla: '+F(lo,2)+' L; màxim: '+F(hi,2)+' L. Fan falta almenys '+min+' ampolles i n’hi caben com a màxim '+max+'.';
    return numCase(13,statement+(mode==='boundary'?'Quantes ampolles com a màxim es poden abocar complint les dues condicions?':'Quin és el nombre mínim d’ampolles compatible? Escriu 0 si és impossible.'),
      min>max?0:mode==='boundary'?max:min,0,'Comprova la quantitat amb l’extrem inferior i la capacitat amb el superior.',proof,
      {oracle:'guarantee',a,e,need,capacity,mode},[min,max,Math.round(capacity/a),0]);
  }
  function bounds(mode){
    const a=r(3,8),b=r(2,7);
    const below=mode==='upper',x=a*10+(below?-1:1),y=b*10+(below?-1:1),v=a*b;
    const hint='Compara simultàniament els factors amb els seus enters veïns; són positius.';
    const correct=below?'Per sota de '+v:'Per sobre de '+v, choices=['Per sota de '+v,'Per sobre de '+v,'Igual a '+v,'No es pot deduir'];
    return ex(23,'Sense calcular el producte exacte, on és '+F(x,1)+' × '+F(y,1)+' respecte de '+a+' × '+b+' = '+v+'?',
      correct,choices,hint,'Tots dos factors són '+(below?'menors':'majors')+' que els enters de referència. '+correct+'.',
      {oracle:'bounds',x,y,v},fields(field('Comparació',correct,{options:choices})));
  }
  function between(mode){
    const base=r(12,86)*10;
    if(mode==='unique'){
      return ex(20,'Escriu l’únic decimal amb dues xifres decimals estrictament entre '+F(base,2)+' i '+F(base+2,2)+'.',F(base+1,2),
        [F(base,2),F(base+2,2),F(base-1,2)],'Passa a centèsimes i exclou els extrems.',
        'Només hi ha una centèsima estrictament entre les dues marques: '+F(base+1,2)+'.',
        {oracle:'between',lo:base,hi:base+2,p:2}, {kind:'between',lo:base,hi:base+2,p:2});
    }
    return numCase(20,'Quants nombres amb exactament tres xifres decimals hi ha estrictament entre '+F(base,2)+' i '+F(base+1,2)+'?',
      9,0,'Expressa els extrems en mil·lèsimes i no els comptis.',
      'Els extrems són '+F(base*10,3)+' i '+F((base+1)*10,3)+': hi ha nou mil·lèsimes interiors.',
      {oracle:'betweenCount',lo:base*10,hi:(base+1)*10});
  }
  function posDigit(p,askPosition){
    const digit=r(3,8),a=[1,0,2,0];a[p]=digit;
    const text=a[0]+','+a.slice(1).join(''),q=(askPosition?'Quina posició ocupa':'Quin valor posicional té')+' la xifra '+digit+' a '+text+'?';
    const h='Identifica la posició a partir de la coma, incloent-hi els zeros.';
    if(askPosition)return ex(14,q,positions[p],positions,h,'La xifra és a '+positions[p]+'.',
      {oracle:'digitPlace',text,digit},fields(field('Posició',positions[p],{options:positions})));
    return numCase(14,q,digit,p,h,'La xifra val '+F(digit,p)+'.',{oracle:'digitValue',text,digit});
  }
  function relError(mode){
    const a=mode==='rounded'?800:r(4,16)*100,c=mode==='rounded'?17:a/20;
    const b=a+c;
    const places=mode==='rounded'?1:0, v=Math.round((c*100*10**places)/a);
    return numCase(9,'El valor exacte és '+F(a,2)+' i l’aproximació és '+F(b,2)+'. Dona l’error relatiu en percentatge'+(places?', arrodonit a una dècima':'')+'.',
      v,places,'Divideix l’error absolut pel valor exacte, no per l’aproximació.',
      'La diferència és '+F(c,2)+'. Divideix-la pel valor exacte i multiplica per 100: '+F(v,places)+'%.',
      {oracle:'relative',exact:a,approx:b,places},[],fields(field('Error relatiu (%)',F(v,places),{unit:'%',...(places?{precision:places}:{})})));
  }
  function quotient(mode){
    const a=r(11,47), b=r(2,8), p=mode==='subunit'?2:1, d=mode==='subunit'?3:2;
    return numCase(18,'Calcula '+F(a*b,p+d)+' ÷ '+F(b,d)+'.',a,p,
      'Mou la coma del dividend i del divisor el mateix nombre de llocs fins que el divisor sigui enter.',
      'L’expressió equivalent és '+F(a*b,p)+' ÷ '+b+' = '+F(a,p)+'.',
      {oracle:'quotient',n:a*b,np:p+d,d:b,dp:d});
  }
  const tasks=[
    task('operacions-addicio-resta-decimals',2,[
      ['sumar-precisions-diferents',generated(1)],['restar-reagrupant-amb-zero',generated(17)],
      ['trobar-sumand-decimal-desconegut',()=>{
        const a=r(240,395),t=r(600,800);
        return numCase(17,'Quin decimal falta a '+F(a,2)+' + □ = '+F(t,2)+'?',t-a,2,
          'Desfés la suma amb una resta.',F(t,2)+' − '+F(a,2)+' = '+F(t-a,2)+'.',{oracle:'difference',a:t,b:a,p:2});
      }]
    ]),
    task('multiplicacio-decimals',2,[
      ['multiplicar-dues-decimes',generated(2)],['multiplicar-import-unitari-per-enters',generated(7)],
      ['trobar-factor-a-partir-del-producte',()=>{
        const a=r(15,35),b=r(11,19);
        return numCase(2,'Quin nombre cal multiplicar per '+F(b,1)+' per obtenir '+F(a*b,3)+'?',a,2,
          'Desfés el producte dividint els dos nombres donats.',
          F(a*b,3)+' ÷ '+F(b,1)+' = '+F(a,2)+'.',{oracle:'quotient',n:a*b,np:3,d:b,dp:1},[],undefined,'familia-decimals-factor-invers');
      }]
    ]),
    task('arrodoniment-decimals',1,[
      ['unitats-sense-canviar',generated(3,1432,0)],['decimes-amb-empat-i-pujada',generated(3,1650,1)],
      ['centesimes-amb-transport',generated(3,3998,2)]
    ]),
    task('conversio-fraccio-decimal',2,[
      ['fraccio-propia-a-decimal-exacte',generated(4)],['decimal-a-fraccio-irreductible',generated(5)],
      ['fraccio-impropia-a-decimal',()=>{
        const d=[4,5,8,20][r(0,3)],a=d+r(1,d-1),n=a*(1000/d);
        return numCase(4,'Expressa la fracció impròpia '+a+'/'+d+' amb un nombre decimal.',n,3,
          'El decimal ha de ser més gran que 1: fes el quocient.',
          a+' ÷ '+d+' = '+F(n,3)+'.',{oracle:'fractionDecay',a,d});
      }]
    ]),
    task('compra-i-canvi',2,[['obtenir-canvi-de-tres-productes',generated(6)],['pressupost-insuficient',()=>money('missing')],['recuperar-un-preu-amb-el-canvi',()=>money('price')]]),
    task('error-absolut',1,[
      ['aproximacio-per-defecte',generated(8,742)],['aproximacio-per-exces',generated(8,758)],['mesura-i-valor-coincideixen',generated(8,750)]
    ]),
    task('error-relatiu-percentual',2,[['percentatge-dun-error-per-defecte',generated(9)],['percentatge-dun-error-per-exces',()=>relError('over')],['error-no-enter-arrodonit',()=>relError('rounded')]]),
    task('divisio-unitaria-contextual',1,[
      ['preu-unitari-duna-compra',generated(10)],
      ['massa-mitjana-per-paquet-en-grams',()=>{
        const a=r(130,260),b=r(3,9);
        return numCase(10,b+' paquets pesen '+F(a*b,3)+' kg en total i tenen la mateixa massa. Quants grams pesa un paquet?',a,0,
          'Converteix el total a grams abans de repartir-lo.',
          'La massa total és '+a*b+' g; divideix per '+b+' i obtens '+a+' g.',{oracle:'quotient',n:a*b,np:0,d:b,dp:0});
      }],
      ['quocient-menor-que-la-unitat',()=>{
        const a=r(21,46),b=r(3,6);
        return numCase(10,'Reparteixes '+F(a*b,2)+' L en '+b+' recipients iguals. Quants litres toquen a cada recipient?',a,2,
          'Divideix el total pel nombre de recipients; el resultat és inferior a un litre.',
          F(a*b,2)+' ÷ '+b+' = '+F(a,2)+' L.',{oracle:'quotient',n:a*b,np:2,d:b,dp:0});
      }]
    ]),
    task('repartiment-amb-residu-decimal',2,[
      ['tall-amb-residu-positiu',generated(11,137,19)],['divisio-exacta-sense-residu',generated(11,144,18)],
      ['quanta-longitud-falta-per-un-tros-mes',()=>{
        const a=139,b=17,v=b-a%b;return numCase(11,'D’una cinta de '+F(a,1)+' m en talles trossos de '+F(b,1)+' m. Quants metres falten al tros sobrant perquè sigui complet?',v,1,
          'Troba el residu i resta’l de la llargada d’un tros sencer.',
          'Sobren '+F(a%b,1)+' m; en falten '+F(v,1)+' m.',{oracle:'nextPiece',a,b});
      }]
    ]),
    task('mitjana-decimal',2,[
      ['mitjana-exacta-amb-tres-decimals',generated(12,81,73,69,82,0)],
      ['mitjana-amb-arrodoniment-exigit',generated(12,67,84,71,81,1)],
      ['trobar-dada-que-falta-amb-mitjana-donada',()=>{
        const v=r(74,83),a=72,b=81,c=78,x=4*v-a-b-c;
        return numCase(12,'La mitjana de quatre notes és '+F(v,1)+'. Tres notes són '+[a,b,c].map(x=>F(x,1)).join('; ')+'. Quina és la quarta?',x,1,
          'Multiplica la mitjana pel nombre de notes per recuperar-ne la suma.',
          'Suma necessària: '+F(4*v,1)+'. Resta les tres notes conegudes: '+F(x,1)+'.',{oracle:'missingMean',v,notes:[a,b,c]});
      }]
    ]),
    task('garantia-amb-error-de-mesura',3,[['minim-amb-interval-compatible',()=>guarantee('minimum')],['marges-que-fan-impossible-la-garantia',()=>guarantee('none')],['maxim-amb-extrem-inferior-vinculant',()=>guarantee('boundary')]]),
    task('valor-posicional-decimal',1,[['anomenar-la-posicio-duna-decima',()=>posDigit(1,true)],['valor-duna-centessima-amb-zero-intermedi',()=>posDigit(2,false)],['reconeixer-millessimes-despres-de-dos-zeros',()=>posDigit(3,true)]]),
    task('comparacio-i-ordenacio-decimal',1,[
      ['reconeixer-equivalencia-amb-zero-final',generated(15,undefined,0)],
      ['ordenacio-de-tres-precisions',generated(15,undefined,1)],
      ['comparar-amb-mateixes-decimes-i-diferents-centessimes',()=>{
        const a=r(10,55),b=a*10+r(1,9),u=F(a,1),v=F(b,2),opts=['<','>','=','No es pot saber'];
        return ex(15,'Completa amb &lt;, &gt; o =: '+u+' □ '+v+'.','<',opts,
          'Escriu el primer nombre amb dues xifres decimals.',F(a*10,2)+' &lt; '+v+'.',
          {oracle:'compare',a:u,b:v},fields(field('Signe','<',{options:opts})));
      }]
    ]),
    task('recta-numerica-decimal',1,[
      ['ubicar-una-marca-des-de-lextrem',generated(16)],
      ['deduir-amplitud-dun-interval',()=>{
        const a=r(10,74)*10;
        return numCase(16,'Quin és el valor d’un sol interval entre dues marques consecutives?'+D.recta(a,4),1,2,
          'Divideix la diferència dels extrems en els deu intervals de la figura.',
          'La diferència és 0,10 i 0,10 ÷ 10 = 0,01.',{oracle:'step',a,b:a+10,intervals:10});
      }],
      ['comptar-salts-per-anar-dun-punt-a-un-altre',()=>{
        const a=r(14,86)*10,b=r(2,7);
        return numCase(16,'A la recta, cada interval val 0,01. Quants salts cap a l’esquerra calen per anar de '+F(a+b,2)+' a '+F(a,2)+'?'+D.recta(a,b),b,0,
          'Divideix la distància entre els nombres pel valor de cada salt.',
          'La separació és '+F(b,2)+', és a dir, '+b+' salts.',{oracle:'jumps',a,b:a+b,step:1});
      }]
    ]),
    task('divisio-decimal-per-decimal',2,[['convertir-divisor-amb-una-decimal',generated(18)],['convertir-divisor-amb-dues-decimals',()=>quotient('hundredths')],['quocient-inferior-a-u-amb-divisor-millessimal',()=>quotient('subunit')]]),
    task('operar-amb-potencies-de-deu',1,[
      ['multiplicar-decimal-per-cent',generated(19,undefined,2,0)],['dividir-enter-per-mil',generated(19,undefined,3,1)],
      ['reconstruir-la-potencia-donat-el-resultat',()=>{
        const a=r(21,87),b=r(1,3);
        return numCase(19,'Per quina potència de 10 s’ha multiplicat '+F(a,2)+' per obtenir '+F(a*10**b,2)+'?',10**b,0,
          'Compta quantes posicions ha canviat el valor de cada xifra.',
          'El valor s’ha multiplicat per '+10**b+'.',{oracle:'quotient',n:a*10**b,np:2,d:a,dp:2},[10,100,1000,10000]);
      }]
    ]),
    task('construccio-entre-decimals',1,[['escriure-qualsevol-centessima-interior',generated(20)],['trobar-lunica-centessima-que-hi-cap',()=>between('unique')],['comptar-millessimes-entre-centessimes',()=>between('count')]]),
    task('reconstruccio-xifra-amb-cotes',2,[
      ['deduir-decima-entre-dos-extrems-estrictes',generated(21)],
      ['reconstruir-centessima-amb-un-limit-inclos',()=>{
        const a=r(12,65)*10,d=r(2,8),lo=a+d,hi=a+d+1;
        return numCase(21,'Troba la xifra □ de '+F(a,2).slice(0,-1)+'□ perquè el nombre sigui almenys '+F(lo,2)+' però estrictament menor que '+F(hi,2)+'.',
          d,0,'El primer extrem s’admet i el segon no.',
          'L’única centèsima admesa és '+F(lo,2)+'.',{oracle:'digitBounds',base:a,step:1,lo,hi,openLo:false,openHi:true});
      }],
      ['reconstruir-xifra-dunitats-amb-interval-no-enter',()=>{
        const a=r(2,8),d=r(2,7),lo=a*10+d-3,hi=a*10+d+4;
        return numCase(21,'Completa □,'+d+' perquè sigui estrictament entre '+F(lo,1)+' i '+F(hi,1)+'. Escriu només la xifra.',
          a,0,'Els candidats amb la mateixa dècima estan separats per una unitat.',
          'L’únic candidat dins l’interval és '+F(a*10+d,1)+'.',{oracle:'digitBounds',base:d,step:10,lo,hi,openLo:true,openHi:true});
      }]
    ]),
    task('diagnosi-errors-operacions-decimals',2,[['error-per-moure-una-posicio-en-lloc-de-dues',generated(22,undefined,0)],['error-per-no-alinear-les-comes',generated(22,undefined,1)],['error-per-escalar-nomes-el-dividend',generated(22,undefined,2)]]),
    task('estimacio-producte-decimal',3,[['factors-a-banda-i-banda-del-referent',generated(23)],['acotar-amb-tots-dos-factors-per-sota',()=>bounds('upper')],['acotar-amb-tots-dos-factors-per-sobre',()=>bounds('lower')]])
  ];
  root.MINumericMasteryDecimals=Object.freeze({key,tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),
    restart:()=>{root.MIPracticeMastery.clear(key);return root.MIPracticeMastery.create(tasks,{key});}});
})(window);

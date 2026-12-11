/* Fraccions de 1r: tres casos estructurals per cada família de l’inventari. */
(function(root){
  'use strict';
  const key='mi.1eso.numeric.fraccions.domini.v1';
  const F=root.MIFraccions, frac=F.frac;
  const r=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  const code=n=>'F'+String(n).padStart(2,'0');
  const field=(label,value,kind='rational',other={})=>({label,value:String(value),kind,...other});
  const fields=(...f)=>({kind:'fields',fields:f});
  const show=f=>String(f.value);
  const decimal=x=>String(x).replace('.',',');
  function mix(a){const out=a.slice();for(let i=out.length-1;i>0;i--){const j=r(0,i);[out[i],out[j]]=[out[j],out[i]];}return out;}
  function decoration(q,facts){
    return {...q,topicId:'fraccions',facts,theoryAnchor:q.fractionsTheory,masteryOpenCheck:x=>F.matches(q.fractionsAnswer,x)};
  }
  function base(n,variant,...fixed){
    return ()=>{
      let i=0;
      const ex=F.generate(code(n),(a,b)=>{
        const x=fixed[i++];if(x===undefined)return r(a,b);
        if(x<a||x>b)throw Error('Cas de fraccions fora de rang: '+n);return x;
      },variant);
      return decoration(ex,{oracle:code(n),data:ex.fractionsData});
    };
  }
  function manual(n,question,mode,hint,solution,facts,wrong=[],anchor=F.anchors[n-1]){
    const correct=mode.kind==='fields'?mode.fields.map(show).join('; '):show(mode);
    const v=F.rational(correct),reserve=!v?[]:mode.kind==='integer'?[1,-1,2,-2,3].map(d=>v.n+d):
      [1,-1,2,-2,3].map(d=>(v.n+d)+'/'+v.d);
    const options=mix(F.options(mode,correct,[...wrong,...reserve]));
    const controls=mode.kind==='fields'?mode.fields.map(f=>({...f,integer:f.kind==='integer'})):mode.kind==='choice'?[{label:mode.label,value:correct,options}]:undefined;
    const type=F.familyInfo(code(n)).id;
    return decoration({type,familyId:type,question,correct,options,guide:[hint],solution:Array.isArray(solution)?solution:[solution],
      fractionsTheory:anchor,fractionsAnswer:mode,fractionsFields:controls,fractionsOptionLabels:mode.fields?.map(f=>f.label)},facts);
  }
  const task=(family,level,rows)=>({id:family,family,level,cases:rows.map(([id,make])=>({id,make}))});
  function rational(n,q,a,b,h,s,f,w=[],extra={},anchor){
    return manual(n,q,field('Fracció',frac(a,b),'rational',extra),h,s,f,w,anchor);
  }
  function integer(n,q,a,h,s,f,w=[],anchor){
    return manual(n,q,field('Resultat',a,'integer'),h,s,f,w,anchor);
  }
  function pair(n,q,v,h,s,f,w){
    return manual(n,q,fields(...v),h,s,f,w);
  }
  function conversion(kind){
    const den=[4,5,8,20][r(0,3)],n=r(1,den-1),p=kind==='percent'?[5,10,15,20,25,30,35,40,45,50,60,65,75,80,85,90][r(0,15)]:n*1000/den;
    const d=kind==='percent'?100:1000, given=kind==='percent'?p+'%':decimal(p/1000);
    return rational(10,'Expressa '+given+' com una fracció irreductible.',p,d,
      'Escriu primer la fracció segons el valor posicional o el significat del percentatge i simplifica.',
      given+' = '+p+'/'+d+' = '+frac(p,d)+'.',{oracle:'fraction',a:p,b:d},[],{irreducible:true});
  }
  function remaining(mode){
    const b=r(3,8),d=b+1,a=r(1,b-1),c=r(1,d-1),k=r(3,11),total=b*d*k,left=(b-a)*(d-c)*k;
    const head='D’un total de '+total+' peces, n’apartem '+a+'/'+b+' i després n’apartem '+c+'/'+d+' de les que queden. ';
    const remainingOnce=(b-a)*d*k;
    const detail='Primer queden '+remainingOnce+' peces; després, '+left+'.';
    return integer(13,head+(mode==='apartades'?'Quantes se n’han apartat en total?':
      'Quantes peces més s’haurien apartat si el segon grup també s’hagués calculat sobre el total inicial, en lloc de fer-ho sobre el restant?'),
      mode==='apartades'?total-left:a*c*k,'Calcula cada part sobre la base indicada i compara.',
      mode==='apartades'?detail+' S’han apartat '+(total-left)+' peces.':
      detail+' El segon grup hauria estat de '+c*b*k+' en comptes de '+c*(b-a)*k+' peces.',
      {oracle:'remaining',a,b,c,d,k,mode});
  }
  function rebuild(mode){
    const b=r(4,8),a=r(1,b-2),k=r(4,13),total=b*k;
    return integer(14,mode==='complement'?
      'Hem gastat '+a+'/'+b+' d’una col·lecció de fitxes. En queden '+(b-a)*k+'. Quantes n’hi havia al principi?':
      'En una cursa, la Laia ha fet '+(a+1)+'/'+b+' del recorregut i en Pol n’ha fet '+a+'/'+b+'. La Laia ha recorregut '+k+' metres més. Quants metres fa tot el recorregut?',
      total,'Expressa la quantitat coneguda com a fracció del total i troba quant val una part.',
      mode==='complement'?'Les '+(b-a)*k+' fitxes són '+(b-a)+'/'+b+' del total; una part val '+k+'. En total: '+total+'.':
      'La diferència és 1/'+b+'. Un '+b+'è del total són '+k+' m; total: '+total+' m.',
      {oracle:'rebuild',b,known:mode==='complement'?(b-a)*k:k,parts:mode==='complement'?b-a:1});
  }
  function successive(mode){
    const b=r(3,6),d=b+1,a=r(1,b-1),c=r(1,d-2),k=r(3,8),total=b*d*k,n=(b-a)*d*k,left=(d-c)*(b-a)*k,fixed=r(3,Math.min(9,left-1));
    if(mode==='first'){
      return rational(17,'En una caixa hi havia '+total+' peces. Se’n retira una primera fracció. Després, de les que queden, es retira '+c+'/'+d+'. En guardar '+fixed+' peces en una altra caixa, a la primera en resten '+(left-fixed)+'. Quina fracció del total inicial s’havia retirat en el primer pas?',
        a,b,'Desfés la retirada fixa i la segona fracció; compara amb l’inici.',
        'Abans de canviar de caixa n’hi havia '+left+'. Abans de la segona retirada n’hi havia '+left+' ÷ ('+(d-c)+'/'+d+') = '+n+'. Al principi se’n van retirar '+(total-n)+' de '+total+': '+frac(a,b)+'.',
        {oracle:'firstFraction',total,c,d,left:left-fixed,fixed});
    }
    return integer(17,'Es reparteix '+a+'/'+b+' d’un lot i després s’aparta '+c+'/'+d+' del que encara quedava. S’hi afegeixen '+fixed+' peces noves i al final n’hi ha '+(left+fixed)+'. Quantes peces hi havia inicialment?',
      total,'Desfés primer l’addició i després cadascun dels canvis fraccionaris, en ordre invers.',
      'Abans d’afegir: '+left+'. Abans d’apartar: '+left+' ÷ ('+(d-c)+'/'+d+') = '+n+'. Inicialment: '+n+' ÷ ('+(b-a)+'/'+b+') = '+total+'.',
      {oracle:'successive',a,b,c,d,left:left+fixed,fixed});
  }
  function between(mode){
    const d=r(6,12),a=r(1,d-4),hot=mode==='count'?a+3:a+1;
    return integer(23,mode==='count'?
      'Quantes fraccions amb denominador '+d+' hi ha estrictament entre '+frac(a,d)+' i '+frac(hot,d)+'?':
      'Es pot trobar cap fracció amb denominador '+d+' estrictament entre '+frac(a,d)+' i '+frac(hot,d)+'? Escriu el nombre de fraccions possibles.',
      hot-a-1,'Posa els dos extrems en el denominador indicat; no els comptis.',
      'Els numeradors vàlids han de ser estrictament entre '+a+' i '+hot+'. N’hi ha '+(hot-a-1)+'.',
      {oracle:'between',a,b:hot});
  }
  const tasks=[
    task('equivalencia-fraccions',1,[['simplificar-fins-al-final',base(1)],['produir-una-fraccio-equivalent',base(6,undefined,2,7)],['completar-un-numerador-amb-denominador-imposat',base(20)]]),
    task('suma-fraccions',2,[
      ['sumar-amb-el-mateix-denominador',base(2,'equal')],
      ['sumar-amb-denominadors-primers-entre-si',base(2,undefined,undefined,5,undefined,7)],
      ['sumar-amb-un-denominador-multiple-de-laltre',base(2,undefined,undefined,3,undefined,6)]
    ]),
    task('producte-fraccions',1,[
      ['producte-de-dues-fraccions-propies',base(3,undefined,2,5,3,7)],
      ['simplificacio-creuada-abans-de-multiplicar',base(3,undefined,3,8,4,7)],
      ['multiplicar-una-fraccio-per-un-enter',()=>{
        const a=r(2,6),b=r(7,9),c=r(3,8);return rational(3,'Calcula '+c+' × '+a+'/'+b+'.',c*a,b,
          'Escriu l’enter amb denominador 1 i multiplica.',c+'/1 × '+a+'/'+b+' = '+frac(c*a,b)+'.',{oracle:'fraction',a:c*a,b});
      }]
    ]),
    task('divisio-fraccions',1,[
      ['dividir-dues-fraccions-invertint-la-segona',base(4,undefined,2,5,3,7)],
      ['dividir-una-fraccio-per-un-enter',()=>{
        const a=r(2,6),b=r(7,9),c=r(3,8);return rational(4,'Calcula ('+a+'/'+b+') ÷ '+c+'.',a,b*c,
          'Multiplica per la inversa de l’enter.',a+'/'+b+' × 1/'+c+' = '+frac(a,b*c)+'.',{oracle:'fraction',a,b:b*c});
      }],
      ['dividir-un-enter-per-una-fraccio-propia',()=>{
        const a=r(2,6),b=r(7,9),c=r(3,8);return rational(4,'Calcula '+c+' ÷ ('+a+'/'+b+').',c*b,a,
          'L’invers de la segona fracció és més gran que 1.',c+'/1 × '+b+'/'+a+' = '+frac(c*b,a)+'.',{oracle:'fraction',a:c*b,b:a});
      }]
    ]),
    task('comparar-fraccions',1,[
      ['mateix-denominador-numeradors-diferents',base(5,undefined,2,7,3,7)],
      ['denominadors-diferents-fraccions-equivalents',base(5,undefined,2,4,4,8)],
      ['comparar-a-banda-i-banda-de-la-unitat',base(5,undefined,5,4,3,7)]
    ]),
    task('fraccio-quantitat',1,[
      ['calcular-una-fraccio-del-total',base(9)],['calcular-el-complement-en-unitats',base(7)],
      ['donar-part-i-complement-per-separat',()=>{
        const a=r(2,4),b=r(5,8),k=r(6,15),n=a*k,m=(b-a)*k;
        return pair(7,'D’una caixa de '+b*k+' fitxes en dones '+a+'/'+b+'. Quantes dones i quantes te’n queden, en aquest ordre?',
          [field('Fitxes donades',n,'integer'),field('Fitxes que queden',m,'integer')],
          'Calcula la part donada i resta-la del total.','En dones '+n+' i te’n queden '+m+'.',{oracle:'partPair',a,b,k},
          [m+'; '+n,n+'; '+(m+1),(n+1)+'; '+m,n+'; '+(m-1)]);
      }]
    ]),
    task('tipus-fraccio',1,[
      ['classificar-menor-que-la-unitat',base(8,undefined,undefined,6,undefined,undefined,4)],
      ['classificar-superior-a-la-unitat',base(8,undefined,undefined,6,undefined,undefined,8)],
      ['classificar-igual-a-la-unitat-segons-la-convencio',base(8,undefined,undefined,6,undefined,undefined,6)]
    ]),
    task('representacions-fraccio',1,[['fraccio-a-decimal-i-percentatge',base(10)],['decimal-a-fraccio',()=>conversion('decimal')],['percentatge-a-fraccio',()=>conversion('percent')]]),
    task('parts-disjuntes',2,[
      ['sumar-parts-disjuntes-amb-denominador-comu',base(11,'equal')],['sumar-parts-disjuntes-amb-denominadors-diferents',base(11,'different')],
      ['trobar-el-complement-després-de-combinar-parts',base(15)]
    ]),
    task('fraccio-duna-fraccio',2,[
      ['fraccio-duna-fraccio-i-quantitat',base(12)],
      ['trobar-quantitat-de-la-subpart-que-no-sutilitza',()=>{
        const b=r(4,8),d=r(3,6),a=r(1,b-1),c=r(1,d-1),k=r(4,11);
        return integer(12,'Reservem '+a+'/'+b+' d’un dipòsit de '+b*d*k+' litres per al reg. Al final només gastem '+c+'/'+d+' de la reserva. Quants litres de la reserva encara no hem gastat?',a*(d-c)*k,
          'No prenguis el complement de tot el dipòsit: treballa només amb la reserva.',
          'La reserva és de '+a*d*k+' L. Es gasten '+a*c*k+' L i en queden '+a*(d-c)*k+'.',{oracle:'reserve',a,b,c,d,k,mode:'remaining'});
      }],
      ['reconstruir-la-reserva-a-partir-duna-subpart',()=>{
        const b=r(4,8),d=r(3,6),a=r(1,b-1),c=r(1,d-1),k=r(4,11);
        return integer(12,'Hem reservat '+a+'/'+b+' d’un dipòsit de '+b*d*k+' litres. En gastem '+a*c*k+' litres per regar. Escriu només el numerador de la fracció gastada respecte de la reserva, si el denominador és '+d+'.',c,
          'Calcula el total de la reserva i després divideix-lo en les parts indicades.',
          'La reserva té '+a*d*k+' litres. Una '+d+'a part val '+a*k+' litres; se n’han gastat '+c+'.',{oracle:'reserve',a,b,c,d,k,mode:'numerator'});
      }]
    ]),
    task('retirades-successives',2,[['recompte-dallò-que-queda',base(13)],['recompte-del-total-retirat',()=>remaining('apartades')],['comparar-canvi-de-base-amb-base-fixa',()=>remaining('diferencia')]]),
    task('reconstruir-total',2,[['remuntar-des-de-la-part-coneguda',base(14)],['remuntar-des-del-complement',()=>rebuild('complement')],['remuntar-des-duna-diferencia-de-parts',()=>rebuild('difference')]]),
    task('comparar-i-restar',2,[
      ['identificar-la-primera-persona-i-calcular-diferencia',base(16,undefined,undefined,5,undefined,7,4,2)],
      ['identificar-la-segona-persona-i-calcular-diferencia',base(16,undefined,undefined,5,undefined,7,1,6)],
      ['detectar-empat-i-diferencia-nulla',()=>{
        const a=r(1,4),b=r(5,8),k=r(2,4),opts=['Laia','Marc','Empat'];
        return pair(16,'La Laia ha llegit '+a+'/'+b+' del seu llibre i en Marc '+a*k+'/'+b*k+' del seu. Qui n’ha llegit una fracció més gran? Quina diferència hi ha entre les fraccions?',
          [field('Persona o empat','Empat','choice',{options:opts}),field('Diferència','0/1')],
          'Comprova si els dos nombres són equivalents abans de restar.','La segona fracció equival a la primera. Empat i diferència zero.',
          {oracle:'tie',a,b,c:a*k,d:b*k},['Laia; 0','Marc; 0','Empat; 1/'+b]);
      }]
    ]),
    task('reconstruccio-successiva',3,[['desfer-dues-retirades-i-una-reserva-fixa',base(17)],['desfer-una-addicio-i-dues-retirades',()=>successive('total')],['trobar-la-primera-fraccio-retirada',()=>successive('first')]]),
    task('representacio-visual',1,[
      ['llegir-la-part-pintada-duna-unitat',base(18,undefined,undefined,undefined,undefined,undefined,8,3)],
      ['llegir-la-part-no-pintada',()=>{
        const d=r(5,9),a=r(2,d-1);return rational(18,'Quina fracció d’aquesta unitat <b>no</b> està pintada?'+F.drawing(a,d),d-a,d,
          'Compta les caselles en blanc, no les pintades.','Hi ha '+(d-a)+' caselles en blanc de '+d+'.',{oracle:'visual',a,d,kind:'blank'});
      }],
      ['llegir-una-unitat-completa-i-una-part',()=>{
        const d=r(5,9),a=r(2,d-1);return rational(18,'Els dos rectangles representen una unitat cadascun. Quina fracció d’<b>una</b> unitat equival a tota la part pintada?'+F.drawing(d,d)+F.drawing(a,d),d+a,d,
          'Una unitat completa equival a totes les parts d’un rectangle.','La part pintada suma '+d+'/'+d+' + '+a+'/'+d+' = '+frac(d+a,d)+'.',{oracle:'visual',a,d,kind:'multi'});
      }]
    ]),
    task('quocient-nombre-mixt',1,[
      ['interpretar-quocient-i-residu-en-un-repartiment',base(19)],
      ['convertir-un-mixt-a-fraccio-impropia',()=>{
        const d=r(4,8),a=r(1,d-1),n=r(1,4);
        return rational(19,'Expressa '+n+' unitats i '+a+'/'+d+' com una sola fracció.',n*d+a,d,
          'Expressa les unitats senceres en el mateix denominador.','Suma '+n*d+'/'+d+' i '+a+'/'+d+'.',{oracle:'mixedToFraction',n,d,a});
      }],
      ['resoldre-un-repartiment-sense-part-fraccionaria',()=>{
        const d=r(4,8),n=r(2,5);
        return pair(19,'Reparteix '+d*n+' pizzes entre '+d+' persones a parts iguals. Escriu les unitats senceres i la part fraccionària en forma de fracció, encara que sigui zero.',
          [field('Unitats senceres',n,'integer'),field('Part fraccionària','0/1','rational',{proper:true})],
          'Comprova si el repartiment té residu.','El quocient és '+n+' i el residu és zero, de manera que la part fraccionària és 0/'+d+'.',
          {oracle:'intSplit',total:d*n,d},[(n+1)+'; 0/1',n+'; 1/'+d,(n-1)+'; 2/'+d]);
      }]
    ]),
    task('diagnosticar-errors',2,[['detectar-suma-de-denominadors',base(21,undefined,undefined,undefined,undefined,undefined,0)],['detectar-canvi-nomes-del-numerador',base(21,undefined,undefined,undefined,undefined,undefined,1)],['detectar-canvi-nomes-del-denominador',base(21,undefined,undefined,undefined,undefined,undefined,2)]]),
    task('sumand-desconegut',2,[
      ['trobar-sumand-amb-denominadors-diferents',base(22,undefined,2,5,3,7)],
      ['trobar-complement-amb-resultat-enter',()=>{
        const a=r(1,4),b=r(5,7),n=r(2,4);
        return rational(22,'Completa '+a+'/'+b+' + □ = '+n+'.',n*b-a,b,
          'Expressa l’enter amb el denominador de la fracció i resta.',n+' = '+n*b+'/'+b+'; resta '+a+'/'+b+'.',{oracle:'wholeMissing',a,b,n});
      }],
      ['trobar-el-denominador-del-sumand-desconegut',()=>{
        const a=r(1,4),b=r(5,8),d=b+1,total=frac(a*d+b,b*d);
        return integer(22,'Completa '+a+'/'+b+' + 1/□ = '+total+'. Quin denominador falta?',d,
          'Resta el primer sumand: el denominador que busques és el de la fracció unitària resultant.',
          total+' − '+a+'/'+b+' = 1/'+d+'.',{oracle:'missingDen',a,b,total});
      }]
    ]),
    task('fraccio-intermedia',2,[['trobar-lunica-fraccio-intermedia-amb-denominador-fixat',base(23)],['comptar-fraccions-interiors',()=>between('count')],['detectar-interval-sense-fraccio-amb-el-denominador-fixat',()=>between('none')]])
  ];
  root.MINumericMasteryFractions=Object.freeze({key,tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),
    restart:()=>{root.MIPracticeMastery.clear(key);return root.MIPracticeMastery.create(tasks,{key});}});
})(window);

/* Percentatges de 1r: tretze famílies reals; tres casos estructurals per família. */
(function(root){
  'use strict';
  const key='mi.1eso.numeric.percentatges.domini.v1';
  const P=root.MIPercentatges;
  const r=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  const fmt=x=>String(x).replace('.',',');
  const money=c=>fmt((c/100).toFixed(2));
  function mix(a){const out=a.slice();for(let i=out.length-1;i>0;i--){const j=r(0,i);[out[i],out[j]]=[out[j],out[i]];}return out;}
  const task=(family,level,rows)=>({id:family,family,level,cases:rows.map(([id,make])=>({id,make}))});
  function decorate(q,facts){
    return {...q,topicId:'percentatges',facts,theoryAnchor:q.percentTheory,masteryOpenCheck:s=>P.matches(q.percentAnswer,s)};
  }
  function generated(id,...fixed){
    return ()=>{
      let i=0;
      const ex=P.generate(id,(a,b)=>{
        const x=fixed[i++];if(x===undefined)return r(a,b);
        if(x<a||x>b)throw Error('Cas percentual fora de rang: '+id);return x;
      });
      return decorate(ex,{oracle:id,values:ex.percentData,data:ex.reasoningData});
    };
  }
  function custom(type,q,answer,wrong,hint,sol,facts,{kind='number',unit='',integer=false,label='Resultat',anchor=P.familyInfo(type).anchor}={}){
    const value=kind==='number'?fmt(answer):String(answer),model={kind,value:String(answer),unit,integer};
    const reserve=kind==='number'?[1,-1,2,-2,3].map(d=>Number(answer)+d):[];
    const ex=[...new Set([...wrong,...reserve].map(x=>kind==='number'?fmt(x):String(x)))].filter(v=>!P.matches(model,v));
    if(ex.length<3)throw Error('Distractors insuficients: '+q);
    const options=mix([value,...ex.slice(0,3)]);
    return decorate({type,familyId:type,question:q,correct:value,options,percentAnswer:model,percentTheory:anchor,theorySection:anchor,
      percentFields:[{label,integer,options:kind==='choice'?options:undefined}],guide:[hint],solution:Array.isArray(sol)?sol:[sol]},facts);
  }
  function choice(type,q,opts,answer,hint,sol,facts){return custom(type,q,opts[answer],opts,hint,sol,facts,{kind:'choice',label:'Resposta'});}
  function total(mode){
    const b=r(8,21)*20,p=[15,25,35,45][r(0,3)],part=b*p/100;
    if(mode==='complement')return custom('Q03','El '+(100-p)+'% de l’alumnat ha assistit a una activitat. Les '+part+' persones restants no hi han assistit. Quantes persones formen el grup?',
      b,[part,part*100/(100-p),b+part],'Primer calcula el percentatge dels qui no hi han assistit.',
      part+' persones corresponen al '+p+'%; total: '+part+' × 100 ÷ '+p+' = '+b+'.',{oracle:'total',part,p},{integer:true,unit:'persones'});
    const extra=r(2,7);
    return custom('Q03','En un grup inicial, el '+p+'% són '+part+' persones. Després s’hi incorporen '+extra+' persones. Quantes persones hi ha ara en total?',
      b+extra,[b,part+extra,b-extra],'Reconstrueix primer el grup inicial; després suma les noves incorporacions.',
      'Total inicial: '+part+' × 100 ÷ '+p+' = '+b+'. Ara hi ha '+(b+extra)+' persones.',{oracle:'total',part,p,extra},{integer:true,unit:'persones'});
  }
  function complement(mode){
    const p=r(2,5)*10,q=r(1,3)*10,rest=100-p-q;
    if(mode==='rate')return custom('Q08','En una enquesta amb tres opcions excloents, el '+p+'% tria A, el '+q+'% tria B i la resta tria C. Quin percentatge tria C?',
      rest,[p+q,p,q],'Les tres categories han de sumar el 100%.','C = 100% − '+p+'% − '+q+'% = '+rest+'%.',
      {oracle:'complement',p,q},{unit:'%'});
    return custom('Q08','Les opcions A, B i C cobreixen tota una enquesta i cadascú només en pot triar una. A té el '+p+'% i C té el '+rest+'%. Quin percentatge té B?',
      q,[p,rest,p+rest],'Treu del 100% les dues categories conegudes.',
      'B = 100% − '+p+'% − '+rest+'% = '+q+'%.',{oracle:'complement',p,q:rest},{unit:'%'});
  }
  function offer(mode){
    const p=30,q=10,c=r(3,14),a=r(1,6),equal=100*c/(p-q),lo=equal-a,hi=equal+r(3,8);
    const head='Amb el mateix preu inicial enter en euros, A ofereix un '+p+'% de descompte. B ofereix un '+q+'% i després aplica un val de '+c+' €. ';
    const max=Math.ceil(equal)-1;
    return mode==='maxB'?
      custom('Q09',head+'Quin és el preu inicial enter més alt perquè B sigui estrictament més barata?',
        max,[Math.ceil(equal),max+2,c],'Compara el val amb l’estalvi extra percentual d’A; no comptis l’empat.',
        'B és més barata si el '+(p-q)+'% del preu és menor que '+c+' €, és a dir, si el preu és menor que '+equal+' €. Per tant el màxim és '+max+' €.',
        {oracle:'offersMax',p,q,c},{unit:'€',integer:true}):
      custom('Q09',head+'Si els preus inicials possibles van de '+lo+' € a '+hi+' €, extrems inclosos, per a quants preus A és més barata o empata?',
        hi-Math.ceil(equal)+1,[hi-Math.ceil(equal),hi-lo+1,hi-equal+2],'Compta els enters que compleixen el llindar, inclòs l’empat.',
        'A no és més cara si el '+(p-q)+'% del preu és almenys '+c+' €. Comptem de '+equal+' a '+hi+' inclosos.',
        {oracle:'offersCount',p,q,c,lo,hi},{integer:true});
  }
  const tasks=[
    task('Q01',1,[['calcular-part-amb-taxa-menor-que-cent',()=>generated('Q01',r(0,8))()],['calcular-part-superior-a-la-base',generated('Q01',12)],
      ['trobar-mig-per-cent-duna-quantitat',()=>{
        const b=r(4,12)*200;
        return custom('Q01','Calcula el 0,5% de '+b+'.',b/200,[b/2,b/20,b/100],'Mig per cent és la meitat de l’1%.',
          '1% de '+b+' és '+b/100+'; la meitat és '+b/200+'.',{oracle:'part',b,p:0.5});
      }]]),
    task('Q05',1,[['representar-una-part-de-la-unitat-com-a-percentatge',()=>r(0,1)?generated('Q05-fraccio-pct')():generated('Q10')()],
      ['percentatge-a-decimal',generated('Q05-pct-decimal')],['percentatge-a-fraccio-irreductible',generated('Q05-pct-fraccio')]]),
    task('Q02',2,[['trobar-percentatge-duna-part-coneguda',generated('Q02')],
      ['trobar-un-percentatge-decimal',()=>{
        const b=r(3,12)*8,part=b/8;
        return custom('Q02','De '+b+' persones, '+part+' han escollit una opció. Quin percentatge del grup són?',
          12.5,[part,12,0.125],'Divideix la part pel total abans de multiplicar per 100.',
          part+' ÷ '+b+' = 0,125; això és 12,5%.',{oracle:'ratio',part,b},{unit:'%'});
      }],
      ['comparar-percentatges-amb-la-mateixa-part-i-bases-diferents',()=>{
        const part=r(4,20),a=2*part,b=4*part,swap=r(0,1);
        return choice('Q02','Han respost '+part+' persones en cadascun de dos grups. A té '+(swap?a:b)+' persones i B en té '+(swap?b:a)+'. Quin grup té el percentatge de respostes més alt?',
          ['A','B','Són iguals','No es pot saber'],swap?0:1,'Les parts són iguals, però els totals no.',
          'La mateixa part és 50% del grup petit i 25% del grup gran.',{oracle:'ratioCompare',part,a:swap?a:b,b:swap?b:a});
      }]]),
    task('Q03',2,[['reconstruir-el-total-des-de-lexpressio-part-percentatge',generated('Q03-total')],['reconstruir-el-total-des-del-complement',()=>total('complement')],['reconstruir-total-i-incorporar-nous-membres',()=>total('extra')]]),
    task('Q04',2,[['calcular-preu-final-amb-augment',generated('Q04-augment')],['calcular-preu-final-amb-descompte',generated('Q04-descompte')],
      ['comparar-preu-amb-pressupost-despres-dun-augment',()=>{
        const b=r(7,15)*20,p=r(2,4)*10,budget=b+r(1,4)*5,final=b*(100+p)/100;
        return custom('Q04','Un article de '+b+' € puja un '+p+'%. Tens '+budget+' €. Quants euros et falten per comprar-lo?',
          final-budget,[final,b-budget,final-b],'Calcula primer el preu amb l’augment; resta-hi el pressupost.',
          'El nou preu és '+final+' €. Et falten '+(final-budget)+' €.',{oracle:'budgetDiff',b,p,budget},{unit:'€'});
      }]]),
    task('Q06',2,[['taxa-de-creixement',generated('Q06',undefined,undefined,0)],['taxa-de-reduccio',generated('Q06',undefined,undefined,1)],
      ['taxa-nulla-quan-no-hi-ha-canvi',()=>{
        const b=r(9,24)*10;
        return custom('Q06','Un club passa de '+b+' socis al gener a '+b+' socis al juny. Quina variació percentual hi ha hagut?',
          0,[100,1,-1],'Una variació compara la diferència amb la base inicial.','No hi ha cap canvi: 0 ÷ '+b+' × 100 = 0%.',
          {oracle:'variation',a:b,b},{unit:'%'});
      }]]),
    task('Q07',2,[['dos-descomptes-successius',generated('Q07',undefined,undefined,undefined,undefined,0)],
      ['un-augment-i-un-descompte',generated('Q07',undefined,undefined,undefined,undefined,1)],
      ['dos-augments-successius-sobre-bases-diferents',()=>{
        const b=r(5,15)*20,p=[10,20,25][r(0,2)],q=[10,15,20][r(0,2)],mid=b*(100+p),v=mid*(100+q)/100;
        return custom('Q07','Un preu inicial de '+b+' € puja primer un '+p+'% i després un '+q+'% més. Quin és el preu final?',
          v/100,[b*(100+p+q)/100,mid/100,b],'El segon augment s’aplica al preu del primer pas, no a l’inicial.',
          'Primer: '+money(mid)+' €. Final: '+money(v)+' €.',{oracle:'twoUp',b,p,q},{unit:'€'});
      }]]),
    task('Q08',2,[['obtenir-persones-duna-categoria-restant',generated('Q08')],['obtenir-percentatge-de-la-categoria-restant',()=>complement('rate')],['reconstruir-la-categoria-interior-des-de-la-resta',()=>complement('missing')]]),
    task('Q11',2,[['triar-oferta-amb-descompte-proporcional-mes-alt',generated('Q11',undefined,undefined,12,2,1,16)],['triar-oferta-amb-val-mes-avantatjos',generated('Q11',undefined,undefined,4,0,2,10)],['detectar-empat-entre-ofertes',generated('Q11',undefined,undefined,10,0,1,20)]]),
    task('Q13',2,[['calcular-augment-en-punts-percentuals',generated('Q13',undefined,undefined,undefined,undefined,0)],['calcular-reduccio-en-punts-percentuals',generated('Q13',undefined,undefined,undefined,undefined,1)],
      ['distingir-punts-percentuals-de-percentatge-relatiu',()=>{
        const a=[20,30,40,50,60][r(0,4)],b=1.5*a;
        return choice('Q13','Una taxa passa del '+a+'% al '+b+'%. Quina frase diferencia bé el canvi en punts percentuals del canvi relatiu?',
          ['Augmenta '+(b-a)+' punts percentuals i un 50% en relació amb la taxa inicial','Augmenta 50 punts percentuals i un '+(b-a)+'% en relació amb la taxa inicial','Augmenta '+(b-a)+' punts i també un '+(b-a)+'% relatiu','Augmenta 50 punts i també un 50% relatiu'],0,
          'Resta les taxes per obtenir punts; divideix la diferència per la taxa inicial per obtenir el canvi relatiu.',
          'La diferència és '+(b-a)+' punts. Dividida per '+a+' dona 0,5: 50% relatiu.',{oracle:'pointsVsRate',a,b});
      }]]),
    task('Q03-preu-inicial',3,[['recuperar-preu-a-partir-dun-descompte',generated('Q03-descompte')],['recuperar-preu-a-partir-dun-augment',generated('Q03-augment')],
      ['desfer-val-fix-i-descompte-en-ordre-invers',()=>{
        const b=r(6,15)*20,p=[15,20,25,30][r(0,3)],c=r(3,15),final=b*(100-p)/100-c;
        return custom('Q03-preu-inicial','Un article costa '+final+' € després d’un descompte del '+p+'% i, a continuació, d’un val de '+c+' €. Quin era el preu inicial?',
          b,[final+c,final*(100+p)/100,final*100/(100-p)],'Reverteix primer el val i després divideix pel factor del descompte.',
          'Abans del val costava '+(final+c)+' €. Això és el '+(100-p)+'% del preu inicial: '+b+' €.',{oracle:'recover',final,p,c},{unit:'€'});
      }]]),
    task('Q09',3,[['trobar-primer-enter-que-fa-millor-el-descompte-proporcional',generated('Q09')],['trobar-ultim-enter-que-fa-millor-el-val',()=>offer('maxB')],['comptar-preus-que-superen-o-igualen-el-llindar',()=>offer('count')]]),
    task('Q12',3,[['detectar-la-base-incorrecta-en-augment-i-retorn',generated('Q12')],
      ['detectar-la-base-incorrecta-en-dos-descomptes',()=>{
        const b=r(8,19)*20,p=[10,20,25][r(0,2)],mid=b*(100-p),v=mid*(100-p)/100;
        return choice('Q12','Un article de '+b+' € té dos descomptes successius del '+p+'%. Algú diu que equivalen a restar el '+2*p+'% del preu inicial. Quin error hi ha?',
          ['El segon descompte s’aplica sobre el preu ja rebaixat','El segon descompte s’aplica sempre sobre el doble del preu inicial','Cal comptar l’article dues vegades','Amb dos descomptes el preu sempre puja'],0,
          'Determina la base de cada descompte.','Després del primer val '+money(mid)+' €. El segon s’aplica sobre aquest preu i deixa el preu en '+money(v)+' €.',
          {oracle:'base2',b,p});
      }],
      ['trobar-descompte-necessari-per-desfer-un-augment',()=>{
        const b=r(8,19)*20,p=[25,100,150][r(0,2)],up=b*(100+p)/100,v=100*(up-b)/up;
        return custom('Q12','Un article de '+b+' € puja un '+p+'%. Quin percentatge de descompte sobre el <b>nou</b> preu el torna al preu inicial?',
          v,[p,100-p,p/2],'La diferència en euros és la mateixa, però la base ara és el preu nou.',
          'Nou preu: '+up+' €. La baixada és de '+(up-b)+' € sobre '+up+' €, o sigui '+v+'%.',
          {oracle:'undoGrowth',b,p},{unit:'%'});
      }]])
  ];
  root.MINumericMasteryPercent=Object.freeze({key,tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),
    restart:()=>{root.MIPracticeMastery.clear(key);return root.MIPracticeMastery.create(tasks,{key});}});
})(window);

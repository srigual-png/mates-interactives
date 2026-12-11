/* Onze famílies validades de jerarquia: tres casos cadascuna. */
(function(root){
  'use strict';
  const key='mi.1eso.numeric.jerarquia.domini.v1';
  const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  function mix(a){const out=a.slice();for(let i=out.length-1;i>0;i--){const j=rnd(0,i);[out[i],out[j]]=[out[j],out[i]];}return out;}
  const number=input=>{
    const v=String(input).trim().replace(/−/g,'-');
    if(!/^-?\d+$/.test(v)&&! /^-?\d{1,3}(?:[.\s]\d{3})+$/.test(v))return NaN;
    return Number(v.replace(/[.\s]/g,''));
  };
  const display=x=>Array.isArray(x)?x.map(display).join('; '):String(x).replace(/^-(?=\d)/,'−');
  const normal=s=>String(s).trim().replace(/\s+/g,'').replace(/[xX·*]/g,'×').replace(/[/:]/g,'÷').replace(/−/g,'-').replace(/\[/g,'(').replace(/\]/g,')');
  function ex(q,result,w,h,s,anchor,type,facts,{check,hint}={}){
    const c=display(result),n=typeof result==='number',array=Array.isArray(result);
    const valid=check||(array?x=>{const a=String(x).split(';');return a.length===result.length&&a.every((z,i)=>number(z)===result[i]);}:n?
      x=>number(x)===result:x=>normal(x)===normal(c));
    const reserve=n?[result+1,result-1,result+2,result+3]:[];
    const wrong=[...new Set([...w,...reserve].filter(x=>typeof x!=='number'||Number.isSafeInteger(x)).map(display))].filter(x=>!valid(x));
    if(wrong.length<3)throw new Error('Distractors insuficients: '+q);
    return {topicId:'jerarquia',type,question:q,correct:c,options:mix([c,...wrong.slice(0,3)]),guide:[h],solution:Array.isArray(s)?s:[s],
      theoryAnchor:anchor,masteryOpenCheck:valid,coverageHint:hint||(array?'Escriu els valors en l’ordre demanat, separats per «;».':'Escriu només la resposta demanada.'),facts};
  }
  const task=(family,level,rows)=>({id:family,family,level,cases:rows.map(([id,make])=>({id,make}))});
  const N=n=>typeof n==='number',A=(o,l,r)=>[o,l,r];
  const add=(l,r)=>A('+',l,r),sub=(l,r)=>A('-',l,r),mul=(l,r)=>A('*',l,r),div=(l,r)=>A('/',l,r),pow=(l,r)=>A('^',l,r);
  function val(t){
    if(N(t))return t;
    const a=val(t[1]),b=val(t[2]);
    return ({'+':()=>a+b,'-':()=>a-b,'*':()=>a*b,'/':()=>a/b,'^':()=>a**b})[t[0]]();
  }
  const calculate=(expr,t,w,h,anchor,type,question)=>ex(
    (question||'Calcula el resultat:')+' <b>'+expr+'</b>.',val(t),w,h,expr+' = '+display(val(t))+'.',anchor,type,{oracle:'tree',t});
  const showChoices=rows=>'<br>'+rows.map(([k,v])=>'<b>'+k+'.</b> '+v).join('<br>');
  function choose(q,rows,k,h,s,anchor,type,facts){
    return ex(q+showChoices(rows),k,rows.map(([k])=>k).filter(x=>x!==k),h,s,anchor,type,facts,
      {check:x=>{const v=String(x).trim();return v.toUpperCase()===k||normal(v)===normal(rows.find(x=>x[0]===k)[1]);},
       hint:'Escriu la lletra de l’opció.'});
  }
  function optimize(q,options,h){
    const eligible=options.map(([str,t])=>({str,t,n:val(t)})).filter(x=>x.n>0&&Number.isInteger(x.n));
    const r=Math.min(...eligible.map(x=>x.n)),wins=eligible.filter(x=>x.n===r);
    const formatted=options.map(([s,t])=>s+' = '+display(val(t))).join('; ');
    return ex(q+' Quin és el <b>menor resultat positiu enter</b>?<br>'+options.map(([s])=>'<b>'+s+'</b>').join('<br>'),r,
      options.map(([,t])=>val(t)),h,formatted+'. El menor resultat admissible és '+r+' (amb '+wins[0].str+').',
      'resultat-positiu','parentesis-resultat-positiu',{oracle:'minPositive',options:options.map(([,t])=>t)});
  }
  function repair(q,lines,step,correct,h,s){
    const other=step===lines.length?step-1:step+1;
    return ex(q+'<br>'+lines.map((l,i)=>'<b>Pas '+(i+1)+':</b> '+l).join('<br>')+
      '<br>Escriu <b>el número del primer pas incorrecte i després el resultat final correcte</b>.',[step,val(correct)],
      [[other,val(correct)],[step,val(correct)+1],[other,val(correct)+1]],h,s,'reparar-error','F05',
      {oracle:'repair',step,correct});
  }
  function reconstruct(q,options,target,h,s){
    const keys=['A','B','C','D'],w=options.map(([,t],i)=>val(t)===target?i:-1).filter(i=>i>=0);
    if(w.length!==1)throw new Error('Reconstrucció ambigua');
    return choose(q,options.map(([s],i)=>[keys[i],s]),keys[w[0]],h,s,'reconstruir-expressio','F06',
      {oracle:'reconstruct',target,tests:options.map(([,t])=>t),keys});
  }
  const tasks=[
    task('precedencia-productes-i-operacions',1,[
      ['producte-despres-duna-suma',()=>{
        const a=rnd(3,8),c=rnd(2,5),d=rnd(3,7);return calculate(a+' + '+c+' × '+d,add(a,mul(c,d)),[(a+c)*d,a+c+d,c*d],'El producte es calcula abans que la suma.','multiplicacions',1);
      }],
      ['quocient-abans-de-restar',()=>{
        const d=rnd(2,5),r=rnd(3,6),a=rnd(15,22),n=d*r;return calculate(a+' − '+n+' ÷ '+d,sub(a,div(n,d)),[a-n-d,a-r-1,a+n/d],'Fes primer la divisió.','multiplicacions',2);
      }],
      ['resoldre-dos-productes',()=>{
        const a=rnd(2,4),c=rnd(4,6),d=rnd(3,5),e=rnd(7,9);return calculate(a+' × '+c+' + '+d+' × '+e,add(mul(a,c),mul(d,e)),[a*c+d+e,a*(c+d)*e,a+c+d+e],
          'Fes els dos productes i després suma els resultats.','multiplicacions',1);
      }]
    ]),
    task('operacions-equivalents-esquerra-dreta',1,[
      ['resta-seguida-duna-suma',()=>{
        const a=rnd(21,30),b=rnd(7,12),c=rnd(3,6);return calculate(a+' − '+b+' + '+c,add(sub(a,b),c),[a-b-c,a+b+c,a+c],
          'Suma i resta tenen la mateixa prioritat; comença per l’esquerra.','esquerra-dreta','L01');
      }],
      ['divisio-seguida-dun-producte',()=>{
        const b=rnd(3,6),q=rnd(4,7),a=b*q,c=rnd(2,4);return calculate(a+' ÷ '+b+' × '+c,mul(div(a,b),c),[a/b/c,a*b*c,q],
          'Multiplicació i divisió tenen el mateix rang: fes les operacions d’esquerra a dreta.','esquerra-dreta','L01');
      }],
      ['dues-divisions-consecutives',()=>{
        const b=rnd(3,6),c=rnd(2,4),q=rnd(4,8),a=b*c*q;return calculate(a+' ÷ '+b+' ÷ '+c,div(div(a,b),c),[a*c/b,a/(b+c),a/b],
          'La primera divisió és la que queda a l’esquerra. Després divideixes el resultat.','esquerra-dreta','L01');
      }]
    ]),
    task('identificar-o-fer-el-primer-pas',1,[
      ['identificar-operacio-prioritaria',()=>choose('A <b>18 − 4 × 3 + 2</b>, quina operació cal fer primer?',
        [['A','18 − 4'],['B','4 × 3'],['C','3 + 2'],['D','18 + 2']],'B','Prioritza el producte abans de la suma o resta.',
        'Primer cal calcular 4 × 3.','primer-pas','F01',{oracle:'choice',key:'B'})],
      ['calcular-nomes-el-primer-pas',()=>{
        const a=rnd(8,12),b=rnd(2,5),c=rnd(4,6);
        return ex('A <b>'+a+' + '+b+' × '+c+'</b>, quin és el resultat <b>només de la primera operació</b>?',b*c,[a+b,b+c,a+b*c],
          'Atura’t després de fer la multiplicació.','El primer resultat és '+b+' × '+c+' = '+b*c+'.','primer-pas','F02',{oracle:'tree',t:mul(b,c)});
      }],
      ['reescriure-la-linia-despres-del-primer-calcul',()=>{
        const a=rnd(14,19),b=rnd(3,5),q=rnd(4,8),c=b*q;
        return choose('Com queda <b>'+a+' − '+c+' ÷ '+b+'</b> després de fer només el primer pas?',
          [['A',a+' − '+q],['B',a+' − '+c*b],['C',(a-c)+' ÷ '+b],['D',a+' − '+b]],
          'A','Substitueix la divisió pel seu resultat i deixa pendent la resta.','La divisió dona '+q+'; queda '+a+' − '+q+'.','un-sol-pas','F02',{oracle:'choice',key:'A'});
      }]
    ]),
    task('potencies-dins-expressions-combinades',2,[
      ['potencia-abans-de-multiplicar',()=>{
        const a=rnd(2,5),b=rnd(3,7),c=rnd(3,7);return calculate(a+'² × '+b+' + '+c,add(mul(pow(a,2),b),c),[a*2*b+c,(a*b)**2+c,a*a*(b+c)],
          'Primer eleva al quadrat, després multiplica i finalment suma.','potencies',3);
      }],
      ['potencia-dins-parèntesi',()=>{
        const a=rnd(2,5),b=rnd(2,4),c=rnd(2,5);return calculate(a+' × ('+b+'² + '+c+')',mul(a,add(pow(b,2),c)),[(a*b)**2+c,a*b*b+c,a*(b+c)**2],
          'Resol la potència i la suma dins del parèntesi abans de multiplicar.','potencies',6);
      }],
      ['combinar-un-quadrat-i-un-cub',()=>{
        const a=rnd(3,6),b=rnd(2,4),c=rnd(2,5);return calculate(a+'² + '+b+'³ − '+c,sub(add(pow(a,2),pow(b,3)),c),[2*a+b**3-c,a*a+b*3-c,a*a+b**3+c],
          'Calcula primer les dues potències.','potencies',3);
      }]
    ]),
    task('operar-amb-parentesis-i-claudators',2,[
      ['sumar-abans-de-multiplicar',()=>{
        const a=rnd(5,9),b=rnd(3,6),c=rnd(3,5);return calculate('('+a+' + '+b+') × '+c,mul(add(a,b),c),[a+b*c,a*b+c,a+b+c],'Fes la suma de l’interior abans de multiplicar.','parentesis',4);
      }],
      ['claudator-amb-parentesi-imbricat',()=>{
        const a=rnd(3,6),b=rnd(18,25),c=rnd(4,7),d=rnd(3,5);return calculate(a+' × ['+b+' − ('+c+' + '+d+')]',mul(a,sub(b,add(c,d))),[a*(b-c+d),a*b-c-d,b-c-d],
          'Resol de dins cap enfora: parèntesi, claudàtor i producte.','claudators',8);
      }],
      ['dividir-un-grup-primer-resolt',()=>{
        const b=rnd(3,6),c=rnd(3,5),d=2,a=b*c+2;return calculate('['+a+' + '+b+' × '+c+'] ÷ '+d,div(add(a,mul(b,c)),d),[a+b*c/d,(a+b)*c/d,a+b*c],
          'Dins el claudàtor, fes primer el producte. Divideix quan tinguis el total.','claudators',9);
      }]
    ]),
    task('modelitzar-i-calcular-contextos',2,[
      ['comprar-amb-cost-fix',()=>{
        const a=rnd(3,7),p=rnd(4,8),c=rnd(2,5),n=a*p+c;return ex('Compres '+a+' entrades a '+p+' € i pagues '+c+' € de gestió en total. Quants euros pagues?',n,
          [a*(p+c),a+p+c,a*p],'La taxa és un únic cost addicional.','Expressió: '+a+' × '+p+' + '+c+' = '+n+' €.','problemes',7,{oracle:'tree',t:add(mul(a,p),c)});
      }],
      ['sumar-abans-dun-repartiment',()=>{
        const a=rnd(12,18)*3,b=rnd(4,8)*3,d=3,n=(a+b)/d;return ex('Hi ha '+a+' fitxes i n’arriben '+b+' més. Reparteixes totes les fitxes en '+d+' grups iguals. Quantes n’hi ha a cada grup?',n,
          [a+b/d,a/d+b,a+b],'Suma els dos recomptes abans de fer el repartiment.','Expressió: ('+a+' + '+b+') ÷ '+d+' = '+n+'.','problemes',7,{oracle:'tree',t:div(add(a,b),d)});
      }],
      ['cost-de-cada-grup-menys-bonificacio',()=>{
        const a=rnd(3,6),b=rnd(4,8),c=rnd(2,4),r=rnd(1,3),n=a*(b+c)-r;
        return ex('Hi ha '+a+' persones. Cada persona paga '+b+' € de material i '+c+' € de transport. Al total li apliquen un descompte únic de '+r+' €. Quant es paga?',
          n,[a*(b+c-r),a*b+c-r,a*(b+c)],'Agrupa el cost de cada persona, multiplica i resta un únic descompte.',
          'Expressió: '+a+' × ('+b+' + '+c+') − '+r+' = '+n+' €.','problemes',7,{oracle:'tree',t:sub(mul(a,add(b,c)),r)});
      }]
    ]),
    task('comparar-efectes-dels-parentesis',2,[
      ['quantificar-canvi-per-agrupar-suma',()=>{
        const a=rnd(3,7),b=rnd(2,5),c=rnd(3,6),x=mul(add(a,b),c),y=add(a,mul(b,c));
        return ex('Quantes unitats més dona <b>('+a+' + '+b+') × '+c+'</b> que <b>'+a+' + '+b+' × '+c+'</b>?',val(x)-val(y),[val(x),val(y),0],
          'Calcula les dues expressions respectant els parèntesis.','Els resultats són '+val(x)+' i '+val(y)+'. La diferència és '+(val(x)-val(y))+'.','comparar-parentesis','F03',{oracle:'tree',t:sub(x,y)});
      }],
      ['triar-expressio-amb-resultat-major',()=>choose('Quina expressió té el resultat més gran?',
        [['A','18 − (3 + 4)'],['B','(18 − 3) + 4'],['C','18 − 3 × 4'],['D','18 ÷ (3 + 3)']],
        'B','Mira si el 4 se suma o es resta en cada agrupació.','B dona 19, que supera 11, 6 i 3.','comparar-parentesis','F03',{oracle:'choice',key:'B'})],
      ['detectar-quan-els-parentesis-no-canvien-res',()=>choose('Quina expressió dona el mateix resultat que <b>16 ÷ 4 × 2</b>?',
        [['A','16 ÷ (4 × 2)'],['B','16 ÷ (4 ÷ 2) + 1'],['C','(16 ÷ 4) × 2'],['D','16 × (4 ÷ 2)']],
        'C','Sense parèntesis, una divisió seguida d’un producte va d’esquerra a dreta.','Els parèntesis de C només fan explícit l’ordre que ja s’aplicava.','comparar-parentesis','F03',{oracle:'choice',key:'C'})]
    ]),
    task('trobar-signe-amb-resultat-objectiu',2,[
      ['triar-producte-davant-duna-suma',()=>{
        const a=rnd(5,9),b=rnd(3,6),c=rnd(2,5),n=a+b*c;
        return ex('Quin signe va al requadre de <b>'+a+' + '+b+' □ '+c+' = '+n+'</b>?','×',['+','−','÷'],
          'Prova el signe i respecta la jerarquia.','Primer cal fer '+b+' × '+c+', després sumar '+a+'.','signe-desconegut','F07',{oracle:'sign',answer:'×'},
          {hint:'Escriu +, −, × o ÷.'});
      }],
      ['triar-divisio-en-un-producte-i-quocient',()=>{
        const a=12,b=6,c=3,n=a*b/c;
        return ex('Quin signe falta a <b>'+a+' × '+b+' □ '+c+' = '+n+'</b>?','÷',['+','−','×'],'Resol primer el producte, després prova el signe.',
          a+' × '+b+' = '+a*b+'; per arribar a '+n+', dividim per '+c+'.','signe-desconegut','F07',{oracle:'sign',answer:'÷'},
          {hint:'Escriu +, −, × o ÷.'});
      }],
      ['triar-resta-dins-parentesi',()=>{
        const a=rnd(8,12),b=rnd(3,5),c=rnd(3,5),n=(a-b)*c;
        return ex('Quin signe falta a <b>('+a+' □ '+b+') × '+c+' = '+n+'</b>?','−',['+','×','÷'],
          'Divideix el resultat per '+c+' per saber què ha de donar el parèntesi.','El parèntesi ha de valer '+(a-b)+', i això demana restar.',
          'signe-desconegut','F07',{oracle:'sign',answer:'−'},{hint:'Escriu +, −, × o ÷.'});
      }]
    ]),
    task('optimitzar-resultat-positiu',3,[
      ['minimitzar-amb-resultats-negatius',()=>{
        const a=rnd(10,12),b=7,c=3,d=4;
        return optimize('Compara aquestes quatre expressions.',[
          [a+' − ('+b+' + '+c+') × '+d,sub(a,mul(add(b,c),d))],
          ['('+a+' − '+b+' + '+c+') × '+d,mul(add(sub(a,b),c),d)],
          [a+' − ('+b+' + '+c+' × '+d+')',sub(a,add(b,mul(c,d)))],
          ['('+a+' − '+b+') + '+c+' × '+d,add(sub(a,b),mul(c,d))]],
          'Calcula totes les opcions, descarta les negatives o zero i compara les positives.');
      }],
      ['descartar-zero-abans-del-minim',()=>optimize('Compara les quatre maneres d’agrupar aquests càlculs.',[
        ['(8 − 4) × (3 − 3)',mul(sub(8,4),sub(3,3))],
        ['8 − (4 × 3 − 3)',sub(8,sub(mul(4,3),3))],
        ['(8 − 4) × 3 − 3',sub(mul(sub(8,4),3),3)],
        ['8 − 4 × (3 − 3)',sub(8,mul(4,sub(3,3)))]],
        'El zero no és positiu: elimina’l abans de triar.')],
      ['descartar-quocient-no-enter',()=>optimize('Compara les agrupacions amb divisió.',[
        ['(24 ÷ 6 − 2) + 5',add(sub(div(24,6),2),5)],
        ['24 ÷ (6 − 2) + 5',add(div(24,sub(6,2)),5)],
        ['24 ÷ 6 − (2 + 5)',sub(div(24,6),add(2,5))],
        ['24 ÷ (6 − 2 + 5)',div(24,add(sub(6,2),5))]],
        'El resultat ha de ser enter i positiu alhora.')]
    ]),
    task('detectar-i-reparar-primer-error',3,[
      ['error-de-precedencia-al-primer-pas',()=>repair('Revisa el càlcul de 7 + 4 × 3.',['7 + 4 × 3 → 11 × 3','11 × 3 → 33'],1,add(7,mul(4,3)),
        'Comprova si abans de sumar s’ha fet el producte.','El primer pas és incorrecte: 4 × 3 = 12 i 7 + 12 = 19.')],
      ['error-de-mateixa-prioritat-despres-dun-pas-valid',()=>repair('Revisa el càlcul de (16 + 8) ÷ 4 × 2.',['(16 + 8) ÷ 4 × 2 → 24 ÷ 4 × 2','24 ÷ 4 × 2 → 24 ÷ 8','24 ÷ 8 → 3'],2,
        mul(div(add(16,8),4),2),'Comprova el parèntesi i després l’ordre entre ÷ i ×.',
        'El pas 1 és correcte. Al pas 2, toca 24 ÷ 4 = 6 i després 6 × 2 = 12.')],
      ['error-de-calcul-a-lultim-pas',()=>repair('Revisa el càlcul de 3 × [14 − (4 + 3)].',['3 × [14 − (4 + 3)] → 3 × [14 − 7]','3 × [14 − 7] → 3 × 7','3 × 7 → 24'],3,mul(3,sub(14,add(4,3))),
        'Segueix tots els passos: el primer error pot ser de càlcul i no d’ordre.','Els dos primers passos són correctes; el tercer ha de donar 21.')]
    ]),
    task('reconstruir-expressio-amb-restriccions',3,[
      ['trobar-agrupacio-amb-resultat-positiu-fix',()=>{
        const a=rnd(6,9),b=4,c=2,d=3,t=add(mul(sub(a,b),c),d),target=val(t);
        return reconstruct('Quina expressió construeix el resultat '+target+' amb els nombres indicats?',[
          ['('+a+' − 4) × 2 + 3',t],[a+' − 4 × (2 + 3)',sub(a,mul(b,add(c,d)))],
          [a+' − (4 × 2) + 3',add(sub(a,mul(b,c)),d)],['('+a+' − 4) × (2 + 3)',mul(sub(a,b),add(c,d))]],
          target,'Compara l’efecte d’agrupar la diferència o bé la suma final.','Agrupar la diferència i fer el producte abans de la suma final dona '+target+'.');
      }],
      ['triar-dos-signes-amb-una-condicio',()=>reconstruct('Completa <b>12 □ (5 □ 2)</b> perquè el resultat sigui 36. Quina expressió funciona?',[
        ['12 × (5 − 2)',mul(12,sub(5,2))],['12 + (5 × 2)',add(12,mul(5,2))],
        ['12 × (5 + 2)',mul(12,add(5,2))],['12 − (5 + 2)',sub(12,add(5,2))]],36,
        'Treballa des de l’interior. Si el primer signe és un producte, el parèntesi ha de donar 3.','5 − 2 = 3 i 12 × 3 = 36.')],
      ['recuperar-operand-amb-operacions-inverses',()=>{
        const x=rnd(8,13),b=rnd(3,6),c=rnd(2,5),d=rnd(4,7),target=(x+b)*c-d;
        return ex('Quin nombre omple □ en <b>(□ + '+b+') × '+c+' − '+d+' = '+target+'</b>?',x,[x+b,x+d,target/c],
          'Desfés la resta, després el producte i finalment la suma del parèntesi.',
          '('+target+' + '+d+') ÷ '+c+' − '+b+' = '+x+'.','reconstruir-expressio','F06',{oracle:'inverse',target,b,c,d});
      }]
    ])
  ];
  root.MINumericMasteryJerarquia=Object.freeze({key,tasks,
    create:()=>root.MIPracticeMastery.create(tasks,{key}),
    restart:()=>{root.MIPracticeMastery.clear(key);return root.MIPracticeMastery.create(tasks,{key});}
  });
})(window);

/* Set famílies validades del sistema decimal; tres casos acreditables per família. */
(function(root){
  'use strict';
  const key='mi.1eso.numeric.decimal_sys.domini.v1';
  const M=root.MIDecimalPractice;
  const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  function mix(a){const out=a.slice();for(let i=out.length-1;i>0;i--){const j=rnd(0,i);[out[i],out[j]]=[out[j],out[i]];}return out;}
  const fmt=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,'.');
  const orders=['unitats','desenes','centenes','unitats de miler','desenes de miler','centenes de miler'];
  const b=n=>'<b>'+fmt(n)+'</b>';
  const sum=d=>d.reduce((a,x)=>a+x,0);
  const expanded=n=>[...String(n)].reverse().map((d,i)=>Number(d)*10**i).filter(Boolean);
  function exercise(q,correct,wrong,guide,solution,anchor,type,{kind='integer',terms=[],facts}={}){
    const c=typeof correct==='number'?fmt(correct):correct;
    const ex={topicId:'decimal_sys',type,question:q,correct:c,decimalAnswer:kind,expanded:terms,guide:[guide],solution:[solution],theoryAnchor:anchor,facts};
    const check=input=>!!M.grade(ex,input)?.ok;
    const reserve=typeof correct==='number'?[correct+1,Math.max(0,correct-1),correct+10,correct+100]:[];
    const wrongs=[...new Set([...wrong,...reserve].filter(x=>typeof x!=='number'||Number.isSafeInteger(x)&&x>=0).map(x=>typeof x==='number'?fmt(x):x))].filter(x=>!check(x));
    if(wrongs.length<3)throw new Error('Falten distractors del sistema decimal: '+q);
    return {...ex,options:mix([c,...wrongs.slice(0,3)]),masteryOpenCheck:check,coverageHint:kind==='spelling'?
      'Escriu el nombre amb paraules i amb els guionets corresponents.':kind==='expanded'?
      'Escriu una suma de valors posicionals, amb «+» entre els termes.':'Escriu la resposta en xifres.'};
  }
  const task=(family,level,rows)=>({id:family,family,level,cases:rows.map(([id,make])=>({id,make}))});
  const form=n=>expanded(n).reverse().map(fmt).join(' + ');
  const pItem=(q,r,w,h,s,kind='value',facts={})=>exercise(q,r,w,h,s,'sistema-decimal',1,{facts:{oracle:kind,...facts}});
  const word=(n,q,wrong,anchor,type)=>exercise(q,M.words(n),wrong,'Aplica la regla D-U-C i separa els grups de milers i d’unitats.','La grafia correcta és «'+M.words(n)+'».',
    anchor,type,{kind:'spelling',facts:{oracle:'spelling',n}});
  const tasks=[
    task('valor-posicional',1,[
      ['trobar-xifra-per-la-posicio',()=>{
        const d=[rnd(2,7),rnd(1,8),rnd(1,9),rnd(0,8),rnd(1,9)],k=2,n=Number(d.join('')),value=d[d.length-1-k];
        return pItem('Al nombre '+b(n)+', quina <b>xifra</b> ocupa el lloc de les centenes?',value,[d[0],d[1],d[3],d[4]],
          'Compta les posicions des de les unitats, a la dreta.','La tercera xifra des de la dreta és '+value+'.','digit',{n,k});
      }],
      ['calcular-valor-duna-xifra',()=>{
        const d=rnd(2,7),n=40000+1000*d+329,k=3;
        return pItem('Al nombre '+b(n)+', quin és el valor que aporta la xifra de les unitats de miler?',1000*d,[d,100*d,10000*d],
          'Una unitat de miler val 1.000 unitats.','La xifra del miler és '+d+', per tant aporta '+fmt(1000*d)+' unitats.','placeValue',{n,k});
      }],
      ['distingir-dues-aparicions-de-la-mateixa-xifra',()=>{
        const d=rnd(3,8),n=d*10000+2000+d*100+11;
        return pItem('Al nombre '+b(n)+' hi apareix la xifra '+d+' dues vegades. Quantes vegades és més gran el valor de la '+d+' de l’esquerra respecte de la de la dreta?',
          100,[10,1000,1],'Els llocs de les desenes de miler i les centenes estan separats per dues posicions.',
          'La de l’esquerra val '+fmt(d*10000)+' i la de la dreta '+fmt(d*100)+'. El quocient dels valors és 100.','scale',{a:4,z:2});
      }]
    ]),
    task('composicio-descomposicio',1,[
      ['compondre-llocs-no-consecutius',()=>{
        const a=rnd(3,8),d=rnd(2,7),u=rnd(1,8),n=10000*a+100*d+u;
        return exercise('Quin nombre té '+a+' desenes de miler, '+d+' centenes i '+u+' unitats, i zeros als altres llocs?',n,[1000*a+100*d+u,10000*a+10*d+u,10000*a+100*d],
          'Conserva el zero als llocs sense xifra indicada.',fmt(10000*a)+' + '+fmt(100*d)+' + '+u+' = '+fmt(n)+'.','reconstruir-nombre',3,{facts:{oracle:'sum',values:[10000*a,100*d,u]}});
      }],
      ['escriure-suma-posicional',()=>{
        const a=rnd(2,7),d=rnd(2,8),u=rnd(1,8),n=10000*a+100*d+u;
        return exercise('Descompon '+b(n)+' com a suma posicional habitual: un terme per cada xifra que no sigui zero.',form(n),
          [form(n-90*d),form(n-u),form(n+1000),form(n*10)],
          'Cada xifra es multiplica pel valor del seu lloc.','La descomposició és '+form(n)+'.','descompondre',2,{kind:'expanded',terms:expanded(n),facts:{oracle:'expanded',n}});
      }],
      ['recuperar-terme-que-falta',()=>{
        const a=rnd(3,7),t=rnd(1,8),u=rnd(1,9),n=1000*a+10*t+u;
        return exercise(b(n)+' = '+b(1000*a)+' + □ + '+b(u)+'. Quin terme falta?',10*t,[t,100*t,10*t+u],
          'Resta del nombre les parts que ja tens.','El terme que falta és '+fmt(n)+' − '+fmt(1000*a)+' − '+u+' = '+10*t+'.','descompondre',2,
          {facts:{oracle:'missing',n,a:1000*a,u}});
      }]
    ]),
    task('lectura-escriptura-catala',1,[
      ['llegir-amb-zero-entremig',()=>{
        const n=rnd(2,7)*10000+2000+rnd(2,7)*10+3;
        return exercise('Escriu en xifres «'+M.words(n)+'».',n,[n-1800,n+100,n+1000,n*10],
          'El mot «mil» separa els dos grups. No desapareixen les posicions buides.','En xifres correspon a '+fmt(n)+'.','lectura-paraules-a-xifres','lectura-paraules-a-xifres',{facts:{oracle:'spoken',n}});
      }],
      ['escriure-un-nombre-de-menys-de-mil',()=>{
        const n=rnd(2,7)*100+5;
        return word(n,'Escriu amb paraules el nombre '+b(n)+'.',[M.words(n-4),M.words(n+10),M.words(n+100)],'escriure-xifres-a-paraules','escriure-xifres-a-paraules');
      }],
      ['escriure-amb-grup-de-milers',()=>{
        const n=rnd(3,7)*1000+327;
        return word(n,'Escriu amb paraules el nombre '+b(n)+'.',[M.words(n-300),M.words(n-20),M.words(n+1000)],'escriure-xifres-a-paraules','escriure-xifres-a-paraules');
      }]
    ]),
    task('grafia-duc',1,[
      ['guionet-unitat-centena',()=>{
        const n=rnd(2,8)*100,w=M.words(n);
        return word(n,'Escriu correctament amb paraules '+b(n)+'.',[w.replace('-',' '),w.replace('-',''),M.words(n+100)],'guionets-numerals-du-c','guionets-numerals-du-c');
      }],
      ['guionet-desena-unitat',()=>{
        const n=rnd(3,8)*10+rnd(2,7),w=M.words(n);
        return word(n,'Escriu correctament amb paraules '+b(n)+'.',[w.replace('-',' '),w.replace('-',''),M.words(n+10)],'guionets-numerals-du-c','guionets-numerals-du-c');
      }],
      ['vint-i-unitats',()=>{
        const n=20+rnd(2,9),w=M.words(n);
        return word(n,'Escriu correctament amb paraules '+b(n)+'.',[w.replace('-i-',' i '),w.replace('-i-','-i '),w.replace('-i-','-')],'guionets-numerals-du-c','guionets-numerals-du-c');
      }]
    ]),
    task('reagrupament',2,[
      ['passar-desenes-excedents-a-centenes',()=>{
        const a=rnd(12,18),u=rnd(2,7),n=10*a+u;
        return exercise('Quin nombre representen '+a+' desenes i '+u+' unitats?',n,[a+u,100*a+u,10*(a%10)+u],
          'Una desena val 10 unitats, encara que n’hi hagi més de nou.',a+' × 10 + '+u+' = '+n+'.','descomposicio-equivalent-reagrupament','descomposicio-equivalent-reagrupament',{facts:{oracle:'sum',values:[10*a,u]}});
      }],
      ['reequilibrar-expressio-sense-canviar-total',()=>{
        const h=rnd(3,7),t=rnd(2,7),n=100*h+10*t,c=t+10;
        return exercise('Sabem que '+b(n)+' són '+h+' centenes i '+t+' desenes. Quantes desenes hi haurà si deixem només '+(h-1)+' centenes?',c,[t,t+1,10*t],
          'Canvia una centena per 10 desenes, sense alterar el total.','Les desenes passen de '+t+' a '+t+' + 10 = '+c+'.','descomposicio-equivalent-reagrupament','descomposicio-equivalent-reagrupament',
          {facts:{oracle:'regroup',n,h:h-1}});
      }],
      ['travessar-dos-ordres-en-un-sol-pas',()=>{
        const c=rnd(12,17),t=rnd(10,15),u=rnd(2,7),n=100*c+10*t+u;
        return exercise('Quin nombre representen '+c+' centenes, '+t+' desenes i '+u+' unitats?',n,[100*(c%10)+10*(t%10)+u,100*c+t+u,10*c+10*t+u],
          'Transforma cada recompte a unitats; ni les centenes ni les desenes han de quedar limitades a una xifra en l’enunciat.',
          c+' × 100 + '+t+' × 10 + '+u+' = '+fmt(n)+'.','descomposicio-equivalent-reagrupament','descomposicio-equivalent-reagrupament',{facts:{oracle:'sum',values:[100*c,10*t,u]}});
      }]
    ]),
    task('equivalencies-posicionals',2,[
      ['convertir-dos-ordres-a-desenes',()=>{
        const a=rnd(2,6),c=rnd(2,8),n=100*a+10*c;
        return exercise('Quantes desenes valen '+a+' unitats de miler i '+c+' centenes en total?',n,[10*a+c,a+c,1000*a+100*c],
          'Un miler val 100 desenes i una centena en val 10.',a+' × 100 + '+c+' × 10 = '+n+' desenes.','equivalencia-ordres-posicionals','equivalencia-ordres-posicionals',{facts:{oracle:'converted',values:[1000*a,100*c],unit:10}});
      }],
      ['factor-en-moure-dues-posicions',()=>{
        const d=rnd(2,8);
        return exercise('La xifra '+d+' passa de les desenes a les unitats de miler. Per quin nombre es multiplica el <b>valor de la xifra</b>?',100,[10,1000,990],
          'Fes el quocient entre el valor nou i l’anterior.',fmt(d*1000)+' ÷ '+(d*10)+' = 100. La xifra conserva el símbol, però canvia de valor.','canvi-posicional',1002,{facts:{oracle:'scale',a:3,z:1}});
      }],
      ['quantificar-error-de-lectura',()=>{
        const d=rnd(2,7),a=d*10000,z=d*100,n=a-z;
        return exercise('Algú llegeix la xifra '+d+' de les desenes de miler com si fos a les centenes. En quantes unitats queda <b>per sota</b> del valor correcte?',n,[a,z,a+z],
          'Compara el valor correcte amb el valor llegit.','La diferència és '+fmt(a)+' − '+fmt(z)+' = '+fmt(n)+'.','auditar-error-de-posicio','auditar-error-de-posicio',{facts:{oracle:'delta',a,z}});
      }]
    ]),
    task('construccio-restriccions',3,[
      ['deduir-xifres-des-de-suma-i-doble',()=>{
        const a=rnd(2,7),d=rnd(1,4),m=rnd(1,4),c=2*d,n=1000*a+100*c+10*d+m,s=a+c+d+m;
        return exercise('Un nombre de quatre xifres comença per '+a+' i acaba en '+m+'. Les centenes dupliquen les desenes i totes les xifres sumen '+s+'. Quin nombre és?',n,[1000*a+100*d+10*c+m,n+10,n+100],
          'Resta de la suma els milers i les unitats; el que queda és el triple de les desenes.','Les desenes són '+d+' i les centenes '+c+'. El nombre és '+fmt(n)+'.','xifres-amb-condicions',1001,{facts:{oracle:'digits',n,s,known:[[0,a],[3,m]],rel:'double'}});
      }],
      ['resoldre-dues-xifres-amb-ordre-i-distancia',()=>{
        const a=rnd(2,7),m=rnd(1,7),c=rnd(1,5),d=c+3,n=1000*a+100*c+10*d+m,s=a+c+d+m;
        return exercise('Un nombre comença per '+a+' i acaba en '+m+'. Les xifres del mig difereixen en 3, la centena és menor que la desena i totes les xifres sumen '+s+'. Quin és?',n,[1000*a+100*d+10*c+m,n+10,n+100],
          'Troba la suma de les dues xifres del mig i fes servir la diferència i l’ordre per triar-les.','La centena és '+c+' i la desena '+d+'. Comprova la suma en '+fmt(n)+'.','xifres-amb-condicions',1001,{facts:{oracle:'digits',n,s,known:[[0,a],[3,m]],rel:'diff'}});
      }],
      ['triar-el-maxim-amb-xifres-restringides',()=>{
        const a=rnd(4,7),d=a-1,n=1000*a+100*d+2;
        return exercise('Amb les xifres 0, 2, '+d+' i '+a+' una sola vegada cadascuna, quin és el <b>nombre més gran</b> de quatre xifres que acaba en 2?',n,
          [1000*d+100*a+2,1000*a+10*d+2,1000*a+100*d+20],
          'Deixa la xifra final fixada i ordena les altres de més gran a més petita.','Per maximitzar el nombre col·loca '+a+', '+d+' i 0 en aquest ordre abans del 2.','xifres-amb-condicions',1001,{facts:{oracle:'perm',n,a,d}});
      }]
    ])
  ];
  root.MINumericMasteryDecimal=Object.freeze({key,tasks,
    create:()=>root.MIPracticeMastery.create(tasks,{key}),
    restart:()=>{root.MIPracticeMastery.clear(key);return root.MIPracticeMastery.create(tasks,{key});}
  });
})(window);

/* Quatre famílies auditades d’Equacions, tres casos acreditables per família. */
(function(root){
  'use strict';
  const key='mi.1eso.algebraic.equacions.domini.v1';
  const rand=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  const shuffle=a=>{const out=[...a];for(let i=out.length-1;i>0;i--){const j=rand(0,i);[out[i],out[j]]=[out[j],out[i]];}return out;};
  const shown=n=>String(n).replace('-','−');
  const units={anys:'anys?',cm:'cm|cent[ií]metres?',persones:'persones?'};
  function item(theoryAnchor,question,correct,wrong,guide,solution,{unit='',hint='',svg=''}={}){
    const show=v=>shown(v)+(unit?' '+unit:'');
    const answer=show(correct);
    const re=new RegExp('^'+(unit?'':'(?:x\\s*=\\s*)?')+'([+-]?\\s*\\d+(?:[.,]\\d+)?)'+(unit?'(?:\\s*(?:'+units[unit]+'))?':'')+'$','iu');
    const check=v=>{const m=String(v).trim().replace(/[−–]/g,'-').match(re);return !!m&&Number(m[1].replace(/\s+/g,'').replace(',','.'))===correct;};
    const values=[...new Set(wrong.filter(v=>Number.isFinite(v)&&v!==correct&&(!unit||v>0)))];
    if(values.length<3)throw new Error('Falten distractors: '+question);
    return {topicId:'equacions',theoryAnchor,question,correct:answer,options:shuffle([answer,...values.slice(0,3).map(show)]),
      guide,solution,svg,answer:{val:answer,check},masteryOpenCheck:check,
      coverageHint:hint||(unit?'Escriu el nombre. Pots afegir «'+unit+'».':'Escriu el valor de x. Pots posar-lo amb «x =» o sense.')};
  }
  const task=(family,level,rows)=>({id:family,family,level,cases:rows.map(([id,make])=>({id,make}))});
  const equation=(e,x,wrong,guide,solution,anchor='tipus')=>item(anchor,`Resol l’equació <b>${e}</b>. Quin és el valor de x?`,x,wrong,guide,solution);
  const rect=(w,p)=>`<svg class="mi-elements-diagram" viewBox="0 0 300 150" role="img" aria-label="Rectangle de llargada x, amplada ${w} centímetres i perímetre ${p} centímetres." xmlns="http://www.w3.org/2000/svg"><g stroke="currentColor" fill="none" stroke-width="2.5"><rect x="69" y="35" width="160" height="72"/></g><g fill="currentColor" text-anchor="middle" font-size="16"><text x="149" y="25">x</text><text x="261" y="76">${w} cm</text></g></svg>`;
  const tasks=[
    task('resoldre-equacio-additiva-dun-pas',1,[
      ['restar-terme-afegit',()=>{
        const x=rand(5,14),a=rand(2,8),b=x+a;
        return equation(`x + ${a} = ${b}`,x,[b+a,b,a,x+2],['Resta el terme que acompanya x als dos membres.'],[`x + ${a} − ${a} = ${b} − ${a}.`,`x = ${x}.`],'inverses');
      }],
      ['sumar-terme-restat',()=>{
        const x=rand(9,18),a=rand(2,6),b=x-a;
        return equation(`x − ${a} = ${b}`,x,[b-a,b,a,x+2],['Suma el terme que s’està restant de x als dos membres.'],[`x − ${a} + ${a} = ${b} + ${a}.`,`x = ${x}.`],'inverses');
      }],
      ['trobar-el-subtrahend',()=>{
        const x=rand(3,8),b=rand(10,16),a=x+b;
        return equation(`${a} − x = ${b}`,x,[b,a+b,b-a,a],['x és el nombre que s’ha restat: pensa quina diferència hi ha entre el nombre inicial i el resultat.'],[`Si sumem x als dos membres, ${a} = ${b} + x.`,`La diferència és ${a} − ${b} = ${x}. Així, x = ${x}.`],'estrategia');
      }],
    ]),
    task('resoldre-equacio-multiplicativa-dun-pas',1,[
      ['dividir-pel-coeficient-positiu',()=>{
        const a=rand(3,8),x=rand(3,9),b=a*x;
        return equation(`${a}x = ${b}`,x,[a,b-a,b+a,b,x+2],['Divideix els dos membres pel nombre que multiplica x.'],[`${a}x ÷ ${a} = ${b} ÷ ${a}.`,`x = ${x}.`],'inverses');
      }],
      ['dividir-pel-coeficient-negatiu',()=>{
        const a=rand(2,7),x=rand(3,8),b=-a*x;
        return equation(`−${a}x = ${shown(b)}`,x,[-x,b-a,b+a,a,x+2],['Divideix els dos membres pel coeficient complet, inclòs el signe menys.'],[`x = ${shown(b)} ÷ (−${a}). El quocient de dos nombres negatius és positiu.`,`x = ${x}.`],'inverses');
      }],
      ['multiplicar-per-desfer-la-divisio',()=>{
        const a=rand(3,7),b=rand(3,8),x=a*b;
        return equation(`x ÷ ${a} = ${b}`,x,[b+a,b-a,a,b,x+2],['Multiplica els dos membres pel divisor de x.'],[`(x ÷ ${a}) · ${a} = ${b} · ${a}.`,`x = ${x}.`],'inverses');
      }],
    ]),
    task('resoldre-equacio-lineal-de-dos-passos',2,[
      ['treure-suma-i-dividir',()=>{
        const a=rand(3,6),b=rand(2,7),x=rand(3,8),c=a*x+b;
        return equation(`${a}x + ${b} = ${c}`,x,[a*x,c-b+a,c-b-a,c+b,x+b],['Resta el terme independent als dos membres; després divideix pel coeficient.'],[`${a}x = ${c} − ${b} = ${a*x}.`,`x = ${a*x} ÷ ${a} = ${x}.`],'resoldre');
      }],
      ['desfer-resta-i-dividir',()=>{
        const a=rand(3,6),b=rand(2,6),x=rand(4,9),c=a*x-b;
        return equation(`${a}x − ${b} = ${c}`,x,[a*x,c-b,c+b+a,c+b-a,x+b],['Suma el terme independent als dos membres; després divideix pel coeficient.'],[`${a}x = ${c} + ${b} = ${a*x}.`,`x = ${a*x} ÷ ${a} = ${x}.`],'resoldre');
      }],
      ['desfer-divisio-agrupada-i-restar',()=>{
        const a=rand(3,5),b=rand(3,6),c=rand(4,8),x=b*c-a;
        return equation(`(x + ${a}) ÷ ${b} = ${c}`,x,[b*c+a,b*c,c+a,x+3,x-3],['La divisió afecta tot el parèntesi: desfés-la primer multiplicant els dos membres.'],[`x + ${a} = ${c} · ${b} = ${b*c}.`,`x = ${b*c} − ${a} = ${x}.`],'estrategia');
      }],
    ]),
    task('modelitzar-i-resoldre-equacio-en-un-context',2,[
      ['quota-fixa-i-preu-per-persona',()=>{
        const n=rand(4,9),a=rand(5,9),b=rand(2,7),p=a*n+b;
        return item('problemes',`Una sortida costa <b>${a} € per persona</b> més <b>${b} € de taxa fixa per a tot el grup</b>. El grup paga <b>${p} €</b>. Quantes persones hi havia?`,n,[a*n,p-a,p-b,n+b,n+1],
          ['Representa el nombre de persones amb x. La taxa es paga un sol cop.'],[`${a}x + ${b} = ${p}.`,`x = (${p} − ${b}) ÷ ${a} = ${n} persones.`],{unit:'persones'});
      }],
      ['perimetre-i-costat-desconegut',()=>{
        const w=rand(4,8),x=w+rand(2,7),p=2*(x+w);
        return item('problemes',`L’amplada d’un rectangle fa <b>${w} cm</b> i el perímetre fa <b>${p} cm</b>. Quant fa la llargada?`,x,[p-w,p/2,p/2+w,p-2*w],
          ['El perímetre recorre dues llargades i dues amplades.'],[`Si x és la llargada, 2(x + ${w}) = ${p}.`,`x + ${w} = ${p} ÷ 2 = ${p/2}; per tant x = ${x} cm.`],{unit:'cm',svg:rect(w,p)});
      }],
      ['dues-edats-amb-suma-i-diferencia',()=>{
        const x=rand(9,15),a=rand(3,7),p=2*x+a;
        return item('problemes',`La Laia és <b>${a} anys</b> més gran que l’Ona. Entre totes dues sumen <b>${p} anys</b>. Quants anys té l’Ona?`,x,[x+a,p-a,p+a,x+1],
          ['Si x és l’edat de l’Ona, escriu l’edat de la Laia en funció de x i suma-les.'],[`x + (x + ${a}) = ${p}; per tant, 2x + ${a} = ${p}.`,`x = (${p} − ${a}) ÷ 2 = ${x} anys.`],{unit:'anys'});
      }],
    ])
  ];
  root.MIAlgebraMasteryEquacions=Object.freeze({key,tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),restart:()=>{
    root.MIPracticeMastery.clear(key);return root.MIPracticeMastery.create(tasks,{key});
  }});
})(window);

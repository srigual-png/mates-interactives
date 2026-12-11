/* Patrons de 1r ESO: cinc famílies validades, tres casos per família. */
(function(root){
  'use strict';
  const key='mi.1eso.algebraic.patrons.domini.v1';
  const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  const shuffle=a=>{const out=[...a];for(let i=out.length-1;i>0;i--){const j=rnd(0,i);[out[i],out[j]]=[out[j],out[i]];}return out;};
  const normalize=s=>String(s).trim().toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu,'').replace(/\s+/g,' ').replace(/[.!?;]+$/,'').replace(/[−–]/g,'-');
  function item(question,result,distractors,guide,solution,theoryAnchor,{svg='',aliases=[],unit='',hint=''}={}){
    const number=typeof result==='number',correct=String(result),accepted=new Set([correct,...aliases].map(normalize));
    const validUnit={pals:'pals?',punts:'punts?',files:'fil(?:a|es)',quadrats:'quadrats?'};
    const regex=new RegExp('^([+-]?\\d+(?:[.,]\\d+)?)'+(unit?'\\s*(?:'+validUnit[unit]+')?':'')+'$','u');
    const check=value=>{
      const s=normalize(value);
      if(!number)return accepted.has(s);
      const m=s.match(regex);
      return !!m&&Number(m[1].replace(',','.'))===result;
    };
    const options=[...new Set(distractors.map(String))].filter(x=>!check(x));
    if(options.length!==3)throw new Error('Calen tres distractors diferents per a '+question);
    return {topicId:'patrons',question,correct,options:shuffle([correct,...options]),guide,solution,svg,theoryAnchor,
      answer:{val:correct,check},masteryOpenCheck:check,coverageHint:hint||(number?'Escriu el nombre.':'Escriu la regla, indicant l’operació i el nombre.')};
  }
  const task=(family,level,rows)=>({id:family,family,level,cases:rows.map(([id,make])=>({id,make}))});
  const seq=(a,b,c,d,e)=>[a,b,c,d,e].filter(x=>x!==undefined).join(', ');
  const progression=(start,step,count)=>Array.from({length:count},(_,i)=>start+step*i);
  const triangular=n=>n*(n+1)/2;
  const frame=(description,items)=>`<svg class="mi-elements-diagram" viewBox="0 0 300 145" role="img" aria-label="${description}" xmlns="http://www.w3.org/2000/svg"><g stroke="currentColor" fill="none" stroke-width="2">${items.join(' ')}</g></svg>`;
  function squares(){
    const items=[];
    for(const n of [1,2,3]){
      const x=[0,25,90,183][n],y=44,s=25;
      items.push(`<rect x="${x}" y="${y}" width="${s*n}" height="${s}"/>`);
      for(let j=1;j<n;j++)items.push(`<line x1="${x+j*s}" y1="${y}" x2="${x+j*s}" y2="${y+s}"/>`);
      items.push(`<text x="${x+n*s/2}" y="90" text-anchor="middle" fill="currentColor" stroke="none">${n}</text>`);
    }
    return frame('Es mostren files amb un, dos i tres quadrats. Cada parell de quadrats consecutius comparteix un costat.',items);
  }
  function dots(n){
    const items=[];
    for(let i=1;i<=n;i++)for(let j=0;j<i;j++)items.push(`<circle cx="${150+(j-(i-1)/2)*23}" cy="${20+(i-1)*25}" r="4" fill="currentColor"/>`);
    return frame(`Triangle de punts amb ${n} files: la primera té un punt i cada fila en té un més que l’anterior.`,items);
  }
  function rule(q,op,n,options,nums){
    const verbs={add:'Sumar',sub:'Restar',mul:'Multiplicar per'};
    const correct=verbs[op]+' '+n;
    const aliases={
      add:[`+${n}`,`+ ${n}`,`Sumar-hi ${n}`,`Afegeix ${n}`,`Afegir ${n}`,`Suma ${n}`,`Augmentar en ${n}`,`Augmenta en ${n}`,`Cada terme augmenta en ${n}`,`Se suma ${n}`,`n+${n}`,`x+${n}`],
      sub:[`-${n}`,`- ${n}`,`Resta ${n}`,`Restar-ne ${n}`,`Treure ${n}`,`Disminuir en ${n}`,`Disminueix en ${n}`,`Cada terme disminueix en ${n}`,`Es resta ${n}`,`n-${n}`,`x-${n}`],
      mul:[`×${n}`,`× ${n}`,`*${n}`,`·${n}`,`Multiplica per ${n}`,`Es multiplica per ${n}`,`Cada terme es multiplica per ${n}`,`Factor ${n}`,`${n}x`,...(n===2?['Doblar','Duplicar','El doble']:n===3?['Triplicar','El triple']:['Quadruplicar','El quàdruple'])]
    }[op];
    return item(q,correct,options,['Compara dos termes consecutius, comprova la regla en un altre pas i escriu l’operació.'],
      [`${correct} funciona a tots els passos: ${nums.join(' → ')}.`],'estrategia',{aliases});
  }
  const tasks=[
    task('completar-patro-additiu',1,[
      ['avancar-en-una-successio-creixent',()=>{const a=rnd(3,10),d=rnd(3,7),t=progression(a,d,5),r=t[4];return item(`Quin és el terme següent si cada pas suma la mateixa quantitat? <b>${seq(...t.slice(0,4))}, ?</b>`,r,[r+d,r-d,r-2*d],['Resta dos termes consecutius per trobar el salt. Suma el salt al darrer terme.'],[`El salt és +${d}; ${t[3]} + ${d} = ${r}.`],'additius');}],
      ['omplir-buit-en-sentit-decreixent',()=>{const a=rnd(30,40),d=rnd(3,6),t=progression(a,-d,5),r=t[2];return item(`La successió resta sempre la mateixa quantitat. Quin terme falta? <b>${seq(t[0],t[1],'?',t[3],t[4])}</b>`,r,[r+d,r-d,r-2*d],['Troba quant disminueix un pas. Comprova que el terme encaixa entre els dos veïns.'],[`El salt és −${d}; ${t[1]} − ${d} = ${r} i ${r} − ${d} = ${t[3]}.`],'buits');}],
      ['retrocedir-al-primer-terme',()=>{const a=rnd(5,12),d=rnd(3,7),t=progression(a,d,5);return item(`Si s’hi suma sempre la mateixa quantitat, quin era el <b>primer terme</b>? <b>${seq('?',...t.slice(1))}</b>`,a,[a+d,a+2*d,a-d],['Coneixes el salt cap endavant. Per retrocedir un pas, fes l’operació inversa.'],[`${t[2]} − ${t[1]} = ${d}. Anant cap enrere: ${t[1]} − ${d} = ${a}.`],'additius');}]
    ]),
    task('identificar-regla-recurrent',1,[
      ['descriure-un-augment',()=>{const a=rnd(4,9),n=rnd(3,6),t=progression(a,n,4);return rule(`Quina operació cal repetir per passar d’un terme al següent? <b>${seq(...t)}</b>`,'add',n,[`Restar ${n}`,`Multiplicar per ${n}`,`Sumar ${n+1}`],t);}],
      ['descriure-un-descens',()=>{const a=rnd(28,36),n=rnd(4,8),t=progression(a,-n,4);return rule(`Quina operació cal repetir per passar d’un terme al següent? <b>${seq(...t)}</b>`,'sub',n,[`Sumar ${n}`,`Dividir per ${n}`,`Restar ${n+1}`],t);}],
      ['distingir-factor-i-diferencia',()=>{const a=rnd(3,6),n=rnd(2,4),t=[a,a*n,a*n*n,a*n*n*n];return rule(`La primera diferència és ${a*(n-1)}, però les diferències no es repeteixen. Quina operació val en <b>tots</b> els passos de <b>${seq(...t)}</b>?`,'mul',n,[`Sumar ${a*(n-1)}`,`Dividir per ${n}`,`Multiplicar per ${n+1}`],t);}]
    ]),
    task('continuar-patro-multiplicatiu',1,[
      ['multiplicar-endavant',()=>{const a=rnd(2,5),m=rnd(2,4),t=[a,a*m,a*m*m,a*m*m*m],r=t[3]*m;return item(`Quin és el següent terme si sempre es multiplica pel mateix nombre? <b>${seq(...t,'?')}</b>`,r,[t[3]+m,t[3]+t[3]-t[2],r*m],['Divideix un terme pel seu anterior per trobar el factor. Aplica’l al darrer terme.'],[`${t[1]} ÷ ${a} = ${m}. El següent terme és ${t[3]} × ${m} = ${r}.`],'multiplicatius');}],
      ['reconstruir-buit-interior',()=>{const a=rnd(3,5),m=rnd(2,4),r=a*m*m;return item(`Aquesta successió multiplica sempre pel mateix nombre. Quin terme hi falta? <b>${seq(a,a*m,'?',r*m,r*m*m)}</b>`,r,[a*m+m,a*m,r*m],['Els primers dos termes mostren el factor. Després comprova el terme de la dreta.'],[`Es multiplica per ${m}: ${a*m} × ${m} = ${r} i ${r} × ${m} = ${r*m}.`],'buits');}],
      ['trobar-el-terme-abans',()=>{const a=rnd(4,8),m=rnd(2,4);return item(`Si sempre es multiplica pel mateix nombre, quin terme hi havia <b>just abans</b> de ${a*m}? <b>${seq('?',a*m,a*m*m,a*m*m*m)}</b>`,a,[a*m,a*m*m,a+1],['Identifica el factor cap endavant i divideix per retrocedir.'],[`${a*m*m} ÷ ${a*m} = ${m}. El terme anterior és ${a*m} ÷ ${m} = ${a}.`],'multiplicatius');}]
    ]),
    task('calcular-elements-figura-repetitiva',2,[
      ['costats-compartits',()=>{const n=rnd(4,9),r=3*n+1;return item(`Amb pals es fa una fila de <b>${n} quadrats</b> com al dibuix. Dos quadrats consecutius comparteixen un costat. Quants pals hi ha en total?`,r,[4*n,3*n,r-2],['El primer quadrat necessita quatre pals. Cada quadrat nou comparteix un pal i només n’afegeix tres.'],[`Hi ha ${n-1} quadrats després del primer: 4 + 3 × ${n-1} = ${r} pals.`],'geometrics',{svg:squares(),unit:'pals'});}],
      ['reconstruir-quants-quadrats',()=>{const n=rnd(5,10),r=3*n+1;return item(`Una fila usa <b>${r} pals</b>. El primer quadrat en necessita 4 i cadascun dels altres n’afegeix 3 perquè comparteix un costat. Quants quadrats té la fila?`,n,[n-1,n+1,n+2],['Separa els quatre pals del primer quadrat i desfés el patró de tres en tres.'],[`(${r} − 4) ÷ 3 = ${n-1} quadrats nous. Comptant el primer, són ${n} quadrats.`],'geometrics',{unit:'quadrats'});}],
      ['comparar-figures-sense-recomptar',()=>{const a=rnd(3,7),d=rnd(3,5),b=a+d;return item(`Tens una fila de <b>${a} quadrats</b> i l’allargues fins a <b>${b} quadrats</b>, compartint un costat amb l’anterior a cada pas. Quants <b>pals nous</b> hi has afegit?`,3*d,[d,4*d,3*b+1],['Compta només quants quadrats has afegit i quants pals nous aporta cadascun.'],[`Has afegit ${b} − ${a} = ${d} quadrats. Cada nou quadrat aporta 3 pals: ${3*d} en total.`],'geometrics',{unit:'pals'});}]
    ]),
    task('reconstruir-patro-triangular',2,[
      ['comptar-el-total-dun-triangle',()=>{const n=rnd(6,9),r=triangular(n);return item(`El dibuix mostra les primeres quatre files del patró triangular. La primera té 1 punt, la segona en té 2, i així successivament. Quants punts hi ha en total amb <b>${n} files</b>?`,r,[n*n,n*(n-1)/2,r+n+1],['El total és la suma de totes les files, no només l’última.'],[`${Array.from({length:n},(_,i)=>i+1).join(' + ')} = ${r} punts.`],'geometrics',{svg:dots(4),unit:'punts'});}],
      ['trobar-files-des-del-total',()=>{const n=rnd(5,8),r=triangular(n);return item(`Un triangle de punts acumula <b>${r} punts</b>. La primera fila en té 1, la segona en té 2, i cada fila següent n’afegeix un de més que l’anterior. Quantes files completes hi ha?`,n,[n-1,n+1,n+2],['Ves sumant files completes fins que el total coincideixi amb el que et donen.'],[`${Array.from({length:n},(_,i)=>i+1).join(' + ')} = ${r}. Hi ha ${n} sumands, un per fila.`],'geometrics',{unit:'files'});}],
      ['calcular-punts-de-les-files-noves',()=>{const a=rnd(3,5),b=a+rnd(2,3),r=triangular(b)-triangular(a);return item(`Amplia el triangle de punts de <b>${a} files a ${b} files</b>. La fila 1 té 1 punt, la fila 2 en té 2, i així successivament. Quants <b>punts nous</b> necessita l’ampliació?`,r,[b-a,b,triangular(b)],['Suma només els punts de les files noves, no els de les que ja hi eren.'],[`Les files noves són de la ${a+1} a la ${b}: ${Array.from({length:b-a},(_,i)=>a+i+1).join(' + ')} = ${r} punts nous.`],'geometrics',{unit:'punts'});}]
    ])
  ];
  root.MIAlgebraMasteryPatrons=Object.freeze({key,tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),restart:()=>{
    root.MIPracticeMastery.clear(key);return root.MIPracticeMastery.create(tasks,{key});
  }});
})(window);

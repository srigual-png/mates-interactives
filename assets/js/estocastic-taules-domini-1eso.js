/* Nou famílies auditades de taules de freqüències. Tres casos acreditables per família. */
(function(root){
  'use strict';
  const key='mi.1eso.estocastic.taules.domini.v1';
  const rand=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  const shuffle=a=>{const out=[...a];for(let i=out.length-1;i>0;i--){const j=rand(0,i);[out[i],out[j]]=[out[j],out[i]];}return out;};
  const text=s=>String(s).trim().toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu,'').replace(/[’'.,;:!?–—-]/g,' ').replace(/\s+/g,' ').trim();
  const dec=n=>String(Number(n.toFixed(5))).replace('.',',');
  const pct=n=>dec(n)+'%';
  const counts=n=>String(n);
  const approx=(a,b)=>Math.abs(a-b)<1e-10;
  const numberPattern='([+]?\\d+(?:[.,]\\d+)?|[+]?[.,]\\d+)';
  const nValue=(v,suffix='')=>{
    const m=String(v).trim().match(new RegExp('^'+numberPattern+(suffix?'(?:\\s*(?:'+suffix+'))?':'')+'$','iu'));
    return m?Number(m[1].replace(',','.')):NaN;
  };
  const labels=['Lectura','Música','Esport','Dibuix'];
  const numMap={0:'zero',1:'un',2:'dos',3:'tres',4:'quatre',5:'cinc',6:'sis',7:'set',8:'vuit',9:'nou',10:'deu'};
  const table=(headers,rows)=>'<table class="ex-table"><thead><tr>'+headers.map(h=>'<th scope="col">'+h+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr><th scope="row">'+r[0]+'</th>'+r.slice(1).map(v=>'<td>'+v+'</td>').join('')+'</tr>').join('')+'</tbody></table>';
  const fa=(a,first='Activitat',names=labels)=>table([first,'Recompte (f)'],names.map((n,i)=>[n,a[i]]));
  const safe=(opts,format,check)=>{
    const a=opts.filter(v=>typeof v!=='number'||Number.isFinite(v)&&v>=0).map(format);
    return [...new Set(a)].filter(v=>!check(v));
  };
  function item(theoryAnchor,question,correct,wrong,guide,solution,{format=counts,check,aliases=[],hint='Escriu el nombre.',suffix='respostes?|alumnes?|dades?|persones?|vegada|vegades|observacions?',renderTable=''}={}){
    const answer=format(correct),valid=new Set([answer,...aliases].map(text));
    const actual=check||((v)=>typeof correct==='number'?approx(nValue(v,suffix),correct)||valid.has(text(v)):valid.has(text(v)));
    const wrongs=safe(wrong,format,actual);
    if(wrongs.length<3)throw new Error('Falten distractors: '+question);
    return {topicId:'taules',theoryAnchor,question:renderTable?question+'<br>'+renderTable:question,
      correct:answer,options:shuffle([answer,...wrongs.slice(0,3)]),guide,solution,svg:'',answer:{val:answer,check:actual},masteryOpenCheck:actual,coverageHint:hint};
  }
  const task=(family,level,rows)=>({id:family,family,level,cases:rows.map(([id,make])=>({id,make}))});
  const decimals=(anchor,q,c,w,g,s,renderTable)=>item(anchor,q,c,w,g,s,{
    format:dec,check:v=>approx(nValue(v),c),hint:'Escriu una proporció decimal entre 0 i 1, sense %.',renderTable
  });
  const percentages=(anchor,q,c,w,g,s,renderTable)=>item(anchor,q,c,w,g,s,{
    format:pct,check:v=>approx(nValue(v,'%|per cent'),c),hint:'Escriu el percentatge. Pots posar el símbol % o no.',renderTable
  });
  const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
  const fraction=(a,b)=>{const d=gcd(a,b);return (a/d)+'/'+(b/d);};
  const fracItem=(q,a,b,wrong,g,s,renderTable)=>item('relativa',q,fraction(a,b),wrong.map(([p,d])=>fraction(p,d)),g,s,{
    check:v=>{const m=String(v).trim().match(/^(\d+)\s*(?:\/|÷)\s*(\d+)$/);return !!m&&+m[2]>0&&approx(+m[1]/+m[2],a/b);},hint:'Escriu la fracció com a numerador/denominador; es pot simplificar.',renderTable
  });
  const number=(anchor,q,c,w,g,s,renderTable)=>item(anchor,q,c,w,g,s,{renderTable,aliases:numMap[c]?[numMap[c]]:[]});
  const caption=(anchor,q,c,w,g,s,renderTable,aliases=[])=>item(anchor,q,c,w,g,s,{renderTable,aliases,hint:'Escriu el nom de la categoria o categories.'});
  const tasks=[
    task('lectura-freq-absoluta-taula',1,[
      ['llegir-valor-de-fila',()=>{
        const a=[rand(4,8),rand(9,12),rand(13,17),rand(18,23)];
        return number('absoluta','Quina és la freqüència absoluta de <b>Música</b>?',a[1],a,
          ['Localitza Música i llegeix el recompte de la mateixa fila.'],[`En la fila de Música hi ha ${a[1]} respostes.`],fa(a));
      }],
      ['trobar-categoria-des-de-frequencia',()=>{
        const a=shuffle([5,9,13,16]),i=rand(0,3);
        return caption('interpretar',`Quina activitat té <b>${a[i]} respostes</b>?`,labels[i],labels,
          ['Busca primer el nombre a la columna de recomptes.'],[`El ${a[i]} correspon a la fila de ${labels[i]}.`],fa(a));
      }],
      ['distingir-absoluta-de-relativa',()=>{
        const a=[rand(21,24),rand(27,30),rand(11,14)];a.push(100-a[0]-a[1]-a[2]);
        return number('absoluta','Quants alumnes van triar <b>Esport</b>? Dona el recompte, no la proporció.',a[2],a,
          ['Cal la columna f. La columna h diu quina part del total representa.'],[`Esport té f = ${a[2]} alumnes. La seva freqüència relativa és ${dec(a[2]/100)}.`],
          table(['Activitat','Recompte (f)','Proporció (h)'],labels.map((v,i)=>[v,a[i],dec(a[i]/100)])));
      }],
    ]),
    task('totalitzar-freq-absolutes',1,[
      ['sumar-recomptes',()=>{
        const a=[rand(3,8),rand(5,9),rand(6,10),rand(2,7)],n=a.reduce((s,v)=>s+v,0);
        return number('absoluta','Quantes respostes hi ha en total?',n,[n-a[0],n+a[1],a[1]+a[2],n+1],
          ['Suma els recomptes de totes les files, una sola vegada cadascun.'],[`${a.join(' + ')} = ${n} respostes.`],fa(a));
      }],
      ['sumar-totals-de-dos-grups',()=>{
        const a=rand(16,21),b=rand(22,25);
        return number('absoluta','Les dues classes han fet la mateixa enquesta i cap alumne és en totes dues. Quantes respostes hi ha <b>entre les dues classes</b>?',a+b,[a,b,b-a,a+b+2],
          ['Tens el subtotal de cadascuna de les dues classes. Suma’ls sense duplicar cap resposta.'],[`${a} + ${b} = ${a+b} respostes.`],
          table(['Grup','Subtotal'],[['1r A',a],['1r B',b]]));
      }],
      ['interpretar-total-ja-indicat',()=>{
        const a=[rand(6,9),rand(11,14),rand(16,19)],n=a.reduce((s,v)=>s+v,0);
        return number('interpretar','Cada alumne ha triat una opció. Amb el total que ja hi ha a la taula, quants alumnes han contestat?',n,[n*2,a.length,a[2],n-a[0]],
          ['La fila Total indica les persones que han contestat; no s’ha de tornar a sumar aquesta fila.'],[`El total ${n} ja inclou les tres categories. Són ${n} alumnes, no ${n*2}.`],
          table(['Opció','Recompte'],[['A',a[0]],['B',a[1]],['C',a[2]],['Total',n]]));
      }],
    ]),
    task('identificar-categoria-mes-frequent',1,[
      ['maxim-unic',()=>{
        const a=shuffle([7,11,15,19]),i=a.indexOf(19);
        return caption('interpretar','Quina activitat és la més freqüent?',labels[i],labels,
          ['Busca el recompte més alt.'],[`La freqüència màxima és 19 i correspon a ${labels[i]}.`],fa(a));
      }],
      ['empat-al-maxim',()=>{
        const top=shuffle(labels).slice(0,2),rest=labels.filter(v=>!top.includes(v));
        const answer=top.join(' i '),alts=[top.slice().reverse().join(' i '),top.join(' '),top.slice().reverse().join(' ')];
        return caption('interpretar','Hi ha un empat en el recompte més alt. Quines <b>dues</b> activitats són les més freqüents?',answer,
          [top[0]+' i '+rest[0],top[1]+' i '+rest[1],rest.join(' i ')],
          ['La freqüència màxima pot correspondre a més d’una categoria.'],[`${answer} comparteixen la freqüència màxima: 16.`],
          fa(labels.map(v=>top.includes(v)?16:v===rest[0]?6:12)),alts);
      }],
      ['maxim-en-un-grup-concret',()=>{
        const a=shuffle([6,10,14,18]),b=shuffle([5,9,15,17]),i=b.indexOf(17);
        if(a.indexOf(18)===i){const j=(i+1)%a.length;[a[i],a[j]]=[a[j],a[i]];}
        return caption('interpretar','En la columna de <b>1r B</b>, quina activitat és la més freqüent?',labels[i],labels,
          ['Fixa’t només en la columna de 1r B. El màxim de l’altre grup pot ser diferent.'],
          [`A 1r B el màxim és 17 i correspon a ${labels[i]}.`],table(['Activitat','1r A','1r B'],labels.map((v,i)=>[v,a[i],b[i]])));
      }],
    ]),
    task('recompte-freq-des-de-dades-brutes',1,[
      ['comptar-una-categoria',()=>{
        const a=rand(3,6),b=rand(4,7),c=rand(2,4),d=shuffle([...(Array(a).fill('M')), ...(Array(b).fill('L')), ...(Array(c).fill('E'))]);
        return number('absoluta',`Cada lletra és una resposta (M: música, L: lectura, E: esport). Quants cops apareix M?<br><b>${d.join(' · ')}</b>`,a,
          [a+1,a-1,b+c,a+b+c],['Marca només les M, una per resposta.'],[`La M apareix ${a} vegades.`]);
      }],
      ['comptar-un-valor-numeric',()=>{
        const a=rand(3,6),b=rand(2,5),d=shuffle([...(Array(a).fill(2)), ...(Array(b).fill(1)),0,0,3,3]);
        return number('absoluta',`Cada nota de la llista és el nombre de llibres llegits per una persona. Quina freqüència absoluta té el valor <b>2</b>?<br>${d.join(' · ')}`,a,
          [a-1,a+1,a+2,a+b+4],['Compta els 2 de la llista. No sumis el seu valor.'],[`El valor 2 apareix ${a} vegades.`]);
      }],
      ['agrupar-un-interval-de-valors',()=>{
        const b=rand(2,4),c=rand(3,5),d=shuffle([0,0,1,1, ...(Array(b).fill(2)), ...(Array(c).fill(3)),4,4,5]);
        return number('absoluta',`Amb aquesta llista de gols, quantes observacions entraran al grup <b>«2 o 3 gols»</b>?<br>${d.join(' · ')}`,b+c,
          [b,c,b+c+1,b+c+2,b+c+3],['Compta cada 2 i cada 3. Els altres valors no pertanyen al grup.'],[`Hi ha ${b} resultats amb 2 gols i ${c} amb 3. En total, ${b+c}.`]);
      }],
    ]),
    task('freq-relativa-i-representacions',2,[
      ['fraccio-des-de-taula',()=>{
        const a=[rand(4,7),rand(8,10),rand(11,14),rand(3,6)],n=a.reduce((s,v)=>s+v,0),c=a[2];
        return fracItem('Quina és la freqüència relativa de l’<b>Esport</b>, escrita com a fracció?',c,n,
          [[a[1],n],[c,n-c],[n,c],[n-c,n]],
          ['Suma les quatre freqüències, i divideix la d’Esport pel total.'],[`Esport té ${c} de ${n} respostes: ${c}/${n} = ${fraction(c,n)}.`],fa(a));
      }],
      ['decimal-des-de-recompte',()=>{
        const c=rand(4,8)*2,n=20;
        return decimals('relativa',`De <b>${n} alumnes</b>, <b>${c}</b> arriben a peu. Escriu la seva freqüència relativa com a decimal.`,c/n,
          [c/(2*n),(n-c)/n,c/100,1],['Divideix la freqüència absoluta pel total. No donis el percentatge.'],[`${c} ÷ ${n} = ${dec(c/n)}.`]);
      }],
      ['percentatge-des-duna-proporcio',()=>{
        const c=rand(12,48);
        return percentages('relativa',`La freqüència relativa de Bàsquet és <b>${dec(c/100)}</b>. Quin <b>percentatge</b> és?`,c,
          [c/100,c/10,100-c,c+10],['Un decimal que representa una part del total es multiplica per 100 per escriure’l com a percentatge.'],
          [`${dec(c/100)} × 100 = ${c}; és el ${c}%.`]);
      }],
    ]),
    task('recuperar-freq-absoluta-des-de-relativa',2,[
      ['aplicar-un-percentatge',()=>{
        const n=rand(4,8)*25,p=20,c=n*p/100;
        return number('passar',`El <b>${p}%</b> de <b>${n} alumnes</b> ha triat Teatre. Quants alumnes són?`,c,[p,n-c,c+5,Math.round(n/2)],
          ['Escriu el percentatge com a nombre decimal i multiplica pel total.'],[`${p}% = 0,2. 0,2 × ${n} = ${c} alumnes.`]);
      }],
      ['multiplicar-per-un-decimal',()=>{
        const n=rand(4,8)*10,h=0.3,c=n*h;
        return number('passar',`La freqüència relativa de lectura és <b>0,3</b> en una enquesta amb <b>${n} persones</b>. Quantes persones han triat lectura?`,c,
          [n-c,n/10,c+3,n/2],['0,3 vol dir tres dècimes del total.'],[`0,3 × ${n} = ${c} persones.`]);
      }],
      ['repartir-i-agafar-parts',()=>{
        const n=rand(5,9)*8,c=n*3/8;
        return number('passar',`En un total de <b>${n} respostes</b>, la freqüència relativa de Verd és <b>3/8</b>. Quantes respostes són Verd?`,c,
          [n/8,n-c,n/2,c+3],['Divideix el total en vuit parts iguals i agafa’n tres.'],[`${n} ÷ 8 = ${n/8}; ${n/8} × 3 = ${c} respostes.`]);
      }],
    ]),
    task('recuperar-total-des-de-freq-i-relativa',2,[
      ['invertir-un-percentatge',()=>{
        const c=rand(6,11)*3,n=c/0.3;
        return number('passar',`En l’enquesta, <b>${c} respostes</b> són el <b>30%</b> del total. Quantes respostes hi ha en total?`,n,
          [c+30,c*3,n-c,n+10],['El 30% és 0,3: el total multiplicat per 0,3 ha de donar el recompte conegut.'],[`N = ${c} ÷ 0,3 = ${n} respostes.`]);
      }],
      ['invertir-proporcio-decimal',()=>{
        const c=rand(5,9)*2,n=c/0.4;
        return number('passar',`La categoria Teatre té <b>${c} respostes</b> i la seva freqüència relativa és <b>0,4</b>. Quin és el total de respostes?`,n,
          [c*2,Math.round(c*0.4),c+n,n+5],['Desfés el producte f = h × N.'],[`Si 0,4 × N = ${c}, llavors N = ${c} ÷ 0,4 = ${n}.`]);
      }],
      ['reconstruir-unitat-des-duna-fraccio',()=>{
        const c=rand(4,9)*3,n=c/3*5;
        return number('passar',`<b>${c} alumnes</b> representen <b>3/5</b> d’un grup. Quants alumnes hi ha en tot el grup?`,n,
          [c*5,c/3,n-c,n+5],['Si tres cinquenes parts fan el recompte donat, troba primer què val una cinquena part.'],[`${c} ÷ 3 = ${c/3} alumnes per part. Cinc parts són ${n} alumnes.`]);
      }],
    ]),
    task('reconstruir-part-complementaria',2,[
      ['recompte-des-de-total-absolut',()=>{
        const a=[rand(6,10),rand(10,13),rand(13,17)],x=rand(5,8),n=a.reduce((s,v)=>s+v,x);
        return number('falta',`El total de la taula és <b>${n}</b>. Quina freqüència absoluta falta a Dibuix?`,x,[a[0],n-a[0],n-x,x+4,x+5],
          ['Suma només les categories conegudes i resta-les del total.'],[`${n} − (${a.join(' + ')}) = ${x} respostes.`],fa(a.concat('?')));
      }],
      ['proporcio-des-de-decimals',()=>{
        const a=rand(16,19),b=rand(27,29),c=rand(21,23),x=100-a-b-c;
        return decimals('falta','Quina freqüència relativa falta a Dibuix? Escriu-la com a decimal.',x/100,
          [a/100,b/100,c/100,(100-a-b)/100,(a+b+c)/100],
          ['Les freqüències relatives de totes les categories han de sumar 1.'],[`1 − (${[a,b,c].map(v=>dec(v/100)).join(' + ')}) = ${dec(x/100)}.`],
          table(['Activitat','Freqüència relativa'],labels.map((v,i)=>[v,[dec(a/100),dec(b/100),dec(c/100),'?'][i]])));
      }],
      ['complement-dun-conjunt-de-categories',()=>{
        const a=rand(23,28),b=rand(31,35),x=100-a-b;
        return percentages('falta',`El <b>${a}%</b> ha triat Lectura i el <b>${b}%</b> ha triat Música. Cada persona només podia triar una opció. Quin percentatge <b>no ha triat ni Lectura ni Música</b>?`,
          x,[a+b,100-a,100-b,b-a],['Suma els percentatges que cal excloure i busca què queda fins al 100%.'],
          [`Lectura i Música sumen ${a+b}%. Resta-ho del 100%: ${x}%.`]);
      }],
    ]),
    task('calcular-diferencia-frequencies',2,[
      ['diferencia-entre-recomptes',()=>{
        const a=rand(4,8),b=rand(15,18),c=rand(9,12),d=rand(19,22);
        return number('interpretar','Quantes respostes <b>més</b> té Música que Lectura?',b-a,[b+a,b,c,d-a,b-a+4,a+b+c],
          ['Llegeix els recomptes de les dues files i resta el petit del gran.'],[`${b} − ${a} = ${b-a} respostes més.`],fa([a,b,c,d]));
      }],
      ['diferencia-en-punts-percentuals',()=>{
        const a=rand(32,38),b=rand(17,25),c=100-a-b;
        return item('interpretar',`Entre ${a}% de Lectura i ${b}% de Música, quina diferència hi ha en <b>punts percentuals</b>?`,
          a-b,[a,b,a+b,c],['Resta els dos percentatges. No els tornis a convertir en proporcions ni calculis un augment relatiu.'],
          [`${a} − ${b} = ${a-b} punts percentuals.`],{suffix:'punts?(?: percentuals?)?|pp|p\\.\\s*p\\.',hint:'Escriu la diferència en punts percentuals (no amb el símbol %).'});
      }],
      ['comparar-des-de-representacions-diferents',()=>{
        const n=rand(5,8)*20,a=n/4,b=a+rand(8,14);
        return number('passar',`En una enquesta de <b>${n} persones</b>, el <b>25%</b> tria Teatre i <b>${b} persones</b> trien Esport. Quantes persones més han triat Esport?`,
          b-a,[a+b,b,a,n-(a+b),b-a+5],
          ['Abans de restar, converteix el 25% de Teatre en un nombre de persones.'],[`El 25% de ${n} és ${a} persones. Ara ${b} − ${a} = ${b-a} persones més.`]);
      }],
    ]),
  ];
  root.MIEstocMasteryTaules=Object.freeze({key,tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),restart:()=>{
    root.MIPracticeMastery.clear(key);return root.MIPracticeMastery.create(tasks,{key});
  }});
})(window);

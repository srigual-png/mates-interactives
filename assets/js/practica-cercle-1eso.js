/* Cinc famílies validades: tres casos amb raonaments diferents per família. */
(function(root){
  'use strict';
  const key='mi.1eso.espacial.cercle.domini.v1';
  const rand=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  const shuffle=a=>{const out=[...a];for(let i=out.length-1;i>0;i--){const j=rand(0,i);[out[i],out[j]]=[out[j],out[i]];}return out;};
  const normalize=s=>String(s).toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu,'').replace(/[’'.,;:!?–—-]/g,' ').replace(/\s+/g,' ').trim();
  const decimal=n=>String(Math.round(n*100)/100).replace('.',',');
  const units={cm:'(?:cm|cent[ií]metres?)',m:'(?:m|metres?)'};
  function item(question,correct,wrong,guide,solution,{svg='',aliases=[],unit='',hint='',anchor}={}){
    const number=typeof correct==='number';
    const display=x=>number?(anchor==='pi'?x.toFixed(2).replace('.',','):decimal(x))+(unit?' '+unit:''):x;
    const valid=new Set([correct,...aliases].map(normalize));
    const pattern=new RegExp('^([+]?\\d+(?:[.,]\\d+)?)'+(unit?'\\s*(?:'+units[unit]+')?':'')+'$','iu');
    const check=number?value=>{const m=String(value).trim().match(pattern);return !!m&&Math.abs(Number(m[1].replace(',','.'))-Number(decimal(correct).replace(',','.')))<1e-8;}:value=>valid.has(normalize(value));
    const answer=display(correct);
    const distractors=[...new Set(wrong.filter(x=>!number||x>=0).map(display))].filter(x=>x!==answer);
    if(distractors.length<3)throw new Error('Falten distractors: '+question);
    return {topicId:'cercle',question,correct:answer,options:shuffle([answer,...distractors.slice(0,3)]),guide,solution,svg,
      theoryAnchor:anchor,answer:{val:answer,check},masteryOpenCheck:check,
      coverageHint:hint||(number?(unit?'Escriu el nombre. Pots ometre «'+unit+'».':'Escriu un nombre sense unitat.'):'Escriu el nom geomètric.')};
  }
  const task=(family,level,rows)=>({id:family,family,level,cases:rows.map(([id,make])=>({id,make}))});
  const span=(x,y,t)=>`<text x="${x}" y="${y}" text-anchor="middle" fill="currentColor" stroke="none">${t}</text>`;
  const line=(x,y,a,b)=>`<line x1="${x}" y1="${y}" x2="${a}" y2="${b}" />`;
  const point=(x,y)=>`<circle cx="${x}" cy="${y}" r="2.6" fill="currentColor"/>`;
  const art=(description,items)=>`<svg class="mi-elements-diagram" viewBox="0 0 300 160" role="img" aria-label="${description}" xmlns="http://www.w3.org/2000/svg"><g fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><circle cx="150" cy="80" r="55"/>${items.join(' ')}</g></svg>`;
  const typicalWrong={Radi:['Diàmetre','Corda','Arc'],Diàmetre:['Radi','Corda sense passar pel centre','Arc'],Corda:['Radi','Diàmetre','Arc'],Arc:['Corda','Radi','Sector circular'],'Sector circular':['Arc','Corda','Cercle'],Cercle:['Circumferència','Arc','Corda'],Circumferència:['Cercle','Diàmetre','Sector circular']};
  const term=(question,correct,guide,why,svg='',anchor='elements')=>item(question,correct,typicalWrong[correct],[guide],[why],{svg,anchor,aliases:[`El ${correct}`,`La ${correct}`,`Un ${correct}`,`Una ${correct}`,...(correct==='Sector circular'?['Sector','Un sector','El sector']:[])]});
  const numeric=(q,a,wrong,guide,solution,anchor,unit='cm',svg='')=>item(q,a,wrong,guide,solution,{anchor,unit,svg});
  const tasks=[
    task('elements-circumferencia-cercle',1,[
      ['contorn-i-regio',()=>{const shaded=rand(0,1);return shaded?
        term('Com s’anomena <b>tota la regió ombrejada, incloent-hi el contorn</b>?','Cercle','Fixa’t si es demana només la vora o també l’interior.','El cercle inclou el contorn i tots els punts interiors.',art('Figura amb el disc complet ombrejat, fins al contorn.',[`<circle cx="150" cy="80" r="55" fill="currentColor" fill-opacity="0.22"/>`]),'diferencia'):
        term('Com s’anomena <b>només el contorn</b> marcat al dibuix, sense la regió interior?','Circumferència','Fixa’t si es demana només la vora o també l’interior.','La circumferència és la línia tancada que fa de contorn.',art('Contorn circular ressaltat; l’interior no està ombrejat.',[`<circle cx="150" cy="80" r="55" stroke-width="5"/>`]),'diferencia');}],
      ['arc-corda-sector',()=>{
        const types=['Arc','Corda','Sector circular'],order=shuffle([0,1,2]),letters=['A','B','C'];
        const a=28/Math.sqrt(2), arc=`A28 28 0 0 1 ${a} ${a}`;
        const details=['tram corb gruixut','segment recte gruixut','regió ombrejada entre dos radis i un arc'];
        const shape=[`<path d="M${a} ${-a} ${arc}" stroke-width="4"/>`,
          `<line x1="${a}" y1="${-a}" x2="${a}" y2="${a}" stroke-width="4"/>`,
          `<path d="M0 0 L${a} ${-a} ${arc} Z" fill="currentColor" fill-opacity="0.22"/>`];
        const desc=order.map((k,i)=>letters[i]+': '+details[k]).join('; ');
        const svg=`<svg class="mi-elements-diagram" viewBox="0 0 300 104" role="img" aria-label="${desc}" xmlns="http://www.w3.org/2000/svg"><g fill="none" stroke="currentColor" stroke-width="2">${order.map((k,i)=>`<g transform="translate(${50+100*i} 43)"><circle r="28"/>${shape[k]}${span(0,51,letters[i])}</g>`).join('')}</g></svg>`;
        const labels=order.map(k=>types[k]),short=labels.map(t=>t==='Sector circular'?'Sector':t);
        const answer=labels.join(', ');
        const wrong=[[1,0,2],[0,2,1],[2,1,0]].map(p=>p.map(i=>labels[i]).join(', '));
        return item('Quin element destaca en cadascun dels tres dibuixos? Respon en ordre: <b>A, B i C</b>.',answer,wrong,
          ['Un arc és corb, una corda és recta i un sector és una regió.'],
          [`A: ${labels[0]}. B: ${labels[1]}. C: ${labels[2]}.`],
          {svg,anchor:'elements',aliases:[short.join(', '),labels.slice(0,2).join(', ')+' i '+labels[2],short.slice(0,2).join(', ')+' i '+short[2]],
            hint:'Escriu els tres noms en l’ordre A, B i C, separats per comes.'});
      }],
      ['que-uneix-el-segment',()=>{const k=rand(0,1);return k?term('Un segment uneix dos punts de la circumferència i <b>passa pel centre</b>. Quin és el nom més específic?','Diàmetre','Mira on són els dos extrems i si conté el centre.','Una corda que passa pel centre és, més específicament, un diàmetre.'):
        term('Un segment uneix <b>el centre</b> i un punt de la circumferència. Com s’anomena?','Radi','Un dels extrems és el centre; no són dos punts de la vora.','El radi és el segment que uneix el centre amb un punt de la circumferència.');}]
    ]),
    task('relacio-radi-diametre',1,[
      ['duplicar-el-radi',()=>{const r=rand(4,12);return numeric(`El radi d’una circumferència mesura <b>${r} cm</b>. Quant mesura el seu diàmetre?`,2*r,[r,r/2,3*r],['Un diàmetre conté dos radis alineats.'],[`d = 2 · ${r} = ${2*r} cm.`],'radi-diametre');}],
      ['llegir-amplada-total',()=>{const d=2*rand(5,14)+1;const svg=art(`Segment horitzontal AB que uneix dues vores oposades i passa pel centre O. AB mesura ${d} cm.`,[line(95,80,205,80),point(150,80),span(150,96,'O'),span(148,68,d+' cm'),span(84,84,'A'),span(216,84,'B')]);return numeric('El dibuix dona la longitud d’AB. Quant mesura <b>OA</b>?',d/2,[d,2*d,(d-1)/2],['AB passa pel centre i és el diàmetre. OA n’és la meitat.'],[`OA = AB ÷ 2 = ${d} ÷ 2 = ${decimal(d/2)} cm.`],'radi-diametre','cm',svg);}],
      ['comparar-dues-figures',()=>{const r=rand(5,12),d=2*r+rand(2,7);return numeric(`El radi del cercle A fa <b>${r} cm</b> i el diàmetre del cercle B fa <b>${d} cm</b>. Quants centímetres més fa <b>el diàmetre de B que el d’A</b>?`,d-2*r,[d-r,d/2,d],['Abans de restar, converteix totes dues dades en diàmetres.'],[`El diàmetre d’A és 2 · ${r} = ${2*r} cm.`,`${d} − ${2*r} = ${d-2*r} cm.`],'radi-diametre');}]
    ]),
    task('raio-circumferencia-diametre',1,[
      ['obtenir-la-rao',()=>{const d=rand(4,12),c=3.14*d;return numeric(`Amb una cinta mesurem aproximadament <b>${decimal(c)} cm</b> de contorn per a un diàmetre de <b>${d} cm</b>. Quant val la raó <b>contorn ÷ diàmetre</b>, amb dos decimals?`,3.14,[d/c,c/d/2,2*c/d],['Divideix la longitud pel diàmetre; no a l’inrevés.'],[`${decimal(c)} ÷ ${d} = 3,14. La raó no porta unitat.`],'pi','');}],
      ['reconeixer-quocient',()=>{const choices=['Longitud del contorn ÷ diàmetre','Diàmetre ÷ longitud del contorn','Longitud del contorn ÷ radi','Longitud del contorn × diàmetre'];return item('Quina operació amb mesures d’una circumferència s’aproxima a π?',choices[0],choices.slice(1),['π compara el contorn amb l’amplada completa que passa pel centre.'],['π és la longitud de la circumferència dividida pel diàmetre.'],{anchor:'pi',aliases:['Contorn entre diàmetre','Contorn dividit pel diàmetre','Longitud dividida pel diàmetre','Longitud de la circumferència dividida pel diàmetre','Longitud del contorn dividida pel diàmetre','Contorn ÷ diàmetre','Contorn/diàmetre','Longitud/diàmetre','Longitud de la circumferència ÷ diàmetre','C/d','L/d'],hint:'Escriu quina quantitat divides i per quina altra.'});}],
      ['mesures-i-precisio',()=>{const d=2*rand(4,7),c=3.1*d,expected=3.1;return numeric(`Mesures <b>${decimal(c)} cm</b> de contorn i <b>${d/2} cm</b> de radi. Quin <b>valor experimental</b> de π donen aquestes mesures, amb dos decimals? No el substitueixis per 3,14.`,expected,[3.14,1/expected,2*expected],['Abans de dividir el contorn, duplica el radi per obtenir el diàmetre.'],[`El diàmetre mesurat és 2 · ${d/2} = ${d} cm. La raó és ${decimal(c)} ÷ ${d} = 3,10. Els errors de mesura poden fer que no coincideixi exactament amb π.`],'pi','');}]
    ]),
    task('circumferencia-directa',2,[
      ['contorn-des-del-radi',()=>{const r=rand(4,12);return numeric(`Quina longitud aproximada té una circumferència de <b>radi ${r} cm</b>? Fes servir <b>π ≈ 3,14</b> i dona la resposta amb un màxim de dos decimals.`,2*3.14*r,[3.14*r,4*3.14*r,2*r],['Si tens el radi, la fórmula és C = 2 · π · r.'],[`C ≈ 2 · 3,14 · ${r} = ${decimal(2*3.14*r)} cm.`],'longitud');}],
      ['contorn-des-diametre',()=>{const d=rand(5,16);const svg=art(`El diàmetre dibuixat travessa el centre i mesura ${d} cm.`,[line(95,80,205,80),span(150,70,d+' cm'),point(150,80)]);return numeric('Quina longitud aproximada té <b>el contorn del dibuix</b>? Fes servir <b>π ≈ 3,14</b> i dona la resposta amb un màxim de dos decimals.',3.14*d,[2*3.14*d,3.14*d/2,d],['El segment travessa el centre d’una vora a l’altra: és el diàmetre.'],[`C ≈ π · d = 3,14 · ${d} = ${decimal(3.14*d)} cm.`],'longitud','cm',svg);}],
      ['distancia-de-diverses-voltes',()=>{const d=rand(2,6),n=rand(3,5);return numeric(`Una roda de <b>${d} m</b> de diàmetre fa <b>${n} voltes completes</b> sense relliscar. Quina distància avança? Fes servir <b>π ≈ 3,14</b> i dona la resposta amb un màxim de dos decimals.`,n*3.14*d,[3.14*d,n*d,2*n*3.14*d],['Calcula la longitud del contorn; en cada volta avança aquesta distància.'],[`Una volta: 3,14 · ${d} = ${decimal(3.14*d)} m.`,`${n} voltes: ${n} · ${decimal(3.14*d)} = ${decimal(n*3.14*d)} m.`],'longitud','m');}]
    ]),
    task('circumferencia-inversa',2,[
      ['recuperar-el-radi',()=>{const r=rand(4,12),c=6.28*r;return numeric(`La circumferència mesura aproximadament <b>${decimal(c)} cm</b>. Quant mesura el radi? Fes servir <b>π ≈ 3,14</b>.`,r,[2*r,r/2,r+2],['Si C = 2 · π · r, aïlla r dividint per 2 · π.'],[`r ≈ ${decimal(c)} ÷ 6,28 = ${r} cm.`],'longitud');}],
      ['radi-amb-pi-exacte',()=>{const d=2*rand(3,12);return numeric(`La longitud exacta d’una circumferència és <b>${d}π cm</b>. Quin és el radi? Mantingues π fins que es pugui simplificar.`,d/2,[d,2*d,d+1],['Escriu 2 · π · r = la longitud indicada; el factor π és als dos costats.'],[`Si 2 · π · r = ${d} · π, aleshores 2r = ${d} i r = ${d/2} cm. La resposta és un nombre sense π.`],'longitud');}],
      ['recuperar-el-radi-de-la-roda',()=>{const r=rand(3,8)/2,n=rand(3,5),c=6.28*r*n;return numeric(`Una roda avança <b>${decimal(c)} m</b> fent <b>${n} voltes completes</b> sense relliscar. Quin radi té? Fes servir <b>π ≈ 3,14</b>.`,r,[2*r,n*r,r/2],['Primer divideix la distància entre el nombre de voltes. Després divideix el contorn per 2π.'],[`El contorn d’una volta és ${decimal(c)} ÷ ${n} = ${decimal(c/n)} m.`,`r ≈ ${decimal(c/n)} ÷ 6,28 = ${decimal(r)} m.`],'longitud','m');}]
    ])
  ];
  root.MICercleMastery=Object.freeze({key,tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),restart:()=>{
    root.MIPracticeMastery.clear(key);return root.MIPracticeMastery.create(tasks,{key});
  }});
})(window);

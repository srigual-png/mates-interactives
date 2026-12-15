(()=>{
  'use strict';
  const randint=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  const fractions=[
    ['F18','Identificar una fracció','representacio-visual',[[6,2],[8,3],[7,4],[5,2],[9,4]]],
    ['F20','Trobar fraccions equivalents','equivalents-restriccions',[[2,5,3],[3,7,2],[3,4,3],[2,7,4],[1,6,5]]],
    ['F01','Simplificar una fracció','simplificar',[[3,5,4],[4,7,3],[2,7,5],[5,8,2],[4,9,3]]],
    ['F05','Comparar fraccions','comparar',[[3,5,2,3],[3,4,4,7],[2,5,3,7],[4,7,3,8],[4,9,2,5]]],
    ['F09','Calcular una fracció d’una quantitat','quantitat',[[5,4,3],[6,3,4],[8,3,3],[4,5,3],[7,3,3]]],
  ];
  function generateFraction([id,name,anchor,variants],ix,lastVariants){
    const choices=variants.filter((_,i)=>i!==lastVariants[ix]);
    const v=choices[randint(0,choices.length-1)];lastVariants[ix]=variants.indexOf(v);
    const fixed=id==='F18'?[2,5,2,5,...v]:id==='F20'||id==='F01'?[v[0],v[1],1,3,v[2]]:
      id==='F05'?v:[2,v[0],1,v[1],v[1]-1,1,v[2]];
    let i=0;
    const q=window.MIFraccions.generate(id,(a,b)=>{const n=fixed[i++];return Number.isInteger(n)&&n>=a&&n<=b?n:randint(a,b)});
    return {...q,name,anchor,choices:id==='F05'?['<','=','>']:q.options};
  }
  const decimals=[
    ['position','Valor posicional','valor-posicional'],
    ['compare','Comparar decimals','comparar'],
    ['D03','Arrodonir decimals','arrodonir'],
    ['D02','Multiplicar decimals','multiplicar-decimals'],
    ['D06','Calcular el canvi d’una compra','compra-canvi'],
  ];
  function shuffle(values){
    const out=[...values];
    for(let i=out.length-1;i>0;i--){const j=randint(0,i);[out[i],out[j]]=[out[j],out[i]];}
    return out;
  }
  function generateDecimal([kind,name,anchor]){
    const bank=window.MIDecimals;
    const fmt=bank.fmt;
    if(kind==='position'){
      const [units,...digits]=shuffle([1,2,3,4,5,6,7,8,9]).slice(0,4);
      const ix=randint(0,2);
      if(ix!==0&&randint(0,1))digits[0]=0;
      const digit=digits[ix],value=units+','+digits.join('');
      const labels=['dècimes','centèsimes','mil·lèsimes','unitats'];
      const asValue=randint(0,1)===1;
      const correct=asValue?fmt(digit,ix+1):labels[ix];
      const choices=asValue?[fmt(digit,1),fmt(digit,2),fmt(digit,3),String(digit)]:labels;
      return {name,anchor,correct,choices:shuffle(choices),
        question:asValue?`Quin valor té el ${digit} en el nombre ${value}?`:`Quina posició ocupa el ${digit} en el nombre ${value}?`,
        solution:[`A partir de la coma: dècimes, centèsimes i mil·lèsimes.`,`El ${digit} és a les ${labels[ix]} i val ${fmt(digit,ix+1)}.`]};
    }
    if(kind==='compare'){
      const a=randint(11,99),b=a*10+randint(-9,9);
      let pairs=[[a,1],[b,2]];
      if(randint(0,1))pairs=pairs.reverse();
      const [left,right]=pairs.map(([n,p])=>fmt(n,p));
      const [u,v]=pairs.map(([n,p])=>n*10**(2-p));
      const correct=u===v?'=':u<v?'<':'>';
      return {name,anchor,correct,choices:['<','=','>'],question:`Quin signe hi falta? ${left} □ ${right}`,
        solution:[`Amb dues xifres decimals: ${fmt(u,2)} ${correct} ${fmt(v,2)}.`, 'Afegir zeros al final de la part decimal no canvia el valor.']};
    }
    const q=bank.generate(kind);
    // El model del banc controla la precisió i les opcions; només es mostren imports amb la unitat.
    const unit=kind==='D06'?' €':'';
    return {name,anchor,question:q.question,solution:q.solution,correct:q.correct+unit,choices:q.options.map(value=>value+unit)};
  }
  const topics={
    fraccions:{label:'Fraccions',bank:'MIFraccions',theory:'fraccions-1r-eso.html',skills:fractions,generate:generateFraction},
    decimals:{label:'Decimals',bank:'MIDecimals',theory:'nombres-decimals-1r-eso.html',skills:decimals,generate:generateDecimal},
  };
  function topicConfig(topic){
    if(Object.hasOwn(topics,topic)&&window[topics[topic].bank])return topics[topic];
    const bank=[window.MIQuickNumericQuestions,window.MIQuickMeasureQuestions,window.MIQuickSenseQuestions].find(data=>data&&Object.hasOwn(data,topic));
    return bank?.[topic]??null;
  }
  const supports=topic=>!!topicConfig(topic);
  const questionKey=q=>q.question+'|'+[...q.choices].sort().join('|');
  function mount(slot,topic,sense='',course='1eso',reviewPath){
    const template=document.getElementById('mi-quick-test-template')||document.getElementById('mi-fractions-quick-template');
    const config=topicConfig(topic);
    if(!slot||!template||!config)return;
    const theory=reviewPath??config.theoryPath??window.MI_THEORY_PAGES?.[topic]??'teoria/numeric/'+config.theory;
    const ask=template.content.firstElementChild.cloneNode(true);
    const get=id=>ask.querySelector('#mi-rq-'+id);
    get('title').textContent='Test ràpid · '+config.label;
    slot.replaceChildren(ask);
    let questions=[],lastVariants=[],previousQuestions=[],current=0,marked=false,results=[];
    function focus(el){el.focus({preventScroll:true});const r=el.getBoundingClientRect();if(r.top<70||r.bottom>innerHeight-65)ask.scrollIntoView({block:'start'});}
    function render(){
      const q=questions[current];
      marked=false;get('question').innerHTML=q.question;
      get('feedback').replaceChildren();get('next').hidden=true;
      get('options').style.gridTemplateColumns=q.choices.some(value=>value.length>12)?'repeat(2,minmax(0,1fr))':'';
      get('options').replaceChildren(...q.choices.map(value=>{
        const b=document.createElement('button');b.type='button';b.textContent=value;b.dataset.value=value;
        if(['<','=','>'].includes(value))b.setAttribute('aria-label',{'<':'Menor que','=':'Igual que','>':'Més gran que'}[value]);
        b.addEventListener('click',()=>answer(value));return b;
      }));
      focus(get('question'));
    }
    function answer(value){
      if(marked)return;marked=true;const q=questions[current];
      const ok=value===q.correct;
      results.push(ok);get('progress').value=results.length;
      for(const b of get('options').children){
        b.disabled=true;
        const right=b.dataset.value===q.correct;
        if(right)b.classList.add('is-right');
        if(!ok&&b.dataset.value===value)b.classList.add('is-wrong');
      }
      const label=document.createElement('strong');label.textContent=ok?'Correcte!':'No ben bé. La resposta és '+q.correct+'.';
      const steps=document.createElement('ul');
      for(const text of q.solution){const li=document.createElement('li');li.textContent=text;steps.append(li);}
      get('feedback').replaceChildren(label,steps);
      const next=get('next');next.textContent=current===questions.length-1?'Veure el resum →':'Següent →';next.hidden=false;focus(next);
    }
    function track(action){
      // Només es compten inicis i finals, mai les respostes ni la puntuació.
      window.MIAnalytics?.track('mi/repas-rapid/'+action+'/'+course+'/'+(sense?sense+'/':'')+topic);
    }
    function start(){
      questions=config.skills.map((skill,i)=>{
        let q=config.generate(skill,i,lastVariants);
        for(let attempt=0;questionKey(q)===previousQuestions[i]&&attempt<10;attempt++)q=config.generate(skill,i,lastVariants);
        return q;
      });
      previousQuestions=questions.map(questionKey);
      results=[];current=0;
      get('start').hidden=true;get('done').hidden=true;get('progress').value=0;
      get('panel').hidden=false;render();track('started');
    }
    function finish(){
      get('panel').hidden=true;get('done').hidden=false;get('review').replaceChildren();
      const score=results.filter(Boolean).length;
      get('result').textContent=score+' de '+questions.length+' respostes correctes';
      get('tail').textContent=score===questions.length?'Ho tens! Has encertat les cinc preguntes.':'Si vols repassar els errors, ves directament a:';
      questions.forEach((q,i)=>{
        if(results[i])return;
        const li=document.createElement('li'), a=document.createElement('a');
        a.href=theory+'#'+q.anchor;a.textContent=q.name;
        li.append(a);get('review').append(li);
      });focus(get('result'));track('completed');
    }
    get('next').addEventListener('click',()=>{if(!marked)return;if(++current===questions.length)finish();else render();});
    get('start').addEventListener('click',start);get('again').addEventListener('click',start);
  }
  window.MIQuickTest=Object.freeze({supports,mount});
  // Compatibilitat amb la pàgina anterior si encara és a la memòria cau.
  window.MIQuickFractions=Object.freeze({mount:slot=>mount(slot,'fraccions')});
})();

/* Vista A4 dels mateixos exercicis ja generats, sense generar de nou el solucionari. */
(function(root){
  'use strict';
  const css=`
body.mi-pdf-preview{margin:0!important;background:#eef2f8!important;overflow:auto!important;color:#182135!important}
body.mi-pdf-preview > :not(.mi-exam-pdf){display:none!important}
.mi-exam-pdf{box-sizing:border-box;max-width:210mm;margin:20px auto;background:#fff;padding:22px max(16px,min(5vw,14mm));font:11pt/1.45 system-ui,sans-serif;color:#182135}
.mi-exam-pdf *{box-sizing:border-box}
.mi-exam-pdf .pdf-tools{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:16px}
.mi-exam-pdf .pdf-tools button,.mi-exam-pdf .pdf-tools a{font:700 .95rem system-ui,sans-serif;border:1px solid #5366a0;background:#fff;color:#233c80;border-radius:8px;padding:9px 13px;text-decoration:none;cursor:pointer}
.mi-exam-pdf .pdf-tools button{background:#284e9a;color:#fff}
.mi-exam-pdf .pdf-hint{margin:0 0 19px;color:#42516b;font-size:.92em}
.mi-exam-pdf .pdf-brand{font-size:.84em;font-weight:800;letter-spacing:.07em;color:#284e9a;text-transform:uppercase;margin:0 0 3px}
.mi-exam-pdf h1{font-size:1.55em;line-height:1.2;margin:0 0 8px;color:#182135}
.mi-exam-pdf h2{font-size:1.17em;line-height:1.3;margin:0 0 12px;color:#182135}
.mi-exam-pdf .pdf-meta{margin:0 0 8px}
.mi-exam-pdf .pdf-name{border-bottom:1px solid #aeb8cc;padding:7px 0;margin:13px 0}
.mi-exam-pdf .pdf-question,.mi-exam-pdf .pdf-answer{break-inside:avoid;page-break-inside:avoid;margin:0 0 10px;padding:8px 0;border-top:1px solid #d5dce9}
.mi-exam-pdf .pdf-question h3,.mi-exam-pdf .pdf-answer h3{margin:0 0 4px;font-size:1em;font-weight:750;color:#182135}
.mi-exam-pdf .pdf-stem.q-text{margin:0;font:inherit;color:inherit;white-space:normal;overflow-wrap:anywhere}
.mi-exam-pdf .pdf-options{margin:4px 0 3px;padding-inline-start:24px;list-style-type:upper-alpha}
.mi-exam-pdf .pdf-options li{margin:2px 0;padding-inline-start:3px}
.mi-exam-pdf .pdf-answer p{margin:3px 0}
.mi-exam-pdf .pdf-answer .pdf-solution{margin:2px 0;padding-left:13px;border-left:2px solid #d5dce9}
.mi-exam-pdf .pdf-space{height:8mm;border-bottom:1px dotted #a7afbb;margin:2px 0}
.mi-exam-pdf svg,.mi-exam-pdf img,.mi-exam-pdf table{max-width:100%;break-inside:avoid}
.mi-exam-pdf .pdf-key{margin-top:24px}
@media print{
  @page{size:A4;margin:13mm}
  html,body.mi-pdf-preview{margin:0!important;padding:0!important;background:white!important;overflow:visible!important}
  body.mi-pdf-preview > .mi-exam-pdf{display:block!important;max-width:none!important;margin:0!important;padding:0!important;box-shadow:none!important;color:#111;print-color-adjust:exact;-webkit-print-color-adjust:exact}
  .mi-exam-pdf .pdf-tools,.mi-exam-pdf .pdf-hint{display:none!important}
  .mi-exam-pdf .pdf-stem svg,.mi-exam-pdf .pdf-stem img{max-height:61mm!important;object-fit:contain}
  .mi-exam-pdf .pdf-options svg,.mi-exam-pdf .pdf-options img{max-height:29mm!important;object-fit:contain}
  .mi-exam-pdf .pdf-key{break-before:page;page-break-before:always;margin-top:0}
  .mi-exam-pdf h1,.mi-exam-pdf h2,.mi-exam-pdf h3{break-after:avoid}
}
`;
  const escape=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  function render({title,courseLabel,course,detail='',questions,formatOption}){
    if(!Array.isArray(questions)||!questions.length)throw Error('No hi ha preguntes per imprimir.');
    const optionHtml=(q,o)=>typeof formatOption==='function'?formatOption(q,o):String(o);
    const entries=questions.map((q,i)=>{
      const options=Array.isArray(q.options)?q.options:[];
      const index=options.findIndex(o=>String(o)===String(q.correct));
      const valid=index!==-1&&options.filter(o=>String(o)===String(q.correct)).length===1;
      const multiple=options.length>=2&&valid;
      const label=String(i+1)+(q.topicName?' · '+escape(q.topicName):'');
      return {q,options,index,multiple,label};
    });
    const main=document.createElement('main');main.className='mi-exam-pdf';main.tabIndex=-1;
    main.innerHTML=`
      <div class="pdf-tools"><button type="button" class="pdf-print">Imprimeix o desa en PDF</button><a href="../examens.html?curs=${escape(course)}">← Torna al catàleg</a></div>
      <p class="pdf-hint">Al diàleg d’impressió, tria «Desa com a PDF» o la teva impressora. El solucionari comença en una pàgina nova.</p>
      <header class="pdf-header"><p class="pdf-brand">Mates Interactives · ${escape(courseLabel)}</p><h1>${escape(title)}</h1>
      <p class="pdf-meta">${questions.length} exercicis${detail?' · '+escape(detail):''}</p><p class="pdf-name">Nom: ________________________________________ &nbsp; Data: ______________</p></header>
      <section class="pdf-exercises" aria-label="Exercicis"><h2>Exercicis</h2>
      ${entries.map(({q,options,multiple,label})=>`<article class="pdf-question"><h3>${label}</h3><div class="pdf-stem q-text">${q.question}</div>
      ${multiple?`<ol type="A" class="pdf-options">${options.map(o=>`<li>${optionHtml(q,o)}</li>`).join('')}</ol>`:''}<div class="pdf-space" aria-hidden="true"></div></article>`).join('')}</section>
      <section class="pdf-key" aria-label="Solucionari"><h2>Solucionari</h2>
      ${entries.map(({q,index,multiple,label})=>`<article class="pdf-answer"><h3>${label}</h3><p><strong>Resposta correcta:</strong> ${multiple?String.fromCharCode(65+index)+'. ':''}${optionHtml(q,q.correct)}</p>
      ${Array.isArray(q.solution)&&q.solution.length?`<div class="pdf-solution">${q.solution.map(step=>`<p>${step}</p>`).join('')}</div>`:''}</article>`).join('')}</section>`;
    const style=document.createElement('style');style.textContent=css;document.head.append(style);
    document.body.classList.add('mi-pdf-preview');document.body.append(main);
    document.title=title+' — Mates Interactives';root.scrollTo(0,0);main.focus();
    main.querySelector('.pdf-print').addEventListener('click',()=>root.print());
  }
  root.MIExamPdf=Object.freeze({render});
})(window);

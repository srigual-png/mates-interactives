/* Vista A4 dels mateixos exercicis ja generats, sense generar de nou el solucionari. */
(function(root){
  'use strict';
  const css=`
body.mi-pdf-preview{margin:0!important;background:#eef2f8!important;overflow:auto!important;color:#182135!important}
body.mi-pdf-preview > :not(.mi-exam-pdf):not(.html2canvas-container){display:none!important}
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
.mi-exam-pdf .pdf-options{margin:4px 0 3px;padding-inline-start:6px;list-style:none}
.mi-exam-pdf .pdf-options li{display:flex;align-items:baseline;gap:6px;margin:2px 0}.mi-exam-pdf .pdf-letter{flex:0 0 1.4em;font-weight:650}.mi-exam-pdf .pdf-options li > :last-child{min-width:0;overflow-wrap:anywhere}
.mi-exam-pdf .pdf-answer p{margin:3px 0}
.mi-exam-pdf .pdf-answer .pdf-solution{margin:2px 0;padding-left:13px;border-left:2px solid #d5dce9}
.mi-exam-pdf .pdf-space{height:8mm;border-bottom:1px dotted #a7afbb;margin:2px 0}
.mi-exam-pdf svg,.mi-exam-pdf img,.mi-exam-pdf table{max-width:100%;break-inside:avoid}
.mi-exam-pdf .pdf-key{margin-top:24px}
/* Mateixa paginació per a la impressora i per a la descàrrega. */
.mi-exam-pdf .pdf-sheets{position:fixed;left:-220mm;top:0;width:210mm;overflow:visible;pointer-events:none}
.mi-exam-pdf .pdf-sheet{width:210mm;height:296.8mm;padding:10mm 13mm 9mm;background:#fff;display:grid;grid-template-rows:auto minmax(0,1fr) auto;gap:4mm;overflow:hidden}
.mi-exam-pdf .pdf-running{display:flex;justify-content:space-between;align-items:baseline;gap:5mm;border-bottom:1px solid #aeb8cc;padding-bottom:2mm;color:#344563;font-size:9pt}
.mi-exam-pdf .pdf-running-footer{border-top:1px solid #d5dce9;padding-top:1.75mm;text-align:right;font-size:9pt;color:#344563}
.mi-exam-pdf .pdf-sheet-body{min-height:0;display:flow-root;overflow:hidden}
.mi-exam-pdf .pdf-sheet .pdf-stem svg,.mi-exam-pdf .pdf-sheet .pdf-stem img{max-height:61mm!important;object-fit:contain}
.mi-exam-pdf .pdf-sheet .pdf-options svg,.mi-exam-pdf .pdf-sheet .pdf-options img{max-height:29mm!important;object-fit:contain}
.mi-exam-pdf .pdf-tools button[disabled]{opacity:.64;cursor:progress}
.mi-exam-pdf .pdf-status:empty{display:none}
@media print{
  @page{size:A4;margin:0}
  html,body.mi-pdf-preview{margin:0!important;padding:0!important;background:white!important;overflow:visible!important}
  body.mi-pdf-preview > .mi-exam-pdf{display:block!important;max-width:none!important;margin:0!important;padding:0!important;box-shadow:none!important;color:#111;print-color-adjust:exact;-webkit-print-color-adjust:exact}
  .mi-exam-pdf > :not(.pdf-sheets){display:none!important}
  .mi-exam-pdf .pdf-sheets{position:static;width:auto}
  .mi-exam-pdf .pdf-sheet{break-inside:avoid;break-after:page;page-break-after:always}
  .mi-exam-pdf .pdf-sheet:last-child{break-after:auto;page-break-after:auto}
}
`;
  const escape=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  function paginate(main,courseLabel){
    const stack=document.createElement('div');stack.className='pdf-sheets';stack.setAttribute('aria-hidden','true');
    main.append(stack);
    let sheet,body;
    function page(){
      sheet=document.createElement('section');sheet.className='pdf-sheet';
      sheet.innerHTML=`<div class="pdf-running"><span>Nom: _________________________</span><span>Data: ____________</span><span>Curs: ${escape(courseLabel)}</span></div>
        <div class="pdf-sheet-body"></div><div class="pdf-running-footer"></div>`;
      stack.append(sheet);body=sheet.querySelector('.pdf-sheet-body');
    }
    function place(el,first=false){
      const clone=el.cloneNode(true);body.append(clone);
      if(body.lastElementChild.getBoundingClientRect().bottom+14>body.getBoundingClientRect().bottom&&!first){page();body.append(clone);}
      let scale=1;
      for(let attempt=0;attempt<8;attempt++){
        const available=body.getBoundingClientRect().bottom-clone.getBoundingClientRect().top-14;
        const height=clone.getBoundingClientRect().height;
        if(height<=available||available<=0)break;
        scale*=Math.min(.94,available/height*.97);
        clone.style.zoom=String(scale);
      }
    }
    const header=main.querySelector('.pdf-header').cloneNode(true);header.querySelector('.pdf-name')?.remove();
    page();place(header,true);place(main.querySelector('.pdf-exercises > h2'),true);
    main.querySelectorAll('.pdf-exercises .pdf-question').forEach(el=>place(el));
    page();place(main.querySelector('.pdf-key > h2'),true);
    main.querySelectorAll('.pdf-key .pdf-answer').forEach(el=>place(el));
    stack.querySelectorAll('.pdf-sheet').forEach((el,i)=>{el.querySelector('.pdf-running-footer').textContent='Pàgina '+(i+1)+' de '+stack.children.length;});
    // SVGs rasteritzats com a imatges no hereten variables CSS dels elements pare.
    for(const node of stack.querySelectorAll('svg, svg *')){
      for(const attr of [...node.attributes]){
        if(!attr.value.includes('var('))continue;
        const style=getComputedStyle(node);
        const value=attr.value.replace(/var\(\s*(--[\w-]+)\s*(?:,\s*([^()]+))?\)/g,(m,key,fallback)=>style.getPropertyValue(key).trim()||fallback?.trim()||m);
        if(value!==attr.value)node.setAttribute(attr.name,value);
      }
    }
    return stack;
  }
  const rendererURL=new URL('../vendor/html2canvas-1.4.1.min.js',document.currentScript.src).href;
  let rendererPromise;
  function loadRenderer(){
    if(root.html2canvas)return Promise.resolve(root.html2canvas);
    if(!rendererPromise)rendererPromise=new Promise((resolve,reject)=>{
      const s=document.createElement('script');s.src=rendererURL;
      s.onload=()=>typeof root.html2canvas==='function'?resolve(root.html2canvas):reject(Error('No s’ha carregat el generador.'));
      s.onerror=()=>{s.remove();rendererPromise=null;reject(Error('No s’ha carregat el generador.'));};
      document.head.append(s);
    });
    return rendererPromise;
  }
  // PDF 1.4, una imatge JPEG de bona resolució per pàgina. Sense servei extern.
  function makePdf(images){
    const encoder=new TextEncoder(),chunks=[],offsets=[0];let cursor=0;
    function write(value){const bytes=typeof value==='string'?encoder.encode(value):value;chunks.push(bytes);cursor+=bytes.byteLength;}
    function obj(id,body,stream){
      offsets[id]=cursor;write(id+' 0 obj\n'+body);
      if(stream){write('\nstream\n');write(stream);write('\nendstream');}
      write('\nendobj\n');
    }
    write('%PDF-1.4\n%');write(new Uint8Array([0xe2,0xe3,0xcf,0xd3,10]));
    obj(1,'<< /Type /Catalog /Pages 2 0 R >>');
    obj(2,'<< /Type /Pages /Count '+images.length+' /Kids ['+images.map((_,i)=>(3+3*i)+' 0 R').join(' ')+'] >>');
    for(let i=0;i<images.length;i++){
      const id=3+3*i,{width,height,bytes}=images[i];
      obj(id,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] /Resources << /XObject << /Im '+(id+2)+' 0 R >> >> /Contents '+(id+1)+' 0 R >>');
      const instructions=encoder.encode('q 595.28 0 0 841.89 0 0 cm /Im Do Q\n');
      obj(id+1,'<< /Length '+instructions.byteLength+' >>',instructions);
      obj(id+2,'<< /Type /XObject /Subtype /Image /Width '+width+' /Height '+height+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+bytes.byteLength+' >>',bytes);
    }
    const startxref=cursor;
    write('xref\n0 '+offsets.length+'\n0000000000 65535 f \n');
    for(let i=1;i<offsets.length;i++)write(String(offsets[i]).padStart(10,'0')+' 00000 n \n');
    write('trailer\n<< /Size '+offsets.length+' /Root 1 0 R >>\nstartxref\n'+startxref+'\n%%EOF\n');
    return new Blob(chunks,{type:'application/pdf'});
  }
  async function snapshot(stack,status){
    const html2canvas=await loadRenderer(),images=[],sheets=[...stack.children];
    for(let i=0;i<sheets.length;i++){
      status.textContent='Preparant el PDF: pàgina '+(i+1)+' de '+sheets.length+'…';
      const canvas=await html2canvas(sheets[i],{scale:2,logging:false,backgroundColor:'#ffffff',windowWidth:1200});
      const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/jpeg',.93));
      if(!blob)throw Error('No s’ha pogut renderitzar una pàgina.');
      images.push({width:canvas.width,height:canvas.height,bytes:new Uint8Array(await blob.arrayBuffer())});
      canvas.width=0;canvas.height=0;
    }
    return makePdf(images);
  }
  function saveLocally(blob,filename){
    const href=URL.createObjectURL(blob),a=document.createElement('a');a.href=href;a.download=filename;
    document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(href),60000);
  }
  function wireActions(main,courseLabel,title){
    const print=main.querySelector('.pdf-print'),save=main.querySelector('.pdf-download'),status=main.querySelector('.pdf-status');
    const filename=(title.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/gi,'-').replace(/^-|-$/g,'')+'-MI.pdf').toLowerCase();
    let pending,pdf;
    const sheets=()=>pending||(pending=(async()=>{
      await document.fonts?.ready;
      await Promise.all([...main.querySelectorAll('img')].map(img=>img.decode?.().catch(()=>{})));
      return paginate(main,courseLabel);
    })());
    // Preparar les pàgines abans del clic conserva la resposta immediata d'Imprimeix.
    sheets().catch(()=>{pending=null;});
    print.addEventListener('click',async ()=>{
      try{await sheets();root.print();}
      catch{status.textContent='No s’ha pogut preparar la impressió. Torna-ho a provar.';}
    });
    save.addEventListener('click',async ()=>{
      save.disabled=true;let file;
      try{
        if(typeof root.showSaveFilePicker==='function'){
          try{file=await root.showSaveFilePicker({suggestedName:filename,types:[{description:'Document PDF',accept:{'application/pdf':['.pdf']}}]});}
          catch(error){if(error.name==='AbortError')return;}
        }
        status.textContent='Preparant el PDF…';
        pdf=pdf||await snapshot(await sheets(),status);
        if(file){
          const writer=await file.createWritable();await writer.write(pdf);await writer.close();
          status.textContent='PDF desat.';
        }else{saveLocally(pdf,filename);status.textContent='Descàrrega iniciada.';}
      }catch(error){console.warn(error);status.textContent='No s’ha pogut desar el PDF. Torna-ho a provar; també el pots imprimir.';}
      finally{save.disabled=false;}
    });
  }
  // Només canvia la notació visible del PDF; no toca els valors del motor.
  // El coeficient unitari és implícit (1x → x i −1x → −x).
  const unitCoefficient=/(?<![\p{L}\p{N}.,/])1([xyz])(?![\p{L}\d])/giu;
  const notationTemplate=document.createElement('template');
  function notation(value){
    const html=String(value??'');
    if(!/\b1[xyz]/i.test(html))return html;
    notationTemplate.innerHTML=html;
    const nodes=document.createTreeWalker(notationTemplate.content,NodeFilter.SHOW_TEXT);
    let node,changed=false;
    while((node=nodes.nextNode())){
      if(node.parentElement?.closest('svg,math,script,style'))continue;
      const clean=node.data.replace(unitCoefficient,'$1');
      if(clean!==node.data){node.data=clean;changed=true;}
    }
    return changed?notationTemplate.innerHTML:html;
  }
  function render({title,courseLabel,course,detail='',questions,formatOption}){
    if(!Array.isArray(questions)||!questions.length)throw Error('No hi ha preguntes per imprimir.');
    const optionHtml=(q,o)=>typeof formatOption==='function'?formatOption(q,o):String(o);
    const entries=questions.map((q,i)=>{
      const rawOptions=Array.isArray(q.options)?q.options:[];
      const correct=notation(optionHtml(q,q.correct)),options=[];
      const valid=rawOptions.filter(o=>String(o)===String(q.correct)).length===1;
      for(const value of rawOptions){
        const html=notation(optionHtml(q,value));
        // Dues opcions que només difereixen pel coeficient 1 es veurien iguals.
        if(!options.includes(html))options.push(html);
      }
      const index=options.indexOf(correct);
      const multiple=options.length>=2&&valid&&index!==-1;
      const label=String(i+1)+(q.topicName?' · '+escape(q.topicName):'');
      return {q,options,correct,index,multiple,label};
    });
    const main=document.createElement('main');main.className='mi-exam-pdf';main.tabIndex=-1;
    main.innerHTML=`
      <div class="pdf-tools"><button type="button" class="pdf-print">Imprimeix</button><button type="button" class="pdf-download">Desa el PDF</button><a href="../examens.html?curs=${escape(course)}">← Torna al catàleg</a></div>
      <p class="pdf-hint">Amb «Imprimeix» pots triar la impressora. «Desa el PDF» baixa el fitxer sense obrir la impressió. El solucionari comença en una pàgina nova.</p>
      <p class="pdf-status" role="status" aria-live="polite"></p><header class="pdf-header"><p class="pdf-brand">Mates Interactives · ${escape(courseLabel)}</p><h1>${escape(title)}</h1>
      <p class="pdf-meta">${questions.length} exercicis${detail?' · '+escape(detail):''}</p><p class="pdf-name">Nom: ________________________________________ &nbsp; Data: ______________</p></header>
      <section class="pdf-exercises" aria-label="Exercicis"><h2>Exercicis</h2>
      ${entries.map(({q,options,multiple,label})=>`<article class="pdf-question"><h3>${label}</h3><div class="pdf-stem q-text">${notation(q.question)}</div>
      ${multiple?`<ol type="A" class="pdf-options">${options.map((o,j)=>`<li><span class="pdf-letter">${String.fromCharCode(65+j)}.</span><span>${o}</span></li>`).join('')}</ol>`:''}<div class="pdf-space" aria-hidden="true"></div></article>`).join('')}</section>
      <section class="pdf-key" aria-label="Solucionari"><h2>Solucionari</h2>
      ${entries.map(({q,correct,index,multiple,label})=>`<article class="pdf-answer"><h3>${label}</h3><p><strong>Resposta correcta:</strong> ${multiple?String.fromCharCode(65+index)+'. ':''}${correct}</p>
      ${Array.isArray(q.solution)&&q.solution.length?`<div class="pdf-solution">${q.solution.map(step=>`<p>${notation(step)}</p>`).join('')}</div>`:''}</article>`).join('')}</section>`;
    const style=document.createElement('style');style.textContent=css;document.head.append(style);
    document.body.classList.add('mi-pdf-preview');document.body.append(main);
    document.title=title+' — Mates Interactives';root.scrollTo(0,0);main.focus();
    wireActions(main,courseLabel,title);
  }
  root.MIExamPdf=Object.freeze({render});
})(window);

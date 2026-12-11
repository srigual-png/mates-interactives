/* Estimació, error i problemes de mesura de 3r ESO: 8 famílies / 24 casos. */
(function(root){
  'use strict';
  const id='errorMesura',key='mi.3eso.mesura.errorMesura.domini.v1';
  const r=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  const f=n=>String(Number(n.toFixed(5))).replace('.',',');
  const norm=s=>String(s).trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[−–]/g,'-').replace(/\s+/g,'');
  const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=r(0,i);[a[i],a[j]]=[a[j],a[i]];}return a;};
  function num(question,n,unit,values,guide,solution){
    const c=f(n),v=Number(c.replace(',','.')),step=v>=1?1:.001;
    const u=norm(unit),plain=u.replace(/²/g,'2').replace(/³/g,'3');
    const coverageOpenCheck=x=>{
      let z=norm(x);for(const suffix of [u,plain])if(suffix&&z.endsWith(suffix)){z=z.slice(0,-suffix.length);break;}
      return /^-?\d+(?:[.,]\d+)?$/.test(z)&&Number(z.replace(',','.'))===v;
    };
    const pool=[...new Set([...values,v+step,v-step,v+2*step,v*10].map(f))].filter(x=>!coverageOpenCheck(x));
    if(pool.length<3||!coverageOpenCheck(c))throw Error(question);
    return {question,correct:c,options:mix([c,...pool.slice(0,3)]),guide:[guide],solution:[solution],openHint:unit?'Dona el valor en '+unit+'; pots escriure’n només el nombre.':'Escriu el nombre en forma decimal.',coverageOpenCheck};
  }
  function letter(question,correct,guide,solution){
    return {question,correct,options:mix(['A','B','C','D']),guide:[guide],solution:[solution],openHint:'Escriu A, B, C o D.',coverageOpenCheck:x=>norm(x)===norm(correct)};
  }
  const task=(name,level,anchor,rows)=>({id:name,family:name,level,cases:rows.map(([variant,type,make])=>({id:variant,make:()=>({...make(),type,topicId:id,course:'3r',familyAnchor:anchor,allowOpen:true})}))});
  const tasks=[
    task('estimar-amb-referents',1,'estimar',[
      ['ordre-adequat',1,()=>letter('Quina estimació és la més raonable per a l’altura d’una porta interior per a adults? A: 20 mm; B: 2 m; C: 20 m; D: 2 km.','B','Compara la porta amb l’altura d’una persona adulta.', 'És de l’ordre de dos metres.')],
      ['construir-referent',1,()=>{const a=r(3,8);return num(`En un plànol, la llargada aproximada d’una sala equival a ${a} portes de 0,9 m posades una al costat de l’altra. Estima la llargada fent servir aquesta referència.`,a*.9,'m',[a*9,a*.09,a+0.9],'Multiplica el referent per les vegades que cap.',`${a} · 0,9 = ${f(a*.9)} m.`);}],
      ['rebutjar-una-unitat',1,()=>letter('Algú diu que una ampolla de mig litre conté només 5 mL. Quina quantitat és la bona aproximació? A: 50 mL; B: 5 mL; C: 500 mL; D: 5000 mL.','C','Un litre equival a 1000 mL.','Mig litre correspon a 500 mL.')]
    ]),
    task('error-absolut',1,'absolut',[
      ['mesura-inferior',2,()=>{const a=r(12,40),b=r(1,8)/10;return num(`Una longitud de referència és ${a} cm i la lectura és ${f(a-b)} cm. Quin error absolut hi ha?`,b,'cm',[-b,a-b,10*b],'Calcula la distància entre la lectura i la referència.',`|${f(a-b)} − ${a}| = ${f(b)} cm.`);}],
      ['mesura-superior',2,()=>{const a=r(12,40),b=r(1,8)/10;return num(`La referència és ${a} cm. La mesura dona ${f(a+b)} cm. Quin error absolut hi ha?`,b,'cm',[-b,a+b,10*b],'L’error absolut no porta signe negatiu.',`|${f(a+b)} − ${a}| = ${f(b)} cm.`);}],
      ['mesura-exacta',2,()=>{const a=r(12,40);return num(`La referència i la lectura són totes dues ${a} cm. Quin és l’error absolut?`,0,'cm',[a,1,2*a],'Comprova si hi ha cap distància entre les dues mesures.',`|${a} − ${a}| = 0 cm.`);}]
    ]),
    task('error-relatiu-i-percentatge',1,'relatiu',[
      ['decimal',3,()=>{const a=100*r(2,7),p=r(2,9);return num(`La referència és ${a} cm i l’error absolut ${a*p/100} cm. Dona l’error relatiu en forma decimal.`,p/100,'',[p,p/10,p/1000],'Divideix l’error absolut pel valor de referència.',`${a*p/100} ÷ ${a} = ${f(p/100)}.`);}],
      ['percentatge',4,()=>{const a=100*r(2,7),p=r(2,9);return num(`La referència és ${a} cm i la lectura ${a+a*p/100} cm. Quin és l’error relatiu percentual?`,p,'%',[p/100,p*10,p*100],'Calcula l’error absolut, divideix per la referència i multiplica per 100.',`Error absolut: ${a*p/100} cm. Error relatiu: ${f(p/100)}, que és ${p}%.`);}],
      ['recuperar-error-absolut',4,()=>{const a=100*r(2,7),p=r(2,9);return num(`Una referència de ${a} cm té un error relatiu del ${p}%. A quants cm correspon l’error absolut?`,a*p/100,'cm',[p,a*p,a/p],'Multiplica la referència pel percentatge escrit com a decimal.',`${a} · ${f(p/100)} = ${a*p/100} cm.`);}]
    ]),
    task('marge-darrodoniment',1,'arrodoniment',[
      ['marge-centesimes',6,()=>num('Decideix l’error màxim d’arrodoniment d’una longitud expressada amb precisió de centèsimes de cm.',.005,'cm',[.01,.05,.5],'Pren mitja unitat d’arrodoniment.','0,01/2 = 0,005 cm.')],
      ['marge-canvi-unitat',6,()=>num('Una longitud s’arrodoneix a la dècima de cm. Dona l’error màxim d’arrodoniment en mm.',.5,'mm',[.1,5,1],'Una dècima de cm és un mm; pren-ne la meitat.','El màxim és 0,5 mm.')],
      ['validar-marge',6,()=>letter('Un sensor arrodoneix a l’enter més proper. Quina diferència no pot atribuir-se només a aquest arrodoniment? A: 0,1; B: 0,3; C: 0,4; D: 0,7.','D','El màxim error degut només a l’arrodoniment a enters és 0,5.','0,7 supera el límit de 0,5.')]
    ]),
    task('comparar-errors-amb-context',2,'relatiu',[
      ['mateixa-diferencia',5,()=>letter('En A la referència és 30 cm i l’error és 1 cm. En B la referència és 3 m i l’error també és 1 cm. Quina és millor en termes relatius? A: A; B: B; C: empat; D: no es pot decidir.','B','Converteix les referències a cm i compara les dues fraccions.', '1/300 és més petit que 1/30.')],
      ['mes-error-absolut-pero-menys-relatiu',5,()=>letter('En A l’error és 2 cm sobre 100 cm. En B és 6 cm sobre 600 cm. Quina és millor en termes relatius? A: A; B: B; C: empat; D: no es pot decidir.','B','La mesura amb menor error absolut no és necessàriament la millor en relació amb la referència.', 'A té 2% i B té 1%.')],
      ['empat-relatiu',5,()=>letter('En A l’error és 2 cm sobre 80 cm; en B és 5 cm sobre 200 cm. Quina és millor en termes relatius? A: A; B: B; C: empat; D: no es pot calcular.','C','Divideix cada error per la seva referència.', '2/80 = 5/200 = 0,025. Hi ha empat relatiu.')]
    ]),
    task('mesura-integrada-volum',2,'integrar',[
      ['diposit-parcial',7,()=>{const a=r(2,5),b=r(2,4),h=r(1,4),p=[25,50,75][r(0,2)];return num(`Un dipòsit de ${a} × ${b} × ${h} m està ple al ${p}%. Quants litres d’aigua hi ha?`,a*b*h*10*p,'L',[a*b*h*1000,a*b*h*p,a*b*h*10*(100-p)],'Calcula el volum total, converteix-lo a litres i aplica la fracció plena.',`${a*b*h} m³ són ${a*b*h*1000} L; el ${p}% són ${a*b*h*10*p} L.`);}],
      ['recipient-conic',10,()=>{const a=r(5,9),h=3*r(6,9),v=3.14*a*a*h/3;return num(`Un recipient cònic amb radi ${a} cm i altura ${h} cm és ple al 50%. Quants mL hi ha? Usa π = 3,14 i arrodoneix a centèsimes.`,Number((v/2).toFixed(2)),'mL',[v,3*v/2,v/2000],'Pren el volum del con, la meitat del contingut i 1 cm³ = 1 mL.',`Volum total: ${f(v)} cm³; mig volum: ${f(Number((v/2).toFixed(2)))} mL.`);}],
      ['reconstruir-capacitat',7,()=>{const a=r(2,7);return num(`Un dipòsit és ple al 25% i conté ${a*250} L. Quina capacitat total té en m³?`,a,'m³',[a/4,a*1000,a*4],'Reconstrueix el total en litres i converteix-lo a m³.',`${a*250} · 4 = ${a*1000} L = ${a} m³.`);}]
    ]),
    task('mesura-integrada-superficie',2,'integrar',[
      ['superficie-pintable',8,()=>{const a=r(5,9),b=r(3,5);return num(`Una paret de ${a} × ${b} m té una porta de 2 m² i una finestra d’1 m². Quants m² cal pintar?`,a*b-3,'m²',[a*b,a*b+3,a*b-2],'Comença per l’àrea total i resta els dos buits.',`${a} · ${b} − 2 − 1 = ${a*b-3} m².`);}],
      ['pintura-amb-rendiment',8,()=>{const a=r(3,7),v=2*a*4-4;return num(`Una paret de ${2*a} × 4 m té dues finestres de 2 m² cadascuna. Si 1 L de pintura cobreix 4 m², quants litres calen per una capa?`,v/4,'L',[v,2*a,v*4],'Descompta la superfície de totes dues finestres i divideix pel rendiment.',`L’àrea pintable és ${v} m². Calen ${v/4} L.`);}],
      ['comprar-pots-sencers',8,()=>{const a=r(3,7),b=r(2,5);return num(`Calen ${a*b+1} litres de pintura i els pots són de ${b} L. Quants pots sencers s’han de comprar?`,a+1,'pots',[a,a*b+1,a*b],'Pren el primer nombre enter de pots que cobreix la quantitat necessària.',`${a} pots donen només ${a*b} L; en cal un més.`);}]
    ]),
    task('mesura-integrada-distancies',2,'integrar',[
      ['cable-amb-marge',9,()=>{const k=r(2,5),d=r(2,4)/10;return num(`Un cable salva ${3*k} m horitzontals i ${4*k} m verticals. Cal afegir ${f(d)} m per a les connexions. Quina llargada total necessites?`,5*k+d,'m',[5*k,7*k+d,5*k-d],'Calcula la diagonal i afegeix el marge després.',`Diagonal: ${5*k} m. Amb marge: ${f(5*k+d)} m.`);}],
      ['metraje-que-sobra',9,()=>{const k=r(2,5),d=r(2,4);return num(`Tens ${5*k+d} m de cable. N’instal·les un tram recte entre dos punts separats ${3*k} m horitzontalment i ${4*k} m verticalment. Quants metres sobren?`,d,'m',[5*k,5*k+d,7*k],'Troba primer el cable consumit amb Pitàgores.',`El tram fa ${5*k} m. Sobren ${5*k+d} − ${5*k} = ${d} m.`);}],
      ['validar-recorregut',9,()=>{const k=r(2,5);return letter(`Dos punts estan separats ${3*k} m en horitzontal i ${4*k} m en vertical. Algú suma totes dues mides per obtenir la distància recta. Què calcula realment? A: la diagonal; B: el recorregut fet en dos trams perpendiculars; C: l’àrea; D: el desnivell.`,'B','Una distància recta no és un recorregut doble amb un gir.', `La suma val ${7*k} m; la diagonal recta, ${5*k} m.`);}]
    ])
  ];
  root.MIMesuraMasteryError3ESO=Object.freeze({tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),restart(){root.MIPracticeMastery.clear(key);return this.create();}});
})(window);

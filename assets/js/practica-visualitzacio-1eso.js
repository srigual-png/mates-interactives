/* Cases acreditables de les set famílies de Visualització i modelització de 1r. */
(function(root){
  'use strict';
  const key='mi.1eso.espacial.visualitzacio.domini.v1';
  const rand=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  const shuffle=a=>{const out=[...a];for(let i=out.length-1;i>0;i--){const j=rand(0,i);[out[i],out[j]]=[out[j],out[i]];}return out;};
  const text=s=>String(s).trim().toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu,'').replace(/\s+/g,' ');
  const numberValue=(s,unit)=>{
    const re={
      area:/^(\d+(?:[.,]\d+)?)(?:\s*(?:cm(?:²|2|\^2)|centimetres?\s+quadrats?))?$/,
      length:/^(\d+(?:[.,]\d+)?)(?:\s*(?:cm|centimetres?))?$/,
      count:/^(\d+(?:[.,]\d+)?)(?:\s*(?:quadradets?|fitxes?|rajoles?|punts?|files?|columnes?|capes?))?$/
    }[unit];
    const m=text(s).match(re);
    return m?Number(m[1].replace(',','.')):NaN;
  };
  function item(question,value,wrong,guide,solution,{svg='',unit='count',check:customCheck,correct:customCorrect,hint:customHint}={}){
    const suffix=unit==='area'?' cm²':unit==='length'?' cm':'';
    const format=v=>typeof v==='number'?v+suffix:String(v);
    const correct=customCorrect??format(value);
    const check=customCheck??(s=>numberValue(s,unit)===value);
    const options=[...new Set(wrong.map(format))].filter(x=>x!==correct&&!check(x));
    if(options.length<3)throw new Error('Falten distractors per a '+question);
    const hint=customHint??(unit==='area'?'Escriu l’àrea en centímetres quadrats. Pots ometre «cm²».':unit==='length'?'Escriu la longitud en centímetres. Pots ometre «cm».':'Escriu el nombre.');
    return {topicId:'visualitzacio',question,correct,guide,solution,svg,options:shuffle([correct,...options.slice(0,3)]),
      answer:{val:correct,check},masteryOpenCheck:check,coverageHint:hint};
  }
  const task=(family,level,theoryAnchor,rows)=>({id:family,family,level,cases:rows.map(([id,make])=>({id,make:()=>({...make(),theoryAnchor})}))});
  const rect=(x,y,w,h,fill='none',extra='')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+fill+'" '+extra+'/>';
  const label=(x,y,s)=>'<text x="'+x+'" y="'+y+'" fill="currentColor" stroke="none" text-anchor="middle" font-size="13">'+s+'</text>';
  const line=(x,y,a,b)=>'<line x1="'+x+'" y1="'+y+'" x2="'+a+'" y2="'+b+'"/>';
  const draw=(description,items)=>'<svg class="mi-elements-diagram" viewBox="0 0 300 160" role="img" aria-label="'+description+'" xmlns="http://www.w3.org/2000/svg"><g fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+items.join(' ')+'</g></svg>';
  const grid=(c,r,describe,fill)=>{
    const d=Math.min(23,110/Math.max(r,5),190/c);
    const x=(300-c*d)/2,y=(160-r*d)/2;
    const boxes=[];
    for(let j=0;j<r;j++)for(let i=0;i<c;i++)boxes.push(rect(x+i*d,y+j*d,d,d,fill?fill(i,j):'none'));
    return draw(describe,boxes);
  };
  const full='#7364dc', weak='#dcd7ff';
  const squares=(side,fullArea)=>draw('Quadrat esquema'+(side?', costat de '+side+' centímetres':', amb l’àrea '+fullArea+' centímetres quadrats'),[
    rect(104,23,92,92),side?label(150,136,side+' cm'):label(150,74,fullArea+' cm²')
  ]);
  const split=(a,b,h,left,right,total)=>{
    const w=194, x=54, y=40, H=68, cut=Math.round(a/(a+b)*w);
    return draw('Rectangle descompost en dues peces amb la mateixa alçada. '+total+'. Esquerra: '+left+'. Dreta: '+right+'.',[
      rect(x,y,cut,H,'#dcd7ff'),rect(x+cut,y,w-cut,H,'none'),label(x+cut/2,y+39,left),label(x+(cut+w)/2,y+39,right),label(150,132,total),label(28,78,h)
    ]);
  };
  const gcd=(a,b)=>b?gcd(b,a%b):a;
  const reduced=(a,b)=>{const d=gcd(a,b);return a/d+'/'+b/d;};
  function fraction(question,num,den,wrong,guide,solution,svg=''){
    const check=s=>{
      const v=text(s).replace(/[⁄∕]/g,'/').replace(/\s+/g,'');
      const f=v.match(/^(\d+)\/(\d+)$/);
      return !!f&&Number(f[2])>0&&Number(f[1])*den===num*Number(f[2]);
    };
    return item(question,null,wrong,guide,solution,{correct:reduced(num,den),check,svg,hint:'Escriu una fracció amb una barra. S’accepten fraccions equivalents.'});
  }
  const tasks=[
    task('producte-base-alcada',1,'rectangles',[
      ['comptar-files-i-columnes',()=>{const r=rand(3,5),c=rand(6,8),n=r*c;return item('Quants quadradets té en total aquest rectangle?',n,[r+c,2*(r+c),n-c,n+c],['Compta les files i les columnes.','Multiplica quants quadradets hi ha a cada fila pel nombre de files.'],['Hi ha '+r+' files amb '+c+' quadradets cadascuna.',r+' × '+c+' = '+n+' quadradets.'],{svg:grid(c,r,'Graella amb '+r+' files i '+c+' columnes de quadradets.')});}],
      ['reconstruir-columnes',()=>{const r=rand(4,6),c=rand(7,9),n=r*c;return item('Un rectangle de '+n+' quadradets té <b>'+r+' files iguals</b>. Quantes columnes hi ha?',c,[r,n-r,c-1,c+1],['Reparteix el total entre totes les files.'],[n+' ÷ '+r+' = '+c+' quadradets per fila: hi ha '+c+' columnes.']);}],
      ['comparar-dues-graelles',()=>{const r=rand(3,5),c=rand(7,8),a=r*c,b=(r+1)*(c-1);return item('Una graella A té '+r+' files de '+c+' quadradets. La B, '+(r+1)+' files de '+(c-1)+'. Quants quadradets <b>més</b> té la B?',b-a,[r+c,a,b,b-a+1],['Calcula el total de cada graella; després compara’ls.'],['La graella A té '+a+' quadradets i la B en té '+b+'.','La diferència és '+b+' − '+a+' = '+(b-a)+'.']);}]
    ]),
    task('calcular-potencia',1,'quadrats',[
      ['costat-conegut',()=>{const n=rand(5,9),a=n*n;return item('Quina àrea té el quadrat del dibuix?',a,[2*n,4*n,a+n,a-n],['Un quadrat té la mateixa llargada i amplada.'],[n+' × '+n+' = '+a+' cm².'],{unit:'area',svg:squares(n)});}],
      ['comptar-cantonades-corregit',()=>{const r=rand(3,6),n=r+2;return item('En un mosaic quadrat, una vora té <b>'+r+' rajoles entre les dues cantonades</b>, sense comptar-les. Quantes rajoles hi ha a tot el mosaic, si no hi ha espais?',n*n,[r*r,2*n,4*n,n*(n-1),n*n+2],['A cada vora cal afegir les dues rajoles de cantonada.'],['El costat té '+r+' + 2 = '+n+' rajoles.','Tot el mosaic té '+n+'² = '+n*n+' rajoles.']);}],
      ['quina-potencia-representa',()=>{const n=rand(5,8),correct=n+'²';const check=s=>new Set([correct,n+'^2',n+'×'+n,n+'x'+n,n+'*'+n,n+'·'+n]).has(text(s).replace(/\s/g,''));return item('Quina <b>potència</b> representa el total de quadradets d’aquesta graella quadrada?',null,[n+'³','2²','2^'+n],['La base és la llargada del costat.','L’exponent indica quantes vegades intervé aquest costat com a factor.'],['Hi ha '+n+' per '+n+' quadradets: '+correct+'.'],{correct,check,svg:grid(n,n,'Graella quadrada de '+n+' files i '+n+' columnes.'),hint:'Escriu la potència, per exemple «4²» o «4^2».'});}]
    ]),
    task('arrel-exacta-i-relacio-inversa',1,'quadrats',[
      ['costat-des-de-larea',()=>{const n=rand(5,10),a=n*n;return item('Quant mesura un costat del quadrat dibuixat?',n,[n-1,n+1,n*2,a],['Busca el nombre que, multiplicat per ell mateix, dona l’àrea.'],['√'+a+' = '+n+'; el costat fa '+n+' cm.'],{unit:'length',svg:squares(null,a)});}],
      ['quadrats-comparats',()=>{const n=rand(4,6),m=n+3;return item('El quadrat A té '+n*n+' cm² i el B té '+m*m+' cm². Quants centímetres <b>més</b> fa el costat de B?',m-n,[m,n,m*m-n*n,m+n],['Troba el costat de cada quadrat abans de comparar-los.'],['Els costats fan '+n+' cm i '+m+' cm.','La diferència és '+m+' − '+n+' = '+(m-n)+' cm.'],{unit:'length'});}],
      ['inferir-arees-amb-costats-enters',()=>{const n=rand(5,8),a=n*n;return item('Volem fer un mosaic quadrat complet de rajoles d’1 cm². <b>Quina d’aquestes quantitats</b> permet fer-lo sense que en sobri cap: '+[a-n,a+1,a,a+n].join(', ')+'?',a,[a-n,a+1,a+n],['Un mosaic quadrat complet ha de tenir el mateix nombre de files que de columnes.','Busca un quadrat perfecte.'],[a+' = '+n+' × '+n+' i es pot disposar en un quadrat.']);}]
    ]),
    task('producte-fraccions',1,'fraccions',[
      ['comptar-zona-comuna',()=>{const c=rand(4,6),r=rand(3,5),u=2,v=1,n=u*v,d=c*r;return fraction('Quina fracció de tota la graella està ombrejada en <b>morat fosc</b>?',n,d,[u+'/'+c,v+'/'+r,'3/'+d,'4/'+d,'5/'+d],['Compta els quadradets foscos i el total de quadradets.'],['Hi ha '+n+' quadradets foscos d’un total de '+d+'.',n+'/'+d+' és equivalent a '+reduced(n,d)+'.'],grid(c,r,'Graella de '+r+' files i '+c+' columnes. Són fosques les primeres '+u+' cel·les de la primera fila.',(i,j)=>j<v&&i<u?full:j<v||i<u?weak:'none'));}],
      ['multiplicar-dimensions-fraccionaries',()=>{const c=rand(4,6),r=rand(5,7),n=6,d=c*r;return fraction('En un rectangle unitat, la zona comuna ocupa <b>2/'+c+'</b> de l’amplada i <b>3/'+r+'</b> de l’alçada. Quina fracció del rectangle és?',n,d,['2/'+c,'3/'+r,'5/'+d,'7/'+d,'1/'+d],['La zona comuna representa un producte de fraccions.'],['(2/'+c+') × (3/'+r+') = '+n+'/'+d+' = '+reduced(n,d)+'.']);}],
      ['fraccio-duna-franja',()=>{const d=rand(3,5),den=d*4;return fraction('En un mural, es pinta <b>1/'+d+'</b> de la superfície. Després s’estampa un dibuix sobre <b>3/4 de la part pintada</b>. Sobre quina fracció del mural s’ha estampat el dibuix?',3,den,['3/4','1/'+d,'4/'+den,'5/'+den],['L’estampació ocupa tres parts de quatre, però només de la zona pintada.'],['(1/'+d+') × (3/4) = 3/'+den+' = '+reduced(3,den)+'.']);}]
    ]),
    task('distributiva-model-rectangle',2,'distributiva',[
      ['sumar-dos-productes',()=>{const a=rand(3,5),b=rand(6,8),h=rand(3,5),n=(a+b)*h;return item('Un rectangle té dues parts d’amplades '+a+' cm i '+b+' cm. Totes dues fan '+h+' cm d’alçada. Quina àrea total té?',n,[a+b+h,a+b*h,a*b*h,n+h],['Cada rectangle petit aporta un producte amplada × alçada.'],[a+' × '+h+' + '+b+' × '+h+' = '+a*h+' + '+b*h+' = '+n+' cm².'],{unit:'area',svg:split(a,b,h+' cm',a+' cm',b+' cm','Àrea total ?')});}],
      ['amplada-que-falta',()=>{const a=rand(3,5),b=rand(7,8),h=rand(3,6),n=(a+b)*h;return item('El rectangle complet fa '+n+' cm². L’alçada comuna és '+h+' cm i la peça esquerra fa '+a+' cm d’amplada. Quina <b>amplada</b> té la peça dreta?',b,[a,a+b,n-a,b+1],['Recupera l’amplada total a partir de l’àrea i l’alçada.','Resta l’amplada de la peça coneguda.'],[n+' ÷ '+h+' = '+(a+b)+' cm d’amplada total.',(a+b)+' − '+a+' = '+b+' cm.'],{unit:'length',svg:split(a,b,h+' cm',a+' cm','? cm','Total: '+n+' cm²')});}],
      ['agrupar-termes-comuns',()=>{const a=rand(3,5),b=rand(6,8),h=rand(2,4);const correct='('+(a+b)+')×'+h;const check=s=>new Set([correct,(a+b)+'×'+h,h+'×'+(a+b),h+'×('+(a+b)+')','('+a+'+'+b+')×'+h,h+'×('+a+'+'+b+')']).has(text(s).replace(/[x*·]/g,'×').replace(/\s/g,''));return item('El model d’àrea dona <b>'+a+'×'+h+' + '+b+'×'+h+'</b>. Quina multiplicació única el representa, ajuntant les dues amplades?',null,[a+'×'+b,'('+(a+b+h)+')×'+h,'('+(a+b)+')×'+2*h],['Les dues parts tenen la mateixa alçada. Suma només les amplades.'],[a+'×'+h+' + '+b+'×'+h+' = ('+a+'+'+b+')×'+h+' = '+(a+b)+'×'+h+'.'],{correct,check,hint:'Escriu un producte; pots usar ×, x o *.'});}]
    ]),
    task('suma-senars-model-quadrat',2,'senars',[
      ['sumar-les-primeres-capes',()=>{const n=rand(4,7),a=n*n;return item('Un patró comença amb 1 punt. Cada capa afegeix el nombre senar següent: 3, 5, 7… Quants punts hi ha després de <b>'+n+' capes</b>, comptant la inicial?',a,[n*(n+1)/2,2*n-1,a+n,(n-1)*(n-1)],['Cada capa fa créixer el costat del quadrat en una unitat.'],['Les '+n+' capes formen un quadrat de costat '+n+'.','El total és '+n+'² = '+a+' punts.']);}],
      ['nombre-de-punts-de-la-capa',()=>{const n=rand(4,6),a=2*n+1;return item('La part clara forma un quadrat. Quants quadradets afegeix <b>només la capa morada</b> per formar el quadrat següent?',a,[2*n,n+1,2*n+2,(n+1)*(n+1)],['Compta la fila i la columna noves sense comptar dues vegades el quadradet de cantonada.'],['La fila nova en té '+(n+1)+' i la resta de la columna en té '+n+'.','S’afegeixen '+(n+1)+' + '+n+' = '+a+' quadradets.'],{svg:grid(n+1,n+1,'Quadrat clar de '+n+' per '+n+'. En morat, una fila nova de '+(n+1)+' quadradets i una columna lateral de '+n+' més.',(i,j)=>i===n||j===n?full:weak)});}],
      ['recuperar-el-darrer-senar',()=>{const n=rand(5,8),a=n*n;return item('La suma d’unes quantes capes de punts seguint el patró 1 + 3 + 5 + … val <b>'+a+'</b>. Quants punts té <b>l’última capa</b>?',2*n-1,[n,2*n,2*n+1,n-1],['El total és un quadrat perfecte; troba’n el costat.','El nombre de punts de la capa n és 2n − 1.'],['√'+a+' = '+n+', de manera que s’han fet '+n+' capes.','L’última capa té 2×'+n+' − 1 = '+(2*n-1)+' punts.']);}]
    ]),
    task('compondre-arees-figures',2,'modelitzar',[
      ['restar-una-peca-coneguda',()=>{const a=rand(3,5),b=rand(6,8),h=rand(3,6),n=(a+b)*h;return item('El rectangle té àrea total '+n+' cm². Quina àrea té la peça dreta, si la peça esquerra ocupa '+a*h+' cm²?',b*h,[n+a*h,n-a,a*h,n+h],['Les dues peces no se superposen i juntes completen el total.'],[n+' − '+a*h+' = '+b*h+' cm².'],{unit:'area',svg:split(a,b,'',a*h+' cm²','? cm²','Total: '+n+' cm²')});}],
      ['retall-en-forma-de-l',()=>{const w=rand(8,10),h=rand(6,8),u=rand(3,4),v=2,n=w*h-u*v;const x=75,y=26,W=150,H=100,U=W*u/w,V=H*v/h;return item('S’ha retallat un rectangle de '+u+' cm × 2 cm de la cantonada d’un cartró de '+w+' cm × '+h+' cm. Quina àrea conserva el cartró en forma de L?',n,[w*h,(w-u)*(h-v),w*h+u*v,w*h-u-v],['Calcula l’àrea del rectangle complet i la del retall. Després resta.'],['Àrea inicial: '+w+'×'+h+' = '+w*h+' cm². Retall: '+u+'×2 = '+u*v+' cm².',w*h+' − '+u*v+' = '+n+' cm².'],{unit:'area',svg:draw('Cartró de '+w+' per '+h+' centímetres. El retall de '+u+' per 2 és a la cantonada superior dreta.',[
        rect(x,y,W,H,weak),rect(x+W-U,y,U,V,'white','stroke-dasharray="4 3"'),label(x+W-U/2,y+V/2+4,'retall'),label(150,148,w+' cm'),label(50,82,h+' cm')])});}],
      ['recuperar-peca-central',()=>{const h=rand(3,5),a=rand(2,3),b=rand(4,6),c=rand(7,8),n=(a+b+c)*h;return item('Un plafó rectangular de '+n+' cm² té tres peces que no se superposen. La peça esquerra ocupa '+a*h+' cm². La dreta fa '+c+' cm d’amplada per '+h+' cm d’alçada. Quina <b>àrea</b> té la peça central?',b*h,[n-a*h,n-c*h,a*h+c*h,n-a*h-c],['Primer calcula l’àrea de la peça dreta.','Resta del total les àrees de les dues peces conegudes.'],['Dreta: '+c+' × '+h+' = '+c*h+' cm².',n+' − '+a*h+' − '+c*h+' = '+b*h+' cm².'],{unit:'area'});}]
    ])
  ];
  root.MIVisualitzacioMastery=Object.freeze({key,tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),restart:()=>{
    root.MIPracticeMastery.clear(key);return root.MIPracticeMastery.create(tasks,{key});
  }});
})(window);

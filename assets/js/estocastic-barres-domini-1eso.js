/* Diagrames de barres, 30 casos de deu famílies validades. */
(function(root){
  'use strict';
  const key='mi.1eso.estocastic.barres.domini.v1';
  const rand=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  const shuffle=a=>{const out=[...a];for(let i=out.length-1;i>0;i--){const j=rand(0,i);[out[i],out[j]]=[out[j],out[i]];}return out;};
  const text=s=>String(s).trim().toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu,'').replace(/[−–]/g,'-').replace(/\s+/g,' ');
  const number=(answer,s)=>{const a=text(s);return /^\+?\d+(?:[.,]\d+)?$/.test(a)&&Number(a.replace(',','.'))===answer;};
  const tags=['A','B','C','D'];
  const cats=['Blau','Verd','Groc','Lila'];
  const types=['Diagrama de barres','Diagrama de sectors','Gràfic de línies','Histograma'];
  const methodAliases={
    'Diagrama de barres':['barres','grafic de barres','diagrames de barres'],
    'Diagrama de sectors':['sectors','grafic de sectors','diagrama circular'],
    'Gràfic de línies':['linies','diagrama de linies','grafic lineal'],
    'Histograma':['un histograma']
  };
  function item(question,result,distractors,guide,solution,{aliases=[],hint='',svg=''}={}){
    const correct=String(result), valid=new Set([correct,...aliases].map(text));
    const check=typeof result==='number'?v=>number(result,v):v=>valid.has(text(v).replace(/\.$/,''));
    const options=[...new Set(distractors.map(String))].filter(s=>!check(s));
    if(options.length<3)throw new Error('Falten distractors: '+question);
    return {topicId:'barres',question,correct,options:shuffle([correct,...options.slice(0,3)]),guide,solution,svg,
      answer:{val:correct,check},masteryOpenCheck:check,coverageHint:hint||(typeof result==='number'?'Escriu el nombre.':'Escriu la resposta.')};
  }
  const task=(family,level,rows)=>({id:family,family,level,cases:rows.map(([id,theoryAnchor,make])=>({id,make:()=>({...make(),theoryAnchor})}))});
  const label=(x,y,s,size=13)=>'<text x="'+x+'" y="'+y+'" font-size="'+size+'" fill="currentColor" text-anchor="middle" stroke="none">'+s+'</text>';
  const barColor='#5b47bd';
  const line=(x,y,u,v,thin=false)=>'<line x1="'+x+'" y1="'+y+'" x2="'+u+'" y2="'+v+'" stroke="currentColor" '+(thin?'opacity=".24"':'')+'/>';
  function chart(labels,values,{base=0,max=12,step=2,title='Respostes',marked=-1}={}){
    const x0=44,x1=306,y0=154,y1=25;
    const px=x=>y0-(x-base)*(y0-y1)/(max-base);
    const getx=i=>x0+(x1-x0)*(i+.5)/labels.length;
    const bw=Math.min(46,(x1-x0)/labels.length*.58);
    const ticks=[];
    for(let n=base;n<=max;n+=step){const p=px(n);ticks.push(line(x0,p,x1,p,true),label(x0-17,p+4,n,11));}
    const bars=labels.flatMap((cat,i)=>{const v=values[i],x=getx(i);
      return [v==null?label(x,px((base+max)/2),'?',22):
        '<rect x="'+(x-bw/2)+'" y="'+px(v)+'" width="'+bw+'" height="'+(y0-px(v))+'" fill="'+(i===marked?'#9a2c61':barColor)+'"/>',
        label(x,y0+19,cat,12)];});
    const alt=title+'. Eix vertical de '+base+' a '+max+' de '+step+' en '+step+'. '+labels.map((n,i)=>n+': '+(values[i]??'barra pendent')).join('; ')+'.';
    return '<svg class="mi-elements-diagram" style="display:block;width:100%;max-width:400px;height:auto;margin:8px auto" viewBox="0 0 320 178" role="img" aria-label="'+alt+'" xmlns="http://www.w3.org/2000/svg"><g>'+label(175,16,title,12)+ticks.join('')+line(x0,y0,x1,y0)+line(x0,y0,x0,y1)+bars.join('')+'</g></svg>';
  }
  function mini(options){
    const alt=options.map((a,i)=>tags[i]+': '+a.join(', ')).join('. ');
    const chunks=options.map((ar,i)=>{
      const x=38+155*(i%2),y=64+79*Math.floor(i/2);
      return label(x+30,y-47,tags[i])+
        [0,2,4,6,8].map(n=>line(x-8,y-n*4,x+76,y-n*4,true)+label(x-17,y-n*4+3,n,8)).join('')+line(x-8,y,x+76,y)+line(x-8,y,x-8,y-38)+
        ar.map((v,j)=>'<rect x="'+(x+j*25)+'" y="'+(y-v*4)+'" width="13" height="'+v*4+'" fill="'+barColor+'"/>'+label(x+7+j*25,y+13,['X','Y','Z'][j],10)).join('');
    });
    return '<svg class="mi-elements-diagram" style="display:block;width:100%;max-width:400px;height:auto;margin:8px auto" viewBox="0 0 320 162" role="img" aria-label="Quatre diagrames. Valors de X, Y i Z per opció: '+alt+'" xmlns="http://www.w3.org/2000/svg">'+chunks.join('')+'</svg>';
  }
  const category=(q,result,guide,solution,svg,labels=cats)=>item(q,result,labels,guide,solution,{svg,hint:'Escriu el nom de la categoria.'});
  const representation=(q,result,guide,solution)=>item(q,result,types,guide,solution,{aliases:methodAliases[result],hint:'Escriu el tipus de gràfic.'});
  const choice=(q,result,guide,solution,svg)=>item(q,result,tags,guide,solution,{svg,aliases:['opció '+result,'la '+result],hint:'Escriu només la lletra.'});
  const make=(q,n,bad,g,s,svg)=>item(q,n,bad,g,s,{svg});
  const sum=a=>a.reduce((x,y)=>x+y,0);
  const simpleV=()=>[rand(2,4),rand(5,6),rand(7,8),rand(9,11)];
  const displayValues=v=>'<br>'+cats.map((c,i)=>c+': '+v[i]).join(' · ');
  const tasks=[
    task('lectura-freq-barra',1,[
      ['llegir-una-barra-determinada','llegir',()=>{const v=shuffle(simpleV());return make('Quina freqüència té la categoria <b>Verd</b>?',v[1],[v[0],v[2],v[3]],['Busca l’etiqueta Verd i llegeix l’altura en l’eix vertical.'],['La barra Verd arriba a '+v[1]+'.'],chart(cats,v));}],
      ['trobar-la-categoria-dun-valor','llegir',()=>{const v=shuffle(simpleV()),i=rand(0,3);return category('Quina categoria té una freqüència de <b>'+v[i]+'</b>?',cats[i],['Localitza el valor a l’eix vertical i troba la barra que hi arriba.'],['Només la barra de '+cats[i]+' arriba a '+v[i]+'.'],chart(cats,v));}],
      ['desxifrar-una-escala-de-cinc','eixos',()=>{const v=shuffle([5,10,15,20]),i=rand(0,3);return make('L’escala va <b>de 5 en 5</b>. Quina freqüència mostra la barra ressaltada de <b>'+cats[i]+'</b>?',v[i],[i+1, v[i]/5, v[i]+5, v[i]+1],['Cada pas de l’escala són cinc respostes, no una.'],['La barra arriba al '+(v[i]/5)+'è pas de cinc: '+v[i]+' respostes.'],chart(cats,v,{max:25,step:5,marked:i}));}]
    ]),
    task('identificar-categoria-mes-frequent',1,[
      ['trobar-la-mes-alta','comparar',()=>{const v=shuffle(simpleV()),i=v.indexOf(Math.max(...v));return category('Quina categoria té la freqüència <b>més gran</b>?',cats[i],['Busca la barra més alta.'],[cats[i]+' és la més alta, amb '+v[i]+' respostes.'],chart(cats,v));}],
      ['trobar-la-menys-frequent','comparar',()=>{const v=shuffle(simpleV()),i=v.indexOf(Math.min(...v));return category('Quina categoria té la freqüència <b>menys gran</b>?',cats[i],['Busca la barra més baixa, sense confondre l’ordre de les etiquetes amb el seu valor.'],['La més baixa és '+cats[i]+', amb '+v[i]+' respostes.'],chart(cats,v));}],
      ['empat-al-maxim','comparar',()=>{const t=rand(9,11),v=[t,rand(3,5),t,rand(5,7)];return item('Hi ha un empat al màxim. Quines <b>dues categories</b> comparteixen la freqüència més alta?', 'Blau i Groc',['Blau i Verd','Verd i Lila','Groc i Lila'],['Comprova si hi ha més d’una barra amb l’altura màxima.'],['Blau i Groc tenen la mateixa altura: '+t+' respostes.'],{svg:chart(cats,v),aliases:['Groc i Blau','Blau, Groc','Groc, Blau','Blau; Groc','Groc; Blau'],hint:'Escriu els dos noms, en l’ordre que vulguis.'});}]
    ]),
    task('comparar-frequencies-barres',1,[
      ['mes-gran-entre-dues','comparar',()=>{const v=shuffle(simpleV()),p=[cats[0],cats[2]],a=v[0]>v[2]?0:2;return category('Entre <b>Blau</b> i <b>Groc</b>, quina té més respostes?',cats[a],['Compara només les dues categories que es demanen.'],[p[0]+' té '+v[0]+' i '+p[1]+' té '+v[2]+'. La més alta de les dues és '+cats[a]+'.'],chart(cats,v));}],
      ['comparar-amb-empat','comparar',()=>{const n=rand(5,8),v=[n,3,n,10];return item('Com és la freqüència de <b>Blau</b> comparada amb la de <b>Groc</b>?', 'Igual',['Més gran','Més petita','No es pot comparar'],['Comprova si les dues barres arriben a la mateixa altura.'],['Totes dues arriben a '+n+'.'],{svg:chart(cats,v),aliases:['Són iguals','Tenen la mateixa freqüència','La mateixa freqüència','És igual']});}],
      ['comprovar-el-doble','comparar',()=>{const n=rand(3,4),v=[n*2,n+1,n,n+5];return category('Quina categoria té exactament el <b>doble</b> de freqüència que Groc?', 'Blau',['Llegeix el valor de Groc i busca la barra que correspon al doble.'],['Groc té '+n+'. El doble és '+2*n+', l’altura de la barra Blau.'],chart(cats,v));}]
    ]),
    task('calcular-diferencia-frequencies',2,[
      ['restar-dues-barres-no-extremes','comparar',()=>{const v=[11,rand(6,7),2,rand(3,4)],r=v[1]-v[3];return make('Quantes respostes <b>més</b> té Verd que Lila?',r,[v[1]+v[3],v[1],v[3]+1,r+1,r+2],['Llegeix totes dues altures. Resta la freqüència de Lila a la de Verd.'],[v[1]+' − '+v[3]+' = '+r+'.'],chart(cats,v));}],
      ['rang-entre-extrems','comparar',()=>{const v=shuffle([rand(2,3),5,7,rand(10,11)]),a=Math.max(...v),b=Math.min(...v),r=a-b;return make('Quina diferència hi ha entre el <b>màxim</b> i el <b>mínim</b>?',r,[a+b,a,b,a-b+1],['Localitza primer els dos extrems, sense suposar que són els dels extrems horitzontals.'],['Màxim: '+a+'; mínim: '+b+'. La diferència és '+r+'.'],chart(cats,v));}],
      ['diferencia-entre-grups-de-dues-barres','comparar',()=>{const v=[rand(7,9),rand(2,3),rand(7,9),rand(4,5)],a=v[0]+v[2],b=v[1]+v[3],r=a-b;return make('Quantes respostes <b>més</b> fan Blau i Groc junts que Verd i Lila junts?',r,[a,b,a+b,r+1,r+2],['Suma separat cada parell; després resta els dos subtotals.'],['Blau + Groc = '+a+'. Verd + Lila = '+b+'.',a+' − '+b+' = '+r+'.'],chart(cats,v));}]
    ]),
    task('detectar-escala-enganyosa',2,[
      ['reconstruir-la-diferencia-real','comparar',()=>{const base=rand(40,55),a=base+2,b=base+6;return make('L’eix <b>no comença a zero</b>. Quina diferència real hi ha entre les dues freqüències?',b-a,[b,a,6,2],['Les altures visibles estan retallades, però les marques de l’eix indiquen els valors reals.'],[b+' − '+a+' = 4. La base retallada no canvia els recomptes.'],chart(['A','B'],[a,b],{base,max:base+8,step:2}));}],
      ['escollir-linici-que-no-exagera','construir',()=>{const a=rand(40,50),b=a+4;return make('Volem dibuixar dues barres de freqüències <b>'+a+' i '+b+'</b>, amb altures proporcionals als recomptes sencers. En quin valor ha de començar l’eix vertical?',0,[a-2,a-1,a],['Les altures han de representar tot el recompte, no només el que hi ha per damunt d’un tall.'],['Cal començar a zero. Si l’eix comença prop de '+a+', la petita diferència queda exagerada.']);}],
      ['comparar-mateixes-dades-amb-dues-bases','comparar',()=>{const a=rand(42,53),b=a+4,base=a-2;return item('Dos diagrames mostren les mateixes freqüències '+a+' i '+b+'. El primer comença a 0; el segon, a '+base+'. <b>En quin</b> sembla més gran la diferència si només mirem les altures visibles?', 'En el segon',['En el primer','En tots dos igual','En cap dels dos'],['Compara el que queda visible: al segon gràfic s’ha retallat gairebé tota la base de les dues barres.'],['Al segon es veuen altures de 2 i 6; una sembla el triple de l’altra. Però els valors complets són '+a+' i '+b+'.'],{aliases:['segon','el segon','2','segon gràfic','en el gràfic 2']});}]
    ]),
    task('sumar-frequencies-parcials',2,[
      ['sumar-dues-categories-indicades','comparar',()=>{const v=shuffle(simpleV()),r=v[0]+v[2];return make('Quantes respostes sumen <b>Blau i Groc</b>?',r,[v[0],v[2],sum(v),r+1],['Suma només les dues categories que es demanen.'],[v[0]+' + '+v[2]+' = '+r+'.'],chart(cats,v));}],
      ['sumar-les-que-passen-un-llindar','comparar',()=>{const v=shuffle([3,5,rand(7,8),rand(9,11)]),vs=v.filter(x=>x>5),r=sum(vs);return make('Quantes respostes sumen les categories que tenen <b>més de 5</b> respostes cadascuna?',r,[vs[0],vs[1],r+5,sum(v)],['Selecciona primer les barres per damunt de 5; no hi incloguis la que és exactament 5.'],['Compleixen la condició '+vs.join(' i ')+'. El subtotal és '+r+'.'],chart(cats,v));}],
      ['subtotal-excloent-una-opcio','comparar',()=>{const v=shuffle(simpleV()),r=sum(v)-v[3];return make('Quantes respostes sumen <b>totes les categories menys Lila</b>?',r,[sum(v),v[3],v[0]+v[1],r-1],['Suma les tres primeres barres; també pots restar Lila al total.'],[v[0]+' + '+v[1]+' + '+v[2]+' = '+r+'.'],chart(cats,v));}]
    ]),
    task('totalitzar-freq-absolutes',1,[
      ['recompte-de-tot-el-diagrama','llegir',()=>{const v=shuffle(simpleV()),r=sum(v);return make('Quantes respostes representa <b>tot</b> el diagrama?',r,[r-v[0],r-v[3],Math.max(...v),r+4],['Suma les freqüències de totes les categories, no la quantitat de barres.'],[v.join(' + ')+' = '+r+'.'],chart(cats,v));}],
      ['incloure-la-categoria-sense-respostes','llegir',()=>{const a=rand(3,4),v=[a,0,6,9],r=sum(v);return make('La categoria Verd és a l’eix i no té cap barra visible. Quin és el <b>total de respostes</b>?',r,[r+1,r-6,r-9,r+a],['Una categoria amb freqüència zero no hi suma cap resposta.'],[a+' + 0 + 6 + 9 = '+r+'.'],chart(cats,v));}],
      ['inferir-que-compta-el-total','que',()=>{const v=shuffle(simpleV()),r=sum(v);return choice('Cada alumne ha triat <b>un sol color</b>. Quin càlcul dona el nombre total d’alumnes enquestats?<br>A: Comptar '+v.length+' barres.<br>B: Sumar les quatre freqüències.<br>C: Llegir només la barra més alta.<br>D: Fer la diferència entre la més alta i la més baixa.','B',['Cada resposta correspon a un alumne, i cada alumne apareix en una sola barra.'],['Sumar totes les freqüències dona '+r+' alumnes.'],chart(cats,v));}]
    ]),
    task('interpretar-convencions-barres',1,[
      ['identificar-eix-de-categories','eixos',()=>item('En un diagrama de <b>barres verticals</b>, a quin eix s’hi escriuen les categories?', 'A l’eix X',['A l’eix Y','Als dos eixos','A cap dels dos eixos'],['Les barres verticals se situen una al costat de l’altra damunt d’una etiqueta.'],['Les categories van a l’eix X, l’horitzontal.'],{aliases:['eix x','x','horitzontal','a l’eix horitzontal','eix horitzontal',"a l'eix x"]})],
      ['identificar-la-dimensio-de-frequencia','que',()=>item('Quina característica d’una barra vertical representa la freqüència d’una categoria?', 'L’alçada',['L’amplada','El color','La distància a la barra següent'],['La freqüència es llegeix en l’escala vertical.'],['El que indica la freqüència és l’alçada de la barra, no la seva amplada.'],{aliases:['l’altura',"l'altura","l'alcada",'alcada','altura','alçada']})],
      ['explicar-que-separen-els-espais','barres-hist',()=>item('Per què en un diagrama de barres de colors preferits convé deixar espais entre les barres?', 'Les barres són de categories separades',['Els espais representen categories de freqüència zero','Els espais representen les freqüències','Els espais són necessaris perquè l’eix no comenci a 0'],['Blau i verd són etiquetes diferents, no dos intervals consecutius d’una escala contínua.'],['Es deixen espais per distingir categories.'],{aliases:['categories separades','són categories diferents','separen les categories','categories diferents','per separar les categories','per distingir les categories']})]
    ]),
    task('construir-diagrama-barres',1,[
      ['triar-el-diagrama-de-la-taula','construir',()=>{const good=[3,5,7],other=[[5,3,7],[3,7,5],[2,5,7]],place=rand(0,3),all=[...other];all.splice(place,0,good);return choice('Taula de freqüències: <b>X = 3, Y = 5, Z = 7</b>. Quin dels quatre diagrames s’ha construït correctament? Tots tenen la mateixa escala i comencen a zero.',tags[place],['Les tres barres han de respectar l’ordre de les etiquetes X, Y i Z.'],['Només el diagrama '+tags[place]+' té altures 3, 5 i 7 respectivament.'],mini(all));}],
      ['acabar-un-diagrama-parcial','construir',()=>{const v=shuffle(simpleV()),i=rand(0,3),draw=[...v];draw[i]=null;return make('Segons la taula següent, quina altura ha de tenir la barra que falta?'+displayValues(v),v[i],v.filter((_,k)=>k!==i),['Localitza l’etiqueta de la barra que falta i comprova el seu valor a la taula.'],['Falta '+cats[i]+', que té '+v[i]+' respostes. La barra ha d’arribar a '+v[i]+'.'],chart(cats,draw));}],
      ['triar-un-limit-vertical-suficient','construir',()=>{const top=rand(11,14),m=5*Math.ceil(top/5);return make('A la taula, el recompte màxim és <b>'+top+'</b>. Si l’escala comença a 0 i augmenta de 5 en 5, quin és el valor <b>més petit</b> on es pot acabar l’eix vertical perquè totes les barres hi càpiguen?',m,[m-5,m+5,m+10,top],['L’última marca ha d’estar com a mínim tan amunt com el recompte màxim.'],['La primera marca múltiple de 5 que no queda per sota de '+top+' és '+m+'.']);}]
    ]),
    task('triar-representacio-estadistica',1,[
      ['comparar-categories-separades','que',()=>representation('Volem comparar directament <b>quants alumnes</b> han triat futbol, bàsquet, natació o atletisme. Quin gràfic utilitza una barra separada per a cada esport i mostra els recomptes sobre un mateix eix?', 'Diagrama de barres',['Els esports són categories separades i es volen comparar valors absoluts.'],['El diagrama de barres permet comparar les altures sobre la mateixa escala.'])],
      ['mostrar-proporcions-del-total','barres-hist',()=>representation('Volem mostrar quin <b>tros d’un cercle</b> correspon a cada opció i assegurar que totes juntes fan un 100%. Quin gràfic utilitzarem?', 'Diagrama de sectors',['Busca un gràfic on una volta sencera sigui el total.'],['Els sectors divideixen un cercle en parts proporcionals.'])],
      ['mostrar-evolucio-temporal','barres-hist',()=>representation('Hem anotat una temperatura cada hora. Volem un gràfic que <b>uneixi els punts en ordre temporal</b> per mostrar l’evolució. Quin tipus de gràfic és?', 'Gràfic de línies',['Les mesures estan ordenades en el temps; no són categories independents.'],['Un gràfic de línies uneix els punts seguint l’ordre temporal.'])]
    ])
  ];
  root.MIEstocMasteryBarres=Object.freeze({key,tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),restart:()=>{
    root.MIPracticeMastery.clear(key);return root.MIPracticeMastery.create(tasks,{key});
  }});
})(window);

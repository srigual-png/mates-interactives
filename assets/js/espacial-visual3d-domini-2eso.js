/* Desenvolupaments i visualització 3D de 2n: nuclis didàctics provisionals, amb N3 revisat. */
(function(root){
  'use strict';
  const key='mi.2eso.espacial.visual3d.domini.v1',r=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  const dec=x=>String(Number(x.toFixed(8))).replace('.',',');
  const norm=x=>String(x).trim().toLowerCase().replace(/º/g,'°').replace(/([a-z])\^?2/g,'$1²').replace(/([a-z])\^?3/g,'$1³');
  function mix(a){const out=a.slice();for(let i=out.length-1;i>0;i--){const j=r(0,i);[out[i],out[j]]=[out[j],out[i]];}return out;}
  const task=(id,level,rows)=>({id,family:id,level,cases:rows.map(([caseId,make])=>({id:caseId,make:()=>({...make(),familyId:id,diff:level})}))});
  function ex(type,q,c,wrong,guide,solution,check,facts,openHint,anchor){
    c=String(c);
    const choices=[...new Set(wrong.map(String))].filter(v=>!check(v));
    if(choices.length<3||!check(c))throw Error('Cas no vàlid: '+q);
    return {topicId:'visual3d',course:'2n',type,question:q,correct:c,options:mix([c,...choices.slice(0,3)]),
      guide:[guide],solution:Array.isArray(solution)?solution:[solution],allowOpen:true,coverageOpenCheck:check,facts,openHint,familyAnchor:anchor};
  }
  function num(t,q,v,u,h,s,f,a){
    v=Number(v.toFixed(8));
    const show=x=>dec(x)+(u?' '+u:'');
    const check=x=>{
      const m=norm(x).match(/^(\d+(?:[,.]\d+)?)\s*([a-z²³%°]*)$/);
      return !!m&&Number(m[1].replace(',','.'))===v&&m[2]===u.toLowerCase();
    };
    const wrong=u==='°'?[180-v,90-v,v+10,2*v,v+20]:v<1?[1/v,1-v,1+v,v/2]:[v+1,v+2,v*2,v/2,v+3];
    return ex(t,q,show(v),wrong.map(show),h,s+' Resultat: '+show(v)+'.',check,f,
      u?'Escriu el valor i la unitat '+u+'.':'Escriu només el valor numèric.',a);
  }
  function choice(t,q,opts,i,h,s,f,a){
    const l=['A','B','C','D'];return ex(t,q+'<br>'+opts.map((v,j)=>'<b>'+l[j]+'.</b> '+v).join('<br>')+'<br>Escriu o tria la lletra.',
      l[i],l,h,s,x=>norm(x)===l[i].toLowerCase(),f,'Indica només la lletra.',a);
  }
  const tasks=[];
  function options(id,level,anchor,rows){
    tasks.push(task(id,level,rows.map(([id,t,q,opts,i,g])=>[id,()=>choice(t,q,opts,i,g,g,{id},anchor)])));
  }
  function numeric(id,level,anchor,rows){
    tasks.push(task(id,level,rows.map(([id,t,make])=>[id,()=>{
      const h=r(3,5), k=2, m=r(2,4);
      const [q,v,g,grid]=make(h,k,m);
      return num(t,q,v,'',g,g,{id,h,k,m,grid},anchor);
    }])));
  }
  // Els dibuixos mostren la mateixa orientació a tots els exercicis: la fila
  // inferior de la planta és el davant. Zero significa casella buida.
  function plan(g,binary=false){
    const title=(binary?'Planta ocupada. ':'Planta amb alçades. ')+g.map((row,i)=>
      (i===0?'Darrere: ':'Davant: ')+row.map(v=>v===null?'desconegut':binary?(v?'ocupat':'buit'):v).join(', ')).join('. ');
    return '<svg viewBox="0 0 188 100" role="img" aria-label="'+title+'" style="display:block;width:min(100%,210px);height:auto;margin:8px auto;color:inherit">'+
      g.flatMap((row,i)=>row.map((v,j)=>{
        const x=57+j*42,y=12+i*32, value=v===null?'?':binary?(v?'✓':'·'):v;
        return '<rect x="'+x+'" y="'+y+'" width="40" height="30" stroke="currentColor" fill="'+(v?'var(--border,#e1e8ef)':'none')+'"/>'+
          '<text x="'+(x+20)+'" y="'+(y+20)+'" fill="currentColor" text-anchor="middle" font-size="15">'+value+'</text>';
      })).join('')+'<text x="96" y="94" text-anchor="middle" fill="currentColor" font-size="13">DAVANT</text></svg>';
  }
  const mir=(values)=>'<b>'+values.join(' · ')+'</b>';
  const views=(f,d)=>'<br>Davant, d’esquerra a dreta: '+mir(f)+'<br>Costat dret, de davant cap a darrere: '+mir(d)+'.';
  const conventions='<br>Cada casella amb ✓ conté una columna de cubs sense buits; una casella amb · és buida. Els nombres de les vistes són les alçades màximes.';
  numeric('llegir-planta',1,'vistes',[
    ['comptar-ocupades',6,(h,k,m)=>{const g=[[1,0,1],[1,0,1]];return ['En aquesta vista superior, quantes caselles ocupen les columnes?'+plan(g,true),4,'Compta les caselles marcades, no la mida de tota la quadrícula.',g];}],
    ['comptar-buids',6,(h,k,m)=>{const g=[[1,0,1],[0,1,1]];return ['Mira la construcció des de dalt. Quantes caselles de la quadrícula queden lliures?'+plan(g,true),2,'Una casella sense columna es marca amb un punt. Compta els punts.',g];}],
    ['nomes-fila-davant',6,(h,k,m)=>{const g=[[1,1,1],[0,1,0]];return ['Quantes columnes hi ha a la fila del davant de la vista superior?'+plan(g,true),1,'Mira només la fila inferior, marcada com a DAVANT.',g];}]
  ]);
  options('seccions-i-forma-de-base',1,'vistes',[
    ['seccio-cilindre',9,'Tallem un cilindre amb un pla paral·lel a les bases i que passa per dins del cos. Quina forma té la secció?',['Cercle','Rectangle','Triangle','Pentàgon'],0,'El tall paral·lel repeteix la forma circular de la base.'],
    ['seccio-cub',9,'Tallem un cub amb un pla paral·lel a una de les cares i que passa pel centre. Quina forma té la secció?',['Cercle','Triangle','Quadrat','Hexàgon'],2,'Un tall així conserva el quadrat que es veu en aquella cara.'],
    ['llegir-base-del-prisma',9,'Un prisma té dues cares pentagonals iguals i totes les altres cares són laterals. Com és la planta si el mirem perpendicularment a una de les bases?',['Cercle','Rectangle','Hexàgon','Pentàgon'],3,'Mirant-lo perpendicularment a la base, n’observes la forma pentagonal.']
  ]);
  function net(up,down){
    const squares=[[0,1,'A'],[1,1,'B'],[2,1,'C'],[3,1,'D'],[up,0,'E'],[down,2,'F']];
    const label='Desenvolupament: A B C D en fila. E a sobre de '+squares[up][2]+' i F a sota de '+squares[down][2]+'.';
    const svg='<svg viewBox="0 0 150 115" role="img" aria-label="'+label+'" style="display:block;width:min(100%,188px);height:auto;margin:8px auto">'+
      squares.map(([x,y,l])=>'<rect x="'+(7+x*34)+'" y="'+(7+y*34)+'" width="34" height="34" fill="var(--border,#e1e8ef)" stroke="currentColor"/><text x="'+(24+x*34)+'" y="'+(29+y*34)+'" fill="currentColor" font-size="16" text-anchor="middle">'+l+'</text>').join('')+'</svg>';
    return {squares,svg};
  }
  tasks.push(task('plegar-un-cub',2,[
    ['oposada-a-la-franja',()=>{const {squares,svg}=net(1,1);return choice(2,'Plega mentalment aquesta xarxa. Quina cara queda davant per davant de B, sense tocar-la?'+svg,['A','D','E','F'],1,'La franja de quatre quadrats fa la volta al cub. El segon i el quart no es toquen.','La cara oposada a B és D.',{id:'oposada-a-la-franja',squares,face:'B',opts:['A','D','E','F']},'desenvolupaments');}],
    ['tapes-oposades',()=>{const {squares,svg}=net(0,2);return choice(2,'Quina cara queda oposada a E quan plegues el cub?'+svg,['F','A','B','D'],0,'Les cares de la part de sobre i la de sota tanquen els dos extrems de la franja.','E i F són oposades.',{id:'tapes-oposades',squares,face:'E',opts:['F','A','B','D']},'desenvolupaments');}],
    ['validar-un-desenvolupament',()=>{const {squares,svg}=net(3,1);return choice(1,'Al plegar aquest desenvolupament, com queden les sis cares?'+svg,
      ['Dues cares se superposen a dalt','Les sis cares ocupen posicions diferents i tanquen el cub','Falta una cara de la volta','Queda una de les dues tapes oberta'],1,
      'La tira de quatre quadrats tanca els costats; una tapa és a sobre i l’altra a sota.',
      'La volta i les dues tapes omplen les sis posicions diferents del cub.',{id:'validar-un-desenvolupament',squares},'desenvolupaments');}]
  ]));
  numeric('comptar-amb-alcades',2,'cubs',[
    ['nombre-total-cubs',3,(h,k,m)=>{const g=[[k,0,1],[h,1,m]];return ['Els nombres de la planta són els cubs de cada columna. Quants cubs hi ha en total?'+plan(g),h+k+m+2,'Suma les alçades de totes les columnes, no només les caselles ocupades.',g];}],
    ['cubs-no-visibles-des-dalt',3,(h,k,m)=>{const g=[[k,0,1],[h,0,m]];return ['Des de dalt només es veu el cub de dalt de cada columna. Quants cubs queden tapats per un altre cub?'+plan(g),h+k+m-3,'Resta un cub visible de cada columna ocupada i suma els que queden.',g];}],
    ['columna-per-diferencia',3,(h,k,m)=>{const g=[[k,1,0],[h,0,null]];return ['La construcció té '+(h+k+m+1)+' cubs en total. La planta indica l’alçada de cada columna. Quina alçada té la columna amb interrogant?'+plan(g),m,'Resta del total els cubs de totes les columnes conegudes.',g];}]
  ]);
  numeric('llegir-projeccions',2,'vistes',[
    ['maxim-davant-columna',4,(h,k,m)=>{const g=[[h,k,1],[1,1,m]];return ['Planta amb alçades. Mirant des del davant, quina alçada es veu en la columna de més a l’esquerra?'+plan(g),h,'Des del davant es veu l’alçada màxima de la columna, encara que la pila més alta sigui al darrere.',g];}],
    ['maxim-dreta-fila',5,(h,k,m)=>{const g=[[h,1,0],[1,k,0]];return ['Mirant la construcció des del costat dret, quina alçada es veu a la posició situada més a prop del davant?'+plan(g),k,'Des de la dreta, cada fila de la planta aporta una alçada màxima. Pren la fila del davant.',g];}],
    ['quadrats-de-la-projeccio',4,(h,k,m)=>{const g=[[h,k,0],[1,1,m]];return ['Quants quadrats unitaris formen en total la silueta de la vista de davant?'+plan(g),h+k+m,'Suma les tres alçades màximes, una per columna de la planta.',g];}]
  ]);
  numeric('completar-prisma',2,'cubs',[
    ['completar-quadrat-altura',7,(h,k,m)=>{const g=[[1,0],[h,k]];return ['Quants cubs calen per omplir un prisma de base 2 × 2 de la mateixa alçada que la columna més alta?'+plan(g),4*h-(h+k+1),'Calcula el total del prisma i resta els cubs existents.',g];}],
    ['completar-nomes-fila',7,(h,k,m)=>{const g=[[1,k],[h,0]];return ['Volem completar només la fila del davant: les dues columnes han d’arribar a l’alçada '+h+'. Quants cubs cal afegir en aquesta fila?'+plan(g),h,'Una columna ja té l’alçada final i l’altra encara està buida.',g];}],
    ['completar-nomes-un-nivell',7,(h,k,m)=>{const g=[[h,0,k],[1,1,0]];return ['Volem completar NOMÉS el nivell de terra, deixant al seu lloc tots els altres cubs. Quants cubs cal afegir?'+plan(g),2,'Només cal posar un cub en cada casella buida de la planta.',g];}]
  ]);
  numeric('reconstruir-tres-vistes',3,'reconstruir',[
    ['altura-forcada',8,(h,k,m)=>{const g=[[1,0],[1,1]];return ['Quina alçada ha de tenir la columna de davant a l’esquerra, si la planta i les dues vistes són aquestes?'+plan(g,true)+conventions+views([h,k],[h,k]),h,'Les piles de darrere i de la dreta tenen alçada màxima 2. La pila del davant a l’esquerra ha d’arribar a l’alçada gran.',g];}],
    ['minim-amb-vistes',8,(h,k,m)=>{const g=[[1,1],[1,1]];return ['Quin és el nombre mínim de cubs compatible amb la planta i les dues vistes?'+plan(g,true)+conventions+views([h,k],[h,k]),h+k+2,'Fes servir la mateixa torre alta per satisfer la fila del davant i la columna esquerra. Aprofita l’encreuament de la fila de darrere i la columna dreta per a l’altra alçada. Les altres piles poden tenir un cub.',g];}],
    ['maxim-amb-vistes',8,(h,k,m)=>{const g=[[1,1],[1,1]];return ['Quin és el nombre màxim de cubs compatible amb la planta i les dues vistes?'+plan(g,true)+conventions+views([h,k],[h,k]),h+3*k,'A cada posició, l’alçada no pot superar ni el màxim de la seva fila ni el de la seva columna. Suma els quatre màxims compatibles.',g];}]
  ]);
  root.MIEspacialMasteryVisual3d2ESO=Object.freeze({key,tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),
    restart:()=>{root.MIPracticeMastery.clear(key);return root.MIPracticeMastery.create(tasks,{key});}});
})(window);

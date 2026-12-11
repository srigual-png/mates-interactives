/* Problemes amb probabilitat de 2n: nuclis didàctics provisionals, amb la classificació revisada. */
(function(root){
  'use strict';
  const key='mi.2eso.estocastic.probabilitat.domini.v1',r=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  const dec=x=>String(Number(x.toFixed(8))).replace('.',',');
  const norm=x=>String(x).trim().toLowerCase().replace(/−/g,'-').replace(/([a-z])\^?2/g,'$1²').replace(/([a-z])\^?3/g,'$1³');
  function mix(a){const out=a.slice();for(let i=out.length-1;i>0;i--){const j=r(0,i);[out[i],out[j]]=[out[j],out[i]];}return out;}
  const task=(id,level,rows)=>({id,family:id,level,cases:rows.map(([caseId,make])=>({id:caseId,make:()=>({...make(),familyId:id,diff:level})}))});
  function ex(type,q,c,wrong,guide,solution,check,facts,openHint,anchor){
    c=String(c);
    const choices=[...new Set(wrong.map(String))].filter(v=>!check(v));
    if(choices.length<3||!check(c))throw Error('Cas no vàlid: '+q);
    return {topicId:'probabilitat',course:'2n',type,question:q,correct:c,options:mix([c,...choices.slice(0,3)]),
      guide:[guide],solution:Array.isArray(solution)?solution:[solution],allowOpen:true,coverageOpenCheck:check,facts,openHint,familyAnchor:anchor};
  }
  function num(t,q,v,u,h,s,f,a){
    v=Number(v.toFixed(8));
    const show=x=>dec(x)+(u?' '+u:'');
    const check=x=>{
      const m=norm(x).replace(/^x\s*=\s*/,'').match(/^(-?\d+(?:[,.]\d+)?)\s*([a-z²³%°€/]*)$/);
      return !!m&&Number(m[1].replace(',','.'))===v&&m[2]===u.toLowerCase();
    };
    const wrong=[v+1,v+2,v-1,-v,v+3];
    return ex(t,q,show(v),wrong.map(show),h,s+' Resultat: '+show(v)+'.',check,f,
      u?'Escriu el valor i la unitat '+u+'.':'Escriu només el valor numèric.',a);
  }
  function choice(t,q,opts,i,h,s,f,a){
    const l=['A','B','C','D'];return ex(t,q+'<br>'+opts.map((v,j)=>'<b>'+l[j]+'.</b> '+v).join('<br>')+'<br>Escriu o tria la lletra.',
      l[i],l,h,s,x=>norm(x)===l[i].toLowerCase(),f,'Indica només la lletra.',a);
  }
  const tasks=[];
  function chance(t,q,a,b,g,facts,anchor){
    const gcd=(x,y)=>y?gcd(y,x%y):x, d=gcd(a,b);
    const answer=(a/d)+'/'+(b/d);
    const check=input=>{
      const s=String(input).trim().replace(/\s/g,'').replace(',','.');if(s.length>30)return false;
      if(facts.id==='decimal-o-percentatge'&&!/[/%]/.test(s))return false;
      const f=s.match(/^(\d{1,6})\/(\d{1,6})$/);
      if(f)return Number(f[2])>0&&Number(f[1])*b===Number(f[2])*a;
      const m=s.match(/^(\d{1,3}(?:\.\d{1,8})?)(%)?$/);
      return !!m&&Math.abs(Number(m[1])/(m[2]?100:1)-a/b)<1e-12;
    };
    return ex(t,q,answer,[(a+1)+'/'+b,(a+2)+'/'+b,a+'/'+(b+1),a+'/'+(b+2),(b-a)+'/'+b],
      g,g+' Probabilitat: '+answer+'.',check,{...facts,a,b},
      facts.id==='decimal-o-percentatge'?'Escriu una fracció o un percentatge exactes.':'Escriu una fracció exacta, un decimal exacte o un percentatge exacte.',anchor);
  }
  function options(id,level,anchor,rows){
    tasks.push(task(id,level,rows.map(([id,t,q,opts,i,g])=>[id,()=>choice(t,q,opts,i,g,g,{id},anchor)])));
  }
  function probs(id,level,anchor,rows){
    tasks.push(task(id,level,rows.map(([id,t,make])=>[id,()=>{
      const n=r(2,6);
      const [q,a,b,g,facts]=make(n);
      return chance(t,q,a,b,g,{id,n,...facts},anchor);
    }])));
  }
  options('atzar-i-espai-mostral',1,'atzar',[
    ['atzar-no-determinat',1,'Quina situació és un experiment aleatori?',['Llançar un dau equilibrat','Comptar els dies de la setmana','Calcular 2 + 3','Decidir quants costats té un quadrat'],0,'Un experiment aleatori té més d’un resultat possible i no en sabem el resultat abans de fer-lo.'],
    ['espai-dun-dau',2,'Quin és l’espai mostral d’un dau ordinari de sis cares?',['Només 6','{1, 2, 3, 4, 5, 6}','{0, 1, 2, 3, 4, 5}','{parell}'],1,'L’espai mostral conté tots els resultats possibles, no un resultat o un sol succés.'],
    ['espai-duna-bossa-per-color',2,'Una bossa conté cinc fitxes blanques i dues negres. Si només anotem el color d’una fitxa extreta, quin és l’espai mostral?',['{1, 2, 3, 4, 5, 6, 7}','{blanca}','{blanca, negra}','{cinc, dues}'],2,'Com que només es registra el color, hi ha dos resultats possibles.']
  ]);
  options('successos-i-equiprobabilitat',1,'atzar',[
    ['succés-impossible',3,'Quin succés és impossible en un dau ordinari?',['Treure un 1','Treure menys de 7','Treure un 7','Treure un nombre parell'],2,'Cap cara està numerada amb un 7.'],
    ['limit-de-probabilitat',4,'Quin valor NO pot ser una probabilitat?',['0','1/2','1','1,2'],3,'Una probabilitat sempre és entre 0 i 1, inclosos.'],
    ['no-confondre-dos-colors-amb-equiprobabilitat',5,'Una bossa té tres fitxes vermelles i una de blava. En traiem una a l’atzar. Els colors tenen la mateixa probabilitat?',['No: vermell té 3/4 i blau 1/4','Sí, perquè hi ha dos colors','Sí, perquè totes les fitxes es poden triar','No: blau té 3/4'],0,'Els resultats elementals equiprobables són les fitxes, no les etiquetes de color.']
  ]);
  probs('laplace-en-una-etapa',1,'laplace',[
    ['dau-parell',6,n=>['Quina és la probabilitat de treure un nombre parell amb un dau equilibrat de sis cares?',3,6,'Compta les cares 2, 4 i 6 entre les sis possibles.',{all:[1,2,3,4,5,6]}]],
    ['urna-un-color',7,n=>['Una bossa conté '+n+' fitxes blaves i '+(n+2)+' de verdes. Quina probabilitat hi ha de treure una blava a l’atzar?',n,2*n+2,'Cada fitxa és un resultat possible; les blaves són les favorables.',{}]],
    ['ruleta-no-mateixa-area',8,n=>['Una ruleta té vuit sectors iguals. Dos són blaus i un és verd. Quina és la probabilitat que s’aturi en blau o verd?',3,8,'Els sectors són iguals. Suma les dues categories favorables i divideix per vuit.',{}]]
  ]);
  probs('complement-i-representacions',1,'complementari',[
    ['complement-des-de-fraccio',9,n=>['La probabilitat que plogui en una simulació és '+n+'/10. Quina probabilitat hi ha que no plogui?',10-n,10,'Resta de la probabilitat total la part del succés donat.',{}]],
    ['complement-des-de-percentatge',9,n=>['Una màquina de simulació dona èxit amb probabilitat del '+10*n+'%. Quina és la probabilitat de fallar?',100-10*n,100,'Èxit i fracàs cobreixen el 100% dels resultats.',{}]],
    ['decimal-o-percentatge',10,n=>['Expressa una probabilitat de '+dec(n/10)+' en forma de fracció o percentatge.',n,10,'La xifra decimal és un nombre de dècimes; en percentatge representa aquest valor multiplicat per 100.',{}]]
  ]);
  probs('frequencia-experimental',1,'experimental',[
    ['comptar-frequencia-observada',11,n=>['En 40 llançaments s’han observat '+(10+n)+' cares. Quina probabilitat experimental de cara obtenim?',10+n,40,'Divideix les cares observades pel nombre de llançaments.',{}]],
    ['experimental-del-complement',11,n=>['D’un total de 20 extraccions amb reposició, '+(10+n)+' han donat blau i la resta verd. Quina és la probabilitat experimental de verd?',10-n,20,'Resta les blaves del total i divideix aquest recompte per 20.',{}]],
    ['llegir-frequencia-en-dades',15,n=>['En una simulació, obtenim 4 uns, '+n+' dosos i '+(10-n)+' tresos. Quina és la freqüència relativa experimental del resultat 2?',n,14,'Suma les observacions i divideix el recompte del resultat 2 pel total.',{}]]
  ]);
  tasks.push(task('frequencia-esperada',1,[
    ['esperanca-amb-fraccio',()=>{const n=r(3,8),g='Multiplica la probabilitat pel nombre de repeticions.';return num(13,'En '+(10*n)+' repeticions, un succés té probabilitat 3/10. Quantes aparicions se n’esperen?',3*n,'',g,g,{id:'esperanca-amb-fraccio',n},'experimental');}],
    ['repeticions-per-arribar-a-esperanca',()=>{const n=r(3,8),g='Divideix les aparicions esperades per la probabilitat de cada intent.';return num(13,'Quantes proves calen perquè s’esperin '+n+' èxits si la probabilitat d’èxit per prova és 1/4?',4*n,'',g,g,{id:'repeticions-per-arribar-a-esperanca',n},'experimental');}],
    ['esperanca-del-complement',()=>{const n=r(3,8),g='Primer calcula la probabilitat de fallar; aplica-la al nombre de proves.';return num(13,'Amb '+(10*n)+' proves i 30% de probabilitat d’èxit, quants errors s’esperen?',7*n,'',g,g,{id:'esperanca-del-complement',n},'experimental');}]
  ]));
  options('interpretar-teoria-i-experiment',2,'grans-nombres',[
    ['diferencia-no-demostra-biaix',12,'En 10 llançaments d’una moneda equilibrada, n’obtenim 7 de cara. Quina interpretació és raonable?',['La probabilitat teòrica de cara ara és 70%','El resultat observat pot allunyar-se de 50% en poques proves','La moneda no pot ser equilibrada','En els 10 intents següents han de sortir exactament 3 cares'],1,'La probabilitat experimental d’una mostra petita pot diferir de la teòrica.'],
    ['mostra-gran-estabilitat',14,'Repetim moltes vegades el llançament independent d’una moneda equilibrada. Quina afirmació descriu millor la freqüència relativa acumulada de cara?',['Ha de ser exactament 50% cada deu proves','Amb més proves no es pot apropar mai al 50%','Amb moltes proves tendeix a estabilitzar-se prop del 50%','La probabilitat teòrica puja a causa dels intents previs'],2,'La llei dels grans nombres parla d’estabilització, no d’igualtat exacta a cada instant.'],
    ['evitar-compensacio-dels-intents',14,'En cinc llançaments independents d’una moneda equilibrada han sortit cinc cares. Què podem dir del sisè?',['La creu és segura','Ara el sisè depèn de tots els anteriors','La probabilitat de cara és 1/6','La probabilitat de cara continua sent 1/2'],3,'La independència fa que els intents previs no modifiquin el següent.']
  ]);
  root.MIEstocasticMasteryProbabilitat2ESO=Object.freeze({key,tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),
    restart:()=>{root.MIPracticeMastery.clear(key);return root.MIPracticeMastery.create(tasks,{key});}});
})(window);

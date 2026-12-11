/* Problemes amb problemes de 2n: nuclis didàctics provisionals, amb la classificació revisada. */
(function(root){
  'use strict';
  const key='mi.2eso.algebraic.problemes.domini.v1',r=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  const dec=x=>String(Number(x.toFixed(8))).replace('.',',');
  const norm=x=>String(x).trim().toLowerCase().replace(/−/g,'-').replace(/([a-z])\^?2/g,'$1²').replace(/([a-z])\^?3/g,'$1³');
  function mix(a){const out=a.slice();for(let i=out.length-1;i>0;i--){const j=r(0,i);[out[i],out[j]]=[out[j],out[i]];}return out;}
  const task=(id,level,rows)=>({id,family:id,level,cases:rows.map(([caseId,make])=>({id:caseId,make:()=>({...make(),familyId:id,diff:level})}))});
  function ex(type,q,c,wrong,guide,solution,check,facts,openHint,anchor){
    c=String(c);
    const choices=[...new Set(wrong.map(String))].filter(v=>!check(v));
    if(choices.length<3||!check(c))throw Error('Cas no vàlid: '+q);
    return {topicId:'problemes',course:'2n',type,question:q,correct:c,options:mix([c,...choices.slice(0,3)]),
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
      u?'Escriu el valor i la unitat '+u+'.':'Escriu el valor numèric, amb x = si vols.',a);
  }
  function choice(t,q,opts,i,h,s,f,a){
    const l=['A','B','C','D'];return ex(t,q+'<br>'+opts.map((v,j)=>'<b>'+l[j]+'.</b> '+v).join('<br>')+'<br>Escriu o tria la lletra.',
      l[i],l,h,s,x=>norm(x)===l[i].toLowerCase(),f,'Indica només la lletra.',a);
  }
  const tasks=[];
  function group(id,level,anchor,rows){
    tasks.push(task(id,level,rows.map(([id,t,make])=>[id,()=>{
      const a=r(3,7),b=r(4,8),n=r(8,14);
      const [q,v,u,g]=make(a,b,n);
      return num(t,q,v,u,g,g,{id,a,b,n},anchor);
    }])));
  }
  function options(id,level,anchor,rows){
    tasks.push(task(id,level,rows.map(([id,t,q,opts,i,g])=>[id,()=>choice(t,q,opts,i,g,g,{id},anchor)])));
  }
  options('identificar-incognita',1,'incognita',[
    ['significat-unitats',1,'Un taxi cobra 4 € de sortida i 2 € per quilòmetre. Es planteja 4 + 2x = 18. Què representa x?',['Els quilòmetres recorreguts','El preu total','El cost de sortida','El preu de cada quilòmetre'],0,'El 2 representa euros per quilòmetre i multiplica el nombre de quilòmetres.'],
    ['significat-no-directe',1,'En un problema d’edats, x és l’edat del germà petit i x + 3 la del gran. Si trobem x = 10, quants anys té el germà gran?',['10','13','3','7'],1,'Substitueix el valor de x a l’expressió que representa el germà gran.'],
    ['model-per-repartir',1,'Una bossa tenia x fitxes. N’hi han afegit 6 i les han repartit en 3 capses iguals. Amb (x + 6)/3 = 8, què representa el 8?',['Les fitxes que hi havia al principi','El nombre de capses','Les fitxes que queden a cadascuna de les capses','El nombre de fitxes afegides'],2,'La divisió reparteix les fitxes acumulades en tres capses.']
  ]);
  options('validar-solucio-en-context',1,'interpretar',[
    ['enter-no-negatiu',11,'Una equació dona x = 2,5, però x era el nombre de cadires comprades. Quina decisió és correcta?',['Acceptar 2,5 cadires','Arrodonir-ho automàticament a 3','Revisar el plantejament: cal un enter no negatiu','Acceptar 2,5 només si és en euros'],2,'No es poden comprar fraccions de cadira en aquest enunciat.'],
    ['validar-una-candidata',11,'Es compren entrades a 3 € cadascuna més 2 € de gestió. El total és 20 €. La proposta x = 6 és correcta?',['No, 3 × 6 fa 18','Sí, 3 × 6 + 2 fa 20','No, s’haurien de restar 2 després de substituir','No, x representa euros'],1,'Substitueix el nombre d’entrades al model complet, no només a la tarifa variable.'],
    ['rebutjar-valor-negatiu',11,'Un model dona un radi de −4 cm. Quina interpretació és correcta per al radi d’un cercle real?',['El radi és 4 cm perquè sempre es treu el signe','El radi és −4 cm','El radi és zero','Cal revisar el model o les dades: no hi ha radis negatius'],3,'No es canvia una solució de signe arbitràriament; comprova el model.']
  ]);
  group('nombres-consecutius',2,'traduccio',[
    ['parella-consecutiva',2,(a,b,n)=>['Dos enters consecutius sumen '+(2*n+1)+'. Quin és el més petit?',n,'','Representa els nombres per x i x + 1. La suma és 2x + 1.']],
    ['tres-consecutius',2,(a,b,n)=>['Tres enters consecutius sumen '+3*n+'. Quin és el del mig?',n,'','Si el del mig és x, els altres són x − 1 i x + 1; les diferències s’anul·len en sumar.']],
    ['parells-consecutius',4,(a,b,n)=>['Dos enters parells consecutius sumen '+(4*n+2)+'. Quin és el més gran?',2*n+2,'','Els parells consecutius es diferencien en 2, no en 1. Resol i identifica quin et demanen.']]
  ]);
  group('edats-i-relacio-multiplicativa',2,'traduccio',[
    ['edat-petita',3,(a,b,n)=>['En una família, la Laia té '+a+' anys més que el doble de l’edat d’en Jan. Entre tots dos en sumen '+(3*n+a)+'. Quants anys té en Jan?',n,'','Si en Jan té x anys, la Laia en té 2x + la diferència. Suma i aïlla x.']],
    ['edat-gran',3,(a,b,n)=>['La Laia té '+a+' anys menys que el doble de l’edat d’en Jan. Les edats sumen '+(3*n-a)+'. Quants anys té la Laia?',2*n-a,'','Troba primer l’edat d’en Jan i després calcula el doble menys la diferència.']],
    ['edats-amb-anys-addicionals',3,(a,b,n)=>['Ara una filla té x anys i el pare en té 3x. D’aquí a '+a+' anys, sumaran '+(4*n+2*a)+' anys. Quants anys té ara la filla?',n,'','Passaran els mateixos anys per a cadascun: la suma augmentarà el doble dels anys passats.']]
  ]);
  group('cost-fix-i-variable',2,'resoldre',[
    ['deduir-unitats',5,(a,b,n)=>['Una instal·lació costa '+a+' € de quota fixa i '+b+' € per dispositiu. Si el total són '+(a+b*n)+' €, quants dispositius s’han instal·lat?',n,'','Descompta la quota del total i divideix el cost variable pel preu unitari.']],
    ['deduir-quota',7,(a,b,n)=>['La factura és de '+(a+b*n)+' € per '+n+' dispositius a '+b+' € cadascun més una quota fixa. Quants euros val la quota fixa?',a,'€','Calcula el cost variable i resta’l de la factura.']],
    ['deduir-tarifa',7,(a,b,n)=>['Una factura de '+(a+b*n)+' € inclou '+a+' € de quota fixa i '+n+' dispositius al mateix preu. Quants euros val cada dispositiu?',b,'€','Resta la quota i reparteix l’import restant entre els dispositius.']]
  ]);
  group('perimetre-i-costats',2,'traduccio',[
    ['amplada-des-de-perimetre',6,(a,b,n)=>['Un hort rectangular té '+a+' m més de llarg que d’ample. El perímetre és '+(4*n+2*a)+' m. Quants metres fa l’amplada?',n,'m','Si x és l’amplada, el perímetre és 2x + 2(x + la diferència).']],
    ['llargada-des-de-perimetre',6,(a,b,n)=>['Un rectangle fa '+a+' cm més de llarg que d’ample. Té '+(4*n+2*a)+' cm de perímetre. Quants centímetres fa la llargada?',n+a,'cm','Troba l’amplada i torna a sumar-hi la diferència per obtenir la llargada.']],
    ['corregir-semiperimetre',12,(a,b,n)=>['Amb perímetre '+(4*n+2*a)+' m i llargada x + '+a+', algú escriu x + (x + '+a+') = '+(4*n+2*a)+'. Quin valor ha d’anar al membre dret si es manté aquesta suma de dos costats?',2*n+a,'m','La suma de llargada i amplada és la meitat del perímetre.']]
  ]);
  group('repartiment-invers',2,'resoldre',[
    ['afegir-abans-repartir',8,(a,b,n)=>['Afegim '+a+' llibres als d’una caixa i els repartim en '+b+' grups de '+n+' llibres. Quants llibres hi havia a la caixa al principi?',b*n-a,'','Recupera el total repartit i resta els llibres que s’hi han afegit.']],
    ['treure-abans-repartir',8,(a,b,n)=>['Traiem '+a+' llibres d’una caixa i en fem '+b+' grups de '+n+'. Quants llibres hi havia abans de treure’n cap?',b*n+a,'','Multiplica grups per llibres i afegeix la quantitat retirada.']],
    ['repartiment-amb-residu',8,(a,b,n)=>['Afegim '+a+' fitxes a una bossa. Després fem '+b+' piles de '+n+' fitxes i en sobren '+(a-1)+'. Quantes fitxes hi havia inicialment?',b*n-1,'','Compta totes les piles i les que han sobrat; treu les que s’hi van afegir.']]
  ]);
  group('preu-i-percentatge',2,'resoldre',[
    ['preu-abans-rebaixa',9,(a,b,n)=>['Amb un 20% de descompte, una jaqueta queda en '+4*n+' €. Quin era el preu inicial?',5*n,'€','El preu rebaixat és el 80% de l’inicial. Divideix per 0,8.']],
    ['preu-abans-recarrec',9,(a,b,n)=>['Afegint un 25% de recàrrec, el preu passa a '+5*n+' €. Quin era l’import abans del recàrrec?',4*n,'€','L’import final és l’inicial multiplicat per 1,25.']],
    ['preu-des-del-descompte-en-euros',9,(a,b,n)=>['Una rebaixa del 25% et fa estalviar '+n+' €. Quin era el preu inicial?',4*n,'€','L’estalvi és la quarta part del preu inicial.']]
  ]);
  group('distancia-velocitat-i-temps',2,'resoldre',[
    ['temps-des-del-total',10,(a,b,n)=>['Una ciclista ja ha recorregut '+n+' km. Continua a velocitat constant de '+b+' km/h. Si acaba fent '+(n+a*b)+' km, quantes hores ha trigat en aquest segon tram?',a,'h','Resta la distància del primer tram i divideix per la velocitat del segon.']],
    ['velocitat-des-del-total',10,(a,b,n)=>['Un recorregut acaba amb '+(n+a*b)+' km. El primer tram és de '+n+' km i al segon hi ha anat '+a+' hores a ritme constant. Quina velocitat tenia en aquest segon tram?',b,'km/h','Troba la distància del segon tram i divideix-la per les hores.']],
    ['distancia-primer-tram',10,(a,b,n)=>['Hem recorregut '+(n+a*b)+' km entre dos trams. El segon dura '+a+' hores a '+b+' km/h. Quants quilòmetres fa el primer tram?',n,'km','Resta del recorregut total la distància que correspon a velocitat × temps.']]
  ]);
  root.MIAlgebraicMasteryProblemes2ESO=Object.freeze({key,tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),
    restart:()=>{root.MIPracticeMastery.clear(key);return root.MIPracticeMastery.create(tasks,{key});}});
})(window);

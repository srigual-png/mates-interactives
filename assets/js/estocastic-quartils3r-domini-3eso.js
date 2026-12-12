(function(root){
  'use strict';
  const {task,bank,r,f,num,letter}=root.MIEstocastic3ESO.course('quartils3r');
  function box(a,b,c,d,e){
    const x=v=>30+22*(v-a),end=x(e),w=end+30;
    return `<div><svg role="img" aria-label="Diagrama de caixa. Bigoti inferior ${a}; caixa de ${b} a ${d}, línia a ${c}; bigoti superior ${e}." viewBox="0 0 ${w} 94" style="width:min(330px,100%);height:auto;background:white"><path d="M${x(a)} 30V50M${x(a)} 40H${end}M${end} 30V50" stroke="#334155" stroke-width="2"/><rect x="${x(b)}" y="24" width="${x(d)-x(b)}" height="32" fill="#ddd8f4" stroke="#334155" stroke-width="2"/><path d="M${x(c)} 24V56M${x(a)} 70H${end}" stroke="#334155" stroke-width="2"/>${[a,b,c,d,e].map(v=>`<text x="${x(v)}" y="85" fill="#334155" font-size="12" text-anchor="middle">${v}</text>`).join('')}</svg></div>`;
  }
  const tasks=[
    task('significat-quartils',1,'posicio',[
      ['primer-quartil',1,()=>letter('Quina proporció de dades queda aproximadament a l’esquerra de Q₁ quan no hi ha empats? A: 25%; B: 50%; C: 75%; D: 100%.','A','Els quartils divideixen la llista ordenada en quarts.', 'Q₁ marca aproximadament el primer quart.')],
      ['mediana-q2',1,()=>letter('Què és Q₂? A: el màxim; B: la mediana; C: la moda; D: la mitjana.','B','Q₂ és el punt central dels quartils.', 'És la mediana de la distribució.')],
      ['tercer-quartil',1,()=>letter('Aproximadament quina part queda per damunt de Q₃, sense empats? A: 25%; B: 50%; C: 75%; D: 100%.','A','Q₃ és la frontera que deixa tres quarts per sota.', 'El quart superior és aproximadament el 25%.')]
    ]),
    task('calcular-quartils-ordenats',1,'convencio',[
      ['q1-meitat-inferior',2,()=>{const a=r(4,11);return num(`Les dades ordenades són ${a}, ${a+2}, ${a+4}, ${a+6}, ${a+8}, ${a+10}, ${a+12}, ${a+14}. Si Q₁ és la mediana de la meitat inferior, quant val?`,a+3,[a+2,a+4,a+7],'Pren la mitjana de les dues dades centrals de la meitat inferior.',`(${a+2}+${a+4})/2=${a+3}.`);}],
      ['q3-meitat-superior',2,()=>{const a=r(4,11);return num(`Les dades ordenades són ${a}, ${a+2}, ${a+4}, ${a+6}, ${a+8}, ${a+10}, ${a+12}, ${a+14}. Si Q₃ és la mediana de la meitat superior, quant val?`,a+11,[a+10,a+12,a+7],'La meitat superior són els darrers quatre valors.',`(${a+10}+${a+12})/2=${a+11}.`);}],
      ['q2-ordenar-abans',2,()=>{const a=r(3,10);return num(`Troba Q₂ de ${a+6}, ${a+2}, ${a}, ${a+4}, ${a+10}.`,a+4,[a+2,a+6,a+10],'Ordena les dades i pren-ne la mediana.',`La posició central, un cop ordenades, és ${a+4}.`);}]
    ]),
    task('llegir-diagrama-caixa',1,'caixa',[
      ['linia-central',3,()=>{const a=r(3,9);return num(`Quina mediana es llegeix al diagrama? ${box(a,a+2,a+4,a+6,a+8)}`,a+4,[a+2,a+6,a+8],'La línia vertical dins la caixa és la mediana.',`Q₂ = ${a+4}.`);}],
      ['extrem-de-caixa',3,()=>{const a=r(3,9);return num(`Quin és el tercer quartil? ${box(a,a+2,a+4,a+6,a+8)}`,a+6,[a+2,a+4,a+8],'Q₃ és la vora dreta de la caixa, no el final del bigoti.',`Q₃ = ${a+6}.`);}],
      ['bigoti-inferior',3,()=>{const a=r(3,9);return num(`Quin valor indica el bigoti inferior? ${box(a,a+2,a+4,a+6,a+8)}`,a,[a+2,a+4,a+8],'Llegeix l’extrem esquerre del bigoti, fora de la caixa.',`És ${a}.`);}]
    ]),
    task('rang-interquartilic',2,'riq',[
      ['calcular-riq',4,()=>{const a=r(3,9),d=r(4,8);return num(`Q₁ val ${a} i Q₃ val ${a+d}. Quin és el RIQ?`,d,[a,a+d,2*a+d],'RIQ és Q₃ menys Q₁.',`${a+d}−${a}=${d}.`);}],
      ['recuperar-q3',4,()=>{const a=r(3,9),d=r(4,8);return num(`El rang interquartílic és ${d} i Q₁ val ${a}. Quant val Q₃?`,a+d,[a-d,d,a],'Desfés la resta sumant Q₁ al RIQ.',`Q₃ = ${a}+${d}=${a+d}.`);}],
      ['distingir-rang',4,()=>{const a=r(3,9);return num(`El resum és mínim ${a}, Q₁ ${a+2}, mediana ${a+4}, Q₃ ${a+6} i màxim ${a+9}. Quin és el rang interquartílic?`,4,[9,7,a+6],'No restis màxim i mínim: el RIQ es calcula amb els extrems de la caixa.',`Q₃−Q₁ = ${a+6}−${a+2}=4.`);}]
    ]),
    task('validar-resum-cinc-nombres',2,'cinc-nombres',[
      ['ordre-invàlid',5,()=>letter('Quina llista no pot ser (mínim, Q₁, mediana, Q₃, màxim)? A: (1; 3; 5; 7; 9); B: (2; 4; 4; 7; 10); C: (1; 5; 3; 7; 9); D: (2; 2; 4; 6; 8).','C','Les cinc posicions han d’anar de menor a major.', 'C té Q₁=5 però mediana=3, un ordre impossible.')],
      ['repeticions-admissibles',5,()=>letter('Pot Q₁ coincidir amb la mediana? A: sí, si hi ha prou valors repetits; B: no, mai; C: només si la mitjana és zero; D: només quan la mostra té dues dades.','A','Els quartils són posicions que poden tenir el mateix valor.', 'Els valors repetits poden fer coincidir punts de posició.')],
      ['posicio-relativa',5,()=>letter('Un cas es troba entre Q₁ i Q₃. En quina part se situa? A: fora de la distribució; B: a l’interval central delimitat pels quartils; C: sempre per sota del mínim; D: necessàriament a la mediana.','B','Q₁ i Q₃ són les fronteres de la meitat central.', 'No cal que el valor coincideixi amb Q₂.')]
    ]),
    task('comparar-caixes',2,'caixa',[
      ['metade-central-mes-estreta',6,()=>letter('La caixa d’A va de 10 a 14 i la de B de 9 a 16. Quina meitat central està menys dispersa? A: A; B: B; C: empat; D: no es pot decidir amb aquests valors.','A','Compara Q₃ − Q₁, no la posició del màxim.', 'A té RIQ 4 i B té RIQ 7.')],
      ['rang-gran-no-implica-riq-gran',6,()=>letter('A té rang 40 i RIQ 5; B té rang 30 i RIQ 10. Quin grup té més dispersió a la meitat central? A: A; B: B; C: empat; D: impossibilitat.','B','Centra la comparació en el RIQ, tal com demana la pregunta.', '10 supera 5, tot i que A té un rang total més gran.')],
      ['validar-conclusio-amb-extrems',6,()=>letter('B té mediana més alta que A. Quina conclusió no se’n dedueix? A: la mediana de B supera la d’A; B: tots els valors de B superen tots els d’A; C: es poden comparar posicions centrals; D: les medianes són diferents.','B','Una mediana no descriu tots els valors ni els extrems.', 'Les distribucions encara poden solapar-se.')]
    ])
  ];
  root.MIEstocasticMasteryQuartils3r3ESO=bank(tasks);
})(window);

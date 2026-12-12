/* Completa els exàmens de 2n ESO sense modificar les ofertes prèvies. */
(function(root){
  'use strict';
  const catalog=root.MI_EXAM_CATALOG;
  catalog.individuals.push(
    {"id":"tales","name":"Tales, escales i mesures indirectes","course":"2eso","sense":"espacial","page":"2eso/sentit-espacial.html","level":0},
    {"id":"modelitzacio","name":"Modelització i connexions geomètriques","course":"2eso","sense":"espacial","page":"2eso/sentit-espacial.html","level":0},
    {"id":"dades","name":"Dades, població i variables","course":"2eso","sense":"estocastic","page":"2eso/sentit-estocastic.html","level":0},
    {"id":"frequencias","name":"Taules de freqüències","course":"2eso","sense":"estocastic","page":"2eso/sentit-estocastic.html","level":0},
    {"id":"grafics","name":"Gràfics estadístics","course":"2eso","sense":"estocastic","page":"2eso/sentit-estocastic.html","level":0},
    {"id":"centralitzacio","name":"Centralització i dispersió","course":"2eso","sense":"estocastic","page":"2eso/sentit-estocastic.html","level":0},
    {"id":"investigacions","name":"Investigacions estadístiques","course":"2eso","sense":"estocastic","page":"2eso/sentit-estocastic.html","level":0},
    {"id":"probabilitat","name":"Probabilitat teòrica i experimental","course":"2eso","sense":"estocastic","page":"2eso/sentit-estocastic.html","level":0},
    {"id":"experiments","name":"Experiments compostos","course":"2eso","sense":"estocastic","page":"2eso/sentit-estocastic.html","level":0}
  );
  catalog.packages.push(
    {"code":"2C01","name":"Racionals: representació i càlcul","topics":[{"id":"racionals","name":"Nombres racionals"},{"id":"fraccionsSentit","name":"Fraccions amb sentit"},{"id":"operacionsRacionals","name":"Operacions amb racionals"}],"course":"2eso","sense":"numeric","page":"2eso/sentit-numeric.html","level":0},
    {"code":"2C02","name":"Potències, aproximació i precisió","topics":[{"id":"potencies","name":"Potències"},{"id":"aproximacions","name":"Aproximacions i errors"}],"course":"2eso","sense":"numeric","page":"2eso/sentit-numeric.html","level":0},
    {"code":"2C03","name":"Proporcions i percentatges","topics":[{"id":"proporcionalitat","name":"Proporcionalitat directa"},{"id":"percentatges","name":"Percentatges"}],"course":"2eso","sense":"numeric","page":"2eso/sentit-numeric.html","level":0},
    {"code":"2C04","name":"Fraccions i recomptes en context","topics":[{"id":"fraccionsSentit","name":"Fraccions amb sentit"},{"id":"recomptes","name":"Recomptes sistemàtics"}],"course":"2eso","sense":"numeric","page":"2eso/sentit-numeric.html","level":0},
    {"code":"2C05","name":"Unitats, precisió i error","topics":[{"id":"unitats","name":"Unitats i conversions"},{"id":"estimacio","name":"Estimació, precisió i error"}],"course":"2eso","sense":"mesura","page":"2eso/sentit-mesura.html","level":0},
    {"code":"2C06","name":"Escales, Pitàgores i mesures indirectes","topics":[{"id":"escales","name":"Escales i mesures indirectes"},{"id":"pitagores","name":"Teorema de Pitàgores"}],"course":"2eso","sense":"mesura","page":"2eso/sentit-mesura.html","level":0},
    {"code":"2C07","name":"Àrees, volums i problemes de mesura","topics":[{"id":"perimetres","name":"Perímetres i àrees"},{"id":"superficies","name":"Superfícies i volums"},{"id":"problemes","name":"Problemes de mesura"}],"course":"2eso","sense":"mesura","page":"2eso/sentit-mesura.html","level":0},
    {"code":"2C08","name":"Semblança, Tales i Pitàgores","topics":[{"id":"semblanca","name":"Semblança i congruència"},{"id":"tales","name":"Tales, escales i mesures indirectes"},{"id":"pitagores","name":"Teorema de Pitàgores"}],"course":"2eso","sense":"espacial","page":"2eso/sentit-espacial.html","level":0},
    {"code":"2C09","name":"Cossos geomètrics i visualització 3D","topics":[{"id":"cossos","name":"Poliedres i cossos rodons"},{"id":"visual3d","name":"Desenvolupaments i visualització 3D"}],"course":"2eso","sense":"espacial","page":"2eso/sentit-espacial.html","level":0},
    {"code":"2C10","name":"Coordenades i modelització geomètrica","topics":[{"id":"coordenades","name":"Coordenades cartesianes"},{"id":"modelitzacio","name":"Modelització i connexions geomètriques"}],"course":"2eso","sense":"espacial","page":"2eso/sentit-espacial.html","level":0},
    {"code":"2C11","name":"Patrons, expressions i algorismes","topics":[{"id":"patrons","name":"Patrons i terme general"},{"id":"expressions","name":"Expressions algebraiques"},{"id":"computacional","name":"Pensament computacional"}],"course":"2eso","sense":"algebraic","page":"2eso/sentit-algebraic.html","level":0},
    {"code":"2C12","name":"Equacions i problemes","topics":[{"id":"equacions","name":"Equacions de primer grau"},{"id":"problemes","name":"Problemes amb equacions"}],"course":"2eso","sense":"algebraic","page":"2eso/sentit-algebraic.html","level":0},
    {"code":"2C13","name":"Relacions i funcions lineals i afins","topics":[{"id":"relacions","name":"Relacions i funcions"},{"id":"funcionslineals","name":"Funcions lineals i afins"}],"course":"2eso","sense":"algebraic","page":"2eso/sentit-algebraic.html","level":0},
    {"code":"2C14","name":"De la recollida de dades a la investigació","topics":[{"id":"dades","name":"Dades, població i variables"},{"id":"investigacions","name":"Investigacions estadístiques"}],"course":"2eso","sense":"estocastic","page":"2eso/sentit-estocastic.html","level":0},
    {"code":"2C15","name":"Taules, gràfics i resums estadístics","topics":[{"id":"frequencias","name":"Taules de freqüències"},{"id":"grafics","name":"Gràfics estadístics"},{"id":"centralitzacio","name":"Centralització i dispersió"}],"course":"2eso","sense":"estocastic","page":"2eso/sentit-estocastic.html","level":0},
    {"code":"2C16","name":"Probabilitat i experiments compostos","topics":[{"id":"probabilitat","name":"Probabilitat teòrica i experimental"},{"id":"experiments","name":"Experiments compostos"}],"course":"2eso","sense":"estocastic","page":"2eso/sentit-estocastic.html","level":0}
  );
})(window);

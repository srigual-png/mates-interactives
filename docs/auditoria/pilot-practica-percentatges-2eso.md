# Pilot de pràctica per cobertura: Percentatges de 2n ESO

Es mantenen les 8 famílies i els nivells del registre validat. S'agrupen els 18 tipus
del generador en 12 tasques: 5 N1 i 7 N2. El total es calcula a partir de
l'inventari, no és un objectiu fix. No s'afegeix N3, ni es canvien els exàmens.

| Nivell | Tasca | Tipus del generador |
| --- | --- | --- |
| N1 | Interpretar un percentatge com «de cada cent» | 1 |
| N1 | Convertir un percentatge a fracció i decimal | 2 |
| N1 | Calcular una part percentual | 3, 8, 16, 17 |
| N1 | Calcular quin percentatge representa una part | 4 |
| N1 | Trobar el valor final després d'un canvi | 6, 7 |
| N2 | Reconstruir el total a partir d'una part | 5 |
| N2 | Recuperar el valor anterior a un canvi percentual | 9, 10 |
| N2 | Trobar la taxa de canvi entre dos valors | 11, 12 |
| N2 | Compondre dos descomptes per trobar l'equivalent | 13 |
| N2 | Decidir si una baixada i una pujada iguals es compensen | 14 |
| N2 | Comparar un descompte absolut amb un de percentual | 15 |
| N2 | Calcular una part percentual d'un subconjunt | 18 |

Augmentar/disminuir dins la mateixa operació, canviar els números, o demanar el
descompte en euros en lloc d'una part abstracta no afegeix cobertura. Les quatre
tasques que només oferien opcions tenen una versió escrita **només durant el
pilot**; la cobertura és la mateixa en ambdós formats.

La barra avança només quan es resol una tasca per primera vegada. Si es falla,
la tasca continua pendent i es prioritzen altres tasques encara no provades del
mateix nivell, alternant famílies quan hi ha marge. Quan torna a sortir una tasca
fallada, es genera una variant. Si és l'única tasca pendent del nivell, canvia
la variant fins que s'encerta. Només s'obre N2 quan totes les tasques N1 s'han
resolt. El resum final surt després de resoldre-les totes; el resum manual
permet sortir o continuar sense marcar el tema com a completat.

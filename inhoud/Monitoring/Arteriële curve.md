---
titel: Arteriële curve
beschrijving: De arteriële drukcurve lezen – nullen, demping en vullingsindicatoren zoals PPV.
volgorde: 5
aliases: [Arteriële druk, Arteriële drukcurve, PPV, Pulse pressure variation, Invasieve bloeddrukcurve]
tags: [monitoring, hemodynamiek, arterielijn]
doelgroep: [Anesthesiemedewerker, AIOS, IC-verpleegkundige]
status: concept
kernpunten:
  - "Nul de drukopnemer ter hoogte van de flebostatische as (4e intercostaalruimte, midaxillair); 10 cm hoogteverschil geeft ca. 7,5 mmHg meetfout."
  - "Controleer de demping met de fast flush test: 1–2 nagolfjes is goed."
  - "PPV > 12–13% wijst op vullingsresponsiviteit, < 9% maakt het onwaarschijnlijk – maar alleen onder strikte voorwaarden."
  - "De MAP is ook bij een slecht gedempte curve meestal nog betrouwbaar."
bronnen:
  - "Cannesson M, Le Manach Y, Hofer CK, et al. Assessing the diagnostic accuracy of pulse pressure variations for the prediction of fluid responsiveness: a 'gray zone' approach. Anesthesiology. 2011;115:231–241."
  - "Michard F. Changes in arterial pressure during mechanical ventilation. Anesthesiology. 2005;103:419–428."
  - "Deranged Physiology – Normal arterial line waveforms. https://derangedphysiology.com"
---

## De opbouw van de curve

Een arteriële curve laat de druk **van slag tot slag** zien.

1. **Upstroke** – de snelle stijging bij de ejectie van de linker ventrikel (een steile helling past bij een goede contractiliteit).
2. **Systolische piek.**
3. **Dicrotic notch** – het kleine inkepinkje bij het sluiten van de aortaklep.
4. **Diastolische afloop** – de druk zakt langzaam naar de diastolische waarde.

> [!info] Wat de vorm je vertelt
> - **Smalle, spitse curve met een lage dicrotic notch**: vasodilatatie of hypovolemie.
> - **Brede curve met een hoge notch**: vasoconstrictie.
> - **Grote variatie met de beademing**: mogelijk hypovolemie (zie PPV).

## Nullen en de juiste hoogte

1. Plaats de drukopnemer op de hoogte van de **flebostatische as** (rechter atrium): **4e intercostaalruimte, midaxillairlijn**.
2. Draai het kraantje **dicht naar de patiënt** en **open naar de buitenlucht**.
3. Kies **"nul"** op de monitor.
4. Draai het kraantje terug naar de patiënt en zet het dopje terug.
5. Doe een **fast flush test** om de demping te controleren.

> [!warning] Hoogte en meetfout
> Elke **10 cm** hoogteverschil tussen drukopnemer en hart geeft ca. **7,5 mmHg** meetfout. Hangt de drukopnemer te laag, dan meet je een te hoge druk – en andersom. Verandert de patiënt van houding of beweegt de tafel, dan controleer je de hoogte opnieuw.

> [!klinisch] Zittende houding en neurochirurgie
> Bij een (half)zittende houding nullen sommige teams op **oorhoogte** (ongeveer de hoogte van de cirkel van Willis) om de **cerebrale** perfusiedruk te bewaken. Spreek dit af in het team, en vermeld het bij de overdracht.

## De fast flush test

| Na de flush zie je… | Betekenis | Gevolg |
|---|---|---|
| 1–2 nagolfjes, dan een normale curve | **Optimaal gedempt** | Betrouwbaar |
| Veel nagolfjes | **Ondergedempt** (resonantie) | Systolische druk te hoog, diastolische te laag |
| Geen nagolfjes, afgeronde curve | **Overgedempt** – luchtbel, stolsel, knik, te lange of te zachte lijn | Systolische druk te laag, diastolische te hoog |

De **MAP** blijft bij een slecht gedempte curve meestal betrouwbaar.

## Pulse pressure variation (PPV)

Bij overdrukbeademing verandert de **polsdruk** (systolisch − diastolisch) met de ademhaling. Hoe groter die variatie, hoe groter de kans dat het hart op extra vocht reageert (**vullingsresponsiviteit**).

Waarom? Tijdens de inademing duwt de beademing de veneuze terugstroom omlaag (minder preload). Zit het hart op het **steile deel** van de Frank-Starling-curve, dan daalt het slagvolume daardoor flink – grote PPV. Zit het op het **vlakke deel**, dan verandert het slagvolume nauwelijks – kleine PPV. Probeer het zelf:

```animatie
starling
```

**PPV (%) = (PP<sub>max</sub> − PP<sub>min</sub>) ÷ gemiddelde van PP<sub>max</sub> en PP<sub>min</sub> × 100%**

| PPV | Interpretatie |
|---|---|
| **> 12–13%** | Vullingsresponsiviteit waarschijnlijk |
| **9–13%** | Grijze zone – niet doorslaggevend |
| **< 9%** | Vullingsresponsiviteit onwaarschijnlijk |

> [!danger] PPV is alleen bruikbaar als aan álle voorwaarden is voldaan
> - Volledig **gecontroleerde beademing** (geen spontane ademhaling)
> - Teugvolume van ca. **≥ 8 ml/kg** voorspeld lichaamsgewicht
> - **Regelmatig sinusritme**
> - **Gesloten thorax** en geen sterk verhoogde buikdruk
>
> Bij een laag teugvolume, ritmestoornissen of een open thorax is PPV onbetrouwbaar.

Het inbrengen van de lijn lees je bij [[Arterielijn]]. Bekijk de arteriële curve live op de [[Standaardmonitoring|OK-monitor]], bijvoorbeeld bij het scenario *Hypotensie*.

```quiz
Vraag: De drukopnemer van de arterielijn is van de paal gevallen en hangt nu 20 cm onder het hartniveau. Wat gebeurt er met de gemeten druk?
- [ ] Ongeveer 15 mmHg te laag
- [x] Ongeveer 15 mmHg te hoog
- [ ] Er verandert niets, want de lijn is genuld
Uitleg: Een te lage drukopnemer meet de extra hydrostatische druk van de vloeistofkolom: ca. 7,5 mmHg per 10 cm, dus ongeveer 15 mmHg te hoog.

Vraag: Wanneer is PPV NIET betrouwbaar? (meerdere antwoorden goed)
- [x] Bij atriumfibrilleren
- [x] Bij een patiënt die spontaan ademt
- [x] Bij een open thorax
- [ ] Bij gecontroleerde beademing met 8 ml/kg en sinusritme
Uitleg: PPV werkt alleen bij gecontroleerde beademing met voldoende teugvolume, een regelmatig ritme en een gesloten thorax.
```

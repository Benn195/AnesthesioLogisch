---
titel: ECG
beschrijving: Ritme, frequentie en ischemie bewaken op de OK – met afleiding II en V5.
volgorde: 2
aliases: [Elektrocardiogram, ECG-bewaking]
tags: [monitoring, ecg, ritmestoornissen]
doelgroep: [Coassistent, Anesthesiemedewerker, AIOS, Recoveryverpleegkundige]
status: concept
kernpunten:
  - "Standaard op de OK: een 5-afleidingen-ECG en tegelijk kijken naar afleiding II en V5."
  - "Afleiding II is het best voor het ritme (duidelijke P-toppen); V5 vangt de meeste ischemie op."
  - "Een ritmestoornis op de OK heeft bijna altijd een oorzaak: kijk naar diepte van anesthesie, oxygenatie, elektrolyten en chirurgische prikkels."
bronnen:
  - "London MJ, Hollenberg M, Wong MG, et al. Intraoperative myocardial ischemia: localization by continuous 12-lead electrocardiography. Anesthesiology. 1988;69:232–241."
  - "Klein AA, Meek T, Allcock E, et al. Recommendations for standards of monitoring during anaesthesia and recovery 2021. Anaesthesia. 2021;76:1212–1223."
  - "ECGpedia (Nederlandstalig naslagwerk). https://nl.ecgpedia.org"
---

## Elektroden plakken

Op de OK gebruik je meestal een **5-afleidingen-ECG**: vier ledematenelektroden en één borstelektrode. Wissel hieronder tussen 3, 5 en 12 afleidingen, en tik op een elektrode voor de precieze plaats.

```animatie
elektroden
afleidingen: 5
```

| Elektrode | Plaats | Kleur (IEC, Europa) |
|---|---|---|
| R – rechterarm | Onder de rechter clavicula | Rood |
| L – linkerarm | Onder de linker clavicula | Geel |
| F – linkerbeen | Linker onderbuik / onderste rib | Groen |
| N – rechterbeen (neutraal) | Rechter onderbuik / onderste rib | Zwart |
| C – borstelektrode | **V5**: 5e intercostaalruimte, voorste axillairlijn | Wit |

> [!tip] Ezelsbruggetje (Europese kleuren)
> **R**ood **R**echts boven, **G**eel links boven, **G**roen links onder: het "stoplicht" loopt met de klok mee vanaf rechtsboven. Zwart (aarde) rechtsonder.

## Waarom afleiding II én V5?

| Afleiding | Waar kijkt hij naar? | Waarvoor gebruik je hem? |
|---|---|---|
| **II** | Loopt ongeveer parallel aan de elektrische hartas; onderwand van het hart | **Ritme- en geleidingsstoornissen**: P-toppen en QRS-complexen zijn groot en goed zichtbaar |
| **V5** | Voor- en zijwand van de linker ventrikel | **Ischemie**: V5 alleen vangt ongeveer 75% van de ischemische ST-veranderingen op; samen met II ruim 80% |

Bij een 3-afleidingen-ECG mis je V5. Je kunt dan de **CM5-configuratie** gebruiken: de "rechterarm"-elektrode op het manubrium en de "linkerarm"-elektrode op de V5-positie, en afleiding I kiezen.

## Systematisch kijken

Kijk bij elke verandering in een vaste volgorde:

1. **Frequentie** – brady (< 60/min) of tachy (> 100/min)?
2. **Ritme** – regelmatig of onregelmatig?
3. **P-top** – aanwezig en vóór elk QRS-complex?
4. **QRS** – smal (supraventriculair) of breed (ventriculair of geleidingsvertraging)?
5. **ST-segment** – heffing of daling ten opzichte van het begin van de ingreep?

> [!warning] Behandel de patiënt, niet het ECG
> Diathermie, beweging en losse elektroden geven artefacten die op ritmestoornissen lijken. Voel een pols, kijk naar de plethysmografie- en de arteriële curve: is er nog een output?

## Ritmestoornissen die je op de OK vaak ziet

Bekijk elk ritme op een lopende ECG-strook. Zet de **oefenmodus** aan om jezelf te testen: welk ritme zie je?

```animatie
ritmes
```

| Ritme | Herkenning | Veelvoorkomende oorzaken op de OK |
|---|---|---|
| **Sinusbradycardie** | Regelmatig, < 60/min, normale P-toppen | Opioïden (remifentanil), propofol, hoog neuraxiaal blok, vagale reflexen (tractie, insufflatie bij laparoscopie, oculocardiale reflex) |
| **Sinustachycardie** | Regelmatig, > 100/min | Pijn of te oppervlakkige anesthesie, hypovolemie of bloedverlies, koorts, hypoxie/hypercapnie, medicatie (efedrine, atropine) |
| **Ventriculaire extrasystolen (VES/PVC)** | Vroege, brede QRS-complexen zonder voorafgaande P-top | Catecholaminen of lichte anesthesie; denk ook aan hypoxie, hypokaliëmie, een draad of katheter in het hart, ischemie |
| **Atriumfibrilleren** | Onregelmatig, geen duidelijke P-toppen | Ouderen, hartziekten, elektrolytstoornissen, hypothermie, (cardio)thoracale chirurgie |
| **Nodaal (junctioneel) ritme** | Geen of negatieve P-top in II | Vaak bij diepe inhalatie-anesthesie; de bloeddruk kan dalen doordat de *atriumkick* wegvalt |
| **AV-blok, ventriculaire tachycardie** | Minder vaak, maar acuut relevant | Structureel hartlijden, ischemie, ernstige hypotensie, elektrolytstoornissen |

> [!klinisch] De eerste vragen bij elke ritmestoornis
> 1. Heeft de patiënt nog een **output** (pols, plethysmografie, arteriële curve, EtCO₂)?
> 2. Is de **oxygenatie** en **ventilatie** in orde?
> 3. Is de anesthesie **te diep of te oppervlakkig**?
> 4. Doet de chirurg iets (tractie, insufflatie, manipulatie)?
> 5. Hoe staan **kalium, magnesium en de temperatuur**?

Probeer de scenario's *tachycardie*, *bradycardie* en *ventrikelfibrilleren* op de [[Standaardmonitoring|OK-monitor]]. Het QT-interval reken je uit met de rekenhulp [[QTc-interval]].

```quiz
Vraag: Welke afleiding is het meest gevoelig voor myocardischemie tijdens de operatie?
- [ ] Afleiding I
- [ ] Afleiding II
- [ ] aVR
- [x] V5
Uitleg: V5 kijkt naar de voor- en zijwand van de linker ventrikel en vangt ongeveer 75% van de ischemische ST-veranderingen op. Afleiding II is vooral goed voor het ritme.

Vraag: Tijdens een diepe sevofluraananesthesie zie je geen P-toppen meer in afleiding II en daalt de bloeddruk licht. Wat is de meest waarschijnlijke verklaring?
- [ ] Atriumfibrilleren
- [x] Een nodaal (junctioneel) ritme
- [ ] Een losse elektrode
Uitleg: Een nodaal ritme komt vaak voor bij diepe inhalatie-anesthesie. Door het wegvallen van de atriumkick kan de bloeddruk dalen; het ritme is regelmatig (anders dan bij AF).
```

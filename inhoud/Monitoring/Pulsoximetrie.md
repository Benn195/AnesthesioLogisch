---
titel: Pulsoximetrie (SpO₂)
beschrijving: Hoe de saturatiemeter werkt, waar je de sensor plaatst en wat je doet bij een slechte curve.
volgorde: 3
aliases: [SpO2, Saturatie, Saturatiemeter, Pulsoxymetrie]
tags: [monitoring, oxygenatie]
doelgroep: [Coassistent, Anesthesiemedewerker, IC-verpleegkundige, Recoveryverpleegkundige]
status: concept
kernpunten:
  - "Plaats de sensor bij voorkeur op de wijs-, middel- of ringvinger van een goed doorbloede hand, met zender en ontvanger recht tegenover elkaar."
  - "Een getal zonder goede plethysmografiecurve is onbetrouwbaar."
  - "Bij een slechte curve: eerst de patiënt beoordelen, dan doorbloeding, beweging en sensor."
  - "De saturatie loopt 30–60 seconden achter, en zegt niets over de ventilatie."
bronnen:
  - "Jubran A. Pulse oximetry. Crit Care. 2015;19:272."
  - "Klein AA, Meek T, Allcock E, et al. Recommendations for standards of monitoring during anaesthesia and recovery 2021. Anaesthesia. 2021;76:1212–1223."
---

## Hoe werkt het?

Een pulsoximeter schijnt **rood licht** (ca. 660 nm) en **infrarood licht** (ca. 940 nm) door een stuk weefsel. Zuurstofrijk hemoglobine (oxyHb) neemt meer infrarood op, zuurstofarm hemoglobine meer rood licht. De meter kijkt alleen naar het **pulserende** deel van het signaal – het arteriële bloed – en berekent daaruit de saturatie.

De **plethysmografiecurve** (pleth) laat dat pulserende signaal zien. Een mooie, regelmatige curve betekent: het getal is betrouwbaar. De **perfusie-index (PI)** geeft aan hoe sterk het pulserende signaal is.

## Waar plaats je de sensor?

Klik op een plek voor de uitleg.

```animatie
sensorplaats
```

| Plaats | Wanneer | Let op |
|---|---|---|
| **Vinger** (eerste keus) | Standaard | Wijs-, middel- of ringvinger van een goed doorbloede hand. Zender (rode lamp) **recht tegenover** de detector |
| **Oorlel** | Koude handen, vasoconstrictie | Alleen met een speciale oorclipsensor – nooit een vingerclip op het oor |
| **Voorhoofd** | Shock, slechte perifere circulatie | Met een reflectiesensor; reageert sneller op veranderingen dan de vinger |
| **Teen of voet** | Kinderen en neonaten, of als de handen niet bereikbaar zijn | Juiste maat sensor; reageert het traagst |

> [!warning] Niet aan dezelfde arm als de bloeddrukmanchet
> Bij elke NIBD-meting valt het signaal weg. Plak de sensor ook niet te strak: dat geeft veneuze pulsaties en een te lage waarde.

## Stappenplan bij een slechte curve

1. **Kijk eerst naar de patiënt.** Ademhaling, kleur, capnografie, bloeddruk en ritme: sluit echte hypoxemie, hypotensie of een ritmestoornis uit.
2. **Verbeter de doorbloeding.** Warm de hand op (doek, luchtdeken) of kies een andere plek, zoals oorlel of voorhoofd.
3. **Elimineer beweging.** Ondersteun de hand en voorkom trekken aan de kabel.
4. **Controleer de sensor.** Zender en ontvanger recht tegenover elkaar, kabel goed aangesloten; probeer een andere vinger.
5. **Neem storingen weg.** Verwijder donkere nagellak of kunstnagels (of plaats de sensor zijdelings), en scherm fel licht af.
6. **Twijfel je nog bij een zieke patiënt?** Bepaal een arterieel [[Bloedgas interpreteren|bloedgas]].

## Valkuilen

| Valkuil | Gevolg |
|---|---|
| **Vertraging** | Een vingersensor loopt 30–60 seconden achter op de werkelijkheid; bij vasoconstrictie nog meer |
| **Koolmonoxidevergiftiging** | Te **hoge** saturatie: COHb wordt gezien als oxyHb |
| **Methemoglobinemie** | Saturatie blijft rond de 85% hangen, ongeacht de werkelijke waarde |
| **Methyleenblauw, indocyaninegroen** | Kortdurend een (vals) lage saturatie |
| **Donkere huidskleur** | Pulsoximeters kunnen de saturatie licht **overschatten**, vooral bij lage waarden – wees alert |
| **Hoge FiO₂** | Een SpO₂ van 100% zegt niets over de ventilatie: een patiënt kan hypercapnisch worden terwijl de saturatie goed blijft |

> [!info] Waarom 90% een kantelpunt is
> Onder ca. 90% zit je op het steile deel van de [[Zuurstoftransport|zuurstofdissociatiecurve]]: een kleine daling van de PaO₂ geeft dan een grote daling van de saturatie.

## Probeer het zelf

Kies het scenario **Hypoxie** en zet het geluid aan: de toon van de piep zakt mee met de saturatie.

```animatie
monitor
scenario: hypoxie
```

```quiz
Vraag: De saturatie is 88%, maar de plethysmografiecurve is plat en onregelmatig. Wat doe je eerst?
- [ ] De sensor op een andere vinger plakken
- [x] De patiënt beoordelen: ademhaling, kleur, capnografie en circulatie
- [ ] De alarmgrens verlagen
Uitleg: Eerst de patiënt, dan de techniek. Een slechte curve kan door de sensor komen, maar ook door een echte daling van de circulatie.

Vraag: Bij welke situatie geeft de pulsoximeter een te HOGE saturatie?
- [x] Koolmonoxidevergiftiging
- [ ] Anemie
- [ ] Methyleenblauw
Uitleg: Koolmonoxidehemoglobine absorbeert licht ongeveer zoals oxyhemoglobine en wordt dus als "verzadigd" geteld.
```

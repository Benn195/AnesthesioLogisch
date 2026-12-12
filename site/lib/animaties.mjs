// Overzicht van alle interactieve animaties die in een notitie gebruikt kunnen worden:
//
// ```animatie
// monitor
// ```
//
// Extra instellingen kunnen eronder als "sleutel: waarde" (zie `opties`).
export const ANIMATIES = [
  {
    naam: 'monitor',
    alias: ['ok-monitor', 'patientmonitor', 'patiëntmonitor'],
    element: 'al-monitor',
    titel: 'OK-monitor',
    icoon: '📈',
    beschrijving: 'Live patiëntmonitor met ECG, saturatie, arteriële druk en capnografie. Kies scenario’s zoals hypoxie, bronchospasme of ventrikelfibrilleren.',
    opties: { scenario: 'normaal | tachycardie | bradycardie | hypoxie | hypotensie | bronchospasme | oesofageaal | mh | vf' },
  },
  {
    naam: 'hart',
    alias: ['bloedsomloop', 'circulatie', 'heart'],
    element: 'al-hart',
    titel: 'Bloedstroom door het hart',
    icoon: '🫀',
    beschrijving: 'Volg een rode bloedcel door de kleine en grote circulatie, met kleppen die openen en sluiten in systole en diastole.',
    opties: {},
  },
  {
    naam: 'inductie',
    alias: ['inleiding', 'in-slaap-brengen', 'narcose'],
    element: 'al-inductie',
    titel: 'Inductie van anesthesie',
    icoon: '😴',
    beschrijving: 'Stap voor stap van preoxygenatie tot intubatie, met het effect van elk middel op bewustzijn, bloeddruk en TOF.',
    opties: {},
  },
  {
    naam: 'capnografie',
    alias: ['capnogram', 'co2'],
    element: 'al-capnogram',
    titel: 'Capnografie-patronen',
    icoon: '🌬️',
    beschrijving: 'De fasen van het capnogram en afwijkende patronen herkennen: obstructie, rebreathing, curare-cleft en meer.',
    opties: { patroon: 'normaal | obstructie | rebreathing | curare | oesofageaal | hyperventilatie | hypoventilatie | lageoutput' },
  },
  {
    naam: 'zuurstofcurve',
    alias: ['o2-curve', 'dissociatiecurve', 'odc', 'zuurstofdissociatiecurve'],
    element: 'al-o2curve',
    titel: 'Zuurstofdissociatiecurve',
    icoon: '🩸',
    beschrijving: 'Verschuif de curve met pH en temperatuur en zie wat er met de saturatie bij een gegeven PaO₂ gebeurt.',
    opties: {},
  },
  {
    naam: 'ritmes',
    alias: ['ecg-ritmes', 'ritmestoornissen', 'ritme'],
    element: 'al-ritmes',
    titel: 'ECG-ritmes herkennen',
    icoon: '💓',
    beschrijving: 'Een lopende ritmestrook op ECG-papier: elf ritmes van sinusritme tot asystolie, met een oefenmodus.',
    opties: { ritme: 'sinus | brady | tachy | af | flutter | ves | nodaal | avblok | vt | vf | asystolie' },
  },
  {
    naam: 'elektroden',
    alias: ['ecg-elektroden', 'elektrodeplaatsing', 'afleidingen'],
    element: 'al-elektroden',
    titel: 'ECG-elektroden plakken',
    icoon: '🩹',
    beschrijving: 'Waar plak je de elektroden bij 3, 5 en 12 afleidingen? Met Europese en Amerikaanse kleuren.',
    opties: { afleidingen: '3 | 5 | 12' },
  },
  {
    naam: 'starling',
    alias: ['ppv', 'frank-starling', 'vullingsrespons'],
    element: 'al-starling',
    titel: 'Frank-Starling en PPV',
    icoon: '📉',
    beschrijving: 'Verschuif de vulling over de Frank-Starling-curve en zie waarom de PPV groot is op het steile deel.',
    opties: {},
  },
  {
    naam: 'sensorplaats',
    alias: ['saturatiesensor', 'spo2-sensor', 'pulsoximeter'],
    element: 'al-sensorplaats',
    titel: 'Plaats van de saturatiesensor',
    icoon: '☝️',
    beschrijving: 'Vinger, oorlel, voorhoofd of voet: wanneer kies je welke plek, en waar let je op?',
    opties: {},
  },
];

// Rekenhulpen (calculators) die in een notitie gebruikt kunnen worden:
//
// ```rekenhulp
// bmi
// ```
export const REKENHULPEN = [
  { naam: 'dosering', alias: ['dosis', 'medicatie'], titel: 'Dosering per kg' },
  { naam: 'gewicht', alias: ['ibw', 'abw', 'lbw', 'lichaamsgewicht'], titel: 'Lichaamsgewicht (IBW, ABW, LBW)' },
  { naam: 'teugvolume', alias: ['tv', 'beademing'], titel: 'Teugvolume' },
  { naam: 'qtc', alias: ['qt'], titel: 'QTc-interval' },
  { naam: 'map', alias: ['bloeddruk'], titel: 'Gemiddelde arteriële druk (MAP)' },
  { naam: 'bmi', alias: [], titel: 'Body Mass Index (BMI)' },
  { naam: 'stopbang', alias: ['stop-bang', 'osas'], titel: 'STOP-BANG' },
  { naam: 'apfel', alias: ['ponv'], titel: 'Apfel-score (PONV)' },
  { naam: 'chadsvasc', alias: ['cha2ds2-vasc', 'chads-vasc', 'cha2ds2vasc'], titel: 'CHA₂DS₂-VASc' },
];

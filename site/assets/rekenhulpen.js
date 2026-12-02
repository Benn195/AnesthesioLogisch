// AnesthesioLogisch – rekenhulpen (Web Component <al-rekenhulp type="...">).
// Gebruik in een notitie:
//   ```rekenhulp
//   bmi
//   ```
// Patiëntgegevens (geslacht, lengte, gewicht) worden gedeeld tussen alle rekenhulpen,
// zodat je ze maar één keer hoeft in te vullen.
(() => {
  'use strict';

  // ---------------------------------------------------------------------------
  // Gedeelde patiëntgegevens
  // ---------------------------------------------------------------------------
  const OPSLAG = 'al-patient';
  let patient = { geslacht: 'man', lengte: '', gewicht: '' };
  try {
    patient = { ...patient, ...JSON.parse(sessionStorage.getItem(OPSLAG) || '{}') };
  } catch (e) {}
  function zetPatient(delta, bron) {
    patient = { ...patient, ...delta };
    try {
      sessionStorage.setItem(OPSLAG, JSON.stringify(patient));
    } catch (e) {}
    document.dispatchEvent(new CustomEvent('al-patient', { detail: { bron } }));
  }

  const num = (v) => {
    const n = parseFloat(String(v).replace(',', '.'));
    return Number.isFinite(n) ? n : NaN;
  };
  const fmt = (v, d = 0) => (Number.isFinite(v) ? v.toLocaleString('nl-NL', { minimumFractionDigits: d, maximumFractionDigits: d }) : '–');
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

  // ---------------------------------------------------------------------------
  // Formules
  // ---------------------------------------------------------------------------
  /** Ideaal lichaamsgewicht (Devine) = voorspeld lichaamsgewicht (PBW, ARDSNet) */
  const ibw = (g, cm) => (g === 'vrouw' ? 45.5 : 50) + 0.91 * (cm - 152.4);
  const bmi = (kg, cm) => kg / (cm / 100) ** 2;
  /** Aangepast lichaamsgewicht (adjusted body weight) */
  const abw = (g, cm, kg) => {
    const i = ibw(g, cm);
    return kg > i ? i + 0.4 * (kg - i) : kg;
  };
  /** Vetvrije massa (Janmahasatian 2005) */
  const lbw = (g, cm, kg) => {
    const b = bmi(kg, cm);
    return g === 'vrouw' ? (9270 * kg) / (8780 + 244 * b) : (9270 * kg) / (6680 + 216 * b);
  };
  const gewichten = (g, cm, kg) => ({ TBW: kg, IBW: Math.min(ibw(g, cm), kg), ABW: abw(g, cm, kg), LBW: lbw(g, cm, kg) });

  const GEWICHT_NAAM = {
    TBW: 'Totaal lichaamsgewicht (TBW)',
    IBW: 'Ideaal lichaamsgewicht (IBW)',
    ABW: 'Aangepast lichaamsgewicht (ABW)',
    LBW: 'Vetvrije massa (LBW)',
  };

  // ---------------------------------------------------------------------------
  // Middelen voor de doseringscalculator (indicatief, gezonde volwassene)
  // basis = aanbevolen doseringsgewicht bij obesitas (o.a. Ingrande & Lemmens, 2010)
  // ---------------------------------------------------------------------------
  const MIDDELEN = [
    { groep: 'Inductie en sedatie', id: 'propofol', naam: 'Propofol – inductie', min: 1.5, max: 2.5, e: 'mg', basis: 'LBW', conc: 10, pagina: 'Propofol', noot: 'Ouderen en ASA III–IV: lager en langzamer (0,5–1,5 mg/kg). Titreer op effect.' },
    { groep: 'Inductie en sedatie', id: 'etomidaat', naam: 'Etomidaat – inductie', min: 0.2, max: 0.3, e: 'mg', basis: 'LBW', conc: 2, pagina: 'Etomidaat' },
    { groep: 'Inductie en sedatie', id: 'esketamine-ind', naam: 'Esketamine – inductie', min: 0.5, max: 1, e: 'mg', basis: 'IBW', conc: 25, pagina: 'Esketamine', noot: 'Esketamine (S-ketamine). Racemisch ketamine: ongeveer de dubbele dosis.' },
    { groep: 'Inductie en sedatie', id: 'esketamine-an', naam: 'Esketamine – analgesie', min: 0.1, max: 0.25, e: 'mg', basis: 'IBW', conc: 5, pagina: 'Esketamine' },
    { groep: 'Inductie en sedatie', id: 'midazolam', naam: 'Midazolam – sedatie', min: 0.02, max: 0.05, e: 'mg', basis: 'IBW', conc: 1, pagina: 'Midazolam', noot: 'Geef kleine bolussen (0,5–1 mg) en titreer; ouderen veel lager.' },
    { groep: 'Opioïden', id: 'fentanyl', naam: 'Fentanyl – inductie', min: 1, max: 3, e: 'µg', basis: 'LBW', conc: 50, pagina: 'Fentanyl' },
    { groep: 'Opioïden', id: 'sufentanil', naam: 'Sufentanil – inductie', min: 0.1, max: 0.3, e: 'µg', basis: 'LBW', conc: 5, pagina: 'Sufentanil', noot: 'Sufentanil bestaat in 5 µg/ml én 50 µg/ml – controleer de ampul!' },
    { groep: 'Spierrelaxantia', id: 'roc', naam: 'Rocuronium – intubatie', min: 0.6, max: 0.6, e: 'mg', basis: 'IBW', conc: 10, pagina: 'Rocuronium' },
    { groep: 'Spierrelaxantia', id: 'roc-rsi', naam: 'Rocuronium – RSI', min: 1.0, max: 1.2, e: 'mg', basis: 'IBW', conc: 10, pagina: 'Rocuronium' },
    { groep: 'Spierrelaxantia', id: 'sux', naam: 'Succinylcholine – RSI', min: 1, max: 1.5, e: 'mg', basis: 'TBW', conc: 50, pagina: 'Succinylcholine' },
    { groep: 'Spierrelaxantia', id: 'cis', naam: 'Cisatracurium – intubatie', min: 0.15, max: 0.15, e: 'mg', basis: 'IBW', conc: 2, pagina: 'Cisatracurium' },
    { groep: 'Reversal', id: 'sug2', naam: 'Sugammadex – ondiep blok (TOF ≥ 2)', min: 2, max: 2, e: 'mg', basis: 'TBW', conc: 100, pagina: 'Sugammadex' },
    { groep: 'Reversal', id: 'sug4', naam: 'Sugammadex – diep blok (PTC 1–2)', min: 4, max: 4, e: 'mg', basis: 'TBW', conc: 100, pagina: 'Sugammadex' },
    { groep: 'Reversal', id: 'sug16', naam: 'Sugammadex – direct opheffen', min: 16, max: 16, e: 'mg', basis: 'TBW', conc: 100, pagina: 'Sugammadex' },
    { groep: 'Reversal', id: 'neo', naam: 'Neostigmine', min: 0.02, max: 0.05, e: 'mg', basis: 'IBW', conc: 0.5, plafond: 5, pagina: 'Neostigmine', noot: 'Altijd samen met glycopyrronium of atropine. Maximaal 5 mg.' },
    { groep: 'Lokaal anesthetica (maximale dosis)', id: 'lido', naam: 'Lidocaïne zonder adrenaline – max.', max: 3, e: 'mg', basis: 'LBW', conc: 10, isMax: true, pagina: 'Regionale anesthesie', noot: 'Doses van verschillende lokaal anesthetica tellen bij elkaar op.' },
    { groep: 'Lokaal anesthetica (maximale dosis)', id: 'lido-adr', naam: 'Lidocaïne met adrenaline – max.', max: 7, e: 'mg', basis: 'LBW', conc: 10, isMax: true, pagina: 'Regionale anesthesie' },
    { groep: 'Lokaal anesthetica (maximale dosis)', id: 'ropi', naam: 'Ropivacaïne – max.', max: 3, e: 'mg', basis: 'LBW', conc: 5, isMax: true, pagina: 'Regionale anesthesie', noot: 'Ropivacaïne bestaat in o.a. 2, 5 en 7,5 mg/ml – pas de concentratie aan.' },
    { groep: 'Lokaal anesthetica (maximale dosis)', id: 'bupi', naam: '(Levo)bupivacaïne – max.', max: 2, e: 'mg', basis: 'LBW', conc: 5, isMax: true, pagina: 'Regionale anesthesie' },
    { groep: 'Noodmedicatie', id: 'lipid', naam: 'Lipidenemulsie 20% – bolus bij LAST', min: 1.5, max: 1.5, e: 'ml', basis: 'LBW', pagina: 'Regionale anesthesie', noot: 'Daarna infuus 15 ml/kg/u; maximaal cumulatief 12 ml/kg.' },
    { groep: 'Noodmedicatie', id: 'dantroleen', naam: 'Dantroleen – maligne hyperthermie', min: 2.5, max: 2.5, e: 'mg', basis: 'TBW', flacon: 20, pagina: 'Sevofluraan', noot: 'Herhalen op geleide van effect. Het aantal flacons geldt voor flacons van 20 mg; andere preparaten bestaan ook.' },
    { groep: 'Analgetica', id: 'paracetamol', naam: 'Paracetamol i.v.', min: 15, max: 15, e: 'mg', basis: 'TBW', conc: 10, plafond: 1000, noot: 'Maximaal 1000 mg per keer en 4 g per dag (lager bij ondergewicht, leverziekte, ondervoeding).' },
  ];

  // ---------------------------------------------------------------------------
  // HTML-bouwstenen
  // ---------------------------------------------------------------------------
  const veld = (key, label, eenheid, extra = '') =>
    `<label class="rh-veld"><span>${label}</span><span class="rh-eenheid"><input type="text" inputmode="decimal" data-k="${key}" ${extra} autocomplete="off"><em>${eenheid}</em></span></label>`;
  const keuze = (key, label, opties) =>
    `<div class="rh-veld"><span>${label}</span><div class="rh-keuze" data-keuze="${key}">${opties
      .map(([v, t]) => `<button type="button" data-v="${v}">${t}</button>`)
      .join('')}</div></div>`;
  const resultaat = (label, waarde, sub = '', hoofd = false) =>
    `<div class="rh-resultaat${hoofd ? ' rh-hoofd' : ''}"><span>${label}</span><b>${waarde}</b>${sub ? `<small>${sub}</small>` : ''}</div>`;
  const uitleg = (tekst, kleur = '') => `<div class="rh-uitleg ${kleur}">${tekst}</div>`;
  const vink = (key, letter, tekst, punten) =>
    `<label class="rh-vink"><input type="checkbox" data-v="${key}"><span>${letter ? `<b>${letter}</b> ` : ''}${tekst}</span>${punten != null ? `<small>+${punten}</small>` : ''}</label>`;
  const leeg = (tekst) => `<p class="rh-leeg">${tekst}</p>`;
  const patientVelden = (metGewicht = true) =>
    keuze('geslacht', 'Geslacht', [['man', 'Man'], ['vrouw', 'Vrouw']]) +
    veld('lengte', 'Lengte', 'cm', 'data-patient') +
    (metGewicht ? veld('gewicht', 'Gewicht', 'kg', 'data-patient') : '');

  // ---------------------------------------------------------------------------
  // Definities per rekenhulp: { titel, invoer(), bereken(waarden) → html }
  // ---------------------------------------------------------------------------
  const DEFS = {
    bmi: {
      titel: 'Body Mass Index (BMI)',
      invoer: () => veld('lengte', 'Lengte', 'cm', 'data-patient') + veld('gewicht', 'Gewicht', 'kg', 'data-patient'),
      bereken: ({ lengte, gewicht }) => {
        if (!(lengte > 0 && gewicht > 0)) return leeg('Vul lengte en gewicht in.');
        const b = bmi(gewicht, lengte);
        const [cat, kleur] =
          b < 18.5 ? ['Ondergewicht', 'oranje'] : b < 25 ? ['Normaal gewicht', 'groen'] : b < 30 ? ['Overgewicht', 'oranje'] : b < 35 ? ['Obesitas klasse I', 'oranje'] : b < 40 ? ['Obesitas klasse II', 'rood'] : ['Obesitas klasse III (morbide obesitas)', 'rood'];
        return (
          resultaat('BMI', `${fmt(b, 1)} kg/m²`, cat, true) +
          (b >= 30 ? uitleg('Bij obesitas: denk aan moeilijke maskerventilatie, snellere desaturatie (kleinere FRC), OSAS (doe een STOP-BANG) en dosering op het juiste gewicht.', kleur) : uitleg('BMI = gewicht (kg) ÷ lengte (m)².', kleur))
        );
      },
    },

    gewicht: {
      titel: 'Lichaamsgewicht: IBW, ABW en LBW',
      invoer: () => patientVelden(),
      bereken: ({ geslacht, lengte, gewicht }) => {
        if (!(lengte > 0)) return leeg('Vul geslacht, lengte en gewicht in.');
        const i = ibw(geslacht, lengte);
        const broca = lengte - (geslacht === 'vrouw' ? 105 : 100);
        let html = resultaat('Ideaal lichaamsgewicht (IBW)', `${fmt(i, 1)} kg`, `Snelle schatting: lengte − ${geslacht === 'vrouw' ? 105 : 100} = ${fmt(broca)} kg`, true);
        if (gewicht > 0) {
          html +=
            resultaat('Aangepast lichaamsgewicht (ABW)', `${fmt(abw(geslacht, lengte, gewicht), 1)} kg`, 'IBW + 0,4 × (TBW − IBW)') +
            resultaat('Vetvrije massa (LBW)', `${fmt(lbw(geslacht, lengte, gewicht), 1)} kg`, 'Janmahasatian-formule') +
            resultaat('BMI', `${fmt(bmi(gewicht, lengte), 1)} kg/m²`);
          if (gewicht < i) html += uitleg('Het werkelijke gewicht is lager dan het ideaal gewicht: gebruik dan het werkelijke gewicht.', 'oranje');
        }
        return html;
      },
    },

    teugvolume: {
      titel: 'Teugvolume op basis van voorspeld lichaamsgewicht',
      invoer: () => patientVelden(false),
      bereken: ({ geslacht, lengte }) => {
        if (!(lengte > 0)) return leeg('Vul geslacht en lengte in. Het teugvolume hangt af van de lengte, niet van het gewicht.');
        const p = ibw(geslacht, lengte);
        return (
          resultaat('Voorspeld lichaamsgewicht (PBW)', `${fmt(p, 1)} kg`) +
          resultaat('Teugvolume 6–8 ml/kg', `${fmt(p * 6)} – ${fmt(p * 8)} ml`, `6 ml/kg = ${fmt(p * 6)} ml · 7 ml/kg = ${fmt(p * 7)} ml · 8 ml/kg = ${fmt(p * 8)} ml`, true) +
          uitleg('Longprotectief beademen: 6–8 ml/kg PBW, PEEP ≥ 5 cmH₂O, plateaudruk < 30 cmH₂O en driving pressure (plateau − PEEP) zo laag mogelijk (< 15 cmH₂O). Pas de ademfrequentie aan op de EtCO₂.', 'groen')
        );
      },
    },

    qtc: {
      titel: 'Gecorrigeerd QT-interval (QTc)',
      invoer: () => keuze('geslacht', 'Geslacht', [['man', 'Man'], ['vrouw', 'Vrouw']]) + veld('qt', 'Gemeten QT-interval', 'ms') + veld('hf', 'Hartfrequentie', '/min'),
      bereken: ({ geslacht, qt, hf }) => {
        if (!(qt > 0 && hf > 0)) return leeg('Vul het QT-interval en de hartfrequentie in.');
        const rr = 60 / hf;
        const baz = qt / Math.sqrt(rr);
        const fri = qt / Math.cbrt(rr);
        const grens = geslacht === 'vrouw' ? 460 : 450;
        const [tekst, kleur] =
          fri >= 500 ? ['Sterk verlengd (≥ 500 ms): hoog risico op torsade de pointes. Vermijd QT-verlengende middelen (o.a. ondansetron, droperidol, haloperidol, sommige antibiotica) en corrigeer kalium en magnesium.', 'rood'] : fri > grens ? [`Verlengd (> ${grens} ms). Wees terughoudend met QT-verlengende middelen en controleer de elektrolyten.`, 'oranje'] : ['Normaal.', 'groen'];
        return (
          resultaat('QTc (Fridericia)', `${fmt(fri)} ms`, 'QT ÷ ∛RR – betrouwbaarder bij een hoge of lage hartfrequentie', true) +
          resultaat('QTc (Bazett)', `${fmt(baz)} ms`, 'QT ÷ √RR – overcorrigeert bij een snelle hartfrequentie') +
          uitleg(tekst, kleur)
        );
      },
    },

    map: {
      titel: 'Gemiddelde arteriële druk (MAP)',
      invoer: () => veld('sys', 'Systolische druk', 'mmHg') + veld('dia', 'Diastolische druk', 'mmHg'),
      bereken: ({ sys, dia }) => {
        if (!(sys > 0 && dia > 0)) return leeg('Vul de systolische en diastolische druk in.');
        if (dia >= sys) return uitleg('De diastolische druk moet lager zijn dan de systolische druk.', 'oranje');
        const m = (sys + 2 * dia) / 3;
        const [tekst, kleur] = m < 65 ? ['MAP < 65 mmHg: risico op onvoldoende orgaanperfusie. Zoek de oorzaak en behandel (zie Vasopressoren).', 'rood'] : m > 110 ? ['Hoge MAP. Te oppervlakkige anesthesie of pijn? Bekende hypertensie?', 'oranje'] : ['Binnen het gebruikelijke streefgebied (≥ 65 mmHg; individueel af te stemmen op de uitgangswaarde).', 'groen'];
        return resultaat('MAP', `${fmt(m)} mmHg`, 'diastolisch + ⅓ × (systolisch − diastolisch)', true) + resultaat('Polsdruk', `${fmt(sys - dia)} mmHg`, 'systolisch − diastolisch') + uitleg(tekst, kleur);
      },
    },

    stopbang: {
      titel: 'STOP-BANG: risico op obstructief slaapapneu (OSAS)',
      invoer: () =>
        [
          ['s', 'S', 'Snurkt luid (hoorbaar door een gesloten deur)'],
          ['t', 'T', 'Overdag vaak moe of slaperig (Tired)'],
          ['o', 'O', 'Ademstops tijdens de slaap waargenomen (Observed)'],
          ['p', 'P', 'Hoge bloeddruk (Pressure), behandeld of niet'],
          ['b', 'B', 'BMI > 35 kg/m²'],
          ['a', 'A', 'Leeftijd (Age) > 50 jaar'],
          ['n', 'N', 'Halsomtrek (Neck) > 40 cm'],
          ['g', 'G', 'Mannelijk geslacht (Gender)'],
        ]
          .map(([k, l, t]) => vink(k, l, t))
          .join(''),
      bereken: (w) => {
        const keys = ['s', 't', 'o', 'p', 'b', 'a', 'n', 'g'];
        const score = keys.filter((k) => w[k]).length;
        const stop = ['s', 't', 'o', 'p'].filter((k) => w[k]).length;
        const hoogExtra = stop >= 2 && (w.g || w.b || w.n);
        const [risico, kleur] = score >= 5 || hoogExtra ? ['Hoog risico op matig–ernstig OSAS', 'rood'] : score >= 3 ? ['Intermediair risico', 'oranje'] : ['Laag risico', 'groen'];
        return (
          resultaat('Score', `${score} / 8`, risico, true) +
          uitleg(
            kleur === 'groen'
              ? '0–2 punten: laag risico.'
              : 'Denk aan: moeilijke maskerventilatie en intubatie, gevoeligheid voor opioïden en sedativa, postoperatieve ademhalingsproblemen. Overweeg regionale technieken, opioïdsparende analgesie, extubatie wakker en halfzittend, en postoperatieve bewaking. Heeft de patiënt al CPAP? Laat die meenemen.',
            kleur,
          )
        );
      },
    },

    apfel: {
      titel: 'Apfel-score: risico op postoperatieve misselijkheid en braken (PONV)',
      invoer: () =>
        [
          ['vrouw', 'Vrouwelijk geslacht'],
          ['nietroker', 'Niet-roker'],
          ['voorgeschiedenis', 'PONV of reisziekte in de voorgeschiedenis'],
          ['opioiden', 'Postoperatief opioïden verwacht'],
        ]
          .map(([k, t]) => vink(k, '', t, 1))
          .join(''),
      bereken: (w) => {
        const score = ['vrouw', 'nietroker', 'voorgeschiedenis', 'opioiden'].filter((k) => w[k]).length;
        const kans = [10, 21, 39, 61, 79][score];
        const kleur = score <= 1 ? 'groen' : score === 2 ? 'oranje' : 'rood';
        return (
          resultaat('Score', `${score} / 4`, `Geschat risico op PONV: ca. ${kans}%`, true) +
          uitleg(
            'Verlaag het basisrisico (bijv. TIVA met propofol in plaats van vluchtige middelen, geen lachgas, opioïdsparende analgesie, voldoende vocht) en geef profylaxe met meer anti-emetica naarmate het risico hoger is – volgens het lokale protocol.',
            kleur,
          )
        );
      },
    },

    chadsvasc: {
      titel: 'CHA₂DS₂-VASc: tromboembolierisico bij atriumfibrilleren',
      invoer: () =>
        [
          ['c', 'C', 'Hartfalen (Congestive heart failure) of verminderde LV-functie', 1],
          ['h', 'H', 'Hypertensie', 1],
          ['a2', 'A₂', 'Leeftijd ≥ 75 jaar', 2],
          ['d', 'D', 'Diabetes mellitus', 1],
          ['s2', 'S₂', 'Eerder CVA, TIA of trombo-embolie (Stroke)', 2],
          ['v', 'V', 'Vaatlijden (myocardinfarct, perifeer vaatlijden, aortaplaque)', 1],
          ['a', 'A', 'Leeftijd 65–74 jaar', 1],
          ['sc', 'Sc', 'Vrouwelijk geslacht (Sex category)', 1],
        ]
          .map(([k, l, t, p]) => vink(k, l, t, p))
          .join(''),
      bereken: (w, el) => {
        // leeftijdscategorieën sluiten elkaar uit
        if (w.a2 && w.a) {
          const andere = el._laatste === 'a2' ? 'a' : 'a2';
          el.querySelector(`[data-v="${andere}"]`).checked = false;
          w[andere] = false;
        }
        const punten = { c: 1, h: 1, a2: 2, d: 1, s2: 2, v: 1, a: 1, sc: 1 };
        const score = Object.keys(punten).reduce((s, k) => s + (w[k] ? punten[k] : 0), 0);
        const zonderGeslacht = score - (w.sc ? 1 : 0);
        const jaarrisico = [0, 1.3, 2.2, 3.2, 4.0, 6.7, 9.8, 9.6, 6.7, 15.2][score];
        const [advies, kleur] = zonderGeslacht >= 2 ? ['Orale antistolling is in principe geïndiceerd.', 'rood'] : zonderGeslacht === 1 ? ['Orale antistolling overwegen.', 'oranje'] : ['Geen antistolling op basis van deze score.', 'groen'];
        return (
          resultaat('Score', `${score} / 9`, `Score zonder geslachtspunt (CHA₂DS₂-VA): ${zonderGeslacht}`, true) +
          resultaat('Geschat jaarlijks risico op CVA', `ca. ${fmt(jaarrisico, 1)}%`, 'zonder antistolling, historische cohortgegevens') +
          uitleg(
            `${advies} <br><small>Recente ESC-richtlijnen (2024) gebruiken de CHA₂DS₂-VA-score zonder geslacht. Peroperatief helpt de score bij de afweging rond het onderbreken van antistolling en eventueel overbruggen – volg het lokale protocol.</small>`,
            kleur,
          )
        );
      },
    },

    dosering: {
      titel: 'Dosering per kg lichaamsgewicht',
      invoer: () => {
        const groepen = [...new Set(MIDDELEN.map((m) => m.groep))];
        return (
          `<label class="rh-veld"><span>Middel</span><select data-k="middel">${groepen
            .map((g) => `<optgroup label="${esc(g)}">${MIDDELEN.filter((m) => m.groep === g).map((m) => `<option value="${m.id}">${esc(m.naam)}</option>`).join('')}</optgroup>`)
            .join('')}</select></label>` +
          patientVelden() +
          keuze('basis', 'Doseren op', [['auto', 'Advies'], ['TBW', 'TBW'], ['IBW', 'IBW'], ['ABW', 'ABW'], ['LBW', 'LBW']]) +
          veld('conc', 'Concentratie (controleer de ampul!)', 'per ml', 'data-conc')
        );
      },
      bereken: (w, el) => {
        const m = MIDDELEN.find((x) => x.id === w.middel) || MIDDELEN[0];
        const concVeld = el.querySelector('[data-conc]');
        const concEenheid = concVeld.parentElement.querySelector('em');
        if (el._vorigMiddel !== m.id) {
          el._vorigMiddel = m.id;
          concVeld.value = m.conc ? String(m.conc).replace('.', ',') : '';
          concVeld.disabled = !m.conc;
          concEenheid.textContent = m.conc ? `${m.e}/ml` : '';
          w.conc = m.conc;
        }
        if (!(w.lengte > 0 && w.gewicht > 0)) return leeg('Vul geslacht, lengte en gewicht in.');
        const gw = gewichten(w.geslacht, w.lengte, w.gewicht);
        const basis = w.basis && w.basis !== 'auto' ? w.basis : m.basis;
        const kg = gw[basis];
        const cap = (v) => (m.plafond ? Math.min(v, m.plafond) : v);
        const lo = cap((m.min ?? m.max) * kg);
        const hi = cap(m.max * kg);
        const d = lo < 10 || hi < 10 ? 1 : 0;
        const bereik = lo === hi ? `${fmt(hi, d)} ${m.e}` : `${fmt(lo, d)} – ${fmt(hi, d)} ${m.e}`;
        const perKg = m.min != null && m.min !== m.max ? `${fmt(m.min, 2)}–${fmt(m.max, 2)}` : fmt(m.max, 2);
        let html = resultaat(m.isMax ? 'Maximale dosis' : 'Dosis', bereik, `${perKg} ${m.e}/kg × ${fmt(kg, 1)} kg (${basis})${m.plafond && hi === m.plafond ? ` · maximaal ${fmt(m.plafond)} ${m.e}` : ''}`, true);
        const conc = num(w.conc);
        if (m.conc && conc > 0) {
          const vlo = lo / conc;
          const vhi = hi / conc;
          const dv = vhi < 10 ? 1 : 0;
          html += resultaat(m.isMax ? 'Maximaal volume' : 'Volume', vlo === vhi ? `${fmt(vhi, dv)} ml` : `${fmt(vlo, dv)} – ${fmt(vhi, dv)} ml`, `bij ${fmt(conc, conc < 1 ? 1 : 0)} ${m.e}/ml`);
        }
        if (m.flacon) html += resultaat('Aantal flacons', `${Math.ceil(hi / m.flacon)}`, `flacons van ${m.flacon} mg`);
        html += uitleg(
          `<b>Waarom ${basis}?</b> ${basis === m.basis ? `Advies voor dit middel bij obesitas: ${GEWICHT_NAAM[m.basis]}.` : `Je hebt zelf ${GEWICHT_NAAM[basis]} gekozen; het advies is ${GEWICHT_NAAM[m.basis]}.`} Bij een BMI onder 30 maakt de keuze weinig uit.${m.noot ? `<br>${esc(m.noot)}` : ''}`,
          m.isMax ? 'oranje' : '',
        );
        return html;
      },
    },
  };

  // ---------------------------------------------------------------------------
  // Component
  // ---------------------------------------------------------------------------
  class AlRekenhulp extends HTMLElement {
    connectedCallback() {
      if (this._klaar) return;
      this._klaar = true;
      const def = DEFS[this.getAttribute('type')];
      if (!def) {
        this.innerHTML = `<p>Onbekende rekenhulp.</p>`;
        return;
      }
      this.def = def;
      this.innerHTML = `
<div class="rh-kaart">
  <div class="rh-kop"><span class="al-label">Rekenhulp</span><h4>${def.titel}</h4><button type="button" class="al-knop" data-wis>Wissen</button></div>
  <div class="rh-body">
    <div class="rh-invoer">${def.invoer()}</div>
    <div class="rh-uitvoer" aria-live="polite"></div>
  </div>
  <p class="rh-voetnoot">Indicatieve berekening voor onderwijs. Controleer altijd zelf, en volg het lokale protocol en de bijsluiter.</p>
</div>`;
      this.uit = this.querySelector('.rh-uitvoer');
      this.vulPatient();

      this.querySelectorAll('input[data-k], select[data-k]').forEach((el) =>
        el.addEventListener('input', () => {
          if (el.hasAttribute('data-patient')) zetPatient({ [el.dataset.k]: el.value }, this);
          this.reken();
        }),
      );
      this.querySelectorAll('[data-keuze]').forEach((groep) =>
        groep.addEventListener('click', (e) => {
          const b = e.target.closest('button');
          if (!b) return;
          this.zetKeuze(groep, b.dataset.v);
          if (groep.dataset.keuze === 'geslacht') zetPatient({ geslacht: b.dataset.v }, this);
          this.reken();
        }),
      );
      this.querySelectorAll('input[type="checkbox"]').forEach((el) =>
        el.addEventListener('change', () => {
          this._laatste = el.dataset.v;
          this.reken();
        }),
      );
      this.querySelector('[data-wis]').addEventListener('click', () => {
        this.querySelectorAll('input[type="text"]').forEach((el) => {
          if (!el.hasAttribute('data-conc')) el.value = '';
        });
        this.querySelectorAll('input[type="checkbox"]').forEach((el) => (el.checked = false));
        if (this.querySelector('[data-patient]')) zetPatient({ lengte: '', gewicht: '' }, this);
        this.reken();
      });
      document.addEventListener('al-patient', (e) => {
        if (e.detail?.bron === this) return;
        this.vulPatient();
        this.reken();
      });
      this.reken();
    }

    zetKeuze(groep, v) {
      groep.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.v === v)));
      groep.dataset.waarde = v;
    }

    vulPatient() {
      this.querySelectorAll('[data-patient]').forEach((el) => {
        if (el.value !== String(patient[el.dataset.k] ?? '')) el.value = patient[el.dataset.k] ?? '';
      });
      const g = this.querySelector('[data-keuze="geslacht"]');
      if (g) this.zetKeuze(g, patient.geslacht || 'man');
      const b = this.querySelector('[data-keuze="basis"]');
      if (b && !b.dataset.waarde) this.zetKeuze(b, 'auto');
    }

    waarden() {
      const w = {};
      this.querySelectorAll('input[type="text"][data-k]').forEach((el) => (w[el.dataset.k] = num(el.value)));
      this.querySelectorAll('select[data-k]').forEach((el) => (w[el.dataset.k] = el.value));
      this.querySelectorAll('[data-keuze]').forEach((el) => (w[el.dataset.keuze] = el.dataset.waarde));
      this.querySelectorAll('input[type="checkbox"]').forEach((el) => (w[el.dataset.v] = el.checked));
      return w;
    }

    reken() {
      try {
        this.uit.innerHTML = this.def.bereken(this.waarden(), this);
      } catch (e) {
        this.uit.innerHTML = leeg('Controleer de ingevulde waarden.');
      }
    }
  }

  if (!customElements.get('al-rekenhulp')) customElements.define('al-rekenhulp', AlRekenhulp);
})();

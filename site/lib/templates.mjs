import { escapeHtml, formatDatum } from './util.mjs';
import { icoon } from './icons.mjs';

// ---------------------------------------------------------------------------
// Algemeen
// ---------------------------------------------------------------------------
export function logo(base) {
  return `<a class="logo" href="${base}" aria-label="AnesthesioLogisch – naar de startpagina">
  <svg class="logo-mark" viewBox="0 0 40 40" aria-hidden="true">
    <rect x="1" y="1" width="38" height="38" rx="11" fill="var(--accent)"/>
    <path d="M6 22h7l3-8 5 15 4-11 2 4h7" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>
  <span class="logo-tekst">Anesthesio<strong>Logisch</strong></span>
</a>`;
}

const STATUS = {
  'in-ontwikkeling': { kort: 'Binnenkort', lang: 'In ontwikkeling', uitleg: 'De inhoud van deze pagina volgt nog.' },
  concept: { kort: 'Concept', lang: 'Concept – nog niet medisch gecontroleerd', uitleg: 'Deze tekst is een eerste versie. Controleer informatie altijd met de bronnen en het lokale protocol.' },
  review: { kort: 'In review', lang: 'Wordt medisch gecontroleerd', uitleg: 'Deze pagina wordt op dit moment nagekeken.' },
  goedgekeurd: { kort: 'Gecontroleerd', lang: 'Medisch gecontroleerd', uitleg: '' },
};

function statusChip(page, lang = true) {
  if (!page.status || page.isHome) return '';
  const s = STATUS[page.status] || STATUS.concept;
  let extra = '';
  if (lang && page.status === 'goedgekeurd') {
    if (page.gecontroleerdDoor) extra += ` door ${escapeHtml(page.gecontroleerdDoor)}`;
    if (page.gecontroleerdOp) extra += ` op ${formatDatum(page.gecontroleerdOp)}`;
  }
  return `<span class="chip status status-${page.status}" title="${escapeHtml(s.uitleg)}"><i class="dot"></i>${lang ? s.lang : s.kort}${extra}</span>`;
}

const isInteractief = (p) => !!(p.env && (p.env.animaties?.size || p.env.rekenhulpen || p.env.casus));

function linkify(s) {
  const esc = escapeHtml(s);
  return esc.replace(/https?:\/\/[^\s<)]+/g, (u) => `<a href="${u}" target="_blank" rel="noopener" class="extern">${u}</a>`);
}

function renderNav(nodes, currentId, depth = 0) {
  return `<ul class="nav-lijst${depth ? ' sub' : ''}">${nodes
    .map((n) => {
      if (n.type === 'map') {
        const open = n.containsCurrent ? ' open' : '';
        const actief = n.page && n.page.id === currentId ? ' aria-current="page"' : '';
        return `<li class="nav-map"><details${open}><summary>${depth === 0 ? `<span class="nav-icoon">${icoon(n.icoon || 'folder', 18)}</span>` : ''}<span class="nav-map-naam">${escapeHtml(n.title)}</span>${icoon('chevronRight', 16, 'nav-pijl')}</summary>
        ${n.url ? `<a class="nav-overzicht" href="${n.url}"${actief}>Overzicht</a>` : ''}
        ${renderNav(n.children, currentId, depth + 1)}</details></li>`;
      }
      const actief = n.page.id === currentId ? ' aria-current="page"' : '';
      const leeg = n.page.status === 'in-ontwikkeling';
      return `<li><a href="${n.page.url}"${actief}${leeg ? ' class="nav-leeg" title="Deze pagina is nog in ontwikkeling"' : ''}>${escapeHtml(n.page.title)}</a></li>`;
    })
    .join('')}</ul>`;
}

function kruimels(breadcrumbs) {
  return `<nav class="kruimels" aria-label="Kruimelpad">${breadcrumbs
    .map((b, i) => (b.url ? `<a href="${b.url}">${i === 0 ? icoon('home', 14) : ''}${escapeHtml(b.title)}</a>` : `<span>${escapeHtml(b.title)}</span>`))
    .join(icoon('chevronRight', 14, 'sep'))}</nav>`;
}

// ---------------------------------------------------------------------------
// Pagina-omlijsting
// ---------------------------------------------------------------------------
export function layout(o) {
  const { site, base, page, body, nav, currentId, toc = [], scripts = {}, description, soort = 'pagina', topLinks = [] } = o;
  const title = page.isHome ? `${site.naam} – ${site.slogan}` : `${page.title} · ${site.naam}`;
  const desc = description || page.description || site.beschrijving;
  const metToc = toc.length > 1;
  return `<!doctype html>
<html lang="nl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escapeHtml(title)}</title>
<meta name="description" content="${escapeHtml(desc)}">
<meta property="og:title" content="${escapeHtml(title)}">
<meta property="og:description" content="${escapeHtml(desc)}">
<meta name="theme-color" content="#0d9488">
<link rel="icon" href="${base}assets/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap">
<link rel="stylesheet" href="${base}assets/style.css?v=${site.versie}">
<script>
  try { const t = localStorage.getItem('al-thema'); if (t) document.documentElement.dataset.theme = t; } catch (e) {}
  window.AL_BASE = ${JSON.stringify(base)};
</script>
<script src="${base}assets/app.js?v=${site.versie}" defer></script>
${scripts.animaties ? `<script src="${base}assets/animaties.js?v=${site.versie}" defer></script>` : ''}
${scripts.rekenhulpen ? `<script src="${base}assets/rekenhulpen.js?v=${site.versie}" defer></script>` : ''}
</head>
<body class="is-${soort}">
<a class="skip" href="#inhoud">Naar de inhoud</a>
${soort === 'pagina' ? '<div class="leesvoortgang" aria-hidden="true"><i></i></div>' : ''}
<header class="topbalk">
  <div class="topbalk-binnen">
    <button class="icoonknop nav-knop" type="button" aria-label="Menu openen" aria-expanded="false" aria-controls="zijbalk">${icoon('menu', 20)}</button>
    ${logo(base)}
    <nav class="top-links" aria-label="Snelkoppelingen">${topLinks
      .map((l) => `<a href="${l.url}"${l.actief ? ' aria-current="page"' : ''}>${icoon(l.icoon, 16)}${escapeHtml(l.titel)}</a>`)
      .join('')}</nav>
    <button class="zoek-knop" type="button" data-zoek-open aria-label="Zoeken">${icoon('search', 16)}<span>Zoeken…</span><kbd>⌘K</kbd></button>
    <button class="icoonknop thema-knop" type="button" aria-label="Licht/donker thema wisselen">${icoon('moon', 18)}</button>
  </div>
</header>
<div class="schil${soort === 'home' ? ' schil-home' : ''}">
  <nav id="zijbalk" class="zijbalk" aria-label="Hoofdnavigatie">
    <a class="nav-home" href="${base}"${page.isHome ? ' aria-current="page"' : ''}>${icoon('home', 18)}<span>Startpagina</span></a>
    <p class="nav-kop">Hoofdstukken</p>
    ${renderNav(nav, currentId)}
    <p class="nav-kop">Meer</p>
    <a class="nav-extra" href="${base}interactief/">${icoon('sparkles', 18)}<span>Interactieve modules</span></a>
    <a class="nav-extra" href="${base}tags/">${icoon('tag', 18)}<span>Alle tags</span></a>
  </nav>
  <div class="nav-scrim" hidden></div>
  <main id="inhoud" class="hoofd${metToc ? ' met-toc' : ''}">
    ${body}
  </main>
  ${
    metToc
      ? `<aside class="toc" aria-label="Op deze pagina"><p class="toc-titel">Op deze pagina</p><ul>${toc
          .map((t) => `<li class="toc-l${t.level}"><a href="#${t.id}">${escapeHtml(t.text)}</a></li>`)
          .join('')}</ul></aside>`
      : ''
  }
</div>
<footer class="voet">
  <div class="voet-binnen">
    <div class="voet-merk">${logo(base)}<p>${escapeHtml(site.beschrijving)}</p></div>
    <div class="voet-kolom"><h3>Hoofdstukken</h3>${nav
      .filter((n) => n.type === 'map')
      .map((n) => `<a href="${n.url}">${escapeHtml(n.title)}</a>`)
      .join('')}</div>
    <div class="voet-kolom"><h3>Leren</h3>${topLinks.map((l) => `<a href="${l.url}">${escapeHtml(l.titel)}</a>`).join('')}<a href="${base}tags/">Alle tags</a></div>
  </div>
  <p class="disclaimer"><strong>Disclaimer:</strong> ${escapeHtml(site.disclaimer)}</p>
</footer>
<div class="zoek-modal" hidden role="dialog" aria-modal="true" aria-label="Zoeken">
  <div class="zoek-paneel">
    <div class="zoek-invoer">${icoon('search', 18)}<input type="search" placeholder="Zoek op onderwerp, medicijn, begrip…" autocomplete="off" spellcheck="false"><kbd>Esc</kbd></div>
    <ul class="zoek-resultaten" role="listbox"></ul>
  </div>
</div>
</body>
</html>`;
}

// ---------------------------------------------------------------------------
// Kaarten
// ---------------------------------------------------------------------------
export function paginaKaart(p, fallbackIcoon = 'file') {
  const badges = [];
  if (p.env?.casus) badges.push(`<span class="badge badge-casus">${icoon('clipboard', 12)}Casus</span>`);
  else if (p.env?.rekenhulpen) badges.push(`<span class="badge badge-tool">${icoon('calculator', 12)}Rekenhulp</span>`);
  else if (p.env?.animaties?.size) badges.push(`<span class="badge badge-tool">${icoon('sparkles', 12)}Interactief</span>`);
  const leeg = p.status === 'in-ontwikkeling';
  return `<a class="pk${leeg ? ' pk-leeg' : ''}" href="${p.url}">
  <div class="pk-top"><span class="pk-icoon">${icoon(p.icoon || fallbackIcoon, 18)}</span>${badges.join('')}</div>
  <strong>${escapeHtml(p.title)}</strong>
  ${p.description ? `<p>${escapeHtml(p.description)}</p>` : ''}
  <div class="pk-voet">${statusChip(p, false)}${!leeg && p.leestijd ? `<span class="pk-tijd">${icoon('clock', 12)}${p.leestijd} min</span>` : ''}</div>
</a>`;
}

export function mapKaart(n) {
  const aantal = telPaginas(n);
  return `<a class="pk pk-map" href="${n.url}">
  <div class="pk-top"><span class="pk-icoon">${icoon(n.icoon || 'folder', 18)}</span><span class="badge">${aantal} onderwerp${aantal === 1 ? '' : 'en'}</span></div>
  <strong>${escapeHtml(n.title)}</strong>
  ${n.description ? `<p>${escapeHtml(n.description)}</p>` : ''}
  <div class="pk-voet"><span class="pk-meer">Bekijk onderdeel ${icoon('arrowRight', 14)}</span></div>
</a>`;
}

export function telPaginas(node) {
  return node.children.reduce((n, c) => n + (c.type === 'map' ? telPaginas(c) : 1), 0);
}

export function allePaginas(node) {
  return node.children.flatMap((c) => (c.type === 'map' ? [...(c.page ? [c.page] : []), ...allePaginas(c)] : [c.page]));
}

export function kaartLijst(pages) {
  return `<div class="kaarten-grid">${pages.map((p) => paginaKaart(p)).join('')}</div>`;
}

// ---------------------------------------------------------------------------
// Artikel
// ---------------------------------------------------------------------------
export function artikel(o) {
  const { page, html, breadcrumbs, backlinks = [], prevNext = {}, tagUrl } = o;
  const kernpunten = Array.isArray(page.fm?.kernpunten) ? page.fm.kernpunten : [];
  const doelgroep = Array.isArray(page.fm?.doelgroep) ? page.fm.doelgroep : page.fm?.doelgroep ? [page.fm.doelgroep] : [];
  const chips = [
    statusChip(page),
    page.leestijd && page.status !== 'in-ontwikkeling' ? `<span class="chip">${icoon('clock', 14)}${page.leestijd} min lezen</span>` : '',
    isInteractief(page) ? `<span class="chip chip-accent">${icoon('sparkles', 14)}Interactief</span>` : '',
    page.updated ? `<span class="chip chip-zacht">Bijgewerkt ${formatDatum(page.updated)}</span>` : '',
  ].join('');
  return `<article class="artikel">
  ${kruimels(breadcrumbs)}
  <header class="artikel-kop">
    <h1>${escapeHtml(page.title)}</h1>
    ${page.description ? `<p class="intro">${escapeHtml(page.description)}</p>` : ''}
    <div class="chips">${chips}</div>
    ${doelgroep.length ? `<div class="doelgroep-rij">${icoon('users', 14)}<span>Voor:</span>${doelgroep.map((d) => `<span class="chip chip-zacht">${escapeHtml(d)}</span>`).join('')}</div>` : ''}
    ${page.tags?.length ? `<div class="tags">${page.tags.map((t) => `<a class="tag" href="${tagUrl(t)}">#${escapeHtml(t)}</a>`).join('')}</div>` : ''}
  </header>
  ${
    kernpunten.length
      ? `<section class="kernpunten"><h2>${icoon('zap', 16)}Kernpunten</h2><ul>${kernpunten.map((k) => `<li>${icoon('check', 16)}<span>${escapeHtml(k)}</span></li>`).join('')}</ul></section>`
      : ''
  }
  <div class="prose">
${page.status === 'in-ontwikkeling' ? `<div class="leeg-melding">${icoon('layers', 20)}<div><strong>Deze pagina is in ontwikkeling</strong><p>Hieronder zie je welke onderwerpen hier komen. De inhoud volgt binnenkort.</p></div></div>` : ''}
${html}
  </div>
  ${
    page.bronnen?.length
      ? `<section class="bronnen" id="bronnen"><h2>${icoon('book', 16)}Bronnen</h2><ol>${page.bronnen.map((b) => `<li>${linkify(b)}</li>`).join('')}</ol></section>`
      : ''
  }
  ${
    backlinks.length
      ? `<section class="backlinks"><h2>Gelinkt vanuit</h2><div class="backlinks-lijst">${backlinks
          .map((p) => `<a href="${p.url}"><strong>${escapeHtml(p.title)}</strong>${p.description ? `<span>${escapeHtml(p.description)}</span>` : ''}</a>`)
          .join('')}</div></section>`
      : ''
  }
  ${vorigeVolgende(prevNext)}
</article>`;
}

function vorigeVolgende({ prev, next }) {
  if (!prev && !next) return '';
  return `<nav class="vorige-volgende">${
    prev ? `<a class="vv vv-vorige" href="${prev.url}"><span>${icoon('arrowLeft', 14)}Vorige</span><strong>${escapeHtml(prev.title)}</strong></a>` : '<span></span>'
  }${next ? `<a class="vv vv-volgende" href="${next.url}"><span>Volgende${icoon('arrowRight', 14)}</span><strong>${escapeHtml(next.title)}</strong></a>` : ''}</nav>`;
}

// ---------------------------------------------------------------------------
// Hoofdstuk (overzichtspagina van een map)
// ---------------------------------------------------------------------------
export function hoofdstuk(o) {
  const { node, page, html, breadcrumbs, prevNext = {} } = o;
  const paginas = allePaginas(node);
  const klaar = paginas.filter((p) => p.status !== 'in-ontwikkeling').length;
  const interactief = paginas.filter(isInteractief).length;
  const losse = node.children.filter((c) => c.type !== 'map');
  const mappen = node.children.filter((c) => c.type === 'map');
  const titel = page?.title || node.title;
  const beschrijving = page?.description || node.description;

  const groepen = [];
  if (losse.length) groepen.push({ titel: mappen.length ? 'Algemeen' : 'Onderwerpen', kaarten: losse.map((c) => paginaKaart(c.page, node.icoon)) });
  for (const m of mappen) {
    const kinderen = m.children.map((c) => (c.type === 'map' ? mapKaart(c) : paginaKaart(c.page, m.icoon || node.icoon)));
    groepen.push({ titel: m.title, url: m.url, icoon: m.icoon, beschrijving: m.description, kaarten: kinderen });
  }

  return `<div class="hoofdstuk">
  ${kruimels(breadcrumbs)}
  <header class="hs-kop">
    <div class="hs-icoon">${icoon(node.icoon || 'folder', 28)}</div>
    <div class="hs-tekst">
      <p class="hs-label">Hoofdstuk</p>
      <h1>${escapeHtml(titel)}</h1>
      ${beschrijving ? `<p class="intro">${escapeHtml(beschrijving)}</p>` : ''}
      <div class="hs-stats">
        <span><b>${paginas.length}</b> onderwerpen</span>
        ${interactief ? `<span><b>${interactief}</b> interactief</span>` : ''}
        <span><b>${klaar}</b> beschikbaar</span>
      </div>
      ${paginas.length ? `<div class="hs-balk" title="${klaar} van ${paginas.length} onderwerpen beschikbaar"><i style="width:${Math.round((klaar / paginas.length) * 100)}%"></i></div>` : ''}
    </div>
  </header>
  ${html && html.trim() ? `<div class="prose hs-intro">${html}</div>` : ''}
  ${groepen
    .map(
      (g) => `<section class="hs-groep">
    <div class="hs-groep-kop">${g.icoon ? `<span class="pk-icoon">${icoon(g.icoon, 18)}</span>` : ''}<div><h2>${g.url ? `<a href="${g.url}">${escapeHtml(g.titel)}</a>` : escapeHtml(g.titel)}</h2>${g.beschrijving ? `<p>${escapeHtml(g.beschrijving)}</p>` : ''}</div></div>
    <div class="kaarten-grid">${g.kaarten.join('')}</div>
  </section>`,
    )
    .join('')}
  ${vorigeVolgende(prevNext)}
</div>`;
}

// ---------------------------------------------------------------------------
// Startpagina
// ---------------------------------------------------------------------------
export function startpagina(o) {
  const { page, base, hoofdstukken, tools, doelgroepen, recent } = o;
  const fm = page.fm || {};
  return `<section class="hero">
  <div class="hero-tekst">
    <span class="hero-label">${icoon('sparkles', 14)}Gratis leerplatform anesthesiologie</span>
    <h1>${escapeHtml(fm.kop || 'Anesthesiologie, logisch uitgelegd.')}</h1>
    <p class="hero-intro">${escapeHtml(page.description || '')}</p>
    <button class="hero-zoek" type="button" data-zoek-open>${icoon('search', 20)}<span>Zoek een onderwerp, medicijn of begrip</span><kbd>⌘K</kbd></button>
    <div class="hero-snel">${tools
      .slice(0, 4)
      .map((t) => `<a href="${t.url}">${icoon(t.icoon, 14)}${escapeHtml(t.titel)}</a>`)
      .join('')}</div>
  </div>
  <div class="hero-visual" aria-hidden="true">
    <div class="hero-monitor">
      <div class="hm-rij"><svg viewBox="0 0 300 60" class="hm-golf"><g class="hm-lijn c1"><path d="M0 40 H40 l6 -6 l6 6 H70 l5 4 l9 -36 l9 46 l6 -14 H130 q12 -14 24 0 H190 l6 -6 l6 6 H220 l5 4 l9 -36 l9 46 l6 -14 H300"/><path transform="translate(300 0)" d="M0 40 H40 l6 -6 l6 6 H70 l5 4 l9 -36 l9 46 l6 -14 H130 q12 -14 24 0 H190 l6 -6 l6 6 H220 l5 4 l9 -36 l9 46 l6 -14 H300"/></g></svg><span class="hm-num c1">72<small>HF</small></span></div>
      <div class="hm-rij"><svg viewBox="0 0 300 60" class="hm-golf"><g class="hm-lijn c2"><path d="M0 48 C20 48 24 14 36 14 S52 40 60 36 S80 48 100 48 C120 48 124 14 136 14 S152 40 160 36 S180 48 200 48 C220 48 224 14 236 14 S252 40 260 36 S280 48 300 48"/><path transform="translate(300 0)" d="M0 48 C20 48 24 14 36 14 S52 40 60 36 S80 48 100 48 C120 48 124 14 136 14 S152 40 160 36 S180 48 200 48 C220 48 224 14 236 14 S252 40 260 36 S280 48 300 48"/></g></svg><span class="hm-num c2">99<small>SpO₂</small></span></div>
      <div class="hm-rij"><svg viewBox="0 0 300 60" class="hm-golf"><g class="hm-lijn c4"><path d="M0 52 H20 L28 18 Q60 12 84 14 L90 52 H120 L128 18 Q160 12 184 14 L190 52 H220 L228 18 Q260 12 284 14 L290 52 H300"/><path transform="translate(300 0)" d="M0 52 H20 L28 18 Q60 12 84 14 L90 52 H120 L128 18 Q160 12 184 14 L190 52 H220 L228 18 Q260 12 284 14 L290 52 H300"/></g></svg><span class="hm-num c4">5,0<small>EtCO₂</small></span></div>
    </div>
  </div>
</section>

${
  doelgroepen.length
    ? `<section class="sectie" id="leerroutes">
  <div class="sectie-kop"><div><h2>Waar wil je beginnen?</h2><p>Kies je rol en krijg een startpunt dat bij jou past.</p></div></div>
  <div class="doelgroepen" role="tablist">${doelgroepen
    .map((d, i) => `<button type="button" role="tab" class="dg-knop" data-dg="${i}" aria-selected="${i === 0}">${icoon(d.icoon || 'users', 16)}${escapeHtml(d.naam)}</button>`)
    .join('')}</div>
  ${doelgroepen
    .map(
      (d, i) => `<div class="dg-paneel" data-dg-paneel="${i}"${i === 0 ? '' : ' hidden'}>
    ${d.tekst ? `<p class="dg-tekst">${escapeHtml(d.tekst)}</p>` : ''}
    <div class="kaarten-grid">${d.paginas.map((p) => paginaKaart(p)).join('')}</div>
  </div>`,
    )
    .join('')}
</section>`
    : ''
}

<section class="sectie">
  <div class="sectie-kop"><div><h2>Interactief leren</h2><p>Simulaties, een realistische OK-monitor en rekenhulpen – leer door te doen.</p></div><a class="sectie-link" href="${base}interactief/">Alles bekijken ${icoon('arrowRight', 14)}</a></div>
  <div class="tools-grid">${tools
    .map(
      (t, i) => `<a class="tool${i === 0 ? ' tool-groot' : ''}" href="${t.url}">
    <span class="tool-icoon">${icoon(t.icoon, 22)}</span>
    <strong>${escapeHtml(t.titel)}</strong>
    <p>${escapeHtml(t.beschrijving)}</p>
    <span class="tool-actie">${escapeHtml(t.actie || 'Openen')} ${icoon('arrowRight', 14)}</span>
  </a>`,
    )
    .join('')}</div>
</section>

<section class="sectie">
  <div class="sectie-kop"><div><h2>Hoofdstukken</h2><p>Alle kennis overzichtelijk geordend, van basis tot verdieping.</p></div></div>
  <div class="hoofdstukken-grid">${hoofdstukken
    .map((n) => {
      const aantal = telPaginas(n);
      const klaar = allePaginas(n).filter((p) => p.status !== 'in-ontwikkeling').length;
      return `<a class="hk" href="${n.url}">
      <span class="hk-icoon">${icoon(n.icoon || 'folder', 22)}</span>
      <div class="hk-tekst"><strong>${escapeHtml(n.title)}</strong>${n.description ? `<p>${escapeHtml(n.description)}</p>` : ''}
      <div class="hk-meta"><span>${aantal} onderwerpen</span><span class="hk-balk"><i style="width:${aantal ? Math.round((klaar / aantal) * 100) : 0}%"></i></span></div></div>
    </a>`;
    })
    .join('')}</div>
</section>

<section class="sectie sectie-split">
  <div class="prose home-tekst">${page.html}</div>
  <aside class="recent">
    <h2>${icoon('clock', 16)}Recent bijgewerkt</h2>
    <ul>${recent.map((r) => `<li><a href="${r.url}"><strong>${escapeHtml(r.title)}</strong><span>${formatDatum(r.updated)}</span></a></li>`).join('')}</ul>
  </aside>
</section>`;
}

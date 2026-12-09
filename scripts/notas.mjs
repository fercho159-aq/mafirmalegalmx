// Publica las notas legales programadas.
// Lee _notas/NN-slug.json y publica solo las que ya tienen fecha (hora de Ciudad de México):
//   - notas/<slug>.html (cada nota) y notas/index.html (listado)
//   - bloque "Notas legales" de la portada (entre <!--NOTAS:INICIO--> y <!--NOTAS:FIN-->)
//   - sitemap.xml
// Lo corre GitHub Actions cada día (.github/workflows/notas.yml). Para probar otra fecha: HOY=2027-01-07 node scripts/notas.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITIO = 'https://mafirmalegalmx.vercel.app';
const GTM = 'GTM-PZKW9NPG';
const WHATSAPP = '5215561136707';
const HOY = process.env.HOY || new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Mexico_City' }).format(new Date());
const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];

const leer = f => fs.readFileSync(path.join(RAIZ, f), 'utf8');
const escribir = (f, txt) => { fs.mkdirSync(path.dirname(path.join(RAIZ, f)), { recursive: true }); fs.writeFileSync(path.join(RAIZ, f), txt); };
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const fechaLarga = f => { const [a, m, d] = f.split('-').map(Number); return `${d} de ${MESES[m - 1]} de ${a}`; };
const json = o => JSON.stringify(o, null, 2).replace(/</g, '\\u003c');

// ---------- notas ----------
const todas = fs.readdirSync(path.join(RAIZ, '_notas'))
  .filter(f => /^\d+-.+\.json$/.test(f))
  .map(f => JSON.parse(leer('_notas/' + f)))
  .sort((a, b) => a.fecha.localeCompare(b.fecha));
const publicadas = todas.filter(n => n.fecha <= HOY);
const recientes = [...publicadas].reverse();

// ---------- piezas compartidas, tomadas de penal.html para que el encabezado y el pie sean iguales al resto del sitio ----------
const absolutas = html => html
  .replace(/(href|src)="assets\//g, '$1="/assets/')
  .replace(/href="index\.html#/g, 'href="/#')
  .replace(/href="index\.html"/g, 'href="/"')
  .replace(/href="([a-z]+)\.html"/g, 'href="/$1"');
const base = leer('penal.html');
const cortar = (ini, fin) => { const i = base.indexOf(ini), j = base.indexOf(fin, i); if (i < 0 || j < 0) throw new Error('No encontré ' + ini + ' en penal.html'); return absolutas(base.slice(i, j + fin.length)); };
const HEADER = cortar('<header>', '</header>');
const FOOTER = cortar('<footer>', '</footer>');
const FLOTANTE = cortar('<a class="wa-float', '</a>');
const ICO_WA = (base.match(/<svg class="ico-wa"[\s\S]*?<\/svg>/) || [''])[0];

const GTM_HEAD = `<!-- Google Tag Manager -->
<script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM}');</script>
<!-- End Google Tag Manager -->`;
const GTM_BODY = `<!-- Google Tag Manager (noscript) -->
<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=${GTM}" height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
<!-- End Google Tag Manager (noscript) -->`;
const ADS = `<!-- Etiqueta de Google (Google Ads AW-18554490523) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=AW-18554490523"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'AW-18554490523');
</script>
<script src="/assets/medicion.js" defer></script>`;
const ORG = { '@type': 'LegalService', name: 'MA Firma Legal & Asociados', url: SITIO + '/', logo: SITIO + '/assets/logo-firma-dorado.png', telephone: '+525561136707' };

function cabeza({ titulo, descripcion, url, tipo, imagen = SITIO + '/assets/og-mafirmalegal.png', extra = '', ld = [] }) {
  return `<!doctype html>
<html lang="es-MX">
<head>
${GTM_HEAD}
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(titulo)}</title>
<meta name="description" content="${esc(descripcion)}">
<link rel="canonical" href="${url}">
<meta name="robots" content="index, follow, max-image-preview:large">
<meta name="theme-color" content="#0e2117">
<meta property="og:locale" content="es_MX">
<meta property="og:site_name" content="MA Firma Legal & Asociados">
<meta property="og:type" content="${tipo}">
<meta property="og:title" content="${esc(titulo)}">
<meta property="og:description" content="${esc(descripcion)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${imagen}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
${extra}<link rel="icon" type="image/png" href="/assets/marca-dorada.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Libre+Baskerville:ital,wght@0,400;0,700;1,400&family=Source+Sans+3:wght@400;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/assets/area.css">
<link rel="stylesheet" href="/assets/notas.css">
${ld.map(o => `<script type="application/ld+json">\n${json(o)}\n</script>`).join('\n')}
${ADS}
</head>`;
}

const PIE_SCRIPTS = `<script>
  const WHATSAPP = '${WHATSAPP}';
  const mensaje = document.body.dataset.wa || 'Hola, necesito asesoría legal.';
  document.querySelectorAll('.wa-link').forEach(a => a.href = 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(mensaje));
  document.getElementById('y').textContent = new Date().getFullYear();
  const menu = document.getElementById('menu');
  document.getElementById('burger').onclick = () => menu.classList.toggle('open');
</script>`;

const tarjeta = n => `<a class="tarjeta" href="/notas/${n.slug}">
        <span class="cat">${esc(n.categoria)}</span>
        <h3>${esc(n.titulo)}</h3>
        <p>${esc(n.resumen)}</p>
        <div class="pie-t"><span>${fechaLarga(n.fecha)} · ${n.lectura_min} min</span><span>Leer nota →</span></div>
      </a>`;

const cajaCta = `<div class="caja-cta">
      <span class="eyebrow">Atención 24 horas</span>
      <h3>¿Necesitas un abogado penalista?</h3>
      <p>Te escuchamos, revisamos tu caso y te decimos qué hacer. CDMX y Estado de México.</p>
      <a href="#" class="btn btn-oro wa-link">${ICO_WA} Escríbenos por WhatsApp</a>
      <a href="tel:+525561136707" class="btn btn-borde">Llamar · 55 6113 6707</a>
      <p class="mini">Respuesta inmediata · Confidencial</p>
    </div>`;

function paginaNota(n) {
  const url = `${SITIO}/notas/${n.slug}`;
  const titulo = n.titulo_seo.length <= 42 ? `${n.titulo_seo} | MA Firma Legal` : n.titulo_seo;
  const h2s = [...n.cuerpo.matchAll(/<h2>([\s\S]*?)<\/h2>/g)].map(m => m[1].replace(/<[^>]+>/g, ''));
  let k = 0;
  // Las ligas a notas que todavía no salen se dejan como texto; se activan solas el día que se publica la nota destino.
  const yaSalio = new Set(publicadas.map(o => o.slug));
  const cuerpo = n.cuerpo
    .replace(/<h2>/g, () => `<h2 id="s${++k}">`)
    .replace(/<a href=["']\/notas\/([^"']+)["']>([\s\S]*?)<\/a>/g, (liga, slug, texto) => yaSalio.has(slug) ? `<a href="/notas/${slug}">${texto}</a>` : texto)
    .replace(/<a href='([^']+)'>/g, '<a href="$1">');
  const otras = recientes.filter(o => o.slug !== n.slug);
  const relacionadas = [...otras.filter(o => o.categoria === n.categoria), ...otras.filter(o => o.categoria !== n.categoria)].slice(0, 3);
  const ld = [
    {
      '@context': 'https://schema.org', '@type': 'BlogPosting', headline: n.titulo, description: n.descripcion,
      datePublished: n.fecha, dateModified: n.fecha, inLanguage: 'es-MX', keywords: n.palabra_clave, articleSection: n.categoria,
      image: SITIO + '/assets/og-mafirmalegal.png', mainEntityOfPage: url,
      author: { '@type': 'Organization', name: 'MA Firma Legal & Asociados', url: SITIO + '/' }, publisher: ORG
    },
    {
      '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Inicio', item: SITIO + '/' },
        { '@type': 'ListItem', position: 2, name: 'Notas legales', item: SITIO + '/notas' },
        { '@type': 'ListItem', position: 3, name: n.titulo, item: url }]
    },
    {
      '@context': 'https://schema.org', '@type': 'FAQPage',
      mainEntity: n.faq.map(f => ({ '@type': 'Question', name: f.p, acceptedAnswer: { '@type': 'Answer', text: f.r } }))
    }
  ];
  return `${cabeza({ titulo, descripcion: n.descripcion, url, tipo: 'article', ld, extra: `<meta property="article:published_time" content="${n.fecha}">\n<meta property="article:section" content="${esc(n.categoria)}">\n` })}
<body data-wa="${esc(`Hola, leí su nota «${n.titulo}» y necesito asesoría.`)}">
${GTM_BODY}

${HEADER}

<section class="nota-hero">
  <div class="wrap">
    <nav class="migas" aria-label="Ruta"><a href="/">Inicio</a><span>›</span><a href="/notas">Notas legales</a><span>›</span><span>${esc(n.categoria)}</span></nav>
    <span class="cat">${esc(n.categoria)}</span>
    <h1>${esc(n.titulo)}</h1>
    <p class="nota-meta"><b>MA Firma Legal & Asociados</b> · ${fechaLarga(n.fecha)} · ${n.lectura_min} min de lectura</p>
  </div>
</section>

<div class="wrap nota-layout">
  <article>
    <p class="lead">${esc(n.resumen)}</p>
    <div class="cuerpo">
${cuerpo}
    </div>
    <div class="cta-linea"><p>¿Te pasó algo parecido? Cuéntanos tu caso: te orientamos desde el primer mensaje.</p><a href="#" class="btn btn-oro wa-link">${ICO_WA} Hablar con un abogado</a></div>
    <section class="nota-faq" aria-label="Preguntas frecuentes">
      <h2>Preguntas frecuentes</h2>
${n.faq.map((f, i) => `      <details${i === 0 ? ' open' : ''}><summary>${esc(f.p)}</summary><p>${esc(f.r)}</p></details>`).join('\n')}
    </section>
    ${n.fuentes && n.fuentes.length ? `<div class="fuentes"><b>Fundamento legal</b><ul>${n.fuentes.map(f => `<li>${esc(f)}</li>`).join('')}</ul></div>` : ''}
    <p class="aviso-nota">Esta nota es informativa y no sustituye la asesoría de un abogado. Cada caso es distinto: si estás en una situación como esta, consulta a un especialista antes de tomar decisiones.</p>
  </article>
  <aside class="lateral">
    ${cajaCta}
    ${h2s.length ? `<nav class="indice" aria-label="Contenido"><b>En esta nota</b><ol>${h2s.map((t, i) => `<li><a href="#s${i + 1}">${esc(t)}</a></li>`).join('')}</ol></nav>` : ''}
  </aside>
</div>

${relacionadas.length ? `<section class="relacionadas">
  <div class="wrap">
    <h2>Sigue leyendo</h2>
    <div class="grid-notas">
      ${relacionadas.map(tarjeta).join('\n      ')}
    </div>
  </div>
</section>` : ''}

${FOOTER}

${FLOTANTE}

${PIE_SCRIPTS}
</body>
</html>
`;
}

function paginaListado() {
  const url = `${SITIO}/notas`;
  const descripcion = 'Notas legales de abogados penalistas en CDMX: qué hacer si detienen a un familiar, citatorios, denuncias, tus derechos y el proceso penal explicado.';
  const ld = [
    {
      '@context': 'https://schema.org', '@type': 'Blog', name: 'Notas legales · MA Firma Legal & Asociados', url, inLanguage: 'es-MX', publisher: ORG,
      blogPost: recientes.map(n => ({ '@type': 'BlogPosting', headline: n.titulo, url: `${SITIO}/notas/${n.slug}`, datePublished: n.fecha }))
    },
    {
      '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Inicio', item: SITIO + '/' },
        { '@type': 'ListItem', position: 2, name: 'Notas legales', item: url }]
    }
  ];
  return `${cabeza({ titulo: 'Notas legales: derecho penal explicado | MA Firma Legal', descripcion, url, tipo: 'website', ld })}
<body data-wa="Hola, leí sus notas legales y necesito asesoría.">
${GTM_BODY}

${HEADER}

<section class="lista-hero">
  <div class="wrap">
    <nav class="migas" aria-label="Ruta"><a href="/">Inicio</a><span>›</span><span>Notas legales</span></nav>
    <span class="eyebrow">Blog del despacho</span>
    <h1>Notas legales</h1>
    <p>Guías claras sobre derecho penal en la Ciudad de México y el Estado de México: qué hacer en una detención, cómo responder a un citatorio, tus derechos y cada etapa del proceso. Publicamos una nota nueva cada 15 días.</p>
  </div>
</section>

<section class="lista-notas">
  <div class="wrap">
    ${recientes.length ? `<div class="grid-notas">
      ${recientes.map(tarjeta).join('\n      ')}
    </div>` : '<p class="vacio">Muy pronto publicaremos la primera nota.</p>'}
  </div>
</section>

<div class="cta-final">
  <div class="wrap">
    <div>
      <span class="eyebrow">Atención inmediata</span>
      <h2>¿Necesitas un abogado penalista ahora?</h2>
      <p>Atendemos detenciones y urgencias penales las 24 horas, los 365 días del año.</p>
    </div>
    <div class="ctas">
      <a href="#" class="btn btn-oro wa-link">${ICO_WA} WhatsApp</a>
      <a href="tel:+525561136707" class="btn btn-borde">+52 1 55 6113 6707</a>
    </div>
  </div>
</div>

${FOOTER}

${FLOTANTE}

${PIE_SCRIPTS}
</body>
</html>
`;
}

// Bloque de la portada con las 3 notas más recientes
function bloquePortada() {
  if (!recientes.length) return '';
  return `<section class="notas-home" id="notas">
  <style>
    .notas-home{background:var(--blanco);border-top:1px solid var(--linea)}
    .notas-home .cab{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:end;gap:16px;margin-bottom:28px}
    .notas-home h2{font-size:clamp(1.6rem,3vw,2.1rem);color:var(--verde)}
    .notas-home .todas{font-weight:700;color:#1c5a3b;border-bottom:2px solid var(--dorado)}
    .notas-home .grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:22px}
    .notas-home .t{display:flex;flex-direction:column;background:var(--crema);border:1px solid var(--linea);border-radius:16px;padding:24px;transition:.2s}
    .notas-home .t:hover{transform:translateY(-3px);box-shadow:0 16px 34px rgba(14,33,23,.12)}
    .notas-home .c{align-self:flex-start;font-size:.68rem;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:var(--dorado-os);background:#fff;border:1px solid #e3cf97;border-radius:999px;padding:5px 12px}
    .notas-home h3{font-size:1.1rem;color:var(--verde);margin:14px 0 10px;line-height:1.3}
    .notas-home p{font-size:.94rem;line-height:1.55;color:#4a483f;flex:1;margin-bottom:14px;display:-webkit-box;-webkit-line-clamp:4;-webkit-box-orient:vertical;overflow:hidden}
    .notas-home .l{font-size:.86rem;font-weight:700;color:#1c5a3b}
    @media (max-width:900px){.notas-home .grid{grid-template-columns:1fr}}
  </style>
  <div class="wrap">
    <div class="cab">
      <div><span class="eyebrow">Notas legales</span><h2>Información que te ayuda a decidir</h2></div>
      <a class="todas" href="/notas">Ver todas las notas →</a>
    </div>
    <div class="grid">
      ${recientes.slice(0, 3).map(n => `<a class="t" href="/notas/${n.slug}"><span class="c">${esc(n.categoria)}</span><h3>${esc(n.titulo)}</h3><p>${esc(n.resumen)}</p><span class="l">Leer nota →</span></a>`).join('\n      ')}
    </div>
  </div>
</section>`;
}

function sitemap() {
  const fijas = [['/', '1.0'], ['/penal', '0.9'], ['/empresarial', '0.8'], ['/familiar', '0.7'], ['/civil', '0.6'], ['/laboral', '0.6'], ['/notarial', '0.6'], ['/consulta', '0.7'], ['/notas', '0.8']];
  const ultima = recientes[0] ? recientes[0].fecha : HOY;
  const urls = [
    ...fijas.map(([p, prio]) => `  <url><loc>${SITIO}${p === '/' ? '/' : p}</loc><lastmod>${p === '/' || p === '/notas' ? ultima : '2026-12-08'}</lastmod><priority>${prio}</priority></url>`),
    ...recientes.map(n => `  <url><loc>${SITIO}/notas/${n.slug}</loc><lastmod>${n.fecha}</lastmod><priority>0.7</priority></url>`)
  ];
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`;
}

// ---------- escribir ----------
fs.mkdirSync(path.join(RAIZ, 'notas'), { recursive: true });
const vigentes = new Set(publicadas.map(n => n.slug + '.html').concat('index.html'));
for (const f of fs.readdirSync(path.join(RAIZ, 'notas'))) if (f.endsWith('.html') && !vigentes.has(f)) fs.unlinkSync(path.join(RAIZ, 'notas', f));
for (const n of publicadas) escribir(`notas/${n.slug}.html`, paginaNota(n));
escribir('notas/index.html', paginaListado());
escribir('sitemap.xml', sitemap());

const portada = leer('index.html');
const ini = '<!--NOTAS:INICIO-->', fin = '<!--NOTAS:FIN-->';
const i = portada.indexOf(ini), j = portada.indexOf(fin);
if (i >= 0 && j > i) escribir('index.html', portada.slice(0, i + ini.length) + '\n' + bloquePortada() + '\n' + portada.slice(j));

const prox = todas.find(n => n.fecha > HOY);
console.log(`Hoy ${HOY}: ${publicadas.length} de ${todas.length} notas publicadas.` + (prox ? ` Próxima: ${prox.fecha} «${prox.titulo}».` : ' Ya no quedan programadas.'));

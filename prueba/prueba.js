// Qué deja hacer cada celular dentro de Instagram: guardar, compartir o abrir en el navegador de siempre. Una prueba por pantalla
{
const $ = i => document.getElementById(i), ua = navigator.userAgent, fuera = new URLSearchParams(location.search).has('fuera'), K = 'prueba-guardado' + (fuera ? '-fuera' : '');
// Si la aplicación se sale de la página o muestra un error, al volver sigue en la misma pregunta
const antes = (() => { try { const g = JSON.parse(localStorage.getItem(K)); return g && Date.now() - g.t < 36e5 ? g : null; } catch { return null; } })(), R = antes?.R || {};
const anota = (i, toco) => { try { i == null ? localStorage.removeItem(K) : localStorage.setItem(K, JSON.stringify({ t: Date.now(), i, toco, R })); } catch {} };
const droide = /Android ([\d.]+)/.exec(ua)?.[1], ios = /(?:iPhone|iPad).*? OS (\d+(?:_\d+)*)/.exec(ua)?.[1]?.replace(/_/g, '.');
const dentro = /Instagram|FBAN|FBAV|FB_IAB|musical_ly|Bytedance|; wv\)/.test(ua) || (!!ios && !/Safari\//.test(ua));
const sitio = /Instagram/.test(ua) ? 'Instagram' : /FBAN|FBAV|FB_IAB/.test(ua) ? 'Facebook' : /musical_ly|Bytedance/.test(ua) ? 'TikTok' : dentro ? 'otra aplicación' : /SamsungBrowser/.test(ua) ? 'Samsung Internet' : /EdgA|Edg\//.test(ua) ? 'Edge' : /CriOS|Chrome\//.test(ua) ? 'Chrome' : /Safari/.test(ua) ? 'Safari' : 'otro navegador';
const equipo = droide ? 'Android ' + droide : ios ? 'iPhone ' + ios : 'computador', nav = ios ? 'Safari' : 'Chrome', aqui = location.host + location.pathname + '?fuera=1';
const pdf = () => { // un PDF de una página, escrito a mano, para no depender de nada más
  const t = 'BT /F1 20 Tf 72 740 Td (Prueba de Ingr\\341vida) Tj 0 -30 Td (Si est\\341s leyendo esto, el archivo s\\355 qued\\363.) Tj ET', o = ['<</Type/Catalog/Pages 2 0 R>>', '<</Type/Pages/Kids[3 0 R]/Count 1>>', '<</Type/Page/Parent 2 0 R/MediaBox[0 0 612 792]/Contents 4 0 R/Resources<</Font<</F1 5 0 R>>>>>>', `<</Length ${t.length}>>stream\n${t}\nendstream\n`, '<</Type/Font/Subtype/Type1/BaseFont/Helvetica/Encoding/WinAnsiEncoding>>'];
  let s = '%PDF-1.4\n'; const p = o.map((x, i) => { const n = s.length; s += `${i + 1} 0 obj${x}endobj\n`; return n; }), x = s.length; s += `xref\n0 6\n0000000000 65535 f \n${p.map(n => String(n).padStart(10, '0') + ' 00000 n \n').join('')}trailer<</Size 6/Root 1 0 R>>\nstartxref\n${x}\n%%EOF`; return new File([s], 'Prueba de Ingrávida.pdf', { type: 'application/pdf' }); };
const guardar = () => { const u = URL.createObjectURL(pdf()), a = document.createElement('a'); a.href = u; a.download = 'Prueba de Ingrávida.pdf'; a.click(); setTimeout(() => URL.revokeObjectURL(u), 8000); };
const deja = (() => { try { return !!navigator.canShare?.({ files: [pdf()] }); } catch { return false; } })();
// Android entiende «intent» y el iPhone «x-safari»: las dos sacan la página de Instagram sin mandar ningún dato
const A1 = ios ? 'x-safari-https://' + aqui : `intent://${aqui}#Intent;scheme=https;package=com.android.chrome;end`, A2 = ios ? 'googlechromes://' + aqui : `intent://${aqui}#Intent;scheme=https;action=android.intent.action.VIEW;category=android.intent.category.BROWSABLE;end`;
const PASOS = [
  { id: 'guardar', h: 'Toca «Guardar\u00a0PDF»', p: 'Espera unos segundos y mira si te avisa que quedó en descargas.', b: 'Guardar PDF', haz: guardar, r: ['Quedó guardado', 'Se abrió, pero no quedó', 'No pasó nada'] },
  { id: 'compartir', h: 'Ahora «Compartir\u00a0PDF»', p: 'No tienes que mandárselo a nadie.', b: 'Compartir PDF', si: () => deja, haz: () => navigator.share({ files: [pdf()] }).catch(e => { R.aviso = e.name; }), r: ['Salió para compartir', 'No pasó nada'] },
  { id: 'abrir', h: `Toca «Abrir\u00a0en\u00a0${nav}»`, p: `Si se abre, vuelve a ${sitio} y márcalo aquí.`, b: `Abrir en ${nav}`, si: () => dentro, a: A1, r: ['Se abrió', 'Salió un error', 'No pasó nada'] },
  { id: 'abrir, otra forma', h: 'Probemos de otra forma', p: `Si se abre, vuelve a ${sitio} y márcalo aquí.`, b: 'Abrir en mi navegador', si: () => dentro && R.abrir !== 'Se abrió', a: A2, r: ['Se abrió', 'Salió un error', 'No pasó nada'] }];
const pon = (h, p) => { $('h').textContent = h; $('p').textContent = p || ''; $('c').replaceChildren(); $('q').replaceChildren(); $('q').hidden = true; $('n').textContent = `Estás en ${sitio}, ${equipo}.`; $('h').focus({ preventScroll: true }); };
const boton = (t, f, a) => { const b = document.createElement(a ? 'a' : 'button'); b.className = 'b'; b.textContent = t; if (a) b.href = a; b.onclick = f; return b; };
const pregunta = (r, sigue) => { if (!$('q').hidden) return; $('q').hidden = false; $('q').append(Object.assign(document.createElement('p'), { textContent: '¿Qué pasó?' }), ...r.map(t => { const b = document.createElement('button'); b.textContent = t; b.onclick = () => sigue(t); return b; })); };
const paso = (i, ya) => { while (PASOS[i] && PASOS[i].si && !PASOS[i].si()) { if (PASOS[i].id === 'compartir') R.compartir = 'aquí no existe'; i++; } const s = PASOS[i]; if (!s) return fin(); anota(i, ya);
  const q = () => pregunta(s.r, t => { R[s.id] = t; paso(i + 1); }); pon(s.h, s.p); $('c').append(boton(s.b, () => { anota(i, true); s.haz?.(); setTimeout(q, 700); }, s.a)); if (ya) q(); };
const texto = () => `Prueba de guardado · ${sitio} · ${equipo}\n` + Object.entries(R).map(([k, v]) => `${k}: ${v}`).join('\n') + '\n' + ua;
const fin = () => { anota(null); pon('Listo.', fuera ? 'Vuelve a Instagram y marca «Se abrió».' : 'Mándame este resultado o una foto de esta pantalla.'); const u = document.createElement('ul'); for (const [k, v] of Object.entries(R)) { const l = document.createElement('li'); l.append(Object.assign(document.createElement('b'), { textContent: k[0].toUpperCase() + k.slice(1) + ': ' }), Object.assign(document.createElement('span'), { textContent: v })); u.append(l); }
  const b = boton('Copiar resultado', async () => { let ok = true; try { await navigator.clipboard.writeText(texto()); } catch { const a = Object.assign(document.createElement('textarea'), { value: texto(), readOnly: true }); a.style.cssText = 'position:fixed;top:0;opacity:0'; document.body.append(a); a.select(); try { ok = document.execCommand('copy'); } catch { ok = false; } a.remove(); } b.textContent = ok ? 'Copiado' : 'No dejó copiar: tómale una foto'; }); $('c').append(u, b); };
if (fuera && !dentro) { const q = () => pregunta(PASOS[0].r, t => { R.guardar = t; fin(); }); pon(`Se abrió en ${sitio}.`, 'Eso era lo que quería saber. Antes de volver, prueba si aquí sí guarda.'); $('c').append(boton('Guardar PDF', () => { anota(0, true); guardar(); setTimeout(q, 700); })); if (antes?.toco) q(); }
else paso(antes?.i || 0, antes?.toco);
window.prueba = { R, texto, pdf, PASOS };
}

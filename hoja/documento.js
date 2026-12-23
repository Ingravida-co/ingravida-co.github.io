// Un solo contenido y tres salidas: la hoja en pantalla, el Word y el PDF.
// Una columna, títulos corrientes, cargo, lugar y fechas en cada trabajo, y nada de tablas, fotos ni encabezados:
// es lo que piden los manuales de los programas que leen hojas de vida (Textkernel y Greenhouse, leídos el 2026-12-23).
const NUNCA = OFICIOS.length - 2, ESTE_ANO = new Date().getFullYear(), HOY = ESTE_ANO * 12 + new Date().getMonth();
const mayus = s => s ? s[0].toUpperCase() + s.slice(1) : '';
const minus = s => /^(Excel|Word|PowerPoint|WhatsApp|Canva|SAP|Siigo|World|Alegra|CRM|CapCut|Photoshop|Meta|Google|Waze|Zoom|Instagram|GPS|[A-ZÁÉÍÓÚ]{2,})/.test(s) ? s : s ? s[0].toLowerCase() + s.slice(1) : '';
const enlista = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + (/^h?i(?!e)/i.test(a.at(-1)) ? ' e ' : ' y ') + a.at(-1);
const punto = s => s && !/[.!?…]$/.test(s) ? s + '.' : s;
const telefono = s => { const d = String(s).replace(/\D/g, '').replace(/^57(?=3\d{9}$)/, ''); return d.length === 10 ? d.replace(/(\d{3})(\d{3})(\d{4})/, '$1 $2 $3') : String(s).trim(); };
const tarea = (z, n) => z.e.replace(/\[([^/]*)\/([^\]]*)\]/, n ? '$2' : '$1').replace('{n}', n);
const fecha = ([m, a]) => a ? (m ? MESES[m - 1] + ' ' : '') + a : '';
const rango = t => { const d = fecha(t.de), h = t.sigue ? 'actualidad' : fecha(t.a); return d && h ? (d === h ? d : d + ' – ' + h) : d ? 'desde ' + d : t.sigue || !h ? '' : 'hasta ' + h; };
const titulo = t => t.cargo || mayus(OFICIOS[t.o].area) || mayus(t.dicho) || 'Experiencia';
const hayAlgo = t => Object.keys(t.piezas).length || t.propias.length || t.logros.length || t.cargo || t.donde;
const enOrden = E => E.trabajos.map((t, i) => ({ t, i })).filter(x => x.t.o !== undefined).sort((x, y) => cierre(y.t) - cierre(x.t) || x.i - y.i);
const cierre = t => t.sigue ? 1e6 : t.a[1] ? t.a[1] * 12 + (+t.a[0] || 0) : -1;
// Meses trabajados sin contar dos veces los que se cruzan. Con todos los meses puestos es exacto; si falta alguno da 0
const junta = r => { let n = 0, f = -1; for (const [a, b] of r.sort((x, y) => x[0] - y[0])) { if (b < a) continue; n += Math.max(0, b - Math.max(a, f + 1) + 1); f = Math.max(f, b); } return n; };
const meses = (E, T = E.trabajos.filter(t => t.o !== NUNCA)) => T.every(t => dura(t)) ? junta(T.map(t => [t.de[1] * 12 + +t.de[0] - 1, t.sigue ? HOY : t.a[1] * 12 + +t.a[0] - 1])) : 0;
// Sin los meses, lo mínimo que se puede afirmar: de 2020 a 2023 hubo al menos 2021 y 2022 completos
const minimo = E => junta(E.trabajos.filter(t => t.o !== NUNCA && t.de[1] && (t.sigue || t.a[1])).map(t => [t.de[1] * 12 + (t.de[0] ? +t.de[0] - 1 : 12), t.sigue ? HOY : t.a[1] * 12 + (t.a[0] ? +t.a[0] - 1 : -1)]));
const tiempoDe = E => { const n = meses(E), a = Math.floor(minimo(E) / 12); return n ? tiempo(n) : a ? `más de ${a} año${a > 1 ? 's' : ''}` : ''; };
const tiempo = n => { const a = Math.floor(n / 12), m = n % 12; return [a && a + (a > 1 ? ' años' : ' año'), m && m + (m > 1 ? ' meses' : ' mes')].filter(Boolean).join(' y '); };
// Cuánto duró un trabajo. Solo si tiene mes y año al entrar y al salir
const dura = t => { if (!t.de[0] || !t.de[1] || !(t.sigue || t.a[0] && t.a[1])) return ''; const n = (t.sigue ? HOY : t.a[1] * 12 + +t.a[0] - 1) - (t.de[1] * 12 + +t.de[0] - 1) + 1; return n > 0 ? tiempo(n) : ''; };
const vivos = E => enOrden(E).map(x => x.t).filter(hayAlgo);
const areasDe = (E, T = vivos(E)) => [...new Set(T.filter(t => t.o !== NUNCA).flatMap(t => (OFICIOS[t.o].area || minus(t.cargo || t.dicho || '')).split(' y ')).filter(Boolean))];
// Lo que sabe hacer, en palabras de vacante: sale de las tareas que tocó. Si hay una vacante, primero lo que ella menciona
const fuertes = E => { const L = [...new Set(vivos(E).flatMap(t => Object.keys(t.piezas).sort((a, b) => a - b).map(k => OFICIOS[t.o].piezas[k].f)))], pide = new Set((E.vac?.tareas || []).map(([i, k]) => E.trabajos[i] && k in E.trabajos[i].piezas && OFICIOS[E.trabajos[i].o].piezas[k].f)); return [...L.filter(x => pide.has(x)), ...L.filter(x => !pide.has(x))]; };
const perfilSolo = E => {
  const T = vivos(E), areas = areasDe(E).slice(0, 4), f = fuertes(E).filter(x => !areas.includes(x)).slice(0, 4), g = [...new Set(T.flatMap(t => t.logros))].slice(0, 2).map(j => LOGROS[j][2]), n = tiempoDe(E), soloNunca = T.length && T.every(t => t.o === NUNCA);
  const uno = areas.length ? `Experiencia ${n ? 'de ' + n + ' ' : ''}en ${enlista(areas)}${f.length && !g.length ? ': ' + enlista(f) : ''}.` : f.length ? `${soloNunca ? 'En búsqueda de primer empleo. ' : ''}Experiencia en ${enlista(f)}.` : '';
  return [uno, uno && g.length ? mayus(enlista(g)) + '.' : '', uno && E.dispo.includes(0) ? 'Disponibilidad inmediata.' : ''].filter(Boolean).join(' ');
};
const contacto = E => [E.tel && 'Celular: ' + telefono(E.tel), E.correo && 'Correo: ' + E.correo.trim(), [E.ciudad.trim(), (E.barrio || '').trim()].filter(Boolean).join(', '), E.cedula && 'C. C. ' + E.cedula.trim(), E.enlace.trim()].filter(Boolean).join(' | ');
const DELISTA = new Set([...OFICIOS.flatMap(o => o.sabe), ...SABE]); // lo que la persona escribe por su cuenta queda tal cual
const conNivel = (o, sep) => Object.entries(o).map(([n, v]) => (DELISTA.has(n) ? minus(n) : n) + (v ? sep(v) : ''));
// «cocina» → «Técnico en cocina»; si ya lo escribió completo, se respeta
const estudio = s => { const x = s.titulo.trim(); return !x ? mayus(NIVELES[s.n][1]) : s.n === 2 && !/^t[eé]cnic/i.test(x) ? 'Técnico en ' + minus(x) : s.n === 3 && !/^tecn[oó]log/i.test(x) ? 'Tecnología en ' + minus(x) : mayus(x); };
const estado = s => s.va === 'voy' ? 'En curso' : s.va === 'no' ? (s.hasta ? 'Cursado hasta ' + s.hasta : 'Sin terminar') : s.ano;
// Requisito y prueba: de lo que pide la vacante, solo lo que la persona sí tiene, con el dato que lo demuestra. Lo que no cumple no se menciona ni se disimula
const anos = t => t.de[1] ? (t.sigue ? t.de[1] + ' – hoy' : !t.a[1] || t.a[1] === t.de[1] ? t.de[1] : t.de[1] + ' – ' + t.a[1]) + '' : '';
function requisitos(E) {
  const V = E.vac, R = [], junto = (...a) => a.filter(Boolean).join(', '); if (!V?.dice) return R;
  const pon = (a, b = '') => { if (!R.some(r => r[0] === a)) R.push([a, b]); }, pide = t => V.dice.filter(d => d[0] === t).map(d => d[1]), T = vivos(E).filter(t => t.o !== NUNCA && dura(t)), n = meses(E, T), en = L => ' en ' + enlista(areasDe(E, L).slice(0, 4)), pide1 = `Experiencia de ${tiempo(V.exp)} o más`;
  if (V.exp && n >= V.exp) pon(pide1, tiempo(n) + en(T)); else if (V.exp && minimo(E) >= V.exp) pon(pide1, tiempoDe(E) + en());
  V.tareas.forEach(([i, k, L]) => { const t = E.trabajos[i]; if (t && k in t.piezas) pon(mayus(L?.length ? enlista(L) : OFICIOS[t.o].piezas[k].f), junto(t.donde || titulo(t), anos(t))); });
  const S = new Map(); pide('estudio').forEach(v => { const s = E.estudios.filter(s => s.n >= v && s.va === 'si').sort((a, b) => a.n - b.n)[0]; if (s) S.set(s, Math.max(v, S.get(s) || 0)); }); [...S].forEach(([s, v]) => pon(s.n === v ? ['Primaria', 'Bachiller', 'Formación técnica', 'Formación tecnológica', 'Estudios universitarios'][v] : 'Estudios', junto(s.n === 1 ? s.titulo.replace(/^Bachiller /, '') : estudio(s), s.donde, s.ano)));
  pide('curso').forEach(v => { const x = E.cursos.find(x => x.n === v); if (x) pon('Curso de ' + minus(v), junto(x.donde, x.ano)); });
  const P = Object.fromEntries(pide('sabe').filter(v => v in E.sabe).map(v => [v, E.sabe[v]])); if (Object.keys(P).length) pon('Programas y herramientas', enlista(conNivel(P, v => ` (${v})`)));
  pide('idioma').forEach(v => { if (v in E.idiomas) pon(v, E.idiomas[v] && 'nivel ' + E.idiomas[v]); });
  const L = pide('lic').filter(v => E.lic.includes(v)), l = L.filter(v => v.length === 2); if (l.length) pon('Licencia de conducción', enlista(l)); L.filter(v => v.length > 2).forEach(v => pon(v));
  const D = pide('dispo').filter(v => E.dispo.includes(v)).sort((a, b) => a - b); if (D.length) pon('Disponibilidad', enlista(D.map(v => DISPO[v][1])));
  return R;
}
// t: tipo · x: texto · p: segunda línea · k: clave para encontrarlo en la hoja · n: el comienzo de x que va en negrita
function bloques(E) {
  const B = [], pon = (t, x, k, p, n) => { if (x) B.push({ t, x, k, p, n }); }, sec = (n, f, k) => { const antes = B.length; B.push({ t: 'seccion', x: n, k }); f(); if (B.length === antes + 1) B.pop(); };
  pon('nombre', E.nombre.trim(), 'nombre'); pon('objetivo', E.cargo.trim(), 'cargo'); pon('contacto', contacto(E), 'contacto');
  sec('Perfil laboral', () => pon('texto', (E.perfil || perfilSolo(E)).trim(), 'perfil'));
  sec('Requisitos de la vacante que cumplo', () => requisitos(E).forEach(([a, b], j) => pon('punto', b ? `${a}: ${b}.` : a + '.', 'q' + j, '', b ? a + ':' : a + '.')), 'req');
  sec('Habilidades', () => { pon('texto', punto(mayus(enlista(fuertes(E).slice(0, 9)))), 'hab'); const h = enlista(conNivel(E.sabe, v => ` (${v})`)); if (h) pon('texto', `Programas y herramientas: ${h}.`, 'sabe', '', 'Programas y herramientas:'); });
  const T = enOrden(E), sinEmpleo = T.length > 0 && T.every(x => x.t.o === NUNCA);
  const experiencia = () => sec(sinEmpleo ? 'Experiencia' : 'Experiencia laboral', () => T.forEach(({ t, i }) => {
    pon('entrada', titulo(t), 't' + i, [t.donde, t.ciudad, rango(t) + (dura(t) && ` (${dura(t)})`)].map(x => x.trim()).filter(Boolean).join(' | '));
    Object.keys(t.piezas).sort((a, b) => a - b).forEach(k => pon('punto', tarea(OFICIOS[t.o].piezas[k], t.piezas[k]) + '.', `t${i}-p${k}`));
    t.propias.forEach((x, j) => pon('punto', punto(mayus(x.trim())), `t${i}-x${j}`)); t.logros.forEach(j => pon('punto', mayus(LOGROS[j][1]) + '.', `t${i}-l${j}`));
  }));
  const estudios = () => sec('Formación académica', () => E.estudios.map((s, i) => ({ s, i })).sort((a, b) => b.s.n - a.s.n).forEach(({ s, i }) => pon('entrada', estudio(s), 'e' + i, [s.donde, estado(s)].filter(Boolean).join(' | '))));
  if (sinEmpleo) { estudios(); experiencia(); } else { experiencia(); estudios(); }
  sec('Formación complementaria', () => E.cursos.forEach((c, i) => pon('punto', [c.n, c.donde, c.horas && c.horas + ' horas', c.ano].filter(Boolean).join(' | '), 'c' + i)));
  sec('Idiomas', () => Object.entries(E.idiomas).forEach(([n, v]) => pon('punto', n + (v ? ': ' + v : ''), 'i-' + n)));
  sec('Información adicional', () => {
    if (E.dispo.length) pon('punto', `Disponibilidad: ${enlista([...E.dispo].sort((a, b) => a - b).map(i => DISPO[i][1]))}.`, 'dispo');
    const c = LICENCIAS.map(l => l[0]).filter(l => E.lic.includes(l)); if (c.length) pon('punto', `Licencia de conducción: ${enlista(c)}.`, 'lic'); const p = TENGO.filter(l => E.lic.includes(l)); if (p.length) pon('punto', mayus(enlista(p.map(minus))) + '.', 'tengo');
  });
  if (!E.refsNo) sec('Referencias', () => E.refs.forEach((r, i) => pon('entrada', r.nombre.trim(), 'r' + i, [r.rel !== '' && RELACION[r.rel]?.[1], r.donde, r.tel && 'Celular: ' + telefono(r.tel)].filter(Boolean).join(' | '))));
  return B;
}
const nombreDoc = E => ['Hoja de vida', E.nombre.trim(), E.cargo.trim()].filter(Boolean).join(' - ');
const textoPlano = (E, sinDatos) => bloques(E).filter(b => !sinDatos || !['nombre', 'contacto'].includes(b.t) && !/^r\d/.test(b.k || '') && b.x !== 'Referencias').map(b => (b.t === 'seccion' ? '\n' + b.x.toUpperCase() : (b.t === 'punto' ? '- ' : '') + b.x) + (b.p ? '\n' + b.p : '')).join('\n').trim();

// ---------- PDF: letras estándar, texto seleccionable, sin librerías ni internet
const CP = { '–': 150, '—': 151, '•': 149, '’': 146, '‘': 145, '“': 147, '”': 148, '…': 133, '€': 128 };
// Lo que el PDF no puede escribir (emojis) se omite; una letra con tilde rara queda sin ella
const bytes = s => [...String(s).normalize('NFC')].map(c => CP[c] ?? (c.charCodeAt(0) < 256 ? c.charCodeAt(0) : (b => b < 256 ? b : -1)(c.normalize('NFD').charCodeAt(0)))).filter(b => b >= 32);
const pdfTxt = s => '(' + bytes(s).map(b => b === 40 || b === 41 || b === 92 ? '\\' + String.fromCharCode(b) : b < 32 || b > 126 ? '\\' + b.toString(8).padStart(3, '0') : String.fromCharCode(b)).join('') + ')';
const ancho = (s, f, t) => bytes(s).reduce((a, b) => a + (ANCHOS[f][b - 32] || 0), 0) * t / 1000;
const partir = (s, f, t, w) => { const L = []; let l = ''; for (let p of String(s).split(/\s+/)) { while (ancho(p, f, t) > w) { let n = p.length; while (n > 1 && ancho(p.slice(0, n), f, t) > w) n--; if (l) L.push(l); l = ''; L.push(p.slice(0, n)); p = p.slice(n); } const q = l ? l + ' ' + p : p; if (ancho(q, f, t) > w && l) { L.push(l); l = p; } else l = q; } if (l) L.push(l); return L; };
function hacerPDF(E) {
  const B = bloques(E), X = 62, W = 612 - 2 * X, P = [[]]; let y = 792 - 72;
  const o = () => P[P.length - 1], salto = a => { if (y - a < 54) { P.push([]); y = 792 - 64; } }, N = '0.09 0.086 0.10', G = '0.36 0.35 0.34';
  const pon = (s, f, t, c, x = X) => o().push(`BT /${f} ${t} Tf ${c} rg ${x} ${y.toFixed(1)} Td ${pdfTxt(s)} Tj ET`), parr = (s, f, t, c, alto, x = X, w = W) => partir(s, f, t, w).forEach(l => { salto(alto - 6); pon(l, f, t, c, x); y -= alto; });
  // Renglón que empieza en negrita y sigue normal
  const mixto = (n, s, t, c, alto, x, w) => { const L = [[]]; let a = 0; [...n.split(/\s+/).map(p => [p, 'b']), ...s.slice(n.length).trim().split(/\s+/).filter(Boolean).map(p => [p, 'n'])].forEach(([p, f]) => { const e = ancho(p, f, t), v = ancho(' ', f, t); if (a && a + v + e > w) { L.push([]); a = 0; } const l = L.at(-1), u = l.at(-1); if (u?.f === f) u.s += ' ' + p; else l.push({ s: p, f, x: a ? a + v : 0 }); a += (a ? v : 0) + e; }); L.forEach(l => { salto(alto - 6); l.forEach(u => pon(u.s, u.f, t, c, x + u.x)); y -= alto; }); };
  const raya = () => { o().push(`0.80 0.78 0.76 RG 0.7 w ${X} ${y.toFixed(1)} m ${612 - X} ${y.toFixed(1)} l S`); };
  B.forEach((b, i) => {
    const sig = B[i + 1]?.t;
    if (b.t === 'nombre') parr(b.x, 't', 29, N, 31); if (b.t === 'objetivo') { y += 5; parr(b.x, 'b', 12.5, N, 17); } if (b.t === 'contacto') { if (B[i - 1]?.t === 'nombre') y += 7; parr(b.x, 'n', 10.5, G, 15); }
    if (b.t === 'seccion') { y -= i ? 9 : 0; salto(62); if (i && y < 792 - 70) { y += 5; raya(); y -= 20; } pon(b.x, 'b', 12.5, N); y -= 18; }
    if (b.t === 'texto') b.n ? mixto(b.n, b.x, 10.5, N, 15.3, X, W) : parr(b.x, 'n', 10.5, N, 15.3);
    if (b.t === 'entrada') { if (B[i - 1]?.t !== 'seccion') y -= 6; salto(sig === 'punto' ? 48 : 32); parr(b.x, 'b', 11, N, 14.8); if (b.p) parr(b.p, 'n', 10, G, 15); y -= sig === 'punto' ? 1 : 2; }
    if (b.t === 'punto') { salto(12); pon('•', 'n', 10.5, G, X + 2); b.n ? mixto(b.n, b.x, 10.5, N, 15.3, X + 14, W - 14) : parr(b.x, 'n', 10.5, N, 15.3, X + 14, W - 14); }
  });
  const O = [], pag = P.map((_, i) => 6 + i * 2); O[1] = '<</Type/Catalog/Pages 2 0 R/Lang(es-CO)/ViewerPreferences<</DisplayDocTitle true>>>>'; O[2] = `<</Type/Pages/Count ${P.length}/Kids[${pag.map(n => n + ' 0 R').join(' ')}]>>`;
  ['Helvetica', 'Helvetica-Bold', 'Times-Roman'].forEach((f, i) => O[3 + i] = `<</Type/Font/Subtype/Type1/BaseFont/${f}/Encoding/WinAnsiEncoding>>`);
  P.forEach((p, i) => { const s = p.join('\n'); O[6 + i * 2] = `<</Type/Page/Parent 2 0 R/MediaBox[0 0 612 792]/Resources<</Font<</n 3 0 R/b 4 0 R/t 5 0 R>>>>/Contents ${7 + i * 2} 0 R>>`; O[7 + i * 2] = `<</Length ${s.length}>>\nstream\n${s}\nendstream`; });
  const info = O.length; O[info] = `<</Title${pdfTxt(nombreDoc(E))}/Author${pdfTxt(E.nombre)}>>`;
  let r = '%PDF-1.4\n'; const pos = []; O.forEach((b, i) => { pos[i] = r.length; r += `${i} 0 obj\n${b}\nendobj\n`; }); const xr = r.length;
  r += `xref\n0 ${O.length}\n0000000000 65535 f \n` + O.map((_, i) => i ? String(pos[i]).padStart(10, '0') + ' 00000 n \n' : '').join('') + `trailer\n<</Size ${O.length}/Root 1 0 R/Info ${info} 0 R>>\nstartxref\n${xr}\n%%EOF`;
  return Uint8Array.from(r, c => c.charCodeAt(0));
}

// ---------- Word (.docx): es un zip con textos adentro. Estilos de verdad (Título, Título 1, Título 2, Lista) para que cualquier programa entienda qué es cada cosa
const TABLA = Uint32Array.from({ length: 256 }, (_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xEDB88320 ^ (n >>> 1) : n >>> 1; return n >>> 0; });
const crc = b => { let c = ~0; for (const x of b) c = TABLA[(c ^ x) & 255] ^ (c >>> 8); return ~c >>> 0; };
function hacerZip(A) {
  const en = new TextEncoder(), partes = [], indice = []; let pos = 0;
  for (const [nombre, texto] of Object.entries(A)) {
    const n = en.encode(nombre), d = en.encode(texto), suma = crc(d), cab = (firma, extra) => { const v = new DataView(new ArrayBuffer(firma === 0x04034b50 ? 30 : 46)); let p = 0; const u2 = x => { v.setUint16(p, x, true); p += 2; }, u4 = x => { v.setUint32(p, x, true); p += 4; }; u4(firma); if (extra) u2(20); u2(20); u2(0x0800); u2(0); u2(0); u2(0x21); u4(suma); u4(d.length); u4(d.length); u2(n.length); u2(0); if (extra) { u2(0); u2(0); u2(0); u4(0); u4(pos); } return new Uint8Array(v.buffer); };
    indice.push(cab(0x02014b50, true), n); const c = cab(0x04034b50); partes.push(c, n, d); pos += c.length + n.length + d.length;
  }
  const largo = indice.reduce((a, x) => a + x.length, 0), f = new DataView(new ArrayBuffer(22)), k = Object.keys(A).length; f.setUint32(0, 0x06054b50, true); f.setUint16(8, k, true); f.setUint16(10, k, true); f.setUint32(12, largo, true); f.setUint32(16, pos, true);
  const r = new Uint8Array(pos + largo + 22); let q = 0; for (const x of [...partes, ...indice, new Uint8Array(f.buffer)]) { r.set(x, q); q += x.length; } return r;
}
function hacerWord(E) {
  const x = s => String(s).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])), cab = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n', w = 'xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"';
  const EST = { nombre: 'Title', objetivo: 'Subtitle', contacto: 'Contacto', seccion: 'Heading1', entrada: 'Heading2', punto: 'ListBullet' }, par = (e, t, n) => `<w:p>${e ? `<w:pPr><w:pStyle w:val="${e}"/></w:pPr>` : ''}${n ? `<w:r><w:rPr><w:b/><w:bCs/></w:rPr><w:t xml:space="preserve">${x(n)}</w:t></w:r>` : ''}${n === t ? '' : `<w:r><w:t xml:space="preserve">${x(n ? t.slice(n.length) : t)}</w:t></w:r>`}</w:p>`;
  const cuerpo = bloques(E).map(b => par(EST[b.t], b.x, b.n) + (b.p ? par('Detalle', b.p) : '')).join('');
  const letra = (f, t, c, mas = '') => `<w:rPr><w:rFonts w:ascii="${f}" w:hAnsi="${f}" w:eastAsia="${f}" w:cs="${f}"/>${mas}<w:color w:val="${c}"/><w:sz w:val="${t}"/><w:szCs w:val="${t}"/></w:rPr>`, est = (id, n, p, r, o = {}) => `<w:style w:type="paragraph"${o.propio ? ' w:customStyle="1"' : ''} w:styleId="${id}"><w:name w:val="${n}"/><w:basedOn w:val="Normal"/>${o.sigue ? `<w:next w:val="${o.sigue}"/>` : ''}<w:qFormat/><w:pPr>${p}</w:pPr>${r}</w:style>`;
  return hacerZip({
    '[Content_Types].xml': cab + '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/><Override PartName="/word/numbering.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.numbering+xml"/><Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/></Types>',
    '_rels/.rels': cab + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties" Target="docProps/core.xml"/></Relationships>',
    'word/_rels/document.xml.rels': cab + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/numbering" Target="numbering.xml"/></Relationships>',
    'docProps/core.xml': cab + `<cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/"><dc:title>${x(nombreDoc(E))}</dc:title><dc:creator>${x(E.nombre)}</dc:creator><dc:language>es-CO</dc:language></cp:coreProperties>`,
    'word/numbering.xml': cab + `<w:numbering ${w}><w:abstractNum w:abstractNumId="0"><w:multiLevelType w:val="hybridMultilevel"/><w:lvl w:ilvl="0"><w:start w:val="1"/><w:numFmt w:val="bullet"/><w:lvlText w:val="•"/><w:lvlJc w:val="left"/><w:pPr><w:ind w:left="284" w:hanging="227"/></w:pPr><w:rPr><w:rFonts w:ascii="Arial" w:hAnsi="Arial" w:cs="Arial"/><w:color w:val="5C5A57"/></w:rPr></w:lvl></w:abstractNum><w:num w:numId="1"><w:abstractNumId w:val="0"/></w:num></w:numbering>`,
    'word/styles.xml': cab + `<w:styles ${w}><w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="Arial" w:hAnsi="Arial" w:eastAsia="Arial" w:cs="Arial"/><w:color w:val="17161A"/><w:sz w:val="21"/><w:szCs w:val="21"/><w:lang w:val="es-CO" w:eastAsia="es-CO" w:bidi="ar-SA"/></w:rPr></w:rPrDefault><w:pPrDefault><w:pPr><w:spacing w:after="40" w:line="276" w:lineRule="auto"/></w:pPr></w:pPrDefault></w:docDefaults><w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/><w:qFormat/></w:style>`
      + est('Title', 'Title', '<w:spacing w:before="0" w:after="20" w:line="240" w:lineRule="auto"/>', letra('Times New Roman', 58, '17161A'), { sigue: 'Contacto' }) + est('Subtitle', 'Subtitle', '<w:spacing w:before="0" w:after="60"/>', letra('Arial', 25, '17161A', '<w:b/><w:bCs/>'), { sigue: 'Contacto' }) + est('Contacto', 'Contacto', '<w:spacing w:before="0" w:after="60"/>', letra('Arial', 21, '5C5A57'), { propio: 1 })
      + est('Heading1', 'heading 1', '<w:keepNext/><w:keepLines/><w:pBdr><w:top w:val="single" w:sz="6" w:space="8" w:color="CCC7C2"/></w:pBdr><w:spacing w:before="260" w:after="60"/><w:outlineLvl w:val="0"/>', letra('Arial', 25, '17161A', '<w:b/><w:bCs/>'), { sigue: 'Normal' }) + est('Heading2', 'heading 2', '<w:keepNext/><w:keepLines/><w:spacing w:before="120" w:after="0"/><w:outlineLvl w:val="1"/>', letra('Arial', 22, '17161A', '<w:b/><w:bCs/>'), { sigue: 'Detalle' })
      + est('Detalle', 'Detalle', '<w:spacing w:before="0" w:after="40"/>', letra('Arial', 20, '5C5A57'), { propio: 1 }) + est('ListBullet', 'List Bullet', '<w:numPr><w:ilvl w:val="0"/><w:numId w:val="1"/></w:numPr><w:spacing w:before="0" w:after="20"/><w:ind w:left="284" w:hanging="227"/>', '') + '</w:styles>',
    'word/document.xml': cab + `<w:document ${w}><w:body>${cuerpo}<w:sectPr><w:pgSz w:w="12240" w:h="15840"/><w:pgMar w:top="1200" w:right="1240" w:bottom="1100" w:left="1240" w:header="600" w:footer="600" w:gutter="0"/></w:sectPr></w:body></w:document>`
  });
}

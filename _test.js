// Verificación automática de la app (se elimina después de correr).
const fs = require('fs');
const path = require('path');
const dir = __dirname;
const dataJs = fs.readFileSync(path.join(dir, 'preguntas.js'), 'utf8');
const html = fs.readFileSync(path.join(dir, 'index.html'), 'utf8');
const inline = html.match(/<script>([\s\S]*?)<\/script>/)[1];

function El(tag) {
  const el = {
    tagName: tag, children: [], disabled: false,
    style: { setProperty(k, v) { this[k] = v; } },
    _text: '', _html: '', _h: {},
    appendChild(c) { el.children.push(c); c.parent = el; return c; },
    addEventListener(t, fn) { (el._h[t] = el._h[t] || []).push(fn); },
    click() { if (el.disabled) return; (el._h.click || []).forEach(fn => fn({ preventDefault() {} })); },
    querySelectorAll(sel) { return el.children.filter(c => c.className && c.className.includes(sel.replace('.', ''))); },
    querySelector(sel) { return el.children.find(c => (c.id && sel.includes(c.id)) || (c.className && c.className.includes(sel.replace('.', '')))); },
    get textContent() { return el._text; },
    set textContent(v) { el._text = String(v); el.children = []; },
    get innerHTML() { return el._html; },
    set innerHTML(v) { el._html = String(v); el.children = []; if (v === '') el._text = ''; },
  };
  const set = new Set();
  el.classList = {
    add: (...c) => c.forEach(x => set.add(x)),
    remove: (...c) => c.forEach(x => set.delete(x)),
    contains: c => set.has(c),
    toggle: (c, f) => { const on = f === undefined ? !set.has(c) : !!f; on ? set.add(c) : set.delete(c); return on; },
  };
  Object.defineProperty(el, 'className', {
    get: () => [...set].join(' '),
    set: (v) => { set.clear(); String(v).split(/\s+/).filter(Boolean).forEach(x => set.add(x)); },
  });
  return el;
}
const registry = new Map();
const getEl = (id) => { if (!registry.has(id)) registry.set(id, El('div')); return registry.get(id); };
const documentStub = { getElementById: getEl, createElement: t => El(t), addEventListener() {} };
['view-inicio','view-quiz','view-resultado','view-historial','modes','hist-resumen','btn-historial',
 'progress','counter','btn-salir','q-body','feedback','btn-next','ring','pct','aciertos','verdict',
 'verdict-sub','meta-sesion','bars','btn-repetir','btn-inicio','btn-historial-2','guardado-nota',
 'stats','tabla-historial','btn-volver','btn-borrar','toast','btn-explorar-biblioteca','btn-tutor-top',
 'btn-tutor-resultado','modal-tutor','modal-area-pill','tutor-tema-title','btn-volver-pregunta-tema',
 'tutor-desc-concepto','tutor-desc-regla','tutor-desc-pasos','tutor-card-razonamiento',
 'tutor-card-ejemplo','tutor-ejemplo-content','btn-cerrar-tutor','btn-tutor-entendido',
 'btn-tutor-resolver','tutor-search-input','tutor-search-list','btn-clear-search','modal-scroll-body',
 'quiz-timer','card-ceneval','ceneval-grid','ceneval-verdict','card-errores-sesion','lista-errores-sesion',
 'card-debiles','lista-debiles','btn-practicar-debiles','card-subareas','subareas-bars',
 'btn-calc-top','btn-flag-top','btn-map-top','sim-map-drawer','sim-map-summary','sim-map-grid',
 'btn-sim-filter','btn-sim-close-map','btn-prev','btn-entregar-sim','modal-calc','btn-cerrar-calc',
 'calc-tab-sci','calc-tab-bases','calc-tab-pad','calc-pane-sci','calc-pane-bases','calc-pane-pad',
 'calc-expr','calc-result','calc-keys','conv-dec','conv-bin','conv-hex','conv-oct','conv-cidr',
 'conv-cidr-out','calc-scratchpad','btn-clear-pad'].forEach(getEl);

getEl('view-quiz').className = 'hidden';
getEl('view-resultado').className = 'hidden';
getEl('view-historial').className = 'hidden';
getEl('modal-tutor').className = 'hidden';

const store = new Map();
const localStorageStub = { getItem: k => (store.has(k) ? store.get(k) : null), setItem: (k, v) => store.set(k, String(v)), removeItem: k => store.delete(k) };
const api = new Function('window','document','localStorage','confirm','setTimeout','clearTimeout',
  dataJs + '\n' + inline + '\n;return { BANCO: BANCO, BIBLIOTECA_TEMAS: BIBLIOTECA_TEMAS, buscarTemasEnBiblioteca: buscarTemasEnBiblioteca };')(
  { scrollTo() {} }, documentStub, localStorageStub, () => true,
  fn => setTimeout(fn, 3), id => clearTimeout(id));

const fail = [];
const check = (c, m) => { if (!c) fail.push(m); };

check(api.BANCO.length === 305, 'banco total esperado 305, hay ' + api.BANCO.length);
const alg = api.BANCO.filter(q => q.area === 'algoritmia').length;
check(alg === 66, 'reactivos de algoritmia esperados 66, hay ' + alg);
const base = api.BANCO.filter(q => q.area === 'base').length;
check(base === 54, 'reactivos de base esperados 54, hay ' + base);
const app = api.BANCO.filter(q => q.area === 'aplicacion').length;
check(app === 64, 'reactivos de aplicacion esperados 64, hay ' + app);
const intel = api.BANCO.filter(q => q.area === 'inteligente').length;
check(intel === 52, 'reactivos de inteligente esperados 52, hay ' + intel);
const len = api.BANCO.filter(q => q.area === 'lenguaje').length;
check(len === 69, 'reactivos de lenguaje esperados 69, hay ' + len);

const innov = api.BANCO.filter(q => q.tipo === 'choice2' || q.tipo === 'order' || q.tipo === 'inline_choice').length;
check(innov === 31, 'reactivos de innovación esperados 31, hay ' + innov);

check(getEl('modes').children.length === 11, 'modos esperados 11, hay ' + getEl('modes').children.length);

// Probar búsqueda en la biblioteca de temas (incluyendo temas nuevos Guía Dic 2026)
const busquedaHash = api.buscarTemasEnBiblioteca('hash');
check(busquedaHash.length >= 1, 'buscador debe encontrar temas con "hash": ' + busquedaHash.length);
const busquedaOSI = api.buscarTemasEnBiblioteca('OSI');
check(busquedaOSI.length >= 1, 'buscador debe encontrar temas con "OSI": ' + busquedaOSI.length);
const busquedaISO = api.buscarTemasEnBiblioteca('27001');
check(busquedaISO.length >= 1, 'buscador debe encontrar temas con "27001": ' + busquedaISO.length);

function responderPreguntaActual(i) {
  const inlineBox = getEl('q-body').children.find(c => c.className === 'inline-choice-box');
  const opts = getEl('q-body').children.find(c => c.className === 'opts');
  const act = getEl('q-body').children.find(c => c.className === 'innov-actions');
  if (inlineBox && act) {
    inlineBox.children.filter(c => c.tagName === 'select').forEach(sel => {
      sel.value = '0';
      (sel._h.change || []).forEach(fn => fn({ target: sel }));
    });
    act.children[0].click();
  } else if (act) {
    // choice2 o order: seleccionar opciones necesarias y confirmar
    if (act.children.length === 1) {
      opts.children[0].click();
      opts.children[1].click();
      act.children[0].click();
    } else {
      opts.children.forEach(b => b.click());
      act.children[0].click();
    }
  } else {
    opts.children[i % 3].click();
  }
}

// modo "Algoritmia · repaso corto" (índice 1)
getEl('modes').children[1].click();
check(getEl('counter').textContent === '1 / 15', 'repaso corto debe tener 15 reactivos: ' + getEl('counter').textContent);
for (let i = 0; i < 15; i++) {
  responderPreguntaActual(i);
  check(getEl('feedback').classList.contains('show'), 'feedback en pregunta ' + (i+1));
  getEl('btn-next').click();
}
check(!getEl('view-resultado').classList.contains('hidden'), 'debe mostrarse el resultado');
const db = JSON.parse(localStorageStub.getItem('egel_practica_v1'));
check(db && db.sesiones.length === 1, 'debe haber una sesión guardada');
check(db.sesiones[0].modo === 'algoritmia15', 'modo guardado: ' + db.sesiones[0].modo);
check(db.progreso && Object.keys(db.progreso).length >= 15, 'debe registrar progreso SRS por reactivo');

// modo completo (índice 7)
getEl('btn-volver').click();
getEl('modes').children[7].click();
check(getEl('counter').textContent === '1 / 254', 'sesión completa debe tener 254: ' + getEl('counter').textContent);

// modo repaso inteligente SRS (índice 8)
getEl('btn-salir').click();
getEl('modes').children[8].click();
check(getEl('counter').textContent === '1 / 20', 'repaso SRS debe tener 20 reactivos: ' + getEl('counter').textContent);

// modo simulacro EGEL (índice 9)
getEl('btn-salir').click();
getEl('modes').children[9].click();
check(getEl('counter').textContent === '1 / 50', 'simulacro EGEL debe tener 50 reactivos: ' + getEl('counter').textContent);
check(getEl('btn-tutor-top').classList.contains('hidden'), 'el tutor debe estar oculto en simulacro');

console.log(fail.length ? 'FALLAS:\n- ' + fail.join('\n- ') : 'OK: banco expandido (254 reactivos), SRS, simulacro e innovación verificados');
if (typeof process !== 'undefined') process.exit(fail.length ? 1 : 0);

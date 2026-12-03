// Verificación del banco, los modos de práctica y los resultados desde la interfaz.
const fs = require('fs');
const vm = require('node:vm');
const path = require('path');
const dir = __dirname;
const dataJs = fs.readFileSync(path.join(dir, 'preguntas.js'), 'utf8');
const html = fs.readFileSync(path.join(dir, 'index.html'), 'utf8');
const inline = html.match(/<script>([\s\S]*?)<\/script>/)[1];

function El(tag) {
  const el = {
    tagName: tag, children: [], disabled: false, attributes: {}, open: false,
    setAttribute(name, value) { this.attributes[name] = String(value); },
    getAttribute(name) { return this.attributes[name] ?? null; },
    showModal() { this.open = true; },
    close() { this.open = false; },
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
 'btn-examen-rapido','examen-50','examen-140','examen-200','btn-reanudar-sesion','card-reanudar',
 'sim-review','sim-review-summary','btn-sim-pending','btn-sim-review','btn-sim-submit','btn-sim-back','btn-sim-stay',
 'progress','counter','btn-regresar','q-body','feedback','btn-next','ring','pct','aciertos','verdict',
 'verdict-sub','meta-sesion','bars','btn-repetir','btn-inicio','btn-historial-2','guardado-nota',
 'stats','tabla-historial','btn-volver','btn-borrar','toast','btn-explorar-biblioteca','btn-tutor-top',
 'btn-tutor-resultado','modal-tutor','modal-area-pill','tutor-tema-title','btn-volver-pregunta-tema',
 'tutor-desc-concepto','tutor-desc-regla','tutor-desc-pasos','tutor-card-razonamiento',
 'tutor-card-ejemplo','tutor-ejemplo-content','btn-cerrar-tutor','btn-tutor-entendido',
 'btn-tutor-resolver','tutor-search-input','tutor-search-list','btn-clear-search','modal-scroll-body',
 'quiz-timer','card-errores-sesion','lista-errores-sesion',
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
// Controlar el reloj de la interfaz permite probar el avance y su cancelación sin esperas reales.
let reloj = 0;
let siguienteId = 0;
const pendientes = new Map();
function programar(fn, demora = 0) {
  const id = ++siguienteId;
  pendientes.set(id, {fn, instante: reloj + demora});
  return id;
}
function avanzarReloj(ms) {
  const fin = reloj + ms;
  while (true) {
    const proximo = [...pendientes].sort((a, b) => a[1].instante - b[1].instante)[0];
    if (!proximo || proximo[1].instante > fin) break;
    const [id, tarea] = proximo;
    pendientes.delete(id);
    reloj = tarea.instante;
    tarea.fn();
  }
  reloj = fin;
}
const cancelar = id => pendientes.delete(id);
const context = vm.createContext({
  window: { scrollTo() {}, setTimeout: programar, clearTimeout: cancelar }, document: documentStub, localStorage: localStorageStub,
  confirm: () => true, fetch: async () => ({ ok:true, json:async () => ({}) }),
  setTimeout: programar, clearTimeout: cancelar,
}, { codeGeneration: { strings:false, wasm:false } });
const api = vm.runInContext(dataJs + '\n' + inline + '\n;({ BANCO, BIBLIOTECA_TEMAS, buscarTemasEnBiblioteca })', context);

const fail = [];
const check = (c, m) => { if (!c) fail.push(m); };

const esperadosPorArea = { algoritmia:66, base:54, aplicacion:65, inteligente:53, lenguaje:69 };
const totalEsperado = Object.values(esperadosPorArea).reduce((suma, n) => suma + n, 0);
check(api.BANCO.length === totalEsperado, 'El total del banco debe ser ' + totalEsperado);
for (const [area, esperados] of Object.entries(esperadosPorArea)) {
  const cantidad = api.BANCO.filter(q => q.area === area).length;
  check(cantidad === esperados, area + ': se esperaban ' + esperados + ' reactivos y hay ' + cantidad);
}

const innov = api.BANCO.filter(q => q.tipo === 'choice2' || q.tipo === 'order' || q.tipo === 'inline_choice').length;
check(innov === 31, 'reactivos de innovación esperados 31, hay ' + innov);

check(getEl('modes').children.length === 9, 'Se esperaban nueve modos personales');
for (const id of ['examen-50', 'examen-140', 'examen-200', 'btn-examen-rapido', 'btn-regresar', 'btn-prev', 'btn-next']) {
  check(html.includes('id="' + id + '"'), 'Falta el control ' + id);
}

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

const leerActiva = () => JSON.parse(localStorageStub.getItem('egel_sesion_activa_v1'));
const leerHistorial = () => JSON.parse(localStorageStub.getItem('egel_practica_v1'));
function ordenEnPantalla() {
  const cuerpo = getEl('q-body').children;
  const huecos = cuerpo.find(el => el.className === 'inline-choice-box');
  if (huecos) {
    return JSON.stringify(huecos.children.filter(el => el.tagName === 'select')
      .map(sel => sel.children.slice(1).map(op => op.textContent)));
  }
  const opciones = cuerpo.find(el => el.className === 'opts');
  return JSON.stringify(opciones.children.map(b => b.children[1].textContent));
}

function regresarYReanudar() {
  const orden = ordenEnPantalla();
  const posicion = getEl('counter').textContent;
  const ids = leerActiva().ids;
  getEl('btn-regresar').click();
  check(!getEl('view-inicio').classList.contains('hidden'), 'Regresar debe mostrar el inicio');
  check(!getEl('card-reanudar').classList.contains('hidden'), 'Se debe poder reanudar desde inicio');
  getEl('btn-reanudar-sesion').click();
  check(getEl('counter').textContent === posicion, 'Reanudar conserva la posición ' + posicion);
  check(JSON.stringify(leerActiva().ids) === JSON.stringify(ids), 'Reanudar conserva el orden de reactivos');
  check(ordenEnPantalla() === orden, 'Reanudar conserva el orden visible de las opciones en ' + posicion);
}

// La revisión de una respuesta ya calificada permite volver al siguiente reactivo pendiente.
getEl('modes').children[1].click();
check(getEl('counter').textContent === '1 / 15', 'El repaso corto debe tener 15 reactivos');
responderPreguntaActual(0);
check(getEl('feedback').classList.contains('show'), 'Feedback en la primera pregunta');
const primerProgreso = localStorageStub.getItem('egel_practica_v1');
getEl('btn-next').click();
check(getEl('counter').textContent === '2 / 15', 'Después de responder se avanza al segundo reactivo');
const ordenSegundo = ordenEnPantalla();
getEl('btn-prev').click();
check(getEl('counter').textContent === '1 / 15', 'Anterior vuelve al primer reactivo');
check(!getEl('q-body').children.some(el => el.className === 'opts' || el.className === 'inline-choice-box'),
  'Una respuesta calificada es de solo lectura');
check(!getEl('btn-next').disabled, 'Siguiente sigue activo al revisar la respuesta');
check(getEl('feedback').classList.contains('show'), 'La revisión conserva la explicación');
getEl('btn-next').click();
check(getEl('counter').textContent === '2 / 15' && ordenEnPantalla() === ordenSegundo, 'Siguiente recupera el reactivo pendiente');
regresarYReanudar();
check(leerActiva().respuestas.length === 1, 'Revisar y reanudar mantiene una sola respuesta');
check(localStorageStub.getItem('egel_practica_v1') === primerProgreso, 'Revisar y reanudar no cambia SRS ni crea otra sesión');
for (let i = 1; i < 15; i++) {
  responderPreguntaActual(i);
  check(getEl('feedback').classList.contains('show'), 'Feedback en pregunta ' + (i+1));
  getEl('btn-next').click();
}
check(!getEl('view-resultado').classList.contains('hidden'), 'Debe mostrarse el resultado');
const db = leerHistorial();
check(db.sesiones.length === 1 && db.sesiones[0].total === 15, 'Debe haber una sesión con quince respuestas');
check(db.sesiones[0].modo === 'algoritmia15', 'Modo guardado: ' + db.sesiones[0].modo);
check(Object.keys(db.progreso).length === 15, 'Debe registrar quince reactivos de progreso SRS');
getEl('btn-inicio').click();
getEl('modes').children[7].click();
check(getEl('counter').textContent === '1 / ' + totalEsperado, 'Tamaño del banco completo en pantalla');
getEl('btn-regresar').click();
getEl('modes').children[8].click();
check(getEl('counter').textContent === '1 / 20', 'Repaso SRS debe tener 20 reactivos');
getEl('btn-regresar').click();

// La primera prueba usa el valor predeterminado. Las otras cambian la longitud antes de iniciar.
const porId = new Map(api.BANCO.map(q => [q.id, q]));
for (const [total, disciplinares, tiempo] of [[50, 35, 8100], [140, 140, 25200], [200, 140, 32400]]) {
  const titulo = 'Simulacro de ' + total;
  if (total !== 50) getEl('examen-' + total).click();
  getEl('btn-examen-rapido').click();
  const snap = JSON.parse(localStorageStub.getItem('egel_sesion_activa_v1'));
  const reactivos = snap.ids.map(id => porId.get(id));
  check(snap.simulacro && snap.limiteSeg === tiempo, titulo + ': temporizador y modo de examen');
  check(getEl('counter').textContent === '1 / ' + total && new Set(snap.ids).size === total, titulo + ': tamaño y preguntas únicas');
  check(getEl('btn-tutor-top').classList.contains('hidden'), titulo + ': el tutor debe permanecer oculto');
  check(reactivos.slice(0, disciplinares).every(q => q.area !== 'lenguaje'), titulo + ': sección disciplinar');
  check(reactivos.slice(disciplinares).every(q => q.area === 'lenguaje'), titulo + ': sección transversal');
  if (disciplinares === 140) {
    const porSubarea = {};
    for (const q of reactivos.slice(0, disciplinares)) porSubarea[q.subarea] = (porSubarea[q.subarea] || 0) + 1;
    check(Object.keys(porSubarea).length === 14 && Object.values(porSubarea).every(n => n === 10), titulo + ': diez por subárea');
  }
  if (total === 200) {
    const lectoras = reactivos.filter(q => q.subarea === '5.1 Comprensión lectora').length;
    check(lectoras === 30 && total - disciplinares - lectoras === 30, titulo + ': equilibrio de Lenguaje');
    getEl('sim-map-grid').children[disciplinares].click();
    check(getEl('q-body').children[0].textContent.includes('Sección transversal'), titulo + ': etiqueta de Lenguaje');
  }
  const indice = reactivos.findIndex(q => (q.tipo || 'single') === 'single' && q.area !== 'lenguaje');
  getEl('sim-map-grid').children[indice].click();
  check(getEl('q-body').children[0].textContent.includes('Sección disciplinar'), titulo + ': etiqueta de Computación');
  const q = reactivos[indice];
  function marcarCorrecta() {
    const opciones = getEl('q-body').children.find(c => c.className === 'opts');
    opciones.children.find(b => b.children[1].textContent === q.opts[q.a]).click();
  }
  marcarCorrecta();
  avanzarReloj(549);
  check(getEl('counter').textContent === (indice + 1) + ' / ' + total, titulo + ': respeta la pausa de lectura');
  avanzarReloj(1);
  check(getEl('counter').textContent === (indice + 2) + ' / ' + total, titulo + ': avanza una sola pregunta');
  getEl('btn-prev').click();
  marcarCorrecta();
  getEl('btn-sim-stay').click();
  avanzarReloj(1000);
  check(getEl('counter').textContent === (indice + 1) + ' / ' + total, titulo + ': permite cancelar el autoavance');
  regresarYReanudar();
  check(Object.keys(leerActiva().simDrafts).length === 1, titulo + ': conserva una sola respuesta al reanudar');
  const lista = getEl('q-body').children.find(el => el.className === 'opts');
  const seleccion = lista.children.filter(el => el.classList.contains('selected'));
  check(seleccion.length === 1 && seleccion[0].children[1].textContent === q.opts[q.a],
    titulo + ': reanudar conserva la opción elegida');
  getEl('btn-entregar-sim').click();
  check(getEl('sim-review').open && leerActiva() !== null, titulo + ': revisar aún no entrega');
  const resumen = getEl('sim-review-summary').textContent;
  check(resumen.includes('Contestadas: 1 de ' + total) && resumen.includes('Pendientes: ' + (total - 1)),
    titulo + ': el resumen distingue las respuestas de las pendientes');
  getEl('btn-sim-pending').click();
  const pendiente = indice === 0 ? 2 : 1;
  check(!getEl('sim-review').open && getEl('counter').textContent === pendiente + ' / ' + total, titulo + ': primera pendiente');
  getEl('btn-sim-filter').click();
  getEl('sim-map-grid').children.find(b => b.textContent === String(total)).click();
  getEl('btn-next').click();
  check(getEl('sim-review').open, titulo + ': última pregunta abre la revisión');
  getEl('btn-sim-back').click();
  check(!getEl('sim-review').open && leerActiva() !== null, titulo + ': volver permite seguir respondiendo');
  getEl('btn-entregar-sim').click();
  getEl('btn-sim-review').click();
  check(!getEl('sim-review').open && !getEl('sim-map-drawer').classList.contains('hidden'),
    titulo + ': revisar muestra el mapa y mantiene la sesión abierta');
  getEl('btn-sim-close-map').click();
  getEl('btn-entregar-sim').click();
  const antesDeEntregar = JSON.parse(localStorageStub.getItem('egel_practica_v1')).progreso;
  getEl('btn-sim-submit').click();
  const trasEntregar = JSON.parse(localStorageStub.getItem('egel_practica_v1')).progreso;
  check(reactivos.every(r => r.id === q.id || JSON.stringify(antesDeEntregar[r.id]) === JSON.stringify(trasEntregar[r.id])),
    titulo + ': las omisiones no registran intentos ni errores de confianza');
  check(!getEl('view-resultado').classList.contains('hidden'), titulo + ': entrega con preguntas pendientes');
  check(getEl('aciertos').textContent === '1 / ' + total, titulo + ': puntaje de práctica');
  check(getEl('verdict').textContent === 'Aciertos de práctica', titulo + ': identificación del resultado');
  if (total !== disciplinares) {
    check(getEl('verdict-sub').textContent.includes('Disciplinar: 1/' + disciplinares), titulo + ': desglose disciplinar');
    check(getEl('verdict-sub').textContent.includes('Lenguaje y Comunicación: 0/' + (total - disciplinares)), titulo + ': desglose de Lenguaje');
  }
  const numeros = getEl('bars').children.map(row => row.children[2].textContent);
  check(numeros.every(n => /^\d+\/\d+ · \d+%$/.test(n)), titulo + ': solo aciertos y porcentajes por área');
  getEl('btn-inicio').click();
}

// La entrada de teclado usa el mismo analizador que el botón «=».
const calc = getEl('calc-expr');
for (const [expression, expected] of [
  ['2+3*4', '14'], ['(2+3)*4', '20'], ['8/4/2', '1'], ['2^3^2', '512'],
  ['-2^2', '-4'], ['(-2)^2', '4'], ['2^-3', '0.125'], ['2**3', '8'],
  ['sqrt(fact(4)+1)', '5'], ['nCr(5,2)+nPr(4,2)', '22'], ['fact(0)', '1'],
  ['log2(1024)+log10(100)+ln(e)', '13'], ['sin(pi/2)+cos(0)+abs(-3)', '5'],
  ['tan(0)', '0'], ['1e-3 + .25', '0.251'], ['', '0'], ['sqrt(-1)', 'Error matemático'],
  ['1/0', 'Error matemático'], ['nCr(2)', 'Error de sintaxis'], ['abs(1,2)', 'Error de sintaxis'],
  ['2 3', 'Error de sintaxis'], ['(3+4', 'Error de sintaxis'], ['funcion(2)', 'Error de sintaxis'],
  ['1'.repeat(513), 'Expresión demasiado larga'],
]) {
  calc.value = expression;
  calc._h.keydown.forEach(fn => fn({key:'Enter', target:calc, preventDefault() {}}));
  check(getEl('calc-result').textContent === '= ' + expected, 'Calculadora: ' + expression + ' → ' + getEl('calc-result').textContent);
}

getEl('examen-50').click();
getEl('btn-examen-rapido').click();
check(getEl('counter').textContent === '1 / 50', 'El selector debe poder volver de 200 a 50 reactivos');

console.log(fail.length ? 'FALLAS:\n- ' + fail.join('\n- ') : 'OK: banco, navegación, reanudación, SRS, autoavance y revisión de 50, 140 y 200 reactivos');
if (typeof process !== 'undefined') process.exit(fail.length ? 1 : 0);

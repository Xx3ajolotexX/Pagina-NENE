/* ===== MENÚ: [identificador, título, submenús] ===== */
const MENU = [
  ['inicio','Inicio'],
  ['institucion','Nuestra institución',[['resena','Reseña histórica'],['mision','Misión'],['vision','Visión'],['filosofia','Filosofía'],['identidad','Identidad institucional'],['valores','Valores institucionales'],['gobierno','Gobierno escolar'],['organigrama','Organigrama']]],
  ['documentos','Documentos institucionales',[['pei','PEI (Proyecto Educativo Institucional)'],['siee','SIEE (Sistema de Evaluación)'],['manual','Manual de convivencia']]],
  ['dependencias','Dependencias',[['directivos','Directivos'],['administrativo','Personal administrativo'],['docentes','Docentes'],['estudiantes','Estudiantes']]],
  ['academica','Estructura académica'],
  ['proyectos','Proyectos'],
  ['egresados','Egresados'],
  ['matriculas','Matrículas',[['requisitos','Requisitos'],['cronograma','Cronograma']]],
  ['eventos-avisos','Eventos y avisos',[['eventos','Eventos institucionales'],['avisos','Avisos']]],
  ['contacto','Contáctenos']
];

/* ===== PERSONAL: complete los datos aquí. Foto: 'img/docentes/nombre.jpg' ===== */
const persona = (cargo) => ({ cargo, nombre:'', correo:'', areas:'', foto:'' });
const DIRECTIVOS = [persona('Rectora')];
const ADMINISTRATIVO = [persona('Secretaria'), persona('Servicios generales')];
const ORIENTADOR = [persona('Docente orientador')];
const PREESCOLAR = [persona('Preescolar')];
const PRIMARIA = Array.from({length:7}, () => persona('Primaria'));
const SECUNDARIA = Array.from({length:11}, () => persona('Secundaria'));

/* ===== TEXTOS: escriba entre comillas invertidas el contenido de cada página.
   Ejemplo:  mision: `<p>Nuestra misión es...</p>`,  ===== */
const TEXTOS = {
};

const pendiente = (t='Información próximamente.') => `<div class="caja pendiente">${t}</div>`;
const rejilla = (items) => `<div class="rejilla">${items.join('')}</div>`;
const ficha = (p, conAreas) => `<article class="caja ficha">
  <div class="foto">${p.foto ? `<img src="${p.foto}" alt="${p.nombre}">` : 'Sin foto'}</div>
  <h3>${p.nombre || 'Nombre por completar'}</h3>
  <p><strong>${p.cargo}</strong></p>
  ${conAreas ? `<p>${p.areas || 'Áreas por completar'}</p>` : ''}
  <p>${p.correo ? `<a href="mailto:${p.correo}">${p.correo}</a>` : 'Correo por completar'}</p>
</article>`;
const fichas = (lista, areas) => rejilla(lista.map(p => ficha(p, areas)));
const enlaces = (lista) => rejilla(lista.map(([id,t]) => `<a class="caja" href="#${id}">${t}</a>`));
const bloques = (titulos) => rejilla(titulos.map(t => `<div class="caja pendiente"><h3>${t}</h3><p>Información próximamente.</p></div>`));

const ESPECIALES = {
  inicio: () => `<section class="portada"><h1>Bienvenidos a la Institución Educativa Rural El Saltillo</h1></section>
    <h2>Accesos rápidos</h2>${enlaces([['requisitos','Requisitos de matrícula'],['cronograma','Cronograma de matrículas'],['manual','Manual de convivencia'],['docentes','Nuestros docentes']])}
    <h2>Avisos recientes</h2>${TEXTOS.avisos || pendiente('Aún no hay avisos publicados.')}`,
  directivos: () => fichas(DIRECTIVOS),
  administrativo: () => fichas(ADMINISTRATIVO),
  docentes: () => [['Preescolar',PREESCOLAR],['Primaria',PRIMARIA],['Secundaria',SECUNDARIA],['Orientación escolar',ORIENTADOR]]
    .map(([t,l]) => `<h2>${t}</h2>${fichas(l,true)}`).join(''),
  estudiantes: () => bloques(['Preescolar','Básica primaria','Básica secundaria','Media']),
  academica: () => bloques(['Área 1 y su plan de estudios','Área 2 y su plan de estudios','Área 3 y su plan de estudios']),
  proyectos: () => bloques(['Proyecto 1','Proyecto 2','Proyecto 3']),
  egresados: () => pendiente('Aquí irá la galería de promociones de grado 11, organizada por año.'),
  contacto: () => bloques(['Dirección','Teléfono','Correo electrónico','Horario de atención'])
};

/* ===== Funcionamiento (no es necesario modificarlo) ===== */
const nav = document.getElementById('menu');
const abrir = document.getElementById('abrir');
const main = document.getElementById('contenido');
const titulos = {};

nav.innerHTML = '<ul>' + MENU.map(([id,t,sub]) => {
  titulos[id] = t;
  if (!sub) return `<li><a href="#${id}">${t}</a></li>`;
  sub.forEach(([i,s]) => titulos[i] = s);
  return `<li><button aria-expanded="false">${t} ▾</button><ul>${sub.map(([i,s]) => `<li><a href="#${i}">${s}</a></li>`).join('')}</ul></li>`;
}).join('') + '</ul>';

function cerrar() {
  nav.querySelectorAll('li.abierto').forEach(li => {
    li.classList.remove('abierto');
    li.firstChild.setAttribute('aria-expanded', false);
  });
}
nav.addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  const estaba = b.parentElement.classList.contains('abierto');
  cerrar();
  b.parentElement.classList.toggle('abierto', !estaba);
  b.setAttribute('aria-expanded', !estaba);
});
document.addEventListener('click', e => { if (!nav.contains(e.target)) cerrar(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') cerrar(); });
abrir.addEventListener('click', () => abrir.setAttribute('aria-expanded', nav.classList.toggle('visible')));

function mostrar() {
  let id = location.hash.slice(1);
  if (!titulos[id]) id = 'inicio';
  const cuerpo = ESPECIALES[id] ? ESPECIALES[id]() : (TEXTOS[id] || pendiente());
  main.innerHTML = (id === 'inicio' ? '' : `<h1>${titulos[id]}</h1>`) + cuerpo;
  cerrar();
  document.activeElement.blur();
  nav.classList.remove('visible');
  abrir.setAttribute('aria-expanded', false);
  window.scrollTo(0, 0);
}
window.addEventListener('hashchange', mostrar);
mostrar();

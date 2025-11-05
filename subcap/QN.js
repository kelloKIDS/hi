const idiomaActual = document.getElementById('idioma');
const ListaIdioma = document.getElementById('idiomas');
const idiomas = document.getElementsByClassName('opcion');

idiomaActual.addEventListener('click', () => {
  ListaIdioma.classList.toggle('toggle');
});

Array.from(idiomas).forEach((opcion) => {
  opcion.addEventListener('click', () => {
    const idioma = opcion.querySelector('span').textContent.toLowerCase();
    establecerIdiomaQuienes(idioma);
  });
});

function establecerIdiomaQuienes(idioma) {
  // normalizar variantes (ej. "en-US", "english", "usa", "ingles") a 'usa' o 'latino'
  function normalizeIdioma(input) {
    if (!input) return 'latino';
    const s = input.toString().toLowerCase();
    if (s === 'usa' || s === 'en' || s.startsWith('en-') || s.includes('english') || s.includes('eeuu') || s.includes('usa')) return 'usa';
    return 'latino';
  }

  const lang = normalizeIdioma(idioma);
  console.log('establecerIdiomaQuienes: recibido=', idioma, 'normalizado=', lang);
  idiomaActual.querySelector('img').src = `banderas/${lang}.svg`;

  // actualizar variable global para uso en mostrarImagen
  idiomaSeleccionado = lang;

  // ocultar todas las imágenes al cambiar idioma y resetear la imagen visible
  document.querySelectorAll('.imagenes img').forEach(img => img.style.display = 'none');
  imageVisible = 0;
  
  const titulo = document.getElementById('titulo-qn');
  const bienvenida = document.getElementById('bienvenida-qn');
  const texto1 = document.getElementById('texto-qn1');
  const texto2 = document.getElementById('texto-qn2');
  const footer = document.getElementById('footer-qn');

  const inicio = document.getElementById('inicio-qn');
  const quienes = document.getElementById('quienes-qn');
  const intro = document.getElementById('intro-qn');
  const logo = document.getElementById('logo-qn');
  const cronograma = document.getElementById('cronograma-qn');
  const actividades = document.getElementById('actividades-qn');
  const actCrono = document.getElementById('act-crono-qn');
  const actLogo = document.getElementById('act-logo-qn');
  const contacto = document.getElementById('contacto-qn');
  const menu_perfiles = document.getElementById('menu_perfiles');
  const menu_evidencias = document.getElementById('menu_evidencias');

  function getByIdVariants(...ids) {
    for (const id of ids) {
      const el = document.getElementById(id);
      if (el) return el;
    }
    return null;
  }

  const objetivoGeneral = getByIdVariants('ObjetivoGeneral', 'objetivoGeneral', 'objetivogeneral');
  const objetivosEspecificos = getByIdVariants('ObjetivosEspecificos', 'objetivosEspecificos', 'objetivosespecificos');
  const Mision = getByIdVariants('Mision', 'mision');
  const Vision = getByIdVariants('Vision', 'vision');
  const Dofa = getByIdVariants('Dofa', 'dofa');
  const Proble = getByIdVariants('Proble', 'proble');
  const Teoria = getByIdVariants('Teoria', 'teoria');


  // debug: mostrar qué elementos se encontraron
  console.log('Elementos encontrados:', {
    objetivoGeneral: !!objetivoGeneral,
    objetivosEspecificos: !!objetivosEspecificos,
    Mision: !!Mision,
    Vision: !!Vision,
    Dofa: !!Dofa,
    Proble: !!Proble,
    Teoria: !!Teoria
  });

  if (lang === 'usa') {
    if (titulo) titulo.textContent = 'HELLO KIDS!!';
    if (bienvenida) bienvenida.textContent = 'Welcome to our website kids!';
    if (texto1) texto1.textContent = 'In this section, you can see what our mission or purpose will be throughout the implementation of the website, application, and game that we will be applying.';
    if (texto2) texto2.textContent = 'We want you to learn, explore, and have fun while discovering new things!';
    if (footer) footer.textContent = '© Sharon Prieto | Angie Perlaza | 2025';
    if (inicio) inicio.textContent = 'HOME PAGE';
    if (quienes) quienes.textContent = 'ABOUT US';
    if (intro) intro.textContent = 'INTRODUCTION';
    if (logo) logo.textContent = 'Our Logo';
    if (cronograma) cronograma.textContent = 'Schedule';
    if (actividades) actividades.textContent = 'ACTIVITIES';
    if (actCrono) actCrono.textContent = 'Schedule';
    if (actLogo) actLogo.textContent = 'Our Logo';
    if (contacto) contacto.textContent = 'CONTACT';
    if (menu_perfiles) menu_perfiles.textContent = 'PROFILES';
    if (menu_evidencias) menu_evidencias.textContent = 'EVIDENCES';
    if (objetivoGeneral) objetivoGeneral.textContent = 'GENERAL OBJECTIVE';
    if (objetivosEspecificos) objetivosEspecificos.textContent = 'SPECIFIC OBJECTIVES';
    if (Mision) Mision.textContent = 'MISSION';
    if (Vision) Vision.textContent = 'VISION';
    if (Dofa) Dofa.textContent = 'SWOT ANALYSIS';
    if (Proble) Proble.textContent = 'PROBLEM STATEMENT';
    if (Teoria) Teoria.textContent = 'THEORY OF COLOR';
  } else {
    if (titulo) titulo.textContent = '¡HOLA NIÑOS!';
    if (bienvenida) bienvenida.textContent = '¡Bienvenidos a nuestra página!';
    if (texto1) texto1.textContent = 'En esta sección podrás ver cuál será nuestra misión o propósito durante la implementación de la página web, aplicación y juego que estaremos aplicando.';
    if (texto2) texto2.textContent = '¡Queremos que aprendas, explores y te diviertas mientras descubres cosas nuevas!';
    if (footer) footer.textContent = '© Sharon Prieto | Angie Perlaza | 2025';
    if (inicio) inicio.textContent = 'PÁGINA DE INICIO';
    if (quienes) quienes.textContent = 'QUIENES SOMOS';
    if (intro) intro.textContent = 'INTRODUCCIÓN';
    if (logo) logo.textContent = 'Nuestro logo';
    if (cronograma) cronograma.textContent = 'Cronograma';
    if (actividades) actividades.textContent = 'ACTIVIDADES';
    if (actCrono) actCrono.textContent = 'Cronograma';
    if (actLogo) actLogo.textContent = 'Nuestro Logo';
    if (contacto) contacto.textContent = 'CONTACTO';
    if (menu_perfiles) menu_perfiles.textContent = 'PERFILES';
    if (menu_evidencias) menu_evidencias.textContent = 'EVIDENCIAS';
    if (objetivoGeneral) objetivoGeneral.textContent = 'OBJETIVO GENERAL';
    if (objetivosEspecificos) objetivosEspecificos.textContent = 'OBJETIVOS ESPECIFICOS';
    if (Mision) Mision.textContent = 'MISION';
    if (Vision) Vision.textContent = 'VISION';
    if (Dofa) Dofa.textContent = 'ANALISIS DOFA';
    if (Proble) Proble.textContent = 'PREGUNTA PROBLEMA';
    if (Teoria) Teoria.textContent = 'TEORIA DEL COLOR';
  }

  // reaplicar la imagen visible con el nuevo idioma
  if (typeof imageVisible === 'number' && imageVisible > 0) {
    mostrarImagen(imageVisible);
  }
}

        let idiomaSeleccionado = 'latino';
        let imageVisible = 0; // ninguna imagen visible al inicio

function mostrarImagen (num) {
    const todasLasImagenes = document.querySelectorAll('.imagenes img');
    todasLasImagenes.forEach(img => img.style.display = 'none');

    const idImagen = idiomaSeleccionado === 'usa' ? `img${num}_en` : `img${num}`;
    let imgActual = document.getElementById(idImagen);

    // fallback a la versión sin sufijo si no existe la traducida
    if (!imgActual) {
      imgActual = document.getElementById(`img${num}`);
    }
    if (!imgActual) return;

    imgActual.style.display = 'block';
    imageVisible = num;
}

document.addEventListener('DOMContentLoaded', () => {
  const lang = navigator.language || navigator.userLanguage;
  const inicial = (lang && lang.startsWith('en')) ? 'usa' : 'latino';
  establecerIdiomaQuienes(inicial);
  // ocultar todas las imágenes al cargar; solo se mostrarán al pulsar un botón
  document.querySelectorAll('.imagenes img').forEach(img => img.style.display = 'none');
});
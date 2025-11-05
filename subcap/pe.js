
const idiomaActual = document.getElementById('idioma');
const ListaIdioma = document.getElementById('idiomas');
const idiomas = document.getElementsByClassName('opcion');

if (idiomaActual && ListaIdioma) {
	idiomaActual.addEventListener('click', (e) => {
		e.preventDefault();
		ListaIdioma.classList.toggle('toggle');
	});
}

Array.from(idiomas || []).forEach((opcion) => {
	opcion.addEventListener('click', (e) => {
		e.preventDefault();
		const span = opcion.querySelector('span');
		const idioma = span ? span.textContent.trim().toLowerCase() : 'latino';
		establecerIdioma(idioma);
		if (ListaIdioma) ListaIdioma.classList.remove('toggle');
	});
});

function establecerIdioma(idioma) {
	if (idiomaActual) {
		const img = idiomaActual.querySelector('img');
		if (img) img.src = `banderas/${idioma}.svg`;
	}

	const titulo = document.getElementById('titulo-info');
	const minip = document.getElementById('minip');
	const inicio = document.getElementById('inicio-qn');
	const menu_quienes = document.getElementById('menu_quienes');
	const menu_logo = document.getElementById('menu_logo');
	const menu_cronograma = document.getElementById('menu_cronograma');
	const menu_actividades = document.getElementById('menu_actividades');
	const menu_actividades_cronograma = document.getElementById('menu_actividades_cronograma');
	const menu_actividades_logo = document.getElementById('menu_actividades_logo');
	const menu_contacto = document.getElementById('menu_contacto');
    const menu_evidencias = document.getElementById('menu_evidencias');
	const nombre1 = document.getElementById('nombre-info-1');
	const parrafo1 = document.getElementById('parrafo-info-1');
	const nombre2 = document.getElementById('nombre-info-2');
	const parrafo2 = document.getElementById('parrafo-info-2');
	const footer = document.getElementById('footer-copy');

	if (idioma === 'usa') {
		if (titulo) titulo.textContent = 'PROFILES';
		if (minip) minip.textContent = 'Meet the team';
		if (inicio) inicio.textContent = 'HOME PAGE';
		if (menu_quienes) menu_quienes.textContent = 'ABOUT US';
		if (menu_logo) menu_logo.textContent = 'Our logo';
		if (menu_cronograma) menu_cronograma.textContent = 'Schedule';
		if (menu_actividades) menu_actividades.textContent = 'ACTIVITIES';
		if (menu_actividades_cronograma) menu_actividades_cronograma.textContent = 'Schedule';
		if (menu_actividades_logo) menu_actividades_logo.textContent = 'Logo';
		if (menu_contacto) menu_contacto.textContent = 'CONTACT';
        if (menu_evidencias) menu_evidencias.textContent = 'EVIDENCES';

		if (nombre1) nombre1.textContent = 'Sharon Prieto';
		if (parrafo1) parrafo1.textContent = 'Sharon Prieto, 17 years old, was responsible for all programming and functionality on the website and in the application designed for teachers and easy English learning.';
		if (nombre2) nombre2.textContent = 'Angie Perlaza';
		if (parrafo2) parrafo2.textContent = 'Angie Perlaza, 17 years old, is dedicated to the illustrations and visual appearance of the website, as well as the programming of the game created for children to ensure their successful learning.';

		if (footer) footer.innerHTML = '&copy; Sharon Prieto <br> Angie Perlaza | 2025';
	} else {
		if (titulo) titulo.textContent = 'PERFILES';
		if (minip) minip.textContent = 'Conoce al equipo';
		if (inicio) inicio.textContent = 'PÁGINA DE INICIO';
		if (menu_quienes) menu_quienes.textContent = 'QUIENES SOMOS';
		if (menu_logo) menu_logo.textContent = 'Nuestro logo';
		if (menu_cronograma) menu_cronograma.textContent = 'Cronograma';
		if (menu_actividades) menu_actividades.textContent = 'ACTIVIDADES';
		if (menu_actividades_cronograma) menu_actividades_cronograma.textContent = 'Cronograma';
		if (menu_actividades_logo) menu_actividades_logo.textContent = 'Logo';
		if (menu_contacto) menu_contacto.textContent = 'CONTACTO';
        if (menu_evidencias) menu_evidencias.textContent = 'EVIDENCIAS';

		if (nombre1) nombre1.textContent = 'Sharon Prieto';
		if (parrafo1) parrafo1.textContent = 'Sharon Prieto, 17 años de edad se dedico a toda la parte de programacion y funcionabilidad en la pagina web y de la aplicacion hecha para profesores y la enseñanza facil del ingles.';
		if (nombre2) nombre2.textContent = 'Angie Perlaza';
		if (parrafo2) parrafo2.textContent = 'Angie Perlaza, 17 años de edad se dedico a las ilustracion y el aspecto visual de la pagina web y a su vez a la programacion del juego creado para los niños y que asi tengan un aprendizaje exitoso.';

		if (footer) footer.innerHTML = '&copy; Sharon Prieto <br> Angie Perlaza | 2025';
	}
}

document.addEventListener('DOMContentLoaded', () => {
	const lang = navigator.language || navigator.userLanguage || '';
	const prefer = lang.toLowerCase().startsWith('en') ? 'latino' : 'usa';
	establecerIdioma(prefer);
});

document.addEventListener('visibilitychange', () => {
	if (document.hidden) document.title = 'Vuelve!';
	else document.title = 'I love you :3';
});

let nivelActual = 0;

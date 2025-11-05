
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
		if (titulo) titulo.textContent = 'LOGO';
		if (minip) minip.textContent = 'This is our logo';
		if (inicio) inicio.textContent = 'HOME PAGE';
		if (menu_quienes) menu_quienes.textContent = 'ABOUT US';
		if (menu_logo) menu_logo.textContent = 'Our logo';
		if (menu_cronograma) menu_cronograma.textContent = 'Schedule';
		if (menu_actividades) menu_actividades.textContent = 'ACTIVITIES';
		if (menu_actividades_cronograma) menu_actividades_cronograma.textContent = 'Schedule';
		if (menu_actividades_logo) menu_actividades_logo.textContent = 'Logo';
		if (menu_contacto) menu_contacto.textContent = 'CONTACT';
        if (menu_evidencias) menu_evidencias.textContent = 'EVIDENCES';

		if (nombre2) nombre2.textContent = 'LOGO';
		if (parrafo2) parrafo2.textContent = 'We chose this design for our logo because we found it eye-catching yet vintage, and also because it represents knowledge, and what better way to represent that than with a book.';

		if (footer) footer.innerHTML = '&copy; Sharon Prieto <br> Angie Perlaza | 2025';
	} else {
		if (titulo) titulo.textContent = 'LOGO';
		if (minip) minip.textContent = 'Este es nuestro logo';
		if (inicio) inicio.textContent = 'PÁGINA DE INICIO';
		if (menu_quienes) menu_quienes.textContent = 'QUIENES SOMOS';
		if (menu_logo) menu_logo.textContent = 'Nuestro logo';
		if (menu_cronograma) menu_cronograma.textContent = 'Cronograma';
		if (menu_actividades) menu_actividades.textContent = 'ACTIVIDADES';
		if (menu_actividades_cronograma) menu_actividades_cronograma.textContent = 'Cronograma';
		if (menu_actividades_logo) menu_actividades_logo.textContent = 'Logo';
		if (menu_contacto) menu_contacto.textContent = 'CONTACTO';
        if (menu_evidencias) menu_evidencias.textContent = 'EVIDENCIAS';

		if (nombre2) nombre2.textContent = 'LOGO';
		if (parrafo2) parrafo2.textContent = 'Nosotras escogimos este diseño para nuestro logo porque nos parecio llamativo pero a su vez al vintage, tambien porque se trata de conocimiento y que mas que un libro para representarlo.';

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
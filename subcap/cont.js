const idiomaActual = document.getElementById('idioma');
const ListaIdioma = document.getElementById('idiomas');
const idiomas = document.getElementsByClassName('opcion');

idiomaActual.addEventListener('click', (e) => {
    e.preventDefault();
    ListaIdioma.classList.toggle('toggle');
});

const opcionesArray = Array.from(idiomas);

opcionesArray.forEach((opcion) => {
    opcion.addEventListener('click', (e) => {
        e.preventDefault();
        const idioma = opcion.getElementsByTagName('span')[0].textContent.toLowerCase();
        establecerIdioma(idioma);

        ListaIdioma.classList.remove('toggle');
    });
});

function establecerIdioma(idioma) {
    idiomaActual.getElementsByTagName('img')[0].src = `banderas/${idioma}.svg`;

    const titulo = document.getElementById('titulo-qn');
    const bienvenida = document.getElementById('bienvenida-qn');
    const inicio = document.getElementById('inicio-crono');
    const quienes = document.getElementById('quienes-crono');
    const objetivos = document.getElementById('objetivos-crono');
    const actCrono = document.getElementById('act-crono-qn');
    const actLogo = document.getElementById('act-logo-qn');
    const menu_perfiles = document.getElementById('menu_perfiles');
    const menu_evidencias = document.getElementById('menu_evidencias');
    

    const contactanos = document.getElementById('contactanos');
    const labelTelefono = document.getElementById('telefono');
    const inputTelefono = document.getElementById('telefono');
    const labelEmail = document.getElementById('email');
    const inputEmail = document.getElementById('email');
    const labelSugerencias = document.getElementById('sugerencias');
    const textareaSugerencias = document.getElementById('sugerencias');
    const enviar = document.getElementById('enviar');
    
    const celular = document.getElementById('Celular');
    const numero = document.getElementById('Numero');
    const footer = document.getElementById('footer-copy');

    switch (idioma) {
        case 'latino':
            titulo.textContent = '¡HOLA NIÑOS!';
            bienvenida.textContent = '¡Bienvenidos a nuestro sitio web!';
            inicio.textContent = 'PÁGINA DE INICIO';
            quienes.textContent = 'QUIENES SOMOS';
            objetivos.textContent = 'ACTIVIDADES';
            actCrono.textContent = 'CRONOGRAMA';
            actLogo.textContent = 'NUESTRO LOGO';
            menu_perfiles.textContent = 'PERFILES';
            menu_evidencias.textContent = 'EVIDENCIAS';
            contactanos.textContent = 'Contáctanos';
            if (labelTelefono) labelTelefono.textContent = 'Teléfono:';
            if (inputTelefono) inputTelefono.placeholder = 'Ingrese su teléfono';
            if (labelEmail) labelEmail.textContent = 'Correo electrónico:';
            if (inputEmail) inputEmail.placeholder = 'Ingrese su correo';
            if (labelSugerencias) labelSugerencias.textContent = 'Sugerencias:';
            if (textareaSugerencias) textareaSugerencias.placeholder = 'Escriba sus sugerencias aquí';
            enviar.value = 'Enviar';
            celular.textContent = "Tl: (+57) 323 696 0507";
            numero.textContent = "Tl: (+57) 324 261 5621";
            footer.innerHTML = '&copy; Sharon Prieto - Angie Perlaza | 2025';
            break;

        case 'usa':
            titulo.textContent = 'HELLO KIDS!!';
            bienvenida.textContent = 'Welcome to our website kids!';
            inicio.textContent = 'HOME PAGE';
            quienes.textContent = 'ABOUT US';
            objetivos.textContent = 'ACTIVITIES';
            actCrono.textContent = 'SCHEDULE';
            actLogo.textContent = 'OUR LOGO';
            menu_perfiles.textContent = 'PROFILES';
            menu_evidencias.textContent = 'EVIDENCES';
            contactanos.textContent = 'Contact Us';
            if (labelTelefono) labelTelefono.textContent = 'Phone:';
            if (inputTelefono) inputTelefono.placeholder = 'Enter your phone number';
            if (labelEmail) labelEmail.textContent = 'Email:';
            if (inputEmail) inputEmail.placeholder = 'Enter your email';
            if (labelSugerencias) labelSugerencias.textContent = 'Suggestions:';
            if (textareaSugerencias) textareaSugerencias.placeholder = 'Write your suggestions here';
            enviar.value = 'Send';
            celular.textContent = "Tl: (+57) 323 696 0507";
            numero.textContent = "Tl: (+57) 324 261 5621";
            footer.innerHTML = '&copy; Sharon Prieto - Angie Perlaza | 2025';
            break;

        default:
            titulo.textContent = '¡HOLA NIÑOS!';
            bienvenida.textContent = '¡Bienvenidos a nuestro sitio web!';
            inicio.textContent = 'PÁGINA DE INICIO';
            quienes.textContent = 'QUIENES SOMOS';
            objetivos.textContent = 'ACTIVIDADES';
            actCrono.textContent = 'CRONOGRAMA';
            actLogo.textContent = 'NUESTRO LOGO';
            break;
    }
}
    
document.addEventListener('DOMContentLoaded', () => {
    const lang = navigator.language || navigator.userLanguage || '';
    const prefer = lang.toLowerCase().startsWith('en') ? 'usa' : 'latino';
    establecerIdioma(prefer);
});

document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        document.title = 'Vuelve!';
    } else {
        document.title = 'I love you :3';
    }
});

let nivelActual = 0;
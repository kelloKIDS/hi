var Slider = (function() {
    var initSlider = function() {
        var dir = $("html").attr("dir");
        var swipeHandler = new Hammer(document.getElementById("slider"));
        swipeHandler.on('swipeleft', function(e) {
            if (dir == "rtl")
                $(".arrow-left").trigger("click");
            else
                $(".arrow-right").trigger("click");
        });

        swipeHandler.on('swiperight', function(e) {
            if (dir == "rtl")
                $(".arrow-right").trigger("click");
            else
                $(".arrow-left").trigger("click");
        });

        $(".arrow-right , .arrow-left").click(function(event) {
            var nextActiveSlide = $(".slide.active").next();

            if ($(this).hasClass("arrow-left"))
                nextActiveSlide = $(".slide.active").prev();

            if (nextActiveSlide.length > 0) {
                var nextActiveIndex = nextActiveSlide.index();
                $(".dots span").removeClass("active");
                $($(".dots").children()[nextActiveIndex]).addClass("active");

                updateSlides(nextActiveSlide);
            }
        });

        $(".dots span").click(function(event) {
            var slideIndex = $(this).index();
            var nextActiveSlide = $($(".slider").children()[slideIndex]);
            $(".dots span").removeClass("active");
            $(this).addClass("active");

            updateSlides(nextActiveSlide);
        });

        var updateSlides = function(nextActiveSlide) {
            var nextActiveSlideIndex = $(nextActiveSlide).index();

            $(".slide").removeClass("prev-1");
            $(".slide").removeClass("next-1");
            $(".slide").removeClass("active");
            $(".slide").removeClass("prev-2");
            $(".slide").removeClass("next-2");

            nextActiveSlide.addClass("active");

            nextActiveSlide.prev().addClass("prev-1");
            nextActiveSlide.prev().prev().addClass("prev-2");
            nextActiveSlide.addClass("active");
            nextActiveSlide.next().addClass("next-1");
            nextActiveSlide.next().next().addClass("next-2");
        }

        var updateToNextSlide = function(nextActiveSlide)
        {
            
        }
    }
    return {
        init: function() {
            initSlider();
        }
    }
})();

$(function() {
    Slider.init();
});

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
    const menu_perfiles = document.getElementById('menu_perfiles');
    const footer = document.getElementById('footer-copy');

    if (idioma === 'usa') {
        if (titulo) titulo.textContent = 'HELLO KIDS!!';
        if (minip) minip.textContent = 'Welcome to our gallery of evidences';
        if (inicio) inicio.textContent = 'HOME PAGE';
        if (menu_quienes) menu_quienes.textContent = 'ABOUT US';
        if (menu_logo) menu_logo.textContent = 'Our logo';
        if (menu_cronograma) menu_cronograma.textContent = 'Schedule';
        if (menu_actividades) menu_actividades.textContent = 'ACTIVITIES';
        if (menu_actividades_cronograma) menu_actividades_cronograma.textContent = 'Schedule';
        if (menu_actividades_logo) menu_actividades_logo.textContent = 'Logo';
        if (menu_contacto) menu_contacto.textContent = 'CONTACT';
        if (menu_perfiles) menu_perfiles.textContent = 'PROFILES';
        if (footer) footer.innerHTML = '&copy; Sharon Prieto - Angie Perlaza | 2025';
    } else {
        if (titulo) titulo.textContent = 'Hello Kids!!';
        if (minip) minip.textContent = 'Galería de evidencias';
        if (inicio) inicio.textContent = 'PÁGINA DE INICIO';
        if (menu_quienes) menu_quienes.textContent = 'QUIENES SOMOS';
        if (menu_logo) menu_logo.textContent = 'Nuestro logo';
        if (menu_cronograma) menu_cronograma.textContent = 'Cronograma';
        if (menu_actividades) menu_actividades.textContent = 'ACTIVIDADES';
        if (menu_actividades_cronograma) menu_actividades_cronograma.textContent = 'Cronograma';
        if (menu_actividades_logo) menu_actividades_logo.textContent = 'Logo';
        if (menu_contacto) menu_contacto.textContent = 'CONTACTO';
        if (menu_perfiles) menu_perfiles.textContent = 'PERFILES';
        if (footer) footer.innerHTML = '&copy; Sharon Prieto - Angie Perlaza | 2025';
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
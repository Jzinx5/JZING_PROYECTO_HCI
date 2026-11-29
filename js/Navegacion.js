// JZING V10 — Navegacion.js
// Lee cada apartado por separado.

// ============================================================
// NAVEGACION
// ============================================================
// 1. Encontrar la sección a mostrar según la dirección.
const Contenido = document.querySelector('#contenido');
const InterfazUsuario = ProyectoJzing.InterfazUsuario;
const PaginasDisponibles = ProyectoJzing.Pantallas;

function LeerRuta() {
    const Texto = location.hash.startsWith('#/') ? location.hash.slice(2) : '';
    const Posicion = Texto.indexOf('?');
    let Camino = Texto;
    let Consulta = '';
    if (Posicion !== -1) {
        Camino = Texto.slice(0, Posicion);
        Consulta = Texto.slice(Posicion + 1);
    }
    return {path: Camino.split('/').filter(Boolean).map(function (Parte) {
        try { return decodeURIComponent(Parte); } catch (Error) { return Parte; }
    }), params: new URLSearchParams(Consulta), raw: Texto};
}
ProyectoJzing.ObtenerRutaActual = function () { return ProyectoJzing.RutaActual.raw; };

// 2. Las partes fijas viven en HTML; las tarjetas cambian según los datos.
function MostrarPlantilla(Nombre, Titulo) {
    const Plantilla = document.querySelector('#pantalla-' + Nombre);
    Contenido.replaceChildren(Plantilla.content.cloneNode(true));
    document.title = Titulo;
}

function ActualizarPortada() {
    const Cursos = ProyectoJzing.ObtenerCursos();
    const Docentes = ProyectoJzing.ObtenerDocentes();
    document.querySelector('#total-cursos').textContent = Cursos.length;
    document.querySelector('#total-docentes').textContent = Docentes.length;
    document.querySelector('#total-resenas').textContent = ProyectoJzing.ObtenerResenasPublicadas().length;
    for (const Curso of Cursos.slice(0, 6)) {
        document.querySelector('#cursos-inicio').insertAdjacentHTML('beforeend', ProyectoJzing.ComponentesHtml.TarjetaCurso(Curso));
    }
    for (const Docente of Docentes.slice(0, 3)) {
        document.querySelector('#docentes-inicio').insertAdjacentHTML('beforeend', ProyectoJzing.ComponentesHtml.TarjetaDocente(Docente, 'h4'));
    }
}

function MarcarMenu(Seccion) {
    for (const Enlace of document.querySelectorAll('.jz-nav__list a')) {
        const Activo = Enlace.dataset.nav === Seccion;
        Enlace.parentElement.classList.toggle('current-menu-item', Activo);
        if (Activo) Enlace.setAttribute('aria-current', 'page');
        else Enlace.removeAttribute('aria-current');
    }
    const Logo = document.querySelector('.jz-header .jz-brand');
    if (!Seccion) Logo.setAttribute('aria-current', 'page');
    else Logo.removeAttribute('aria-current');
}

// 3. Cargar la pantalla. No se repiten el menú, el pie ni los scripts.
function MostrarPantalla() {
    const Ruta = LeerRuta();
    ProyectoJzing.RutaActual = Ruta;
    const Seccion = Ruta.path[0] || 'inicio';
    document.body.dataset.pantalla = Seccion;
    MarcarMenu(Seccion === 'inicio' ? '' : Seccion);
    let Resultado;
    switch (Seccion) {
        case 'inicio':
            MostrarPlantilla('inicio', 'JZING - Elige la seccion que encaja contigo');
            ActualizarPortada();
            break;
        case 'ingresar':
            MostrarPlantilla('ingresar', 'Iniciar sesion - JZING');
            break;
        case 'registrar':
            MostrarPlantilla('registrar', 'Crear cuenta - JZING');
            break;
        case 'cursos': Resultado = Ruta.path[1] ? PaginasDisponibles.Curso(Ruta) : PaginasDisponibles.Cursos(Ruta); break;
        case 'docentes': Resultado = Ruta.path[1] ? PaginasDisponibles.Docente(Ruta) : PaginasDisponibles.Docentes(Ruta); break;
        case 'comparar': Resultado = PaginasDisponibles.Comparar(Ruta); break;
        case 'buscar': Resultado = PaginasDisponibles.Buscar(Ruta); break;
        case 'publicar-resena': Resultado = PaginasDisponibles.PublicarResena(Ruta); break;
        case 'mis-resenas': Resultado = PaginasDisponibles.MisResenas(Ruta); break;
        case 'moderacion': Resultado = PaginasDisponibles.Moderacion(Ruta); break;
        case 'accesibilidad': Resultado = PaginasDisponibles.Accesibilidad(Ruta); break;
        case 'acerca-demo': Resultado = PaginasDisponibles.InformacionDemo(Ruta); break;
        default: Resultado = PaginasDisponibles.PaginaNoEncontrada(Ruta);
    }
    if (Resultado) {
        Contenido.innerHTML = Resultado.html;
        document.title = Resultado.title;
    }
    ColocarIconos(Contenido);
    const Formulario = Contenido.querySelector('[data-formulario-acceso], [data-formulario-registro]');
    if (Formulario) {
        const Volver = Ruta.params.get('volver') || '';
        Formulario.dataset.volver = Volver;
        const Enlace = Contenido.querySelector('[data-enlace-registro], [data-enlace-acceso]');
        if (Volver) Enlace.href = ProyectoJzing.ConstruirRuta(Seccion === 'ingresar' ? 'registrar' : 'ingresar', {volver: Volver});
    }
    if (InterfazUsuario.ControlBuscador) InterfazUsuario.ControlBuscador.abort();
    InterfazUsuario.ControlBuscador = new AbortController();
    InterfazUsuario.ConectarBuscador(Contenido);
    InterfazUsuario.ConectarPreguntasFrecuentes(Contenido);
    InterfazUsuario.ConectarComparador(Contenido);
    InterfazUsuario.ConectarFormularioResena(Contenido);
    InterfazUsuario.ActualizarComparador();
}
ProyectoJzing.MostrarPantalla = MostrarPantalla;

// 4. Los formularios de búsqueda y filtros cambian la ruta sin recargar la web.
document.addEventListener('submit', function (Evento) {
    const Formulario = Evento.target.closest('[data-route-form]');
    if (!Formulario) return;
    Evento.preventDefault();
    const Parametros = {};
    for (const [Nombre, Valor] of new FormData(Formulario)) {
        if (String(Valor).trim() && Valor !== '0') Parametros[Nombre] = String(Valor).trim();
    }
    const Ruta = Formulario.dataset.routeForm;
    if (Ruta === 'buscar' && !Parametros.q) {
        Formulario.querySelector('[name="q"]').focus();
        return;
    }
    if (Formulario.querySelector('[name="rcurso"]')) Parametros.ancla = 'resenas';
    ProyectoJzing.IrA(Ruta, Parametros);
});

function NavegarPantalla() {
    MostrarPantalla();
    const Ruta = ProyectoJzing.RutaActual;
    const Ancla = Ruta.params.get('ancla') || (Ruta.path[0] === 'inicio' ? Ruta.path[1] : '');
    const Elemento = Ancla ? document.getElementById(Ancla) : null;
    if (Elemento) Elemento.scrollIntoView();
    else window.scrollTo(0, 0);
}
window.addEventListener('hashchange', NavegarPantalla);
// Enlaces que llevan a una parte de la pantalla actual.
document.addEventListener('click', function (Evento) {
    const Enlace = Evento.target.closest('a[href]');
    if (!Enlace || Evento.defaultPrevented) return;
    const Destino = Enlace.getAttribute('href');
    if (Destino.startsWith('#/') && Enlace.dataset.scroll) {
        Evento.preventDefault();
        const Separador = Destino.includes('?') ? '&' : '?';
        location.hash = Destino + Separador + 'ancla=' + Enlace.dataset.scroll;
        return;
    }
    if (Destino.startsWith('#/') && Destino === location.hash) {
        Evento.preventDefault();
        NavegarPantalla();
    } else if (Destino.startsWith('#') && !Destino.startsWith('#/')) {
        const Elemento = document.getElementById(Destino.slice(1));
        if (Elemento) { Evento.preventDefault(); Elemento.scrollIntoView(); Elemento.focus({preventScroll:true}); }
    }
});

// 5. Inicializar los controles comunes una sola vez.
function ColocarIconos(Raiz) {
    for (const Icono of Raiz.querySelectorAll('[data-icon]')) {
        Icono.outerHTML = ProyectoJzing.ComponentesHtml.CrearIcono(Icono.dataset.icon, Icono.dataset.iconClass || '');
    }
}


// JZING V10 — App.js
// Lee cada apartado por separado.

// ============================================================
// APP
// ============================================================
// Cada plantilla del index indica la dirección de un archivo HTML.
// fetch lee el archivo; después se coloca su contenido donde estaba la plantilla.
async function CargarPartesHtml() {
    const Plantillas = document.querySelectorAll('template[data-archivo]');
    // Cada vuelta lee un archivo y coloca su HTML en el documento.
    for (const Plantilla of Plantillas) {
        const DireccionArchivo = Plantilla.dataset.archivo;
        const Respuesta = await fetch(DireccionArchivo);
        if (!Respuesta.ok) {
            throw new Error('No se pudo cargar ' + DireccionArchivo);
        }
        const TextoHtml = await Respuesta.text();
        Plantilla.insertAdjacentHTML('beforebegin', TextoHtml);
        Plantilla.remove();
    }
}

// Iniciamos las funciones únicamente después de cargar el HTML.
async function IniciarPagina() {
    try {
        await CargarPartesHtml();
        ColocarIconos(document);
        InterfazUsuario.IniciarMenu();
        InterfazUsuario.IniciarAccesibilidad();
        InterfazUsuario.IniciarAsistente();
        InterfazUsuario.ActualizarCuenta();
        NavegarPantalla();
    } catch (ErrorCarga) {
        Contenido.textContent = 'No se pudo iniciar JZING. Abre index.html con Live Server o GitHub Pages.';
        console.error(ErrorCarga);
    }
}
IniciarPagina();


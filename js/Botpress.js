// JZING V10 — Botpress.js
// Lee cada apartado por separado.

// ============================================================
// BOTPRESS
// ============================================================
// ===== BOTPRESS =====
// El botón original de JZING abre el Webchat nativo de Botpress.
ProyectoJzing.InterfazUsuario.IniciarAsistente = function () {
    const Boton = document.getElementById('jzing-assistant-toggle');
    const Enlace = document.querySelector('script[data-botpress]').dataset.botpress.trim();
    let Inicializado = false;
    let Listo = false;
    let Abierto = false;
    let Pregunta = '';
    let Fallo = false;

    function MostrarError() {
        ProyectoJzing.InterfazUsuario.MostrarAviso('No se pudo conectar con Botpress. Revisa el enlace y tu conexión.', {type: 'error'});
    }

    function EnviarPregunta() {
        if (Listo && Pregunta) {
            const MensajeAuxiliar = Pregunta;
            Pregunta = '';
            window.botpress.sendMessage(MensajeAuxiliar).catch(MostrarError);
        }
    }

    // Carga los dos scripts que utiliza Webchat. El segundo es el de tu bot.
    function CargarScript(DireccionUrl, AlCargar) {
        const EtiquetaScript = document.createElement('script');
        EtiquetaScript.src = DireccionUrl;
        EtiquetaScript.onload = AlCargar;
        EtiquetaScript.onerror = function () { Fallo = true; MostrarError(); };
        document.head.appendChild(EtiquetaScript);
    }

    if (Enlace) {
        CargarScript('https://cdn.botpress.cloud/webchat/v3.3/inject.js', function () {
            const Botpress = window.botpress;
            Botpress.on('webchat:initialized', function () { Inicializado = true; });
            Botpress.on('webchat:ready', function () { Listo = true; EnviarPregunta(); });
            Botpress.on('webchat:opened', function () {
                Abierto = true;
                Boton.setAttribute('aria-expanded', 'true');
                Boton.setAttribute('aria-label', 'Cerrar JZING Assistant');
                EnviarPregunta();
            });
            Botpress.on('webchat:closed', function () {
                Abierto = false;
                Boton.setAttribute('aria-expanded', 'false');
                Boton.setAttribute('aria-label', 'Abrir JZING Assistant');
            });
            Botpress.on('error', MostrarError);
            CargarScript(Enlace, function () {});
        });
    }

    function AbrirAsistente(MensajeAuxiliar, AlternarAuxiliar) {
        if (!Enlace) {
            ProyectoJzing.InterfazUsuario.MostrarAviso('Falta configurar el enlace de Botpress en index.html.');
            return;
        }
        if (Fallo) { MostrarError(); return; }
        if (!Inicializado) {
            ProyectoJzing.InterfazUsuario.MostrarAviso('Botpress se está cargando. Vuelve a pulsar el botón.');
            return;
        }
        if (AlternarAuxiliar && Abierto) { window.botpress.close(); return; }
        Pregunta = MensajeAuxiliar || '';
        window.botpress.open();
        if (Abierto) EnviarPregunta();
    }

    Boton.addEventListener('click', function () { AbrirAsistente('', true); });
    document.addEventListener('click', function (EventoAuxiliar) {
        const Sugerencia = EventoAuxiliar.target.closest('[data-assistant-ask]');
        if (Sugerencia) AbrirAsistente(Sugerencia.dataset.assistantAsk, false);
    });
};


// JZING V10 — Usuarios.js
// Lee cada apartado por separado.

// ============================================================
// USUARIOS
// ============================================================
// Cuentas de práctica. No es autenticación real. No usar contraseñas personales.
function BuscarCuenta(Correo) {
    const Cuentas = ProyectoJzing.Almacenamiento.Obtener().cuentas;
    for (const Cuenta of Cuentas) {
        if (Cuenta.correo === Correo) return Cuenta;
    }
    return null;
}

function MostrarError(Formulario, Mensaje) {
    const Error = Formulario.querySelector('[role="alert"]');
    Error.textContent = Mensaje;
    Error.hidden = false;
}

function Registrar(Formulario) {
    const Nombre = document.querySelector('#nombre-registro').value.trim();
    const Correo = document.querySelector('#correo-registro').value.trim().toLowerCase();
    const Clave = document.querySelector('#clave-registro').value;
    const Confirmar = document.querySelector('#confirmar-registro').value;
    if (!Nombre || !Correo || Clave.length < 8) {
        MostrarError(Formulario, 'Completa los campos y usa una contraseña de al menos 8 caracteres.');
        return;
    }
    if (Clave !== Confirmar) {
        MostrarError(Formulario, 'Las contraseñas no coinciden.');
        return;
    }
    if (BuscarCuenta(Correo) || Correo === 'estudiante@jzing.test' || Correo === 'moderador@jzing.test') {
        MostrarError(Formulario, 'Ese correo ya tiene una cuenta.');
        return;
    }
    const Cuentas = ProyectoJzing.Almacenamiento.Obtener().cuentas;
    const Cuenta = { id: 'usuario-' + Date.now(), nombre: Nombre, correo: Correo, clave: Clave };
    Cuentas.push(Cuenta);
    if (!ProyectoJzing.Almacenamiento.Guardar()) {
        Cuentas.pop();
        MostrarError(Formulario, 'No se pudo guardar la cuenta.');
        return;
    }
    ProyectoJzing.InterfazUsuario.MostrarAviso('Cuenta creada. Ya puedes iniciar sesión.', {type:'success'});
    ProyectoJzing.IrA('ingresar', {volver: Formulario.dataset.volver});
}

function IniciarSesion(Formulario) {
    const Correo = document.querySelector('#correo-acceso').value.trim().toLowerCase();
    const Clave = document.querySelector('#clave-acceso').value;
    const Cuenta = BuscarCuenta(Correo);
    let Usuario = null;
    if (Cuenta && Cuenta.clave === Clave) {
        Usuario = {id: Cuenta.id, name: Cuenta.nombre, role: 'estudiante'};
    }
    if (Correo === 'estudiante@jzing.test' && Clave === 'Jzing2026') Usuario = ProyectoJzing.CuentasEjemplo.estudiante;
    if (Correo === 'moderador@jzing.test' && Clave === 'Jzing2026') Usuario = ProyectoJzing.CuentasEjemplo.moderador;
    if (!Usuario) {
        MostrarError(Formulario, 'Correo o contraseña incorrectos.');
        return;
    }
    const Estado = ProyectoJzing.Almacenamiento.Obtener();
    const Anterior = Estado.user;
    Estado.user = Usuario;
    if (!ProyectoJzing.Almacenamiento.Guardar()) {
        Estado.user = Anterior;
        MostrarError(Formulario, 'No se pudo guardar la sesión.');
        return;
    }
    ProyectoJzing.InterfazUsuario.ActualizarCuenta();
    ProyectoJzing.InterfazUsuario.MostrarAviso('Iniciaste sesión como ' + Usuario.name + '.', {type:'success'});
    ProyectoJzing.Navegar(Formulario.dataset.volver || (Usuario.role === 'moderador' ? 'moderacion' : ''));
}

// Un único evento para ambos formularios.
document.addEventListener('submit', function (Evento) {
    const Formulario = Evento.target;
    if (Formulario.hasAttribute('data-formulario-registro')) {
        Evento.preventDefault();
        Registrar(Formulario);
    }
    if (Formulario.hasAttribute('data-formulario-acceso')) {
        Evento.preventDefault();
        IniciarSesion(Formulario);
    }
});

document.addEventListener('click', function (Evento) {
    if (Evento.target.closest('[data-logout]')) {
        ProyectoJzing.Almacenamiento.Obtener().user = null;
        ProyectoJzing.Almacenamiento.Guardar();
        ProyectoJzing.InterfazUsuario.ActualizarCuenta();
        ProyectoJzing.InterfazUsuario.MostrarAviso('Cerraste sesión.');
        ProyectoJzing.Navegar('');
    }
    if (Evento.target.closest('[data-demo-reset]') && confirm('¿Borrar los datos locales de JZING?')) {
        ProyectoJzing.Almacenamiento.Restablecer();
        location.reload();
    }
});

// Actualiza los botones del encabezado según la sesión.
ProyectoJzing.InterfazUsuario.ActualizarCuenta = function () {
    const Usuario = ProyectoJzing.ObtenerUsuario();
    let Contenido = '<a class="jz-btn jz-btn--secondary jz-btn--sm" href="#/ingresar">Iniciar sesion</a><a class="jz-btn jz-btn--primary jz-btn--sm" href="#/registrar">Crear cuenta</a>';
    if (Usuario) {
        Contenido = '<a class="jz-btn jz-btn--ghost jz-btn--sm" href="#/mis-resenas">' + ProyectoJzing.ComponentesHtml.CrearIcono('user') + '<span>Mis reseñas</span></a>';
        if (Usuario.role === 'moderador') Contenido += '<a class="jz-btn jz-btn--ghost jz-btn--sm" href="#/moderacion"><span>Moderacion</span></a>';
        Contenido += '<button type="button" class="jz-btn jz-btn--tertiary jz-btn--sm" data-logout>' + ProyectoJzing.ComponentesHtml.CrearIcono('logout') + '<span>Salir</span></button>';
    }
    for (const Elemento of document.querySelectorAll('[data-account]')) Elemento.innerHTML = Contenido;
    if (ProyectoJzing.InterfazUsuario.ComprobarEspacioMenu) ProyectoJzing.InterfazUsuario.ComprobarEspacioMenu();
};


// JZING V10 — Almacenamiento.js
// Lee cada apartado por separado.

// ============================================================
// ALMACENAMIENTO LOCAL
// ============================================================
// Almacenamiento local: funciones y datos compartidos.
/* Almacenamiento SIMULADO (localStorage) ---------------------------- */
// ESTUDIO: Clave usada para recuperar el estado simulado en localStorage.
const ClaveAlmacenamiento = 'jzing:v7:estado';
// ESTUDIO: Crea un estado vacio con usuario, reseñas, votos, reportes y contador.
function CrearEstadoVacio() {
    return { user: null, cuentas: [], reviews: [], helpful: {}, reports: {}, hidden: {}, seq: 1 };
}
// ESTUDIO: Variable que guarda el estado activo de la demo durante la ejecucion.
let EstadoLocal;
try {
	EstadoLocal = Object.assign( CrearEstadoVacio(), JSON.parse( localStorage.getItem( ClaveAlmacenamiento ) || '{}' ) );
} catch ( ErrorAlmacenamiento ) {
	EstadoLocal = CrearEstadoVacio();
}
// ESTUDIO: Expone operaciones para leer, guardar y reiniciar el estado local.
ProyectoJzing.Almacenamiento = {
	Obtener: function () { return EstadoLocal; },
	// ESTUDIO: Convierte el estado en JSON y lo guarda en el navegador.
	Guardar() {
		try {
			localStorage.setItem( ClaveAlmacenamiento, JSON.stringify( EstadoLocal ) );
			return true;
		} catch ( ErrorAlmacenamiento ) { return false; }
	},
	// ESTUDIO: Restablece los datos locales simulados.
	Restablecer() {
		EstadoLocal = CrearEstadoVacio();
		try {
			localStorage.removeItem( ClaveAlmacenamiento );
			localStorage.removeItem( 'jzing:compare' );
		} catch ( ErrorAlmacenamiento ) {}
	},
};
// ESTUDIO: Cuentas de ejemplo, no autenticacion segura ni usuarios reales.
ProyectoJzing.CuentasEjemplo = {
	estudiante: { id: 'estudiante', name: 'Estudiante', role: 'estudiante' },
	moderador: { id: 'moderador', name: 'Moderador', role: 'moderador' },
};
// ESTUDIO: Recupera el nombre actualizado incluso si la cuenta fue guardada anteriormente.
ProyectoJzing.ObtenerUsuario = function () {
	if (!EstadoLocal.user) return null;
	if (Object.hasOwn(ProyectoJzing.CuentasEjemplo, EstadoLocal.user.id)) return ProyectoJzing.CuentasEjemplo[EstadoLocal.user.id];
	// ESTUDIO: Busca la cuenta registrada por su id, sin devolver datos de la contraseña.
	for (const Cuenta of EstadoLocal.cuentas) {
        if (Cuenta.id === EstadoLocal.user.id) {
            return {id: Cuenta.id, name: Cuenta.nombre, role: 'estudiante'};
        }
    }
    return null;
};
ProyectoJzing.NombreAutor = function (Identificador) {
	if (Object.hasOwn(ProyectoJzing.CuentasEjemplo, Identificador)) return ProyectoJzing.CuentasEjemplo[Identificador].name;
	for (const Cuenta of EstadoLocal.cuentas) {
        if (Cuenta.id === Identificador) return Cuenta.nombre;
    }
    return 'Estudiante';
};
// ESTUDIO: Comprueba si la cuenta local tiene el rol moderador.
ProyectoJzing.EsModerador = function () {
    const Usuario = ProyectoJzing.ObtenerUsuario();
    if (!Usuario) return false;
    return Usuario.role === 'moderador';
};


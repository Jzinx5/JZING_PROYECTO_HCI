// JZING V10 — Validaciones.js
// Lee cada apartado por separado.

// ============================================================
// VALIDACION RESENAS
// ============================================================
// Validacion resenas: funciones y datos compartidos.
/* Validacion de reseñas (equivale a Reviews.php) -------------------------- */
// ESTUDIO: Detecta patrones de enlaces, correos o telefonos para advertir sobre datos personales.
ProyectoJzing.ContieneDatosPersonales = ( TextoAuxiliar ) => /(https?:\/\/|www\.)\S+/i.test( TextoAuxiliar ) || /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i.test( TextoAuxiliar ) || /\+?\d{7,}/.test( TextoAuxiliar.replace( /[\s\-.()]/g, '' ) );
// ESTUDIO: Valida campos, dimensiones y reglas de una reseña antes de guardarla.
ProyectoJzing.ValidarResena = ( Datos, ResenaEnEdicion ) => {
	const Errores = [];
	if ( ! Datos.docente || ! Datos.course ) {
		Errores.push( { key: 'curso_id', message: 'Selecciona el curso y el docente.' } );
	} else if ( ! ProyectoJzing.IdsDocentesPorCurso( Datos.course ).includes( Datos.docente ) ) {
		Errores.push( { key: 'curso_id', message: 'Ese docente no tiene secciones registradas en el curso elegido.' } );
	}
	if ( ! PeriodosAcademicos.EsValido( Datos.period ) ) {
		Errores.push( { key: 'periodo', message: 'Indica el ciclo en que llevaste el curso.' } );
	}
	ProyectoJzing.Dimensiones.forEach( ( DocenteConsultado ) => {
		if ( ! ( Datos.dims[ DocenteConsultado.key ] >= 1 && Datos.dims[ DocenteConsultado.key ] <= 5 ) ) {
			Errores.push( { key: 'dim_' + DocenteConsultado.key, message: `Valora ${ DocenteConsultado.label } del 1 al 5.` } );
		}
	} );
	if ( Datos.respeta === '' ) {
		Errores.push( { key: 'respeta_horario', message: 'Indica si el docente respetaba el horario de clase.' } );
	}
	if ( Datos.fechas === '' ) {
		Errores.push( { key: 'fechas_anticipadas', message: 'Indica si las fechas se comunicaban con anticipacion.' } );
	}
	if ( ! Datos.trabajo ) {
		Errores.push( { key: 'modalidad_trabajo', message: 'Indica si los trabajos eran individuales, grupales o mixtos.' } );
	}
	const Cantidad = Datos.comment.length;
	if ( Cantidad < 30 ) {
		Errores.push( { key: 'comentario', message: `El comentario debe tener al menos 30 caracteres (llevas ${ Cantidad }).` } );
	} else if ( Cantidad > 500 ) {
		Errores.push( { key: 'comentario', message: 'El comentario puede tener como maximo 500 caracteres.' } );
	} else if ( ProyectoJzing.ContieneDatosPersonales( Datos.comment ) ) {
		Errores.push( { key: 'comentario', message: 'Por privacidad, no incluyas enlaces, correos ni numeros de telefono en el comentario.' } );
	}
	if ( ! Errores.length && ! ResenaEnEdicion ) {
		const ResenaDuplicada = EstadoLocal.reviews.find( ( ResenaConsultada ) => ResenaConsultada.course === Datos.course && ResenaConsultada.period === Datos.period && ResenaConsultada.author === ( EstadoLocal.user && EstadoLocal.user.id ) );
		if ( ResenaDuplicada ) {
			Errores.push( { key: 'general', message: 'Ya publicaste una reseña de este curso para ese ciclo. Puedes editarla desde Mis reseñas.' } );
		}
	}
	return Errores;
};
// ESTUDIO: Determina si el usuario puede editar una reseña segun rol, autor y periodo.
ProyectoJzing.PuedeEditar = ( ResenaConsultada ) => !! EstadoLocal.user && ( ProyectoJzing.EsModerador() || ( ResenaConsultada.author === EstadoLocal.user.id && PeriodosAcademicos.Indice( ProyectoJzing.PeriodoActual ) <= PeriodosAcademicos.Indice( ResenaConsultada.period ) + 1 ) );

// ============================================================
// RUTAS
// ============================================================
// Rutas internas: #/cursos, #/docentes, etc. No abren otro HTML.
ProyectoJzing.Enlace = function (Ruta) { return Ruta; };
ProyectoJzing.EnlacesHtml = function (Contenido) { return Contenido; };
ProyectoJzing.Navegar = function (Ruta) { location.hash = '#/' + Ruta; };
ProyectoJzing.IrA = function (Ruta, Parametros) { location.hash = ProyectoJzing.ConstruirRuta(Ruta, Parametros); };


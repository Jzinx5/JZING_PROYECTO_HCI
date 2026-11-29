// JZING V10 — Utilidades.js
// Lee cada apartado por separado.

// ============================================================
// UTILIDADES
// ============================================================
// Utilidades: funciones y datos compartidos.
'use strict';
// ESTUDIO: Referencia al objeto DatosAcademicosJzing cargado por js/datos/configuracion.js y los demás archivos de datos.
const DatosAcademicos = window.DatosAcademicosJzing;
const ProyectoJzing = ( window.ProyectoJzing = window.ProyectoJzing || {} );

/* Utilidades ------------------------------------------------------------ */
// ESTUDIO: Escapa caracteres reservados para mostrar texto en HTML sin interpretarlo como etiquetas.
ProyectoJzing.EscaparTexto = ( ValorConsultado ) => String( ValorConsultado == null ? '' : ValorConsultado ).replace( /[&<>"']/g, ( CaracterEspecial ) => ( { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ CaracterEspecial ] ) );
// ESTUDIO: Formatea un numero a un decimal y usa coma decimal; si no hay valor devuelve un guion.
ProyectoJzing.FormatearNumero = ( ValorConsultado ) => ( ValorConsultado == null ? '-' : Number( ValorConsultado ).toFixed( 1 ).replace( '.', ',' ) );
// ESTUDIO: Escoge singular o plural segun la cantidad.
ProyectoJzing.FormatearCantidad = ( Cantidad, Singular, Plural ) => `${ Cantidad } ${ Cantidad === 1 ? Singular : Plural }`;
// ESTUDIO: Normaliza el texto para buscar: minusculas, elimina marcas diacriticas y limpia espacios.
ProyectoJzing.NormalizarTexto = ( TextoOriginal ) => String( TextoOriginal || '' ).normalize( 'NFD' ).replace( /[\u0300-\u036f]/g, '' ).toLowerCase().replace( /[^a-z0-9ñ\s-]/g, ' ' ).replace( /\s+/g, ' ' ).trim();
// ESTUDIO: Obtiene las iniciales del nombre para dibujar el avatar.
ProyectoJzing.ObtenerIniciales = ( Nombre ) => {
	const PartesNombre = String( Nombre ).replace( /^(prof\.?|dr\.?|dra\.?|mg\.?|ing\.?)\s+/i, '' ).trim().split( /\s+/ );
	return ( ( PartesNombre[ 0 ] || '' ).charAt( 0 ) + ( PartesNombre[ 1 ] || '' ).charAt( 0 ) ).toUpperCase();
};
// ESTUDIO: Periodo academico activo y configuracion de las dimensiones.
ProyectoJzing.PeriodoActual = DatosAcademicos.period;
ProyectoJzing.Dimensiones = DatosAcademicos.dimensions;
ProyectoJzing.ClavesDimensiones = DatosAcademicos.dimensions.map( ( Dimension ) => Dimension.key );
// ESTUDIO: Minimo de reseñas para mostrar resultados de una dimension.
ProyectoJzing.MinimoResenas = 3;
ProyectoJzing.MayorEsMejor = ( ClaveElemento ) => ClaveElemento !== 'carga';
ProyectoJzing.EtiquetasEvaluacion = { controles_virtuales: 'Controles virtuales', controles_escritos: 'Controles escritos', proyectos: 'Proyectos', examenes: 'Examenes' };
// ESTUDIO: Matematica Basica, Calculo I y Estadistica Aplicada usan controles.
ProyectoJzing.EsMatematica = function (Curso) { return [521, 522, 527].includes(Number(Curso)); };
ProyectoJzing.TiposEvaluacion = function (Curso) {
	return ProyectoJzing.EsMatematica(Curso) ? ['controles_virtuales', 'controles_escritos'] : ['proyectos', 'examenes'];
};
// ESTUDIO: Adapta los datos ficticios anteriores al nuevo catalogo de evaluaciones.
ProyectoJzing.NormalizarEvaluaciones = function (Curso, Anteriores) {
	const Permitidos = ProyectoJzing.TiposEvaluacion(Curso);
	const Resultado = new Set();
	for (const Tipo of Anteriores || []) {
		if (Permitidos.includes(Tipo)) Resultado.add(Tipo);
		else if (ProyectoJzing.EsMatematica(Curso)) {
			if (Tipo === 'controles') Resultado.add('controles_virtuales');
			if (Tipo === 'examenes') Resultado.add('controles_escritos');
		} else if (Tipo === 'controles') Resultado.add('examenes');
	}
	return Array.from(Resultado);
};
ProyectoJzing.EtiquetasTrabajo = { individual: 'Mayormente individual', grupal: 'Mayormente grupal', mixto: 'Mixto' };
ProyectoJzing.MotivosReporte = { ofensiva: 'Es ofensiva o irrespetuosa', falsa: 'Parece falsa o malintencionada', no_corresponde: 'No corresponde a este curso o docente', datos_personales: 'Incluye datos personales', otro: 'Otro motivo' };
ProyectoJzing.DiasAbreviados = { lun: 'Lun', mar: 'Mar', mie: 'Mie', jue: 'Jue', vie: 'Vie', sab: 'Sab' };
ProyectoJzing.DiasCompletos = { lun: 'Lunes', mar: 'Martes', mie: 'Miercoles', jue: 'Jueves', vie: 'Viernes', sab: 'Sabado' };

// ============================================================
// PERIODOS
// ============================================================
// Periodos: funciones y datos compartidos.
/* Ciclos -------------------------------------------------------------- */
// ESTUDIO: Funciones para validar periodos, convertirlos en indices y calcular antiguedad.
const PeriodosAcademicos = ( ProyectoJzing.PeriodosAcademicos = {
	EsValido: ( PeriodoConsultado ) => /^20\d{2}-(10|20)$/.test( PeriodoConsultado ),
	Indice: ( PeriodoConsultado ) => ( PeriodosAcademicos.EsValido( PeriodoConsultado ) ? Number( PeriodoConsultado.slice( 0, 4 ) ) * 2 + ( PeriodoConsultado.slice( 5 ) === '20' ? 1 : 0 ) : 0 ),
	DesdeIndice: ( IndiceElemento ) => `${ Math.floor( IndiceElemento / 2 ) }-${ IndiceElemento % 2 === 0 ? '10' : '20' }`,
	Antiguedad: ( PeriodoConsultado ) => Math.max( 0, PeriodosAcademicos.Indice( ProyectoJzing.PeriodoActual ) - PeriodosAcademicos.Indice( PeriodoConsultado ) ),
	EsReciente: ( PeriodoConsultado ) => PeriodosAcademicos.EsValido( PeriodoConsultado ) && PeriodosAcademicos.Antiguedad( PeriodoConsultado ) <= 1,
	EsAntiguo: ( PeriodoConsultado ) => PeriodosAcademicos.EsValido( PeriodoConsultado ) && PeriodosAcademicos.Antiguedad( PeriodoConsultado ) > 4,
	Listar: ( Cantidad = 8 ) => Array.from( { length: Cantidad }, ( ElementoIgnorado, IndiceElemento ) => PeriodosAcademicos.DesdeIndice( PeriodosAcademicos.Indice( ProyectoJzing.PeriodoActual ) - IndiceElemento ) ),
} );


// JZING V10 — Buscador.js
// Lee cada apartado por separado.

// ============================================================
// BUSQUEDA
// ============================================================
// Busqueda: funciones y datos compartidos.
/* Busqueda interpretada (equivale a Search.php) --------------------------- */
// ESTUDIO: Palabras de comando que ayudan a interpretar consultas en lenguaje natural.
const PalabrasComando = 'buscar busca buscame busco buscamos encuentra encontrar encuentrame muestrame muestra mostrar ver quiero quisiera necesito dame lista listar listame por favor porfa hola jzing sobre informacion info conocer saber puedes podrias me ayuda ayudame todos todas'.split( ' ' );
const PalabrasIgnoradas = 'de del la las el los un una unos unas y e en para que con a al mi mis se su sus dictan dicta ensenan ensena llevan curso cursos materia materias asignatura asignaturas clase clases profesor profesora profesores profesoras profe profes docente docentes maestro maestra maestros maestras este esta ese esa cual cuales como quien evaluacion evaluaciones resena resenas opiniones opinion calificaciones huella dimensiones'.split( ' ' );
const PalabrasDocente = 'profesor profesora profesores profesoras profe profes docente docentes maestro maestra maestros maestras'.split( ' ' );
const PalabrasCurso = 'curso cursos materia materias asignatura asignaturas'.split( ' ' );
// ESTUDIO: Separa texto en palabras utiles y aplica reglas simples de normalizacion.
ProyectoJzing.ObtenerPalabrasClave = ( TextoSecundario, RecortarPlural = true ) => {
	const ResultadoLista = [];
	ProyectoJzing.NormalizarTexto( TextoSecundario ).split( ' ' ).forEach( ( PalabraConsultada ) => {
		if ( ! PalabraConsultada || PalabrasComando.includes( PalabraConsultada ) || PalabrasIgnoradas.includes( PalabraConsultada ) ) {
			return;
		}
		if ( RecortarPlural && PalabraConsultada.length > 3 && PalabraConsultada.endsWith( 's' ) ) {
			PalabraConsultada = PalabraConsultada.slice( 0, -1 );
		}
		if ( ! ResultadoLista.includes( PalabraConsultada ) ) {
			ResultadoLista.push( PalabraConsultada );
		}
	} );
	return ResultadoLista.slice( 0, 6 );
};
// ESTUDIO: Detecta si la consulta pide cursos, docentes, cursos de un docente o evaluaciones.
ProyectoJzing.InterpretarBusqueda = ( TextoOriginal ) => {
	TextoOriginal = String( TextoOriginal || '' ).trim().slice( 0, 120 );
	const Cantidad = ProyectoJzing.NormalizarTexto( TextoOriginal );
	let Intencion = 'todo';
	let TemaBusqueda = Cantidad;
	const PatronDocente = '(?:profesora?|profesores|profesoras|profes?|docentes?|maestr[oa]s?)';
	let Coincidencia;
	if ( ( Coincidencia = Cantidad.match( new RegExp( '(?:cursos|materias|asignaturas|clases)\\s+(?:que\\s+)?(?:dicta|ensena|da|tiene|lleva|imparte)\\s+(?:el\\s+|la\\s+)?(?:' + PatronDocente + '\\s+)?(.+)$' ) ) ) ) {
		Intencion = 'cursos_de_docente';
		TemaBusqueda = Coincidencia[ 1 ];
	} else if ( ( Coincidencia = Cantidad.match( /(?:que|cuales)\s+(?:cursos|materias)\s+(?:dicta|ensena)\s+(.+)$/ ) ) ) {
		Intencion = 'cursos_de_docente';
		TemaBusqueda = Coincidencia[ 1 ];
	} else if ( ( Coincidencia = Cantidad.match( new RegExp( '(?:evaluacion(?:es)?|resenas?|opiniones|calificaciones|huella|dimensiones)\\s+(?:de|del)\\s+(?:la\\s+|el\\s+)?(?:' + PatronDocente + '\\s+)?(.+)$' ) ) ) ) {
		Intencion = 'evaluaciones_docente';
		TemaBusqueda = Coincidencia[ 1 ];
	} else {
		const PalabrasDetectadas = Cantidad.split( ' ' );
		if ( PalabrasDetectadas.some( ( PalabraConsultada ) => PalabrasDocente.includes( PalabraConsultada ) ) ) {
			Intencion = 'docentes';
		} else if ( PalabrasDetectadas.some( ( PalabraConsultada ) => PalabrasCurso.includes( PalabraConsultada ) ) ) {
			Intencion = 'cursos';
		}
	}
	const PalabrasClave = ProyectoJzing.ObtenerPalabrasClave( TemaBusqueda );
	const PalabrasOriginales = ProyectoJzing.ObtenerPalabrasClave( TemaBusqueda, false );
	const TextoVisible = TextoOriginal.split( /\s+/ ).map( ( PalabraConsultada ) => PalabraConsultada.replace( /^[\u00bf\u00a1"'\u00ab(]+|[?!.,;:\u00bb"')]+$/g, '' ) ).filter( ( PalabraConsultada ) => PalabraConsultada && PalabrasOriginales.includes( ProyectoJzing.NormalizarTexto( PalabraConsultada ) ) ).join( ' ' ) || PalabrasOriginales.join( ' ' );
	return { raw: TextoOriginal, normalized: Cantidad, intent: Intencion, term: PalabrasClave.join( ' ' ), display: TextoVisible };
};
// ESTUDIO: Genera una etiqueta legible de la intencion interpretada.
function Etiqueta( Intencion, TextoAuxiliar ) {
	if ( ! TextoAuxiliar ) {
		return '';
	}
	return { docentes: `Docentes relacionados con ${ TextoAuxiliar }`, cursos: `Cursos que coinciden con ${ TextoAuxiliar }`, cursos_de_docente: `Cursos que dicta ${ TextoAuxiliar }`, evaluaciones_docente: `Evaluaciones del docente ${ TextoAuxiliar }` }[ Intencion ] || `Resultados para ${ TextoAuxiliar }`;
}
// ESTUDIO: Ejecuta la busqueda sobre cursos y docentes y devuelve resultados limitados.
ProyectoJzing.Buscar = ( TextoOriginal, TipoAuxiliar = 'todo', Limite = 8 ) => {
	const IndiceElemento = ProyectoJzing.InterpretarBusqueda( TextoOriginal );
	let Intencion = IndiceElemento.intent;
	if ( ( TipoAuxiliar === 'cursos' || TipoAuxiliar === 'docentes' ) && Intencion === 'todo' ) {
		Intencion = TipoAuxiliar;
	}
	let Cursos = [];
	let Docentes = [];
	if ( IndiceElemento.term ) {
		if ( Intencion === 'cursos_de_docente' || Intencion === 'evaluaciones_docente' ) {
			Docentes = ProyectoJzing.ObtenerDocentes( { q: IndiceElemento.term } );
			if ( Intencion === 'cursos_de_docente' ) {
				const RegistrosVistos = {};
				Docentes.forEach( ( DocenteConsultado ) => DocenteConsultado.courses.forEach( ( CursoConsultado ) => ( RegistrosVistos[ CursoConsultado.id ] = ProyectoJzing.ObtenerCurso( CursoConsultado.id ) ) ) );
				Cursos = Object.values( RegistrosVistos );
			}
		} else if ( Intencion === 'docentes' ) {
			const OrdenarPorNombre = ProyectoJzing.ObtenerDocentes( { q: IndiceElemento.term } );
			const CursosAsociados = ProyectoJzing.ObtenerCursos( { q: IndiceElemento.term } );
			const Identificadores = [ ...new Set( CursosAsociados.flatMap( ( CursoConsultado ) => ProyectoJzing.IdsDocentesPorCurso( CursoConsultado.id ) ) ) ];
			const ResenasPorCurso = Identificadores.length ? ProyectoJzing.ObtenerDocentes( { include: Identificadores } ) : [];
			const Combinados = {};
			OrdenarPorNombre.concat( ResenasPorCurso ).forEach( ( DocenteConsultado ) => ( Combinados[ DocenteConsultado.id ] = DocenteConsultado ) );
			Docentes = Object.values( Combinados );
			Cursos = CursosAsociados.slice( 0, 4 );
		} else if ( Intencion === 'cursos' ) {
			Cursos = ProyectoJzing.ObtenerCursos( { q: IndiceElemento.term } );
		} else {
			Cursos = ProyectoJzing.ObtenerCursos( { q: IndiceElemento.term } );
			Docentes = ProyectoJzing.ObtenerDocentes( { q: IndiceElemento.term } );
		}
	}
	if ( TipoAuxiliar === 'cursos' ) {
		Docentes = [];
	}
	if ( TipoAuxiliar === 'docentes' ) {
		Cursos = [];
	}
	Cursos = Cursos.slice( 0, Limite );
	Docentes = Docentes.slice( 0, Limite );
	const Total = Cursos.length + Docentes.length;
	let Mensaje = '';
	if ( ! IndiceElemento.term ) {
		Mensaje = 'Escribe el nombre o codigo de un curso, o el nombre de un docente.';
	} else if ( ! Total ) {
		Mensaje = `No encontramos cursos ni docentes registrados para ${ IndiceElemento.raw }. Revisa la ortografia, prueba con el codigo del curso o con menos palabras.`;
	} else {
		Mensaje = ProyectoJzing.FormatearCantidad( Total, 'resultado', 'resultados' );
	}
	return { query: IndiceElemento.raw, intent: Intencion, term: IndiceElemento.term, label: Etiqueta( Intencion, IndiceElemento.display ), cursos: Cursos, docentes: Docentes, total: Total, message: Mensaje };
};


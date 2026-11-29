// JZING V10 — Catalogo.js
// Lee cada apartado por separado.

// ============================================================
// CATALOGO INDICES
// ============================================================
// Catalogo indices: funciones y datos compartidos.
/* Indices -------------------------------------------------------------- */
// ESTUDIO: Convierte una lista en un objeto indexado por id para consultas rapidas.
function IndexarPorId(ListaElementos) {
    const ElementosPorId = {};
    for (const Elemento of ListaElementos) {
        ElementosPorId[Elemento.id] = Elemento;
    }
    return ElementosPorId;
}
const IndiceCursos = IndexarPorId( DatosAcademicos.courses );
const IndiceDocentes = IndexarPorId( DatosAcademicos.docentes );
const IndiceCarreras = {};
for (const Carrera of DatosAcademicos.careers) {
    IndiceCarreras[Carrera.slug] = Carrera.name;
}
for (const Curso of DatosAcademicos.courses) {
    Curso.key = ' ' + ProyectoJzing.NormalizarTexto(Curso.title + ' ' + Curso.code) + ' ';
}
for (const Docente of DatosAcademicos.docentes) {
    Docente.key = ' ' + ProyectoJzing.NormalizarTexto(Docente.name + ' ' + Docente.area) + ' ';
}
// ESTUDIO: Devuelve las carreras disponibles.
ProyectoJzing.ObtenerCarreras = function () { return DatosAcademicos.careers; };
// ESTUDIO: Convierte el identificador de carrera a su nombre visible.
ProyectoJzing.NombreCarrera = function (NombreRuta) { return IndiceCarreras[NombreRuta] || NombreRuta; };

// ============================================================
// COLECCION RESENAS
// ============================================================
// Coleccion resenas: funciones y datos compartidos.
/* Reseñas: base demo + creadas en el navegador ---------------------------- */
// ESTUDIO: Adapta el formato compacto de una reseña ficticia al formato de la aplicacion.
function PrepararResenaBase( ResenaConsultada ) {
	const Dimensiones = {};
	for (let Indice = 0; Indice < ProyectoJzing.ClavesDimensiones.length; Indice++) {
        const Dimension = ProyectoJzing.ClavesDimensiones[Indice];
        Dimensiones[Dimension] = ResenaConsultada.d[Indice];
    }
	return { ...ResenaConsultada, dims: Dimensiones, evals: ProyectoJzing.NormalizarEvaluaciones(ResenaConsultada.course, ResenaConsultada.evals), status: 'publish', author: null };
}
// ESTUDIO: Prepara la coleccion original de reseñas.
const ResenasOriginales = [];
for (const Resena of DatosAcademicos.reviews) {
    ResenasOriginales.push(PrepararResenaBase(Resena));
}
// ESTUDIO: Combina reseñas base y locales, aplicando los cambios de moderacion y votos.
ProyectoJzing.ObtenerTodasResenas = function () {
    const Todas = ResenasOriginales.slice();
    for (const Resena of EstadoLocal.reviews) {
        const Copia = Object.assign({}, Resena);
        Copia.evals = ProyectoJzing.NormalizarEvaluaciones(Resena.course, Resena.evals);
        Todas.push(Copia);
    }
    const Resultado = [];
    for (const Resena of Todas) {
        const Copia = Object.assign({}, Resena);
        if (EstadoLocal.hidden[Resena.id]) Copia.status = 'oculta';
        Copia.util = Resena.util || 0;
        Copia.utilMine = Boolean(EstadoLocal.helpful[Resena.id]);
        if (Copia.utilMine) Copia.util++;
        Copia.reported = Boolean(EstadoLocal.reports[Resena.id]);
        Resultado.push(Copia);
    }
    return Resultado;
};
// ESTUDIO: Filtra solo reseñas publicadas.
ProyectoJzing.ObtenerResenasPublicadas = function () {
    const Publicadas = [];
    for (const Resena of ProyectoJzing.ObtenerTodasResenas()) {
        if (Resena.status === 'publish') Publicadas.push(Resena);
    }
    return Publicadas;
};

// ============================================================
// ESTADISTICAS
// ============================================================
// Estadisticas: funciones y datos compartidos.
/* Huella de enseñanza (misma logica que Stats.php) ---------------------- */
// ESTUDIO: Inicializa los acumuladores que se usaran para calcular estadisticas.
function CrearAcumulador() {
	const Dimensiones = {};
	for (const ClaveElemento of ProyectoJzing.ClavesDimensiones) {
        Dimensiones[ClaveElemento] = {sum: 0, n: 0};
    }
    const Evaluaciones = {};
    for (const Tipo of Object.keys(ProyectoJzing.EtiquetasEvaluacion)) {
        Evaluaciones[Tipo] = 0;
    }
	return { count: 0, recent: 0, dims: Dimensiones, respeta: [ 0, 0 ], fechas: [ 0, 0 ], vivo: [ 0, 0 ], teoria: [ 0, 0 ], trabajo: { individual: 0, grupal: 0, mixto: 0, n: 0 }, evals: Evaluaciones, evalsN: 0 };
}
// ESTUDIO: Acumula los valores y contadores de una reseña.
function AcumularResena( Acumulador, ResenaConsultada ) {
	Acumulador.count++;
	if ( PeriodosAcademicos.EsReciente( ResenaConsultada.period ) ) {
		Acumulador.recent++;
	}
	ProyectoJzing.ClavesDimensiones.forEach( ( ClaveElemento ) => {
		const ValorConsultado = ResenaConsultada.dims[ ClaveElemento ];
		if ( ValorConsultado >= 1 && ValorConsultado <= 5 ) {
			Acumulador.dims[ ClaveElemento ].sum += ValorConsultado;
			Acumulador.dims[ ClaveElemento ].n++;
		}
	} );
	[ 'respeta', 'fechas', 'vivo' ].forEach( ( CampoEncontrado ) => {
		Acumulador[ CampoEncontrado ][ 1 ]++;
		Acumulador[ CampoEncontrado ][ 0 ] += ResenaConsultada[ CampoEncontrado ] ? 1 : 0;
	} );
	Acumulador.teoria[ 0 ] += ResenaConsultada.teoria;
	Acumulador.teoria[ 1 ]++;
	if ( Acumulador.trabajo[ ResenaConsultada.trabajo ] !== undefined ) {
		Acumulador.trabajo[ ResenaConsultada.trabajo ]++;
		Acumulador.trabajo.n++;
	}
	if ( ResenaConsultada.evals && ResenaConsultada.evals.length ) {
		Acumulador.evalsN++;
		ResenaConsultada.evals.forEach( ( TipoEvaluacion ) => {
			if ( Acumulador.evals[ TipoEvaluacion ] !== undefined ) {
				Acumulador.evals[ TipoEvaluacion ]++;
			}
		} );
	}
}
// ESTUDIO: Convierte los acumuladores en promedios, porcentajes y nivel de confiabilidad.
function CalcularResultados( Acumulador ) {
	const MinimoResenas = ProyectoJzing.MinimoResenas;
	const Dimensiones = {};
	ProyectoJzing.ClavesDimensiones.forEach( ( ClaveElemento ) => {
		const DatosDimension = Acumulador.dims[ ClaveElemento ];
		const DatosSuficientes = DatosDimension.n >= MinimoResenas;
		Dimensiones[ ClaveElemento ] = { avg: DatosSuficientes ? Math.round( ( DatosDimension.sum / DatosDimension.n ) * 10 ) / 10 : null, count: DatosDimension.n, enough: DatosSuficientes };
	} );
	const Porcentaje = ( [ CantidadPositiva, Cantidad ] ) => ( Cantidad >= MinimoResenas ? Math.round( ( 100 * CantidadPositiva ) / Cantidad ) : null );
	const Nivel = Acumulador.recent >= 20 ? 'alta' : Acumulador.recent >= 8 ? 'media' : 'baja';
	const Teoria = Acumulador.teoria[ 1 ] >= MinimoResenas ? Math.round( Acumulador.teoria[ 0 ] / Acumulador.teoria[ 1 ] / 10 ) * 10 : null;
	let Trabajo = null;
	if ( Acumulador.trabajo.n >= MinimoResenas ) {
		Trabajo = {};
		[ 'individual', 'grupal', 'mixto' ].forEach( ( ModalidadTrabajo ) => ( Trabajo[ ModalidadTrabajo ] = Math.round( ( 100 * Acumulador.trabajo[ ModalidadTrabajo ] ) / Acumulador.trabajo.n ) ) );
	}
	let Evaluaciones = null;
	if ( Acumulador.evalsN >= MinimoResenas ) {
		Evaluaciones = {};
		Object.keys( Acumulador.evals ).forEach( ( TipoEvaluacion ) => ( Evaluaciones[ TipoEvaluacion ] = Math.round( ( 100 * Acumulador.evals[ TipoEvaluacion ] ) / Acumulador.evalsN ) ) );
	}
	const Apta = Nivel !== 'baja' && Dimensiones.flexibilidad.enough && Dimensiones.carga.enough && Dimensiones.flexibilidad.avg >= 4 && Dimensiones.carga.avg <= 3;
	return { count: Acumulador.count, recent: Acumulador.recent, reliability: Nivel, dims: Dimensiones, teoria_pct: Teoria, practica_pct: Teoria == null ? null : 100 - Teoria, herramientas_vivo: Porcentaje( Acumulador.vivo ), respeta_horario: Porcentaje( Acumulador.respeta ), fechas_anticipadas: Porcentaje( Acumulador.fechas ), trabajo: Trabajo, evaluaciones: Evaluaciones, apta_trabajo: Apta };
}
// ESTUDIO: Calcula estadisticas de un docente, opcionalmente limitadas a un curso.
ProyectoJzing.CalcularEstadisticas = function (IdDocente, IdCurso = 0) {
    const Acumulador = CrearAcumulador();
    const Resenas = ProyectoJzing.ObtenerResenasPublicadas();
    for (const Resena of Resenas) {
        if (Resena.docente === IdDocente) {
            if (!IdCurso || Resena.course === IdCurso) {
                AcumularResena(Acumulador, Resena);
            }
        }
    }
    return CalcularResultados(Acumulador);
};
// ESTUDIO: Traduce el nivel de confiabilidad a etiquetas y explicaciones.
ProyectoJzing.InformacionConfiabilidad = ( Nivel, Recientes ) => ( {
	level: Nivel,
	label: { alta: 'Confiabilidad alta', media: 'Confiabilidad media', baja: 'Confiabilidad baja' }[ Nivel ],
	explain: `Se basa en ${ Recientes } reseñas de los dos ultimos ciclos. Alta: 20 o mas. Media: de 8 a 19. Baja: menos de 8. Mas reseñas recientes = evaluacion mas representativa.`,
} );

// ============================================================
// CONSULTAS CATALOGO
// ============================================================
// Consultas catalogo: funciones y datos compartidos.
/* Repositorio de lectura (equivale a Repository.php) --------------------- */
// ESTUDIO: Agrupa sesiones con el mismo horario para mostrar los dias.
ProyectoJzing.TextoHorario = ( Horarios ) => {
	if ( ! Horarios || ! Horarios.length ) {
		return 'Horario por confirmar';
	}
	const Grupos = {};
	Horarios.forEach( ( SeccionConsultada ) => {
		const ClaveElemento = `${ SeccionConsultada.inicio }-${ SeccionConsultada.fin }`;
		( Grupos[ ClaveElemento ] = Grupos[ ClaveElemento ] || [] ).push( ProyectoJzing.DiasAbreviados[ SeccionConsultada.dia ] );
	} );
	return Object.entries( Grupos ).map( ( [ TextoAuxiliar, Dias ] ) => `${ [ ...new Set( Dias ) ].join( ' y ' ) } ${ TextoAuxiliar }` ).join( ' - ' );
};
// ESTUDIO: Devuelve los campos basicos de un curso segun su id.
ProyectoJzing.ResumenCurso = ( Identificador ) => ( IndiceCursos[ Identificador ] ? { id: Identificador, title: IndiceCursos[ Identificador ].title, code: IndiceCursos[ Identificador ].code, slug: IndiceCursos[ Identificador ].slug } : null );
// ESTUDIO: Devuelve nombre, identificador e iniciales de un docente.
ProyectoJzing.ResumenDocente = ( Identificador ) => ( IndiceDocentes[ Identificador ] ? { id: Identificador, name: IndiceDocentes[ Identificador ].name, slug: IndiceDocentes[ Identificador ].slug, initials: ProyectoJzing.ObtenerIniciales( IndiceDocentes[ Identificador ].name ) } : null );
// ESTUDIO: Busca una seccion y agrega su curso, docente y estadisticas.
ProyectoJzing.ObtenerSeccion = ( Identificador ) => {
	const SeccionConsultada = DatosAcademicos.sections.find( ( ElementoConsultado ) => ElementoConsultado.id === Identificador );
	if ( ! SeccionConsultada ) {
		return null;
	}
	const Estadisticas = ProyectoJzing.CalcularEstadisticas( SeccionConsultada.docente, SeccionConsultada.course );
	return { ...SeccionConsultada, schedule: ProyectoJzing.TextoHorario( SeccionConsultada.sessions ), courseObj: ProyectoJzing.ResumenCurso( SeccionConsultada.course ), docenteObj: ProyectoJzing.ResumenDocente( SeccionConsultada.docente ), stats: Estadisticas, rel: ProyectoJzing.InformacionConfiabilidad( Estadisticas.reliability, Estadisticas.recent ) };
};
// ESTUDIO: Filtra secciones por curso, docente y periodo.
ProyectoJzing.ObtenerSecciones = ( { course: CursoAuxiliar = 0, docente: Docente = 0, period: CicloAcademico = ProyectoJzing.PeriodoActual } ) => DatosAcademicos.sections
	.filter( ( SeccionConsultada ) => ( ! CursoAuxiliar || SeccionConsultada.course === CursoAuxiliar ) && ( ! Docente || SeccionConsultada.docente === Docente ) && ( ! CicloAcademico || SeccionConsultada.period === CicloAcademico ) )
	.map( ( SeccionConsultada ) => ProyectoJzing.ObtenerSeccion( SeccionConsultada.id ) );
// ESTUDIO: Recupera un curso completo por id o slug y sus secciones y docentes.
ProyectoJzing.ObtenerCurso = ( IdONombreRuta ) => {
	const CursoConsultado = typeof IdONombreRuta === 'number' ? IndiceCursos[ IdONombreRuta ] : DatosAcademicos.courses.find( ( ElementoConsultado ) => ElementoConsultado.slug === IdONombreRuta );
	if ( ! CursoConsultado ) {
		return null;
	}
	const Secciones = ProyectoJzing.ObtenerSecciones( { course: CursoConsultado.id } );
	const Docentes = {};
	Secciones.forEach( ( SeccionConsultada ) => ( Docentes[ SeccionConsultada.docente ] = SeccionConsultada.docenteObj ) );
	return { ...CursoConsultado, sections: Secciones, docentes: Object.values( Docentes ), careerNames: CursoConsultado.careers.map( ProyectoJzing.NombreCarrera ) };
};
// ESTUDIO: Obtiene identificadores unicos de docentes de un curso mediante Set.
ProyectoJzing.IdsDocentesPorCurso = function (IdentificadorCurso) {
    const Identificadores = [];
    for (const Seccion of DatosAcademicos.sections) {
        if (Seccion.course === IdentificadorCurso) {
            if (!Identificadores.includes(Seccion.docente)) {
                Identificadores.push(Seccion.docente);
            }
        }
    }
    return Identificadores;
};
// ESTUDIO: Construye el perfil docente con sus cursos y estadisticas.
ProyectoJzing.ObtenerDocente = ( IdONombreRuta, IdCurso = 0 ) => {
	const DocenteConsultado = typeof IdONombreRuta === 'number' ? IndiceDocentes[ IdONombreRuta ] : DatosAcademicos.docentes.find( ( ElementoConsultado ) => ElementoConsultado.slug === IdONombreRuta );
	if ( ! DocenteConsultado ) {
		return null;
	}
	const ListaCursos = {};
	DatosAcademicos.sections.filter( ( SeccionConsultada ) => SeccionConsultada.docente === DocenteConsultado.id ).forEach( ( SeccionConsultada ) => ( ListaCursos[ SeccionConsultada.course ] = ProyectoJzing.ResumenCurso( SeccionConsultada.course ) ) );
	const Estadisticas = ProyectoJzing.CalcularEstadisticas( DocenteConsultado.id, IdCurso );
	return { ...DocenteConsultado, initials: ProyectoJzing.ObtenerIniciales( DocenteConsultado.name ), courses: Object.values( ListaCursos ).sort( ( PrimerElemento, SegundoElemento ) => PrimerElemento.title.localeCompare( SegundoElemento.title ) ), stats: Estadisticas, rel: ProyectoJzing.InformacionConfiabilidad( Estadisticas.reliability, Estadisticas.recent ) };
};
// ESTUDIO: Comprueba que cada palabra buscada este en el texto del registro.
function CoincidenPalabras(Texto, Palabras) {
	for (const Palabra of Palabras) {
		if (!Texto.includes(' ' + Palabra)) return false;
	}
	return true;
}
// ESTUDIO: Filtra el catalogo por texto, carrera y ciclo.
// Los bucles y condicionales sustituyen una cadena de filter y map.
ProyectoJzing.ObtenerCursos = function ({q: TextoBusqueda = '', carrera: Carrera = '', ciclo: Ciclo = 0} = {}) {
	const Palabras = ProyectoJzing.ObtenerPalabrasClave(TextoBusqueda);
	const Resultados = [];
	for (const Curso of DatosAcademicos.courses) {
		if (!CoincidenPalabras(Curso.key, Palabras)) continue;
		if (Carrera && !Curso.careers.includes(Carrera)) continue;
		if (Ciclo && Curso.ciclo !== Ciclo) continue;
		Resultados.push(ProyectoJzing.ObtenerCurso(Curso.id));
	}
	return Resultados;
};
// ESTUDIO: Filtra docentes por texto, curso o identificadores permitidos.
ProyectoJzing.ObtenerDocentes = function ({q: TextoBusqueda = '', curso: Curso = 0, include: Incluir = null} = {}) {
	const Palabras = ProyectoJzing.ObtenerPalabrasClave(TextoBusqueda);
	const Permitidos = Curso ? ProyectoJzing.IdsDocentesPorCurso(Curso) : null;
	const Resultados = [];
	for (const Docente of DatosAcademicos.docentes) {
		if (!CoincidenPalabras(Docente.key, Palabras)) continue;
		if (Permitidos && !Permitidos.includes(Docente.id)) continue;
		if (Incluir && !Incluir.includes(Docente.id)) continue;
		Resultados.push(ProyectoJzing.ObtenerDocente(Docente.id));
	}
	return Resultados;
};
// ESTUDIO: Filtra y ordena las reseñas publicadas de un docente.
ProyectoJzing.ResenasPorDocente = ( IdDocente, { curso: Curso = 0, periodo: Periodo = '', orden: Orden = 'reciente' } = {} ) => {
	const Lista = ProyectoJzing.ObtenerResenasPublicadas().filter( ( ResenaConsultada ) => ResenaConsultada.docente === IdDocente && ( ! Curso || ResenaConsultada.course === Curso ) && ( ! Periodo || ResenaConsultada.period === Periodo ) );
	Lista.sort( ( PrimerElemento, SegundoElemento ) => ( Orden === 'util' ? SegundoElemento.util - PrimerElemento.util || SegundoElemento.date.localeCompare( PrimerElemento.date ) : SegundoElemento.date.localeCompare( PrimerElemento.date ) ) );
	return Lista;
};
// ESTUDIO: Reune las opciones elegidas y valida si pueden compararse.
ProyectoJzing.Comparar = ( TipoAuxiliar, Identificadores ) => {
	Identificadores = [ ...new Set( Identificadores.filter( Boolean ) ) ].slice( 0, 3 );
	let Error = '';
	const Elementos = [];
	if ( TipoAuxiliar === 'docentes' ) {
		Identificadores.forEach( ( Identificador ) => {
			const DocenteConsultado = ProyectoJzing.ObtenerDocente( Identificador );
			if ( DocenteConsultado ) {
				Elementos.push( DocenteConsultado );
			}
		} );
	} else {
		let CursoAuxiliar = 0;
		Identificadores.forEach( ( Identificador ) => {
			const SeccionConsultada = ProyectoJzing.ObtenerSeccion( Identificador );
			if ( ! SeccionConsultada ) {
				return;
			}
			if ( CursoAuxiliar && SeccionConsultada.course !== CursoAuxiliar ) {
				Error = 'Solo puedes comparar secciones del mismo curso. Se omitieron las de otro curso.';
				return;
			}
			CursoAuxiliar = SeccionConsultada.course;
			Elementos.push( SeccionConsultada );
		} );
	}
	return { type: TipoAuxiliar === 'docentes' ? 'docentes' : 'secciones', items: Elementos, error: Error };
};
// ESTUDIO: Construye las combinaciones de docente, curso y periodo para reseñar.
ProyectoJzing.ObjetivosResena = () => {
	const RegistrosVistos = {};
	DatosAcademicos.sections.forEach( ( SeccionConsultada ) => {
		const CursoConsultado = IndiceCursos[ SeccionConsultada.course ];
		const DocenteConsultado = IndiceDocentes[ SeccionConsultada.docente ];
		RegistrosVistos[ SeccionConsultada.docente + ':' + SeccionConsultada.course ] = { docente: SeccionConsultada.docente, course: SeccionConsultada.course, label: `${ CursoConsultado.title } (${ CursoConsultado.code }) - ${ DocenteConsultado.name }`, sort: CursoConsultado.title + DocenteConsultado.name };
	} );
	return Object.values( RegistrosVistos ).sort( ( PrimerElemento, SegundoElemento ) => PrimerElemento.sort.localeCompare( SegundoElemento.sort ) );
};


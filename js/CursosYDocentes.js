// JZING V10 — CursosYDocentes.js
// Lee cada apartado por separado.

// ============================================================
// CURSOS
// ============================================================
// ===== CURSOS =====
(function () {
	'use strict';
	const ProyectoJzing = window.ProyectoJzing;
	const ComponentesHtml = ProyectoJzing.ComponentesHtml;
	const EscaparTexto = ProyectoJzing.EscaparTexto;
	const CrearIcono = ComponentesHtml.CrearIcono;
	const Pantallas = ProyectoJzing.Pantallas;
	const Inicio = ProyectoJzing.AyudasPantalla.Inicio;
	const Cabecera = ProyectoJzing.AyudasPantalla.Cabecera;
	const CrearFiltroQuitar = ProyectoJzing.AyudasPantalla.CrearFiltroQuitar;
	/* Catalogo de cursos ---------------------------------------------------------- */
	// ESTUDIO: Catalogo de cursos con filtros y tarjetas.
	Pantallas.Cursos = ( RutaPantalla ) => {
		const TextoBusqueda = RutaPantalla.params.get( 'q' ) || '';
		const Carrera = RutaPantalla.params.get( 'carrera' ) || '';
		const Ciclo = Number( RutaPantalla.params.get( 'ciclo' ) || 0 );
		const Elementos = ProyectoJzing.ObtenerCursos( { q: TextoBusqueda, carrera: Carrera, ciclo: Ciclo } );
		const Filtrado = TextoBusqueda || Carrera || Ciclo;
		const Base = { q: TextoBusqueda, carrera: Carrera, ciclo: Ciclo };
		const SinFiltro = ( ClaveElemento ) => ProyectoJzing.ConstruirRuta( 'cursos', { ...Base, [ ClaveElemento ]: '' } );
		return { title: 'Cursos - JZING', html: `${ Cabecera( [ Inicio, [ 'Cursos' ] ], 'Explora cursos', `Busca por nombre o codigo y revisa las secciones y docentes del ciclo ${ EscaparTexto( ProyectoJzing.PeriodoActual ) }.` ) }
<div class="jz-container jz-page-body"><div class="jz-layout-filters">
	<aside class="jz-filters" aria-labelledby="jz-filters-title"><form class="jz-filters__form" data-route-form="cursos">
		<h2 class="jz-filters__title" id="jz-filters-title">${ CrearIcono( 'filter' ) } Filtros</h2>
		${ ComponentesHtml.BusquedaEnLinea( { value: TextoBusqueda, type: 'cursos', label: 'Nombre o codigo del curso' } ) }
		<div class="jz-field"><label for="jz-f-carrera">Carrera</label><select id="jz-f-carrera" name="carrera"><option value="">Todas las carreras</option>${ ProyectoJzing.ObtenerCarreras().map( ( CursoConsultado ) => `<option value="${ EscaparTexto( CursoConsultado.slug ) }" ${ CursoConsultado.slug === Carrera ? 'selected' : '' }>${ EscaparTexto( CursoConsultado.name ) }</option>` ).join( '' ) }</select></div>
		<div class="jz-field"><label for="jz-f-ciclo">Ciclo de la malla</label><select id="jz-f-ciclo" name="ciclo"><option value="0">Todos los ciclos</option>${ Array.from( { length: 10 }, ( ElementoIgnorado, Cantidad ) => `<option value="${ Cantidad + 1 }" ${ Ciclo === Cantidad + 1 ? 'selected' : '' }>Ciclo ${ Cantidad + 1 }</option>` ).join( '' ) }</select></div>
		<div class="jz-filters__actions"><button type="submit" class="jz-btn jz-btn--primary jz-btn--block">Aplicar filtros</button>${ Filtrado ? '<a class="jz-btn jz-btn--tertiary jz-btn--block" href="#/cursos">Limpiar</a>' : '' }</div>
	</form></aside>
	<section class="jz-results" aria-labelledby="jz-results-title">
		<div class="jz-results__head"><h2 class="jz-results__title" id="jz-results-title" aria-live="polite">${ ProyectoJzing.FormatearCantidad( Elementos.length, 'curso encontrado', 'cursos encontrados' ) }</h2>
		${ Filtrado ? `<ul class="jz-active-filters" role="list" aria-label="Filtros activos">${ TextoBusqueda ? CrearFiltroQuitar( `${ TextoBusqueda }`, SinFiltro( 'q' ) ) : '' }${ Carrera ? CrearFiltroQuitar( ProyectoJzing.NombreCarrera( Carrera ), SinFiltro( 'carrera' ) ) : '' }${ Ciclo ? CrearFiltroQuitar( `Ciclo ${ Ciclo }`, SinFiltro( 'ciclo' ) ) : '' }</ul>` : '' }</div>
		${ Elementos.length ? `<div class="jz-grid jz-grid--2">${ Elementos.map( ( CursoConsultado ) => ComponentesHtml.TarjetaCurso( CursoConsultado ) ).join( '' ) }</div>` : ComponentesHtml.MensajeVacio( 'No encontramos ese curso', TextoBusqueda ? `No hay cursos que coincidan con ${ TextoBusqueda }. Revisa el codigo o prueba con menos palabras.` : 'No hay cursos con estos filtros.', '#/cursos', 'Ver todos los cursos' ) }
	</section>
</div></div>` };
	};

	/* Ficha de curso --------------------------------------------------------------- */
	// ESTUDIO: Ficha de curso con secciones y docentes disponibles.
	Pantallas.Curso = ( RutaPantalla ) => {
		const CursoConsultado = ProyectoJzing.ObtenerCurso( RutaPantalla.path[ 1 ] );
		if ( ! CursoConsultado ) {
			return Pantallas.PaginaNoEncontrada();
		}
		const Minimos = {};
		ProyectoJzing.ClavesDimensiones.forEach( ( ClaveElemento ) => {
			const ValorConsultado = Number( RutaPantalla.params.get( 'min_' + ClaveElemento ) || 0 );
			if ( ValorConsultado >= 1 && ValorConsultado <= 5 ) {
				Minimos[ ClaveElemento ] = ValorConsultado;
			}
		} );
		const Orden = ProyectoJzing.ClavesDimensiones.includes( RutaPantalla.params.get( 'orden' ) ) ? RutaPantalla.params.get( 'orden' ) : '';
		const Apta = RutaPantalla.params.get( 'apta' ) === '1';
		let Secciones = CursoConsultado.sections.filter( ( SeccionConsultada ) => ( ! Apta || SeccionConsultada.stats.apta_trabajo ) && Object.entries( Minimos ).every( ( [ ClaveElemento, ValorConsultado ] ) => SeccionConsultada.stats.dims[ ClaveElemento ].avg != null && SeccionConsultada.stats.dims[ ClaveElemento ].avg >= ValorConsultado ) );
		if ( Orden ) {
			const Ascendente = ! ProyectoJzing.MayorEsMejor( Orden );
			Secciones = Secciones.slice().sort( ( PrimerElemento, SegundoElemento ) => {
				const ValorAnterior = PrimerElemento.stats.dims[ Orden ].avg;
				const ValorComparado = SegundoElemento.stats.dims[ Orden ].avg;
				if ( ValorAnterior == null || ValorComparado == null ) {
					return ValorAnterior == null ? ( ValorComparado == null ? 0 : 1 ) : -1;
				}
				return Ascendente ? ValorAnterior - ValorComparado : ValorComparado - ValorAnterior;
			} );
		}
		const Oculto = CursoConsultado.sections.length - Secciones.length;
		const Filtrado = Object.keys( Minimos ).length || Apta;
		const Actual = { orden: Orden, apta: Apta ? 1 : '' };
		Object.entries( Minimos ).forEach( ( [ ClaveElemento, ValorConsultado ] ) => ( Actual[ 'min_' + ClaveElemento ] = ValorConsultado ) );
		const CaminoRuta = 'cursos/' + CursoConsultado.slug;
		const NombreDimension = Object.fromEntries( ProyectoJzing.Dimensiones.map( ( DocenteConsultado ) => [ DocenteConsultado.key, DocenteConsultado.label ] ) );
		return { title: `${ CursoConsultado.title } - JZING`, html: `
<div class="jz-page-head"><div class="jz-container">${ ComponentesHtml.MigasNavegacion( [ Inicio, [ 'Cursos', '#/cursos' ], [ CursoConsultado.title ] ] ) }
	<div class="jz-course-head"><div class="jz-card__top"><span class="jz-chip jz-chip--code">${ EscaparTexto( CursoConsultado.code ) }</span><span class="jz-chip">Ciclo ${ CursoConsultado.ciclo }</span><span class="jz-chip">${ ProyectoJzing.FormatearCantidad( CursoConsultado.credits, 'credito', 'creditos' ) }</span>${ ComponentesHtml.EtiquetaDemo() }</div>
	<h1 class="jz-page-title">${ EscaparTexto( CursoConsultado.title ) }</h1><p class="jz-muted">${ EscaparTexto( CursoConsultado.careerNames.join( ' - ' ) ) }</p></div>
	<div class="jz-prose jz-course-desc"><p>${ EscaparTexto( CursoConsultado.content ) }</p></div>
</div></div>
<div class="jz-container jz-page-body"><div class="jz-layout-filters">
	<aside class="jz-filters" aria-labelledby="jz-sec-filters"><form class="jz-filters__form" data-route-form="${ EscaparTexto( CaminoRuta ) }">
		<h2 class="jz-filters__title" id="jz-sec-filters">${ CrearIcono( 'filter' ) } Filtrar secciones</h2>
		<fieldset class="jz-fieldset jz-fieldset--compact"><legend>Valor minimo por dimension</legend><p class="jz-fieldset__hint">Escala del 1 al 5. Carga: tareas fuera de clase (5 = mas trabajo). Enfoque practico: ejercicios y aplicacion. Dinamismo: variedad y participacion. Las secciones sin datos suficientes se ocultan.</p>
		${ ProyectoJzing.Dimensiones.map( ( DocenteConsultado ) => `<div class="jz-field jz-field--row"><label for="jz-min-${ DocenteConsultado.key }">${ EscaparTexto( DocenteConsultado.label ) }</label><select id="jz-min-${ DocenteConsultado.key }" name="min_${ DocenteConsultado.key }"><option value="">Cualquiera</option>${ [ 2, 3, 4, 5 ].map( ( ValorConsultado ) => `<option value="${ ValorConsultado }" ${ Minimos[ DocenteConsultado.key ] === ValorConsultado ? 'selected' : '' }>Minimo ${ ValorConsultado }</option>` ).join( '' ) }</select></div>` ).join( '' ) }
		</fieldset>
		<label class="jz-switch" for="jz-apta"><input type="checkbox" id="jz-apta" name="apta" value="1" role="switch" ${ Apta ? 'checked' : '' }><span class="jz-switch__track" aria-hidden="true"></span><span>Solo aptas para quienes trabajan</span></label><p class="jz-help">Flexibilidad de 4 o mas, carga de 3 o menos y confiabilidad media o alta. No comprueba tu horario personal.</p>
		<div class="jz-field"><label for="jz-orden">Ordenar por</label><select id="jz-orden" name="orden"><option value="">Codigo de seccion</option>${ ProyectoJzing.Dimensiones.map( ( DocenteConsultado ) => `<option value="${ DocenteConsultado.key }" ${ Orden === DocenteConsultado.key ? 'selected' : '' }>${ DocenteConsultado.key === 'carga' ? 'Carga de trabajo (menor primero)' : EscaparTexto( DocenteConsultado.label ) + ' (mayor primero)' }</option>` ).join( '' ) }</select><p class="jz-fieldset__hint">No existe orden por puntaje general: elige la dimension que mas te importa.</p></div>
		<div class="jz-filters__actions"><button type="submit" class="jz-btn jz-btn--primary jz-btn--block">Aplicar</button>${ Filtrado || Orden ? `<a class="jz-btn jz-btn--tertiary jz-btn--block" href="#/${ EscaparTexto( CaminoRuta ) }">Limpiar</a>` : '' }</div>
	</form></aside>
	<section class="jz-results" id="secciones" aria-labelledby="jz-sections-title" tabindex="-1">
		<div class="jz-results__head"><h2 class="jz-results__title" id="jz-sections-title">${ ProyectoJzing.FormatearCantidad( Secciones.length, 'seccion', 'secciones' ) } en ${ EscaparTexto( ProyectoJzing.PeriodoActual ) }</h2>
		<p class="jz-results__order">Orden: ${ Orden ? EscaparTexto( NombreDimension[ Orden ] ) : 'codigo de seccion' }</p>
		${ Filtrado ? `<p class="jz-alert jz-alert--info" role="status">${ CrearIcono( 'info' ) }<span>${ ProyectoJzing.FormatearCantidad( Oculto, 'seccion oculta', 'secciones ocultas' ) } por los filtros.</span></p><ul class="jz-active-filters" role="list" aria-label="Filtros activos">${ Object.entries( Minimos ).map( ( [ ClaveElemento, ValorConsultado ] ) => CrearFiltroQuitar( `${ NombreDimension[ ClaveElemento ] } Minimo ${ ValorConsultado }`, ProyectoJzing.ConstruirRuta( CaminoRuta, { ...Actual, [ 'min_' + ClaveElemento ]: '' } ) ) ).join( '' ) }${ Apta ? CrearFiltroQuitar( 'Apta para quienes trabajan', ProyectoJzing.ConstruirRuta( CaminoRuta, { ...Actual, apta: '' } ) ) : '' }</ul>` : '' }</div>
		${ Secciones.length ? `<div class="jz-grid jz-grid--2">${ Secciones.map( ComponentesHtml.TarjetaSeccion ).join( '' ) }</div>` : CursoConsultado.sections.length ? ComponentesHtml.MensajeVacio( 'Ninguna seccion cumple los filtros', 'Prueba con un valor minimo mas bajo o quita algun filtro.', '#/' + CaminoRuta, 'Quitar filtros', 'filter' ) : ComponentesHtml.MensajeVacio( 'Sin secciones este ciclo', 'Este curso no tiene secciones registradas en el ciclo actual.', '#/cursos', 'Ver otros cursos', 'calendar' ) }
	</section>
</div></div>` };
	};


}());

// ============================================================
// DOCENTES
// ============================================================
// ===== DOCENTES =====
(function () {
	'use strict';
	const ProyectoJzing = window.ProyectoJzing;
	const ComponentesHtml = ProyectoJzing.ComponentesHtml;
	const EscaparTexto = ProyectoJzing.EscaparTexto;
	const CrearIcono = ComponentesHtml.CrearIcono;
	const Pantallas = ProyectoJzing.Pantallas;
	const Inicio = ProyectoJzing.AyudasPantalla.Inicio;
	const Cabecera = ProyectoJzing.AyudasPantalla.Cabecera;
	const CrearFiltroQuitar = ProyectoJzing.AyudasPantalla.CrearFiltroQuitar;
	/* Catalogo de docentes ---------------------------------------------------------- */
	// ESTUDIO: Catalogo de docentes con busqueda y filtro por curso.
	Pantallas.Docentes = ( RutaPantalla ) => {
		const TextoBusqueda = RutaPantalla.params.get( 'q' ) || '';
		const CursoAuxiliar = Number( RutaPantalla.params.get( 'curso' ) || 0 );
		const Elementos = ProyectoJzing.ObtenerDocentes( { q: TextoBusqueda, curso: CursoAuxiliar } );
		return { title: 'Docentes - JZING', html: `${ Cabecera( [ Inicio, [ 'Docentes' ] ], 'Docentes', 'Cada tarjeta resume la huella de enseñanza en siete dimensiones. No ordenamos de "mejor" a "peor": el orden es alfabetico.' ) }
<div class="jz-container jz-page-body"><div class="jz-layout-filters">
	<aside class="jz-filters" aria-labelledby="jz-doc-filters"><form class="jz-filters__form" data-route-form="docentes">
		<h2 class="jz-filters__title" id="jz-doc-filters">${ CrearIcono( 'filter' ) } Filtros</h2>
		${ ComponentesHtml.BusquedaEnLinea( { value: TextoBusqueda, type: 'docentes', label: 'Nombre o area del docente', placeholder: 'Ej.: Salinas' } ) }
		<div class="jz-field"><label for="jz-f-curso">Dicta el curso</label><select id="jz-f-curso" name="curso"><option value="0">Cualquier curso</option>${ ProyectoJzing.ObtenerCursos().map( ( CursoConsultado ) => `<option value="${ CursoConsultado.id }" ${ CursoConsultado.id === CursoAuxiliar ? 'selected' : '' }>${ EscaparTexto( CursoConsultado.title ) }</option>` ).join( '' ) }</select></div>
		<div class="jz-filters__actions"><button type="submit" class="jz-btn jz-btn--primary jz-btn--block">Aplicar filtros</button>${ TextoBusqueda || CursoAuxiliar ? '<a class="jz-btn jz-btn--tertiary jz-btn--block" href="#/docentes">Limpiar</a>' : '' }</div>
	</form></aside>
	<section class="jz-results" aria-labelledby="jz-doc-results">
		<div class="jz-results__head"><h2 class="jz-results__title" id="jz-doc-results">${ ProyectoJzing.FormatearCantidad( Elementos.length, 'docente', 'docentes' ) }</h2></div>
		${ Elementos.length ? `<div class="jz-grid jz-grid--2">${ Elementos.map( ( DocenteConsultado ) => ComponentesHtml.TarjetaDocente( DocenteConsultado ) ).join( '' ) }</div>` : ComponentesHtml.MensajeVacio( 'No encontramos docentes', TextoBusqueda ? `Ningun docente registrado coincide con ${ TextoBusqueda }.` : 'No hay docentes con estos filtros.', '#/docentes', 'Ver todos los docentes', 'users' ) }
	</section>
</div></div>` };
	};

	/* Perfil docente ------------------------------------------------------------------ */
	// ESTUDIO: Perfil con dimensiones, cursos y reseñas filtrables.
	// Mostrar información adicional únicamente en perfiles reales.
	function MostrarPerfilAmpliado(Docente) {
		if (!Docente.perfilReal) return '';
		let ContenidoPerfil = '<section id="jz-perfil-profesional" class="jz-panel jz-perfil-ampliado" hidden><h2 class="jz-panel__title">Trayectoria académica y profesional</h2><p>Información profesional recopilada de fuentes públicas. </p>';
		const Apartados = [ ['Formación académica', Docente.formacion], ['Especializaciones', Docente.especializaciones], ['Certificaciones', Docente.certificaciones], ['Experiencia profesional', Docente.experiencia], ['Habilidades', Docente.habilidades], ['Proyectos', Docente.proyectos], ['Investigaciones', Docente.investigaciones], ['Fuentes', Docente.fuentes] ];
		for (const Apartado of Apartados) {
			if (Apartado[1] && Apartado[1].length) {
				ContenidoPerfil += '<h3>' + EscaparTexto(Apartado[0]) + '</h3><ul>';
				for (const Dato of Apartado[1]) {
					ContenidoPerfil += '<li>' + EscaparTexto(Dato) + '</li>';
				}
				ContenidoPerfil += '</ul>';
			}
		}
		if (Docente.correo) ContenidoPerfil += '<p>Correo profesional: ' + EscaparTexto(Docente.correo) + '</p>';
		if (Docente.web) ContenidoPerfil += '<p>Web: ' + EscaparTexto(Docente.web) + '</p>';
		if (Docente.linkedin) ContenidoPerfil += '<p>LinkedIn: ' + EscaparTexto(Docente.linkedin) + '</p>';
		return ContenidoPerfil + '</section>';
	}

	// Abrir y cerrar el perfil profesional sin cambiar de página.
	document.addEventListener('click', function (Evento) {
		const BotonPerfil = Evento.target.closest('#jz-boton-perfil');
		if (!BotonPerfil) return;
		const PanelPerfil = document.getElementById('jz-perfil-profesional');
		if (!PanelPerfil) return;
		if (PanelPerfil.hidden) {
			PanelPerfil.hidden = false;
			BotonPerfil.textContent = 'Ocultar perfil';
			BotonPerfil.setAttribute('aria-expanded', 'true');
		} else {
			PanelPerfil.hidden = true;
			BotonPerfil.textContent = 'Ver perfil';
			BotonPerfil.setAttribute('aria-expanded', 'false');
		}
	});

	Pantallas.Docente = ( RutaPantalla ) => {
		const Base = ProyectoJzing.ObtenerDocente( RutaPantalla.path[ 1 ] );
		if ( ! Base ) {
			return Pantallas.PaginaNoEncontrada();
		}
		let IdCurso = Number( RutaPantalla.params.get( 'curso' ) || 0 );
		if ( IdCurso && ! Base.courses.some( ( CursoConsultado ) => CursoConsultado.id === IdCurso ) ) {
			IdCurso = 0;
		}
		const DocenteConsultado = IdCurso ? ProyectoJzing.ObtenerDocente( Base.id, IdCurso ) : Base;
		const SeccionConsultada = DocenteConsultado.stats;
		const TieneDatos = SeccionConsultada.count > 0;
		const CaminoRuta = 'docentes/' + DocenteConsultado.slug;
		const TituloCurso = IdCurso ? DocenteConsultado.courses.find( ( CursoConsultado ) => CursoConsultado.id === IdCurso ).title : '';
		const CursoResena = Number( RutaPantalla.params.get( 'rcurso' ) || IdCurso || 0 );
		const CicloResena = RutaPantalla.params.get( 'rciclo' ) || '';
		const OrdenResenas = RutaPantalla.params.get( 'rorden' ) === 'util' ? 'util' : 'reciente';
		const PaginaResenas = Math.max( 1, Number( RutaPantalla.params.get( 'rpag' ) || 1 ) );
		const Todos = ProyectoJzing.ResenasPorDocente( DocenteConsultado.id, { curso: CursoResena, periodo: CicloResena, orden: OrdenResenas } );
		const Pages = Math.max( 1, Math.ceil( Todos.length / 6 ) );
		const Pagina = Todos.slice( ( PaginaResenas - 1 ) * 6, PaginaResenas * 6 );
		const Secciones = ProyectoJzing.ObtenerSecciones( { docente: DocenteConsultado.id } );
		const ParametrosResenas = { curso: IdCurso, rcurso: CursoResena, rciclo: CicloResena, rorden: OrdenResenas === 'util' ? 'util' : '' };
		const Indicadores = [];
		if ( SeccionConsultada.fechas_anticipadas != null ) {
			const Correcto = SeccionConsultada.fechas_anticipadas >= 50;
			Indicadores.push( `<li class="${ Correcto ? 'is-ok' : 'is-warn' }">${ CrearIcono( Correcto ? 'check' : 'alert' ) }<span>Comunica las fechas de evaluacion con anticipacion (${ SeccionConsultada.fechas_anticipadas } % de reseñas)</span></li>` );
		}
		if ( SeccionConsultada.respeta_horario != null ) {
			const Correcto = SeccionConsultada.respeta_horario >= 50;
			Indicadores.push( `<li class="${ Correcto ? 'is-ok' : 'is-warn' }">${ CrearIcono( Correcto ? 'check' : 'alert' ) }<span>${ Correcto ? `${ SeccionConsultada.respeta_horario } % de reseñas indica que respeta el horario de clase` : `Suele no respetar el horario de clase (solo ${ SeccionConsultada.respeta_horario } % indica que si)` }</span></li>` );
		}
		if ( SeccionConsultada.evaluaciones && SeccionConsultada.evaluaciones.sorpresa > 50 ) {
			Indicadores.push( `<li class="is-warn">${ CrearIcono( 'alert' ) }<span>Suele tomar evaluaciones sorpresa (${ SeccionConsultada.evaluaciones.sorpresa } % de reseñas)</span></li>` );
		}
		return { title: `${ DocenteConsultado.name } - JZING`, html: `
<div class="jz-page-head jz-page-head--profile"><div class="jz-container">${ ComponentesHtml.MigasNavegacion( [ Inicio, [ 'Docentes', '#/docentes' ], [ DocenteConsultado.name ] ] ) }
	<div class="jz-profile">${ ComponentesHtml.CrearAvatar( DocenteConsultado.initials, 'lg' ) }
		<div class="jz-profile__body"><div class="jz-card__badges">${ TieneDatos ? ComponentesHtml.IndicadorConfiabilidad( DocenteConsultado.rel, true ) : '' }${ ComponentesHtml.IndicadorApta( SeccionConsultada.apta_trabajo ) }${ DocenteConsultado.perfilReal ? '' : ComponentesHtml.EtiquetaDemo() }</div>
			<h1 class="jz-page-title">${ EscaparTexto( DocenteConsultado.name ) }</h1><p class="jz-profile__sub">${ EscaparTexto( [ DocenteConsultado.grado, DocenteConsultado.area ].filter( Boolean ).join( ' - ' ) ) }</p>
			<dl class="jz-profile__stats"><div><dt>Reseñas</dt><dd class="jz-num">${ SeccionConsultada.count }</dd></div><div><dt>Recientes (2 ciclos)</dt><dd class="jz-num">${ SeccionConsultada.recent }</dd></div><div><dt>Cursos</dt><dd class="jz-num">${ DocenteConsultado.courses.length }</dd></div></dl>
		</div>
		<div class="jz-profile__actions">${ DocenteConsultado.perfilReal ? '<button type="button" id="jz-boton-perfil" class="jz-btn jz-btn--secondary" aria-expanded="false" aria-controls="jz-perfil-profesional">Ver perfil</button>' : '' }${ ComponentesHtml.BotonComparar( 'docentes', DocenteConsultado.id, DocenteConsultado.name ) }<a class="jz-btn jz-btn--primary" href="${ ProyectoJzing.ConstruirRuta( 'publicar-resena', { docente: DocenteConsultado.id, curso: IdCurso } ) }">${ CrearIcono( 'edit' ) }<span>Publicar reseña</span></a></div>
	</div>
	<p class="jz-profile__bio">${ EscaparTexto( DocenteConsultado.excerpt ) }</p>
</div></div>
<div class="jz-container jz-page-body">
	${ MostrarPerfilAmpliado(DocenteConsultado) }
	${ DocenteConsultado.courses.length > 1 ? `<nav class="jz-tabs" aria-label="Ver evaluacion por curso"><ul role="list"><li><a href="#/${ EscaparTexto( CaminoRuta ) }" ${ ! IdCurso ? 'aria-current="page"' : '' }>Todos los cursos</a></li>${ DocenteConsultado.courses.map( ( CursoConsultado ) => `<li><a href="${ ProyectoJzing.ConstruirRuta( CaminoRuta, { curso: CursoConsultado.id } ) }" ${ CursoConsultado.id === IdCurso ? 'aria-current="page"' : '' }>${ EscaparTexto( CursoConsultado.title ) }</a></li>` ).join( '' ) }</ul></nav>` : '' }
	<div class="jz-profile-grid">
		<div class="jz-profile-grid__main">
			<section class="jz-panel" aria-labelledby="jz-huella-title"><h2 class="jz-panel__title" id="jz-huella-title">Huella de enseñanza</h2>
				<p class="jz-panel__sub">${ TituloCurso ? `Promedio de reseñas publicadas en ${ EscaparTexto( TituloCurso ) }.` : 'Promedio de reseñas publicadas en todos sus cursos.' } Toca una dimension para ver que significa.</p>
				${ TieneDatos ? `${ ComponentesHtml.HuellaEnsenanza( SeccionConsultada ) }<p class="jz-panel__note">${ CrearIcono( 'info' ) } Escala del 1 al 5. En carga de trabajo, un valor alto indica mas carga. Con menos de 3 reseñas mostramos Datos insuficientes.</p>` : ComponentesHtml.MensajeVacio( 'Aun no hay reseñas publicadas', 'Cuando haya reseñas, veras aqui sus siete dimensiones.', ProyectoJzing.ConstruirRuta( 'publicar-resena', { docente: DocenteConsultado.id } ), 'Se el primero en reseñar', 'layers' ) }
			</section>
			<section class="jz-panel" id="resenas" aria-labelledby="jz-reviews-title" tabindex="-1">
				<div class="jz-panel__head"><h2 class="jz-panel__title" id="jz-reviews-title">Lo que dicen sus estudiantes</h2><span class="jz-muted">${ ProyectoJzing.FormatearCantidad( Todos.length, 'reseña', 'reseñas' ) }</span></div>
				<form class="jz-inline-filters" data-route-form="${ EscaparTexto( CaminoRuta ) }" data-keep="curso">
					<input type="hidden" name="curso" value="${ IdCurso || '' }">
					<div class="jz-field"><label for="jz-r-curso">Curso</label><select id="jz-r-curso" name="rcurso"><option value="0">Todos</option>${ DocenteConsultado.courses.map( ( CursoConsultado ) => `<option value="${ CursoConsultado.id }" ${ CursoConsultado.id === CursoResena ? 'selected' : '' }>${ EscaparTexto( CursoConsultado.title ) }</option>` ).join( '' ) }</select></div>
					<div class="jz-field"><label for="jz-r-ciclo">Ciclo</label><select id="jz-r-ciclo" name="rciclo"><option value="">Todos</option>${ ProyectoJzing.PeriodosAcademicos.Listar( 10 ).map( ( PeriodoConsultado ) => `<option value="${ PeriodoConsultado }" ${ PeriodoConsultado === CicloResena ? 'selected' : '' }>${ PeriodoConsultado }</option>` ).join( '' ) }</select></div>
					<div class="jz-field"><label for="jz-r-orden">Ordenar</label><select id="jz-r-orden" name="rorden"><option value="reciente">Mas recientes</option><option value="util" ${ OrdenResenas === 'util' ? 'selected' : '' }>Mas utiles</option></select></div>
					<button type="submit" class="jz-btn jz-btn--secondary jz-btn--sm">Filtrar</button>
				</form>
				${ Pagina.length ? `<div class="jz-reviews" data-reviews>${ Pagina.map( ComponentesHtml.TarjetaResena ).join( '' ) }</div>${ Pages > 1 ? `<nav class="jz-pagination" aria-label="Paginas de reseñas"><ul>${ PaginaResenas > 1 ? `<li><a href="${ ProyectoJzing.ConstruirRuta( CaminoRuta, { ...ParametrosResenas, rpag: PaginaResenas - 1 } ) }" data-scroll="resenas">Anteriores</a></li>` : '' }<li><span aria-current="page">Pagina ${ PaginaResenas } de ${ Pages }</span></li>${ PaginaResenas < Pages ? `<li><a href="${ ProyectoJzing.ConstruirRuta( CaminoRuta, { ...ParametrosResenas, rpag: PaginaResenas + 1 } ) }" data-scroll="resenas">Siguientes</a></li>` : '' }</ul></nav>` : '' }` : ComponentesHtml.MensajeVacio( 'No hay reseñas con estos filtros', 'Prueba con otro curso o ciclo.', '#/' + CaminoRuta, 'Ver todas las reseñas', 'chat' ) }
			</section>
		</div>
		<aside class="jz-profile-grid__side" aria-label="Detalles de la clase">
			${ TieneDatos ? `<section class="jz-panel jz-panel--compact" aria-labelledby="jz-style-title"><h2 class="jz-panel__title" id="jz-style-title">Estilo de clase</h2>${ ComponentesHtml.BarraDistribucion( SeccionConsultada.teoria_pct ) }<p class="jz-panel__note">Proporcion aproximada del tiempo de clase segun las reseñas: teoria (explicaciones) y practica (ejercicios). No representa el peso de las notas.</p>${ SeccionConsultada.herramientas_vivo >= 50 ? `<p>${ ComponentesHtml.CrearEtiqueta( 'Usa herramientas en vivo', 'info', 'check' ) }</p>` : '' }</section>
			<section class="jz-panel jz-panel--compact" aria-labelledby="jz-eval-title"><h2 class="jz-panel__title" id="jz-eval-title">Como evalua</h2>
				${ SeccionConsultada.evaluaciones ? `<ul class="jz-facts" role="list">${ Object.entries( SeccionConsultada.evaluaciones ).filter( ( [ ClaveElemento, ValorConsultado ] ) => ValorConsultado > 0 && ClaveElemento !== 'sorpresa' ).map( ( [ ClaveElemento, ValorConsultado ] ) => `<li><span>${ ProyectoJzing.EtiquetasEvaluacion[ ClaveElemento ] }</span><strong class="jz-num">${ ValorConsultado } %</strong></li>` ).join( '' ) }</ul><p class="jz-panel__note">Porcentaje de reseñas que mencionan cada tipo de evaluacion. No es el peso de la nota; los porcentajes pueden sumar mas de 100.</p>` : '' }
				${ SeccionConsultada.trabajo ? `<h3 class="jz-panel__subtitle">Trabajos</h3><ul class="jz-facts" role="list">${ Object.entries( SeccionConsultada.trabajo ).map( ( [ ClaveElemento, ValorConsultado ] ) => `<li><span>${ ProyectoJzing.EtiquetasTrabajo[ ClaveElemento ] }</span><strong class="jz-num">${ ValorConsultado } %</strong></li>` ).join( '' ) }</ul>` : '' }
				<ul class="jz-flags" role="list">${ Indicadores.join( '' ) }</ul>
				<p class="jz-panel__note">Basado en ${ ProyectoJzing.FormatearCantidad( SeccionConsultada.count, 'reseña', 'reseñas' ) }.</p>
			</section>` : '' }
			<section class="jz-panel jz-panel--compact" aria-labelledby="jz-sec-title"><h2 class="jz-panel__title" id="jz-sec-title">Secciones ${ EscaparTexto( ProyectoJzing.PeriodoActual ) }</h2>
				${ Secciones.length ? `<ul class="jz-section-list" role="list">${ Secciones.map( ( ElementoConsultado ) => `<li><div><a href="#/cursos/${ EscaparTexto( ElementoConsultado.courseObj.slug ) }"><strong>${ EscaparTexto( ElementoConsultado.courseObj.title ) }</strong></a> <span class="jz-chip jz-chip--accent">${ EscaparTexto( ElementoConsultado.code ) }</span><p class="jz-muted">${ EscaparTexto( ElementoConsultado.schedule ) }</p></div>${ ComponentesHtml.BotonComparar( 'secciones', ElementoConsultado.id, `${ ElementoConsultado.code } - ${ DocenteConsultado.name }`, ElementoConsultado.course, ElementoConsultado.courseObj.title ) }</li>` ).join( '' ) }</ul>` : '<p class="jz-muted">Sin secciones registradas en el ciclo actual.</p>' }
			</section>
		</aside>
	</div>
</div>` };
	};


}());


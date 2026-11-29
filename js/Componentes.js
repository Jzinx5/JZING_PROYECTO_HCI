// JZING V10 — Componentes.js
// Lee cada apartado por separado.

// ============================================================
// COMPONENTES HTML
// ============================================================
// Tarjetas, encabezados y pantallas que dependen de datos.
/* GUIA DE ESTUDIO JZING
 * Construye fragmentos HTML reutilizables. No contiene paginas completas.
 * Las comillas invertidas permiten crear texto de varias lineas e insertar valores con ${ expresion }.
 * ProyectoJzing.EscaparTexto convierte caracteres de texto a entidades HTML antes de insertarlos.
 * Las clases jz se conectan con los selectores de css. Los atributos data conectan con archivos de interaccion.
 */
/*
 * JZING demo - componentes visuales (equivalen a inc/template-tags.php y template-parts/ del tema).
 * Todo texto variable pasa por ProyectoJzing.EscaparTexto() antes de insertarse en el HTML.
 */
( function () {
	'use strict';
	const ProyectoJzing = window.ProyectoJzing;
	const EscaparTexto = ProyectoJzing.EscaparTexto;
	const ComponentesHtml = ( ProyectoJzing.ComponentesHtml = {} );

	// ESTUDIO: Catalogo de trazados SVG; cada nombre se usa con ComponentesHtml.CrearIcono.
	const IconosDisponibles = {
		search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
		menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
		close: '<path d="M6 6l12 12M18 6 6 18"/>',
		user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
		star: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
		check: '<path d="m5 12 4.5 4.5L19 7"/>',
		alert: '<path d="M12 3 2 20h20z"/><path d="M12 10v4M12 17h.01"/>',
		info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
		clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
		calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
		columns: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16M15 4v16"/>',
		chat: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 10h8M8 13h5"/>',
		a11y: '<circle cx="12" cy="4.5" r="1.8"/><path d="M5 8.5l7 1.5 7-1.5M12 10v5M9 21l3-6 3 6"/>',
		book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5M8 7h7"/>',
		users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6 6 0 0 1 3.5 6"/>',
		shield: '<path d="M12 3 4 6v6c0 4.5 3.4 8 8 9 4.6-1 8-4.5 8-9V6z"/><path d="m9 12 2 2 4-4"/>',
		chevron: '<path d="m6 9 6 6 6-6"/>',
		arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
		plus: '<path d="M12 5v14M5 12h14"/>',
		minus: '<path d="M5 12h14"/>',
		trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
		edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13 7 4 4"/>',
		flag: '<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
		thumb: '<path d="M7 11v9H4v-9zM7 11l4-8a2 2 0 0 1 2 2v4h5.5a2 2 0 0 1 2 2.3l-1.2 6.5A2 2 0 0 1 17.3 20H7"/>',
		copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',
		layers: '<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>',
		logout: '<path d="M15 4h4v16h-4M10 8l-4 4 4 4M6 12h10"/>',
		filter: '<path d="M4 5h16l-6 7v6l-4 2v-8z"/>',
		briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',
		whatsapp: '<path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 1a4 4 0 0 1-2-2l1-1-1-2z"/>',
		send: '<path d="M4 12 20 4l-6 16-3-7z"/><path d="m11 13 9-9"/>',
		monitor: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
	};
	// ESTUDIO: Genera un icono SVG a partir de un nombre.
	ComponentesHtml.CrearIcono = ( Nombre, ClaseCss = '' ) => IconosDisponibles[ Nombre ] ? `<svg class="jz-icon ${ ClaseCss }" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${ IconosDisponibles[ Nombre ] }</svg>` : '';
	const CrearIcono = ComponentesHtml.CrearIcono;
	let ContadorIdentificadores = 0;
	// ESTUDIO: Genera identificadores unicos para controles y relaciones ARIA.
	ComponentesHtml.GenerarId = ( Prefijo ) => `${ Prefijo }-${ ++ContadorIdentificadores }`;

	// ESTUDIO: Crea etiquetas de estado con variantes CSS.
	ComponentesHtml.CrearEtiqueta = ( Texto, Variante = 'neutral', Icono = '' ) => `<span class="jz-badge jz-badge--${ Variante }">${ Icono ? CrearIcono( Icono ) : '' }<span>${ EscaparTexto( Texto ) }</span></span>`;
	// ESTUDIO: Identifica datos de demostracion.
	ComponentesHtml.EtiquetaDemo = () => ComponentesHtml.CrearEtiqueta( 'Dato demostrativo', 'demo', 'info' );
	// ESTUDIO: Identifica una funcion simulada.
	ComponentesHtml.IndicadorSimilitud = ( Texto = 'Simulado en esta demo' ) => `<span class="jz-badge jz-badge--sim" title="Esta funcion se simula con JavaScript y localStorage. En el proyecto real usa WordPress y MySQL.">${ CrearIcono( 'monitor' ) }<span>${ EscaparTexto( Texto ) }</span></span>`;
	// ESTUDIO: Dibuja iniciales en lugar de una foto.
	ComponentesHtml.CrearAvatar = ( Iniciales, Tamano = 'md' ) => `<span class="jz-avatar jz-avatar--${ Tamano }" aria-hidden="true">${ EscaparTexto( Iniciales ) }</span>`;

	// ESTUDIO: Muestra el nivel de respaldo de las evaluaciones.
	ComponentesHtml.IndicadorConfiabilidad = ( Informacion, Explicacion = false ) => {
		const MapaDatos = { alta: [ 'success', 'shield' ], media: [ 'warning', 'info' ], baja: [ 'neutral', 'alert' ] };
		const [ ValorConsultado, NombreIcono ] = MapaDatos[ Informacion.level ] || MapaDatos.baja;
		if ( ! Explicacion ) {
			return ComponentesHtml.CrearEtiqueta( Informacion.label, ValorConsultado, NombreIcono );
		}
		const Identificador = ComponentesHtml.GenerarId( 'jz-rel' );
		return `<span class="jz-reliability"><button type="button" class="jz-badge jz-badge--${ ValorConsultado } jz-badge--button" aria-expanded="false" aria-controls="${ Identificador }" data-jz-disclosure>${ CrearIcono( NombreIcono ) }<span>${ EscaparTexto( Informacion.label ) }</span>${ CrearIcono( 'chevron', 'jz-icon--sm' ) }</button><span class="jz-reliability__explain" id="${ Identificador }" hidden>${ EscaparTexto( Informacion.explain ) }</span></span>`;
	};
	// ESTUDIO: Muestra la indicacion de compatibilidad con trabajo cuando corresponde.
	ComponentesHtml.IndicadorApta = ( Correcto ) => {
		if ( ! Correcto ) {
			return '';
		}
		const Identificador = ComponentesHtml.GenerarId( 'jz-apta' );
		return `<span class="jz-reliability"><button type="button" class="jz-badge jz-badge--info jz-badge--button" aria-expanded="false" aria-controls="${ Identificador }" data-jz-disclosure>${ CrearIcono( 'briefcase' ) }<span>Apta para quienes trabajan</span></button><span class="jz-reliability__explain" id="${ Identificador }" hidden>Criterio: flexibilidad de 4 o mas y carga de trabajo de 3 o menos, con confiabilidad media o alta. No garantiza compatibilidad con tu horario.</span></span>`;
	};

	/* Huella de enseñanza: 7 barras x 5 segmentos con valor */
	// ESTUDIO: Genera las siete dimensiones con barras segmentadas y sus valores.
	ComponentesHtml.HuellaEnsenanza = ( Estadisticas, OpcionesDisponibles = {} ) => {
		const Compacto = OpcionesDisponibles.variant === 'compact';
		const Identificador = OpcionesDisponibles.id || ComponentesHtml.GenerarId( 'jz-huella' );
		const Cantidades = OpcionesDisponibles.counts !== false;
		const Filas = ProyectoJzing.Dimensiones.map( ( Dimension ) => {
			const DatosDimension = ( Estadisticas && Estadisticas.dims[ Dimension.key ] ) || { avg: null, count: 0, enough: false };
			const Valor = DatosDimension.enough ? DatosDimension.avg : null;
			const Segmentos = [ 1, 2, 3, 4, 5 ].map( ( Cantidad ) => `<span class="jz-seg" style="--fill:${ Valor == null ? 0 : Math.round( Math.max( 0, Math.min( 1, Valor - ( Cantidad - 1 ) ) ) * 100 ) }%"></span>` ).join( '' );
			const IdDescripcionDimension = `${ Identificador }-desc-${ Dimension.key }`;
			const Etiqueta = Compacto
				? `<abbr title="${ EscaparTexto( Dimension.label ) }">${ EscaparTexto( Dimension.short ) }</abbr>`
				: `<button type="button" class="jz-huella__info" aria-expanded="false" aria-controls="${ IdDescripcionDimension }"><span>${ EscaparTexto( Dimension.label ) }</span>${ CrearIcono( 'info' ) }<span class="screen-reader-text">que significa?</span></button>`;
			let ValorEntrada;
			if ( Valor != null ) {
				ValorEntrada = `<strong class="jz-num">${ ProyectoJzing.FormatearNumero( Valor ) }</strong><span class="screen-reader-text"> de 5</span>${ Cantidades && ! Compacto ? `<small class="jz-huella__count">${ ProyectoJzing.FormatearCantidad( DatosDimension.count, 'reseña', 'reseñas' ) }</small>` : '' }`;
			} else {
				ValorEntrada = Compacto ? '<small class="jz-huella__na">S/D</small><span class="screen-reader-text">datos insuficientes</span>' : '<small class="jz-huella__na">Datos insuficientes</small>';
			}
			const Descripcion = Compacto ? '' : `<p class="jz-huella__desc" id="${ IdDescripcionDimension }" hidden>${ EscaparTexto( Dimension.description ) }<span class="jz-huella__scale">1 = ${ EscaparTexto( Dimension.low ) } - 5 = ${ EscaparTexto( Dimension.high ) }</span></p>`;
			return `<li class="jz-huella__row${ Valor == null ? ' is-empty' : '' }" data-dim="${ Dimension.key }"><span class="jz-huella__label">${ Etiqueta }</span><span class="jz-huella__bar" aria-hidden="true">${ Segmentos }</span><span class="jz-huella__value">${ ValorEntrada }</span>${ Descripcion }</li>`;
		} ).join( '' );
		return `<ul class="jz-huella${ Compacto ? ' jz-huella--compact' : '' }" role="list" id="${ Identificador }">${ Filas }</ul>`;
	};

	// ESTUDIO: Representa la proporcion entre teoria y practica.
	ComponentesHtml.BarraDistribucion = ( TextoAuxiliar ) => {
		if ( TextoAuxiliar == null ) {
			return '<p class="jz-muted">Datos insuficientes sobre la proporcion de teoria y practica.</p>';
		}
		return `<div class="jz-split" role="img" aria-label="${ TextoAuxiliar } % teoria, ${ 100 - TextoAuxiliar } % practica"><span class="jz-split__a" style="width:${ TextoAuxiliar }%"></span><span class="jz-split__b" style="width:${ 100 - TextoAuxiliar }%"></span></div><p class="jz-split__legend" aria-hidden="true"><span><i class="jz-dot jz-dot--a"></i>${ TextoAuxiliar } % teoria</span><span><i class="jz-dot jz-dot--b"></i>${ 100 - TextoAuxiliar } % practica</span></p>`;
	};

	// ESTUDIO: Crea el boton con datos de la opcion que se agregara al comparador.
	ComponentesHtml.BotonComparar = ( Tipo, Identificador, Etiqueta, IdCurso = 0, NombreCurso = '' ) => `<button type="button" class="jz-btn jz-btn--secondary jz-btn--sm" data-compare-add data-type="${ Tipo }" data-id="${ Identificador }" data-label="${ EscaparTexto( Etiqueta ) }" data-course="${ IdCurso }" data-course-name="${ EscaparTexto( NombreCurso ) }" aria-pressed="false">${ CrearIcono( 'columns' ) }<span data-compare-text>Comparar</span></button>`;

	// ESTUDIO: Crea un estado vacio con explicacion y accion opcional.
	ComponentesHtml.MensajeVacio = ( Titulo, Texto, DireccionUrl = '', Accion = '', Icono = 'search' ) => `<div class="jz-empty" role="status"><span class="jz-empty__icon">${ CrearIcono( Icono ) }</span><p class="jz-empty__title">${ EscaparTexto( Titulo ) }</p><p class="jz-empty__text">${ EscaparTexto( Texto ) }</p>${ DireccionUrl ? `<a class="jz-btn jz-btn--secondary" href="${ EscaparTexto( DireccionUrl ) }">${ EscaparTexto( Accion ) }</a>` : '' }</div>`;

	// ESTUDIO: Genera la ruta de navegacion con enlaces.
	ComponentesHtml.MigasNavegacion = ( Elementos ) => `<nav class="jz-breadcrumbs" aria-label="Ruta de navegacion"><ol>${ Elementos.map( ( [ TextoAuxiliar, UsuarioConsultado ], Cantidad ) => ( Cantidad === Elementos.length - 1 || ! UsuarioConsultado ? `<li><span aria-current="page">${ EscaparTexto( TextoAuxiliar ) }</span></li>` : `<li><a href="${ EscaparTexto( UsuarioConsultado ) }">${ EscaparTexto( TextoAuxiliar ) }</a></li>` ) ).join( '' ) }</ol></nav>`;

	// ESTUDIO: Muestra los horarios de las sesiones.
	ComponentesHtml.MostrarHorarios = ( Horarios ) => {
		if ( ! Horarios || ! Horarios.length ) {
			return '<p class="jz-muted">Horario por confirmar</p>';
		}
		const Tipos = { teoria: 'Teoria', practica: 'Practica', laboratorio: 'Laboratorio' };
		return `<ul class="jz-sessions" role="list">${ Horarios.map( ( SeccionConsultada ) => `<li><span class="jz-session-type jz-session-type--${ EscaparTexto( SeccionConsultada.tipo ) }">${ Tipos[ SeccionConsultada.tipo ] || EscaparTexto( SeccionConsultada.tipo ) }</span> ${ ProyectoJzing.DiasCompletos[ SeccionConsultada.dia ] } ${ EscaparTexto( SeccionConsultada.inicio ) }-${ EscaparTexto( SeccionConsultada.fin ) }${ SeccionConsultada.lugar ? ` - <span class="jz-muted">${ EscaparTexto( SeccionConsultada.lugar ) }</span>` : '' }</li>` ).join( '' ) }</ul>`;
	};

	/* Buscador con sugerencias (mismo marcado que template-parts/search-form.php) */
	// ESTUDIO: Crea el formulario de busqueda general con sugerencias.
	ComponentesHtml.FormularioBusqueda = ( OpcionEncontrada = {} ) => {
		const Identificador = OpcionEncontrada.id || ComponentesHtml.GenerarId( 'jz-search' );
		const Etiqueta = OpcionEncontrada.label || 'Buscar cursos y docentes';
		return `<form class="jz-search jz-search--${ OpcionEncontrada.size || 'md' }" role="search" data-search data-search-type="${ OpcionEncontrada.type || 'todo' }" data-route-form="buscar">
			<label class="jz-search__label" for="${ Identificador }">${ EscaparTexto( Etiqueta ) }</label>
			<div class="jz-search__field">${ CrearIcono( 'search', 'jz-search__icon' ) }
				<input type="search" id="${ Identificador }" name="q" value="${ EscaparTexto( OpcionEncontrada.value || '' ) }" placeholder="${ EscaparTexto( OpcionEncontrada.placeholder || 'Curso, codigo o docente. Ej.: Base de Datos' ) }" autocomplete="off" spellcheck="false" maxlength="120" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="${ Identificador }-list" aria-describedby="${ Identificador }-status" data-search-input>
				<button type="submit" class="jz-btn jz-btn--primary jz-search__submit"><span>Buscar</span></button>
			</div>
			<p class="jz-search__status" id="${ Identificador }-status" aria-live="polite" data-search-status></p>
			<div class="jz-search__panel" data-search-panel hidden><p class="jz-search__interp" data-search-interp></p><ul class="jz-search__list" id="${ Identificador }-list" role="listbox" aria-label="Sugerencias" data-search-list></ul><a class="jz-search__all" href="#/buscar" data-search-all>Ver todos los resultados</a></div>
		</form>`;
	};
	// ESTUDIO: Crea el campo de busqueda integrado en los catalogos.
	ComponentesHtml.BusquedaEnLinea = ( OpcionEncontrada = {} ) => {
		const Identificador = ComponentesHtml.GenerarId( 'jz-inline-search' );
		return `<div class="jz-field jz-search jz-search--inline" data-search data-search-type="${ OpcionEncontrada.type || 'todo' }">
			<label class="jz-search__label" for="${ Identificador }">${ EscaparTexto( OpcionEncontrada.label || 'Buscar' ) }</label>
			<div class="jz-search__field">${ CrearIcono( 'search', 'jz-search__icon' ) }
				<input type="search" id="${ Identificador }" name="q" value="${ EscaparTexto( OpcionEncontrada.value || '' ) }" placeholder="${ EscaparTexto( OpcionEncontrada.placeholder || 'Ej.: Algoritmos o JZ-AE201' ) }" autocomplete="off" maxlength="120" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="${ Identificador }-list" aria-describedby="${ Identificador }-status" data-search-input>
			</div>
			<p class="jz-search__status" id="${ Identificador }-status" aria-live="polite" data-search-status></p>
			<div class="jz-search__panel" data-search-panel hidden><p class="jz-search__interp" data-search-interp></p><ul class="jz-search__list" id="${ Identificador }-list" role="listbox" aria-label="Sugerencias" data-search-list></ul></div>
		</div>`;
	};

	/* Tarjetas ------------------------------------------------------------ */
	// ESTUDIO: Genera la tarjeta resumida de un curso.
	ComponentesHtml.TarjetaCurso = ( CursoConsultado, EncabezadoAuxiliar = 'h3' ) => `<article class="jz-card jz-card--course">
		<div class="jz-card__top"><span class="jz-chip jz-chip--code">${ EscaparTexto( CursoConsultado.code ) }</span>${ CursoConsultado.ciclo ? `<span class="jz-chip">Ciclo ${ CursoConsultado.ciclo }</span>` : '' }${ ComponentesHtml.EtiquetaDemo() }</div>
		<${ EncabezadoAuxiliar } class="jz-card__title"><a class="jz-card__link" href="#/cursos/${ EscaparTexto( CursoConsultado.slug ) }">${ EscaparTexto( CursoConsultado.title ) }</a></${ EncabezadoAuxiliar }>
		<p class="jz-card__text">${ EscaparTexto( CursoConsultado.excerpt ) }</p>
		<dl class="jz-meta"><div><dt>Secciones este ciclo</dt><dd class="jz-num">${ CursoConsultado.sections.length }</dd></div><div><dt>Creditos</dt><dd class="jz-num">${ CursoConsultado.credits }</dd></div></dl>
		${ CursoConsultado.docentes.length ? `<p class="jz-card__people">${ CrearIcono( 'users' ) }<span><span class="screen-reader-text">Docentes: </span>${ EscaparTexto( CursoConsultado.docentes.map( ( DocenteConsultado ) => DocenteConsultado.name ).join( ', ' ) ) }</span></p>` : '<p class="jz-card__people jz-muted">Sin secciones registradas en el ciclo actual.</p>' }
		<ul class="jz-tags" role="list" aria-label="Carreras">${ CursoConsultado.careerNames.slice( 0, 3 ).map( ( Cantidad ) => `<li>${ EscaparTexto( Cantidad ) }</li>` ).join( '' ) }</ul>
	</article>`;

	// ESTUDIO: Genera la tarjeta de un docente con su evaluacion.
	ComponentesHtml.TarjetaDocente = ( DocenteConsultado, EncabezadoAuxiliar = 'h3' ) => {
		const SeccionConsultada = DocenteConsultado.stats;
		return `<article class="jz-card jz-card--docente">
		<div class="jz-card__head">${ ComponentesHtml.CrearAvatar( DocenteConsultado.initials ) }<div><${ EncabezadoAuxiliar } class="jz-card__title"><a class="jz-card__link" href="#/docentes/${ EscaparTexto( DocenteConsultado.slug ) }">${ EscaparTexto( DocenteConsultado.name ) }</a></${ EncabezadoAuxiliar }><p class="jz-card__sub">${ EscaparTexto( [ DocenteConsultado.area, DocenteConsultado.grado ].filter( Boolean ).join( ' - ' ) ) }</p></div></div>
		<div class="jz-card__badges">${ SeccionConsultada.count ? ComponentesHtml.IndicadorConfiabilidad( DocenteConsultado.rel ) : ComponentesHtml.CrearEtiqueta( 'Sin reseñas aun', 'neutral', 'info' ) }${ ComponentesHtml.IndicadorApta( SeccionConsultada.apta_trabajo ) }${ ComponentesHtml.EtiquetaDemo() }</div>
		<ul class="jz-tags" role="list" aria-label="Cursos que dicta">${ DocenteConsultado.courses.map( ( CursoConsultado ) => `<li>${ EscaparTexto( CursoConsultado.title ) }</li>` ).join( '' ) }</ul>
		${ SeccionConsultada.count ? `<p class="jz-card__caption">Huella segun ${ ProyectoJzing.FormatearCantidad( SeccionConsultada.count, 'reseña', 'reseñas' ) }</p>${ ComponentesHtml.HuellaEnsenanza( SeccionConsultada, { variant: 'compact' } ) }` : '' }
		<div class="jz-card__actions"><a class="jz-btn jz-btn--primary jz-btn--sm" href="#/docentes/${ EscaparTexto( DocenteConsultado.slug ) }">Ver perfil<span class="screen-reader-text"> ${ EscaparTexto( DocenteConsultado.name ) }</span></a>${ ComponentesHtml.BotonComparar( 'docentes', DocenteConsultado.id, DocenteConsultado.name ) }</div>
	</article>`;
	};

	// ESTUDIO: Genera la tarjeta de una seccion con horario y opcion de comparar.
	ComponentesHtml.TarjetaSeccion = ( SeccionConsultada ) => {
		const EstadoVisual = SeccionConsultada.stats;
		const TieneDatos = EstadoVisual.count > 0;
		const DireccionUrl = `#/docentes/${ EscaparTexto( SeccionConsultada.docenteObj.slug ) }?curso=${ SeccionConsultada.course }`;
		return `<article class="jz-card jz-card--section" data-section-id="${ SeccionConsultada.id }">
		<div class="jz-card__top"><span class="jz-chip jz-chip--accent">Seccion ${ EscaparTexto( SeccionConsultada.code ) }</span>${ TieneDatos ? ComponentesHtml.IndicadorConfiabilidad( SeccionConsultada.rel ) : '' }${ ComponentesHtml.IndicadorApta( TieneDatos && EstadoVisual.apta_trabajo ) }</div>
		<h3 class="jz-card__title"><a class="jz-card__link" href="${ DireccionUrl }">${ EscaparTexto( SeccionConsultada.docenteObj.name ) }</a></h3>
		<p class="jz-card__schedule">${ CrearIcono( 'clock' ) }<span>${ EscaparTexto( SeccionConsultada.schedule ) }</span></p>
		${ ComponentesHtml.MostrarHorarios( SeccionConsultada.sessions ) }
		${ TieneDatos ? `<p class="jz-card__caption">Huella en este curso - ${ ProyectoJzing.FormatearCantidad( EstadoVisual.count, 'reseña', 'reseñas' ) }</p>${ ComponentesHtml.HuellaEnsenanza( EstadoVisual, { variant: 'compact' } ) }<p class="jz-card__facts">${ EstadoVisual.practica_pct != null ? `<span>Clase practica estimada: ${ EstadoVisual.practica_pct } %</span>` : '' }${ EstadoVisual.respeta_horario != null ? `<span>${ EstadoVisual.respeta_horario } % indica que respeta el horario</span>` : '' }</p>` : `<p class="jz-muted jz-card__nodata">${ CrearIcono( 'info' ) } Aun no hay reseñas de este docente en este curso.</p>` }
		<div class="jz-card__actions"><a class="jz-btn jz-btn--primary jz-btn--sm" href="${ DireccionUrl }">Ver docente<span class="screen-reader-text"> ${ EscaparTexto( SeccionConsultada.docenteObj.name ) }</span></a>${ ComponentesHtml.BotonComparar( 'secciones', SeccionConsultada.id, `${ SeccionConsultada.code } - ${ SeccionConsultada.docenteObj.name }`, SeccionConsultada.course, SeccionConsultada.courseObj.title ) }</div>
	</article>`;
	};

	// ESTUDIO: Genera la presentacion de una reseña y sus acciones.
	ComponentesHtml.TarjetaResena = ( RutaPantalla ) => {
		const Curso = ProyectoJzing.ResumenCurso( RutaPantalla.course );
		const Fragmentos = [ RutaPantalla.carrera, RutaPantalla.ciclo ? `ciclo ${ RutaPantalla.ciclo }` : '' ].filter( Boolean );
		const MisResenas = ProyectoJzing.ObtenerUsuario() && RutaPantalla.author === ProyectoJzing.ObtenerUsuario().id;
		return `<article class="jz-review" data-review-id="${ EscaparTexto( RutaPantalla.id ) }">
		<header class="jz-review__head"><div class="jz-review__badges">${ Curso ? `<span class="jz-chip">${ EscaparTexto( Curso.title ) }</span>` : '' }<span class="jz-chip jz-chip--outline">Ciclo ${ EscaparTexto( RutaPantalla.period ) }</span>${ ProyectoJzing.PeriodosAcademicos.EsAntiguo( RutaPantalla.period ) ? ComponentesHtml.CrearEtiqueta( 'Reseña antigua', 'warning', 'clock' ) : '' }${ RutaPantalla.editada ? ComponentesHtml.CrearEtiqueta( 'Editada', 'neutral', 'edit' ) : '' }${ RutaPantalla.author ? ComponentesHtml.IndicadorSimilitud( 'Creada en esta demo' ) : ComponentesHtml.EtiquetaDemo() }</div>
		<p class="jz-review__author">${ Fragmentos.length ? `Estudiante de ${ EscaparTexto( Fragmentos.join( ', ' ) ) }` : 'Estudiante (datos no indicados)' }</p></header>
		<blockquote class="jz-review__text"><p>${ EscaparTexto( RutaPantalla.comment ) }</p></blockquote>
		<ul class="jz-review__dims" role="list" aria-label="Valoraciones de esta reseña">${ ProyectoJzing.Dimensiones.map( ( DocenteConsultado ) => `<li><abbr title="${ EscaparTexto( DocenteConsultado.label ) }">${ EscaparTexto( DocenteConsultado.short ) }</abbr> <strong class="jz-num">${ RutaPantalla.dims[ DocenteConsultado.key ] }</strong><span class="screen-reader-text"> de 5</span></li>` ).join( '' ) }</ul>
		<p class="jz-review__facts">${ RutaPantalla.evals.length ? `<span>Evaluaciones: ${ EscaparTexto( RutaPantalla.evals.map( ( ElementoConsultado ) => ProyectoJzing.EtiquetasEvaluacion[ ElementoConsultado ] || ElementoConsultado ).join( ', ' ) ) }</span>` : '' }<span>${ RutaPantalla.respeta ? 'Respetaba el horario' : 'No siempre respetaba el horario' }</span></p>
		<footer class="jz-review__actions">${ MisResenas
		? `<span class="jz-muted">Tu reseña</span><span class="jz-review__count">${ CrearIcono( 'thumb' ) } <span class="jz-num">${ RutaPantalla.util }</span> <span>util</span></span>`
		: `<button type="button" class="jz-btn jz-btn--ghost jz-btn--sm" data-review-helpful aria-pressed="${ RutaPantalla.utilMine ? 'true' : 'false' }">${ CrearIcono( 'thumb' ) }<span>Util</span> <span class="jz-num" data-helpful-count>${ RutaPantalla.util }</span><span class="screen-reader-text"> personas marcaron esta reseña como util</span></button><button type="button" class="jz-btn jz-btn--tertiary jz-btn--sm" data-review-report ${ RutaPantalla.reported ? 'disabled' : '' }>${ CrearIcono( 'flag' ) }<span>${ RutaPantalla.reported ? 'Reportada' : 'Reportar' }</span></button>` }</footer>
	</article>`;
	};
}() );

// ============================================================
// ELEMENTOS COMUNES
// ============================================================
// ===== ELEMENTOS-COMUNES =====
/* ESTUDIO: Encabezados, migas de pan, filtros y parametros comunes. */
(function () {
	'use strict';
	const ProyectoJzing = window.ProyectoJzing;
	const ComponentesHtml = ProyectoJzing.ComponentesHtml;
	const EscaparTexto = ProyectoJzing.EscaparTexto;
	const CrearIcono = ComponentesHtml.CrearIcono;
	ProyectoJzing.Pantallas = {};
	const Inicio = [ 'Inicio', '#/' ];

	// ESTUDIO: Genera el encabezado comun de una pantalla.
	const Cabecera = ( MigasNavegacion, Titulo, Introduccion = '', Reducido = false, Adicional = '' ) => `<div class="jz-page-head"><div class="jz-container${ Reducido ? ' jz-container--narrow' : '' }">${ ComponentesHtml.MigasNavegacion( MigasNavegacion ) }<h1 class="jz-page-title">${ Titulo }</h1>${ Introduccion ? `<p class="jz-lead">${ Introduccion }</p>` : '' }${ Adicional }</div></div>`;
	// ESTUDIO: Genera una etiqueta que permite retirar un filtro.
	const CrearFiltroQuitar = ( Texto, DireccionEnlace ) => `<li><a class="jz-chip jz-chip--removable" href="${ EscaparTexto( DireccionEnlace ) }">${ EscaparTexto( Texto ) }${ CrearIcono( 'close' ) }<span class="screen-reader-text">Quitar filtro</span></a></li>`;
	// ESTUDIO: Construye una ruta hash y codifica los parametros para que los enlaces sean validos.
	ProyectoJzing.ConstruirRuta = ( CaminoRuta, Parametros ) => {
		const ParametrosRuta = new URLSearchParams();
		Object.entries( Parametros || {} ).forEach( ( [ ClaveElemento, ValorConsultado ] ) => {
			if ( ValorConsultado !== '' && ValorConsultado != null && ValorConsultado !== 0 && ValorConsultado !== '0' ) {
				ParametrosRuta.set( ClaveElemento, ValorConsultado );
			}
		} );
		const TextoParametros = ParametrosRuta.toString();
		return '#/' + CaminoRuta + ( TextoParametros ? '?' + TextoParametros : '' );
	};

	ProyectoJzing.AyudasPantalla = { Inicio: Inicio, Cabecera: Cabecera, CrearFiltroQuitar: CrearFiltroQuitar };

}());


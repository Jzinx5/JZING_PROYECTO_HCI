// JZING V10 — OtrasPantallas.js
// Lee cada apartado por separado.

// ============================================================
// COMPARADOR
// ============================================================
// ===== COMPARADOR =====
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
	/* Comparador -------------------------------------------------------------------------- */
	// ESTUDIO: Pantalla que organiza las opciones y atributos en columnas.
	Pantallas.Comparar = ( RutaPantalla ) => {
		const Tipo = RutaPantalla.params.get( 'tipo' ) === 'docentes' ? 'docentes' : 'secciones';
		const Identificadores = ( RutaPantalla.params.get( 'ids' ) || '' ).split( ',' ).map( Number ).filter( Boolean );
		const Datos = ProyectoJzing.Comparar( Tipo, Identificadores );
		const Columnas = Datos.items.map( ( ElementoListado ) => ( Tipo === 'secciones'
			? { id: ElementoListado.id, title: ElementoListado.docenteObj.name, kicker: `Seccion ${ ElementoListado.code }`, url: `#/docentes/${ ElementoListado.docenteObj.slug }?curso=${ ElementoListado.course }`, schedule: ElementoListado.schedule, stats: ElementoListado.stats, rel: ElementoListado.rel }
			: { id: ElementoListado.id, title: ElementoListado.name, kicker: ElementoListado.courses.map( ( CursoConsultado ) => CursoConsultado.title ).join( ', ' ), url: `#/docentes/${ ElementoListado.slug }`, schedule: '', stats: ElementoListado.stats, rel: ElementoListado.rel } ) );
		const Cantidad = Columnas.length;
		const MejorValor = {};
		const Diferencias = {};
		let MayorValor = { key: '', gap: 0 };
		ProyectoJzing.Dimensiones.forEach( ( DocenteConsultado ) => {
			const Valores = {};
			Columnas.forEach( ( CursoConsultado, ElementoConsultado ) => {
				if ( CursoConsultado.stats.dims[ DocenteConsultado.key ].avg != null ) {
					Valores[ ElementoConsultado ] = CursoConsultado.stats.dims[ DocenteConsultado.key ].avg;
				}
			} );
			const ListaElementos = Object.values( Valores );
			Diferencias[ DocenteConsultado.key ] = false;
			if ( ListaElementos.length >= 2 ) {
				const DiferenciaValores = Math.max( ...ListaElementos ) - Math.min( ...ListaElementos );
				Diferencias[ DocenteConsultado.key ] = DiferenciaValores >= 0.5;
				const Objetivo = ProyectoJzing.MayorEsMejor( DocenteConsultado.key ) ? Math.max( ...ListaElementos ) : Math.min( ...ListaElementos );
				if ( DiferenciaValores > 0 ) {
					MejorValor[ DocenteConsultado.key ] = Object.keys( Valores ).filter( ( ClaveElemento ) => Valores[ ClaveElemento ] === Objetivo ).map( Number );
				}
				if ( DiferenciaValores > MayorValor.gap ) {
					MayorValor = { key: DocenteConsultado.key, gap: DiferenciaValores };
				}
			}
		} );
		const TextoIdentificadores = Columnas.map( ( CursoConsultado ) => CursoConsultado.id ).join( ',' );
		const Compartir = new URL( ProyectoJzing.Enlace(ProyectoJzing.ConstruirRuta( 'comparar', { tipo: Tipo, ids: TextoIdentificadores } )), location.href ).href;
		const Primero = Datos.items[ 0 ];
		const Introduccion = Tipo === 'secciones' && Primero ? `${ EscaparTexto( Primero.courseObj.title ) } - Ciclo ${ EscaparTexto( Primero.period ) }` : Cantidad ? 'Huella global de cada docente (todos sus cursos).' : '';
		const NombreDimension = Object.fromEntries( ProyectoJzing.Dimensiones.map( ( DocenteConsultado ) => [ DocenteConsultado.key, DocenteConsultado.label ] ) );
		const Fila = ( Etiqueta, Celdas, Diferencia = 1 ) => `<tr data-diff="${ Diferencia }"><th scope="row" class="jz-compare__attr">${ Etiqueta }</th>${ Celdas }</tr>`;
		const HtmlCompartir = Cantidad >= 2 ? `<div class="jz-share" data-share data-share-url="${ EscaparTexto( Compartir ) }"><button type="button" class="jz-btn jz-btn--secondary jz-btn--sm" data-share-copy>${ CrearIcono( 'copy' ) }<span>Copiar enlace</span></button><a class="jz-btn jz-btn--secondary jz-btn--sm" href="https://wa.me/?text=${ encodeURIComponent( 'Mira esta comparacion en JZING: ' + Compartir ) }" target="_blank" rel="noopener noreferrer">${ CrearIcono( 'whatsapp' ) }<span>Enviar por WhatsApp</span><span class="screen-reader-text"> (se abre en una pestaña nueva)</span></a></div>` : '';
		return { title: 'Comparar - JZING', html: `
<div class="jz-page-head"><div class="jz-container">${ ComponentesHtml.MigasNavegacion( [ Inicio, [ 'Comparar' ] ] ) }<div class="jz-page-head__row"><div><h1 class="jz-page-title">${ Tipo === 'docentes' ? 'Compara docentes' : 'Compara secciones' }</h1>${ Introduccion ? `<p class="jz-lead">${ Introduccion }</p>` : '' }</div>${ HtmlCompartir }</div></div></div>
<div class="jz-container jz-page-body" data-compare-page data-type="${ Tipo }" data-ids="${ TextoIdentificadores }" data-course-id="${ Tipo === 'secciones' && Primero ? Primero.course : 0 }" data-course-name="${ Tipo === 'secciones' && Primero ? EscaparTexto( Primero.courseObj.title ) : '' }">
${ Datos.error ? `<p class="jz-alert jz-alert--warning" role="alert">${ CrearIcono( 'alert' ) }<span>${ EscaparTexto( Datos.error ) }</span></p>` : '' }
${ ! Cantidad ? `<div data-compare-empty>${ ComponentesHtml.MensajeVacio( 'Tu comparador esta vacio', 'Abre un curso y pulsa Comparar en dos o tres secciones del mismo curso. Tambien puedes comparar docentes desde su tarjeta.', '#/cursos', 'Explorar cursos', 'columns' ) }<p class="jz-compare-resume" data-compare-resume hidden></p></div>` : `
	${ Cantidad === 1 ? `<p class="jz-alert jz-alert--info" role="status">${ CrearIcono( 'info' ) }<span>Agrega al menos otra opcion para comparar.</span></p>` : '' }
	${ MayorValor.key && Cantidad >= 2 ? `<p class="jz-compare-summary">${ CrearIcono( 'star' ) }<span>La mayor diferencia esta en ${ EscaparTexto( NombreDimension[ MayorValor.key ] ) }: ${ ProyectoJzing.FormatearNumero( MayorValor.gap ) } puntos entre la opcion mas alta y la mas baja.</span></p>` : '' }
	<div class="jz-compare-tools"><label class="jz-switch" for="jz-only-diff"><input type="checkbox" id="jz-only-diff" role="switch" data-only-diff aria-controls="jz-compare-table"><span class="jz-switch__track" aria-hidden="true"></span><span>Mostrar solo diferencias</span></label><p class="jz-muted">${ CrearIcono( 'star', 'jz-icon--best' ) } Resaltado = valor mas alto de la fila (en carga de trabajo, la menor carga).</p></div>
	<div class="jz-compare-scroll" tabindex="0" role="region" aria-labelledby="jz-compare-caption"><table class="jz-compare" id="jz-compare-table" style="--cols:${ Cantidad }">
		<caption id="jz-compare-caption" class="screen-reader-text">Comparacion lado a lado. Cada fila compara el mismo atributo.</caption>
		<thead><tr><th scope="col" class="jz-compare__attr">Criterio</th>${ Columnas.map( ( CursoConsultado ) => `<th scope="col"><span class="jz-chip jz-chip--accent">${ EscaparTexto( CursoConsultado.kicker ) }</span><a class="jz-compare__name" href="${ EscaparTexto( CursoConsultado.url ) }">${ EscaparTexto( CursoConsultado.title ) }</a><a class="jz-compare__remove" href="${ ProyectoJzing.ConstruirRuta( 'comparar', { tipo: Tipo, ids: Columnas.filter( ( ElementoConsultado ) => ElementoConsultado.id !== CursoConsultado.id ).map( ( ElementoConsultado ) => ElementoConsultado.id ).join( ',' ) } ) }" data-compare-remove="${ CursoConsultado.id }">${ CrearIcono( 'close' ) }<span>Quitar</span><span class="screen-reader-text"> ${ EscaparTexto( CursoConsultado.title ) }</span></a></th>` ).join( '' ) }</tr></thead>
		<tbody>
		${ Tipo === 'secciones' ? Fila( 'Horario', Columnas.map( ( CursoConsultado ) => `<td>${ EscaparTexto( CursoConsultado.schedule ) }</td>` ).join( '' ) ) : '' }
		${ Fila( 'Confiabilidad', Columnas.map( ( CursoConsultado ) => `<td>${ CursoConsultado.stats.count ? ComponentesHtml.IndicadorConfiabilidad( CursoConsultado.rel ) : ComponentesHtml.CrearEtiqueta( 'Sin reseñas', 'neutral' ) }<small class="jz-muted jz-block">${ ProyectoJzing.FormatearCantidad( CursoConsultado.stats.count, 'reseña', 'reseñas' ) }</small></td>` ).join( '' ) ) }
		${ Fila( 'Apta para quienes trabajan', Columnas.map( ( CursoConsultado ) => `<td>${ CursoConsultado.stats.apta_trabajo ? CrearIcono( 'check' ) + ' Si' : 'No / sin datos' }</td>` ).join( '' ) ) }
		${ ProyectoJzing.Dimensiones.map( ( DocenteConsultado ) => Fila( EscaparTexto( DocenteConsultado.label ), Columnas.map( ( CursoConsultado, ElementoConsultado ) => {
			const Celda = CursoConsultado.stats.dims[ DocenteConsultado.key ];
			const EsMejor = MejorValor[ DocenteConsultado.key ] && MejorValor[ DocenteConsultado.key ].includes( ElementoConsultado );
			return `<td class="${ EsMejor ? 'is-best' : '' }">${ Celda.enough ? `<span class="jz-compare__value"><strong class="jz-num">${ ProyectoJzing.FormatearNumero( Celda.avg ) }</strong><span class="screen-reader-text"> de 5</span>${ EsMejor ? `<span class="jz-best">${ CrearIcono( 'star' ) }${ DocenteConsultado.key === 'carga' ? 'Menor carga' : 'Mayor valor' }</span>` : '' }</span><span class="jz-minibar" aria-hidden="true"><span style="width:${ Math.round( ( Celda.avg / 5 ) * 100 ) }%"></span></span>` : '<span class="jz-muted">Datos insuficientes</span>' }</td>`;
		} ).join( '' ), Diferencias[ DocenteConsultado.key ] ? 1 : 0 ) ).join( '' ) }
		${ Fila( 'Teoria / practica', Columnas.map( ( CursoConsultado ) => `<td>${ CursoConsultado.stats.teoria_pct != null ? `${ CursoConsultado.stats.teoria_pct } % / ${ CursoConsultado.stats.practica_pct } %` : 'Sin datos' }</td>` ).join( '' ) ) }
		${ Fila( 'Respeta el horario', Columnas.map( ( CursoConsultado ) => `<td>${ CursoConsultado.stats.respeta_horario != null ? CursoConsultado.stats.respeta_horario + ' %' : 'Sin datos' }</td>` ).join( '' ) ) }
		</tbody></table></div>
	<p class="jz-muted jz-compare-note">El enlace compartido muestra la comparacion en modo lectura y no contiene datos personales.</p>
	<div class="jz-compare-actions">${ Tipo === 'secciones' && Primero ? `<a class="jz-btn jz-btn--secondary" href="#/cursos/${ EscaparTexto( Primero.courseObj.slug ) }">Volver al curso</a>` : '' }<a class="jz-btn jz-btn--tertiary" href="#/cursos">Explorar otros cursos</a></div>` }
</div>` };
	};


}());

// ============================================================
// RESENAS
// ============================================================
// ===== RESENAS =====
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
	/* Publicar / editar reseña (SIMULADO) ------------------------------------------------------- */
	// ESTUDIO: Formulario para publicar o editar una reseña simulada.
	Pantallas.PublicarResena = ( RutaPantalla ) => {
		const Usuario = ProyectoJzing.ObtenerUsuario();
		const IdEdicion = RutaPantalla.params.get( 'editar' ) || '';
		const ResenaEnEdicion = IdEdicion ? ProyectoJzing.Almacenamiento.Obtener().reviews.find( ( ElementoConsultado ) => ElementoConsultado.id === IdEdicion ) : null;
		const Titulo = ResenaEnEdicion ? 'Editar tu reseña' : 'Publica una reseña';
		const Principales = Cabecera( [ Inicio, [ ResenaEnEdicion ? 'Editar reseña' : 'Publicar reseña' ] ], Titulo, 'Valora siete dimensiones y cuenta brevemente tu experiencia. Te tomara menos de tres minutos.', true );
		const NotaSimilitud = `<p class="jz-alert jz-alert--sim">${ CrearIcono( 'monitor' ) }<span><strong>Demostracion:</strong> la reseña se guarda solo en este navegador (localStorage). En el proyecto real se envia a WordPress, se guarda en MySQL y la revisa un moderador.</span></p>`;
		if ( ! Usuario ) {
			return { title: 'Publicar reseña - JZING', html: `${ Principales }<div class="jz-container jz-container--narrow jz-page-body">${ NotaSimilitud }<div class="jz-panel jz-panel--center">${ CrearIcono( 'user', 'jz-icon--xl' ) }<h2 class="jz-panel__title">Inicia sesion para reseñar</h2><p>Pedimos una cuenta para evitar reseñas duplicadas y poder moderar. Tu nombre no se mostrara publicamente.</p><p class="jz-actions-row"><a class="jz-btn jz-btn--primary" href="${ ProyectoJzing.ConstruirRuta( 'ingresar', { volver: RutaPantalla.raw } ) }">Iniciar sesion</a></p></div></div>` };
		}
		if ( IdEdicion && ( ! ResenaEnEdicion || ! ProyectoJzing.PuedeEditar( ResenaEnEdicion ) ) ) {
			return { title: 'Editar reseña - JZING', html: `${ Principales }<div class="jz-container jz-container--narrow jz-page-body"><p class="jz-alert jz-alert--warning" role="alert">${ CrearIcono( 'alert' ) }<span>No puedes editar esta reseña: no es tuya o vencio el plazo (hasta el final del ciclo siguiente).</span></p></div>` };
		}
		const ValorConsultado = ResenaEnEdicion ? {...ResenaEnEdicion, evals: ProyectoJzing.NormalizarEvaluaciones(ResenaEnEdicion.course, ResenaEnEdicion.evals)} : {};
		const DocentePreseleccionado = ResenaEnEdicion ? ValorConsultado.docente : Number( RutaPantalla.params.get( 'docente' ) || 0 );
		const CursoPreseleccionado = ResenaEnEdicion ? ValorConsultado.course : Number( RutaPantalla.params.get( 'curso' ) || 0 );
		let ObjetivoPreseleccionado = DocentePreseleccionado && CursoPreseleccionado ? DocentePreseleccionado + ':' + CursoPreseleccionado : '';
		const Objetivos = ProyectoJzing.ObjetivosResena();
		if ( DocentePreseleccionado && ! CursoPreseleccionado ) {
			const TextoAuxiliar = Objetivos.find( ( ElementoConsultado ) => ElementoConsultado.docente === DocentePreseleccionado );
			ObjetivoPreseleccionado = TextoAuxiliar ? TextoAuxiliar.docente + ':' + TextoAuxiliar.course : '';
		}
		const Obligatorio = '<span class="jz-req">(obligatorio)</span>';
		const SiONo = ( Nombre, TextoBusqueda, Valor ) => `<fieldset class="jz-fieldset jz-fieldset--inline" aria-describedby="jz-err-${ Nombre }"><legend>${ TextoBusqueda } ${ Obligatorio }</legend><label class="jz-radio"><input type="radio" name="${ Nombre }" value="1" required ${ Valor === 1 ? 'checked' : '' }> <span>Si</span></label><label class="jz-radio"><input type="radio" name="${ Nombre }" value="0" ${ Valor === 0 ? 'checked' : '' }> <span>No</span></label><p class="jz-field-error" id="jz-err-${ Nombre }" data-error-for="${ Nombre }" hidden></p></fieldset>`;
		return { title: 'Publicar reseña - JZING', html: `${ Principales }
<div class="jz-container jz-container--narrow jz-page-body">${ NotaSimilitud }
<div class="jz-alert jz-alert--error" role="alert" tabindex="-1" data-form-summary hidden>${ CrearIcono( 'alert' ) }<div><p><strong>Revisa estos campos:</strong></p><ul data-form-summary-list></ul></div></div>
<form class="jz-form jz-review-form" novalidate data-review-form data-edit-id="${ EscaparTexto( IdEdicion ) }">
	<p class="jz-form__legend-note">Los campos marcados como (obligatorio) son necesarios.</p>
	<fieldset class="jz-step-block"><legend><span class="jz-step-block__num" aria-hidden="true">1</span>Paso 1 de 2: curso y docente</legend>
		<div class="jz-field"><label for="jz-target">Curso y docente ${ Obligatorio }</label><select id="jz-target" name="target" required aria-describedby="jz-target-help jz-err-curso_id" ${ ResenaEnEdicion ? 'disabled' : '' }><option value="">- Selecciona -</option>${ Objetivos.map( ( TextoAuxiliar ) => `<option value="${ TextoAuxiliar.docente }:${ TextoAuxiliar.course }" ${ ObjetivoPreseleccionado === TextoAuxiliar.docente + ':' + TextoAuxiliar.course ? 'selected' : '' }>${ EscaparTexto( TextoAuxiliar.label ) }</option>` ).join( '' ) }</select><p class="jz-help" id="jz-target-help">Solo aparecen docentes con secciones registradas en cada curso.</p><p class="jz-field-error" id="jz-err-curso_id" data-error-for="curso_id" hidden></p></div>
		<div class="jz-field"><label for="jz-periodo">Ciclo en que llevaste el curso ${ Obligatorio }</label><select id="jz-periodo" name="periodo" required aria-describedby="jz-err-periodo" ${ ResenaEnEdicion ? 'disabled' : '' }><option value="">- Selecciona -</option>${ ProyectoJzing.PeriodosAcademicos.Listar( 10 ).map( ( PeriodoConsultado ) => `<option value="${ PeriodoConsultado }" ${ ValorConsultado.period === PeriodoConsultado ? 'selected' : '' }>${ PeriodoConsultado }</option>` ).join( '' ) }</select><p class="jz-field-error" id="jz-err-periodo" data-error-for="periodo" hidden></p></div>
	</fieldset>
	<fieldset class="jz-step-block"><legend><span class="jz-step-block__num" aria-hidden="true">2</span>Paso 2 de 2: tu experiencia</legend>
		<h2 class="jz-form__subtitle">Huella de enseñanza</h2><p class="jz-help">Del 1 al 5. Usa las flechas del teclado para cambiar el valor.</p>
		${ ProyectoJzing.Dimensiones.map( ( DocenteConsultado ) => `<fieldset class="jz-rating" aria-describedby="jz-dimdesc-${ DocenteConsultado.key } jz-err-dim_${ DocenteConsultado.key }"><legend class="jz-rating__legend">${ EscaparTexto( DocenteConsultado.label ) } ${ Obligatorio }</legend><p class="jz-help" id="jz-dimdesc-${ DocenteConsultado.key }">${ EscaparTexto( DocenteConsultado.description ) }</p><div class="jz-rating__scale"><span class="jz-rating__end" aria-hidden="true">${ EscaparTexto( DocenteConsultado.low ) }</span>${ [ 1, 2, 3, 4, 5 ].map( ( Cantidad ) => `<label class="jz-rating__opt"><input type="radio" name="dim_${ DocenteConsultado.key }" value="${ Cantidad }" ${ ValorConsultado.dims && ValorConsultado.dims[ DocenteConsultado.key ] === Cantidad ? 'checked' : '' } required><span class="jz-num">${ Cantidad }</span>${ Cantidad === 1 ? `<span class="screen-reader-text">${ EscaparTexto( DocenteConsultado.low ) }</span>` : Cantidad === 5 ? `<span class="screen-reader-text">${ EscaparTexto( DocenteConsultado.high ) }</span>` : '' }</label>` ).join( '' ) }<span class="jz-rating__end" aria-hidden="true">${ EscaparTexto( DocenteConsultado.high ) }</span></div><p class="jz-field-error" id="jz-err-dim_${ DocenteConsultado.key }" data-error-for="dim_${ DocenteConsultado.key }" hidden></p></fieldset>` ).join( '' ) }
		<h2 class="jz-form__subtitle">Organizacion de la clase</h2>
		${ SiONo( 'respeta_horario', 'El docente respetaba el horario de clase?', ValorConsultado.respeta ) }
		${ SiONo( 'fechas_anticipadas', 'Comunicaba las fechas de evaluacion con anticipacion?', ValorConsultado.fechas ) }
		<fieldset class="jz-fieldset"><legend>Tipos de evaluacion (marca todos los que hubo)</legend><p class="jz-help">Los tipos disponibles dependen del curso seleccionado.</p><div class="jz-checks" data-tipos-evaluacion>${ Object.entries( ProyectoJzing.EtiquetasEvaluacion ).map( ( [ ClaveElemento, EnlaceAuxiliar ] ) => `<label class="jz-check"><input type="checkbox" name="evaluaciones" value="${ ClaveElemento }" ${ ValorConsultado.evals && ValorConsultado.evals.includes( ClaveElemento ) ? 'checked' : '' }> <span>${ EnlaceAuxiliar }</span></label>` ).join( '' ) }</div></fieldset>
		<fieldset class="jz-fieldset jz-fieldset--inline" aria-describedby="jz-err-modalidad_trabajo"><legend>Los trabajos eran... ${ Obligatorio }</legend>${ Object.entries( ProyectoJzing.EtiquetasTrabajo ).map( ( [ ClaveElemento, EnlaceAuxiliar ] ) => `<label class="jz-radio"><input type="radio" name="modalidad_trabajo" value="${ ClaveElemento }" required ${ ValorConsultado.trabajo === ClaveElemento ? 'checked' : '' }> <span>${ EnlaceAuxiliar }</span></label>` ).join( '' ) }<p class="jz-field-error" id="jz-err-modalidad_trabajo" data-error-for="modalidad_trabajo" hidden></p></fieldset>
		<div class="jz-field"><label for="jz-teoria">Proporcion aproximada de teoria ${ Obligatorio }</label><div class="jz-range jz-range--wide"><input type="range" id="jz-teoria" name="teoria_pct" min="0" max="100" step="10" value="${ ValorConsultado.teoria != null ? ValorConsultado.teoria : 50 }" aria-describedby="jz-teoria-out" data-teoria-range><output id="jz-teoria-out" for="jz-teoria" class="jz-range__out" data-teoria-out></output></div></div>
		<label class="jz-check"><input type="checkbox" name="herramientas_vivo" value="1" ${ ValorConsultado.vivo ? 'checked' : '' }> <span>Usaba herramientas en vivo (por ejemplo, programacion o simulaciones en clase)</span></label>
		<div class="jz-field"><label for="jz-comentario">Comentario <span class="jz-req">(obligatorio, de 30 a 500 caracteres)</span></label><textarea id="jz-comentario" name="comentario" rows="5" minlength="30" maxlength="500" required aria-describedby="jz-comentario-help jz-comentario-count jz-err-comentario" data-comment>${ EscaparTexto( ValorConsultado.comment || '' ) }</textarea><p class="jz-help" id="jz-comentario-help">Describe como enseña y evalua. Evita insultos y datos personales (enlaces, correos o telefonos no estan permitidos).</p><p class="jz-counter" id="jz-comentario-count" data-comment-count aria-live="polite"></p><p class="jz-field-error" id="jz-err-comentario" data-error-for="comentario" hidden></p></div>
		<h2 class="jz-form__subtitle">Datos visibles (opcionales)</h2>
		<div class="jz-form__row"><div class="jz-field"><label for="jz-autor-carrera">Tu carrera</label><select id="jz-autor-carrera" name="autor_carrera" data-preview-carrera><option value="">Prefiero no indicarla</option>${ ProyectoJzing.ObtenerCarreras().map( ( CursoConsultado ) => `<option value="${ EscaparTexto( CursoConsultado.name ) }" ${ ValorConsultado.carrera === CursoConsultado.name ? 'selected' : '' }>${ EscaparTexto( CursoConsultado.name ) }</option>` ).join( '' ) }</select></div>
		<div class="jz-field"><label for="jz-autor-ciclo">Tu ciclo actual</label><select id="jz-autor-ciclo" name="autor_ciclo" data-preview-ciclo><option value="0">Prefiero no indicarlo</option>${ Array.from( { length: 12 }, ( ElementoIgnorado, Cantidad ) => `<option value="${ Cantidad + 1 }" ${ ValorConsultado.ciclo === Cantidad + 1 ? 'selected' : '' }>${ Cantidad + 1 }</option>` ).join( '' ) }</select></div></div>
		<div class="jz-privacy-preview" aria-live="polite">${ CrearIcono( 'shield' ) }<p><strong>Esto veran los demas:</strong> <span data-preview-text>Estudiante (datos no indicados)</span>. Tu nombre y tu correo nunca se muestran; solo el equipo de moderacion puede ver tu identidad si la reseña es reportada.</p></div>
	</fieldset>
	<p class="jz-help">Tu reseña pasara por moderacion antes de publicarse. Una reseña por curso y ciclo.</p>
	<div class="jz-form__actions"><button type="submit" class="jz-btn jz-btn--primary jz-btn--lg" data-submit>${ ResenaEnEdicion ? 'Guardar cambios' : 'Publicar reseña' }</button><a class="jz-btn jz-btn--tertiary" href="#/">Cancelar</a></div>
</form></div>` };
	};

	/* Mis reseñas (SIMULADO) ----------------------------------------------------------------------- */
	// ESTUDIO: Listado de reseñas del usuario de prueba.
	Pantallas.MisResenas = ( RutaPantalla ) => {
		const Usuario = ProyectoJzing.ObtenerUsuario();
		const Principales = Cabecera( [ Inicio, [ 'Mis reseñas' ] ], 'Mis reseñas', '', true );
		const Mensajes = { enviada: [ 'success', 'Recibimos tu reseña. Se publicara cuando el equipo de moderacion la revise. Puedes consultar su estado en Mis reseñas.' ], editada: [ 'success', 'Guardamos los cambios de tu reseña. Vuelve a revision de moderacion.' ] };
		const Coincidencia = Mensajes[ RutaPantalla.params.get( 'estado' ) ];
		const Alerta = Coincidencia ? `<p class="jz-alert jz-alert--${ Coincidencia[ 0 ] }" role="status">${ CrearIcono( 'check' ) }<span>${ Coincidencia[ 1 ] }</span></p>` : '';
		if ( ! Usuario ) {
			return { title: 'Mis reseñas - JZING', html: `${ Principales }<div class="jz-container jz-container--narrow jz-page-body"><div class="jz-panel jz-panel--center"><h2 class="jz-panel__title">Inicia sesion para ver tus reseñas</h2><p><a class="jz-btn jz-btn--primary" href="${ ProyectoJzing.ConstruirRuta( 'ingresar', { volver: 'mis-resenas' } ) }">Iniciar sesion</a></p></div></div>` };
		}
		const MisResenas = ProyectoJzing.ObtenerTodasResenas().filter( ( ElementoConsultado ) => ElementoConsultado.author === Usuario.id );
		const Impacto = MisResenas.reduce( ( PrimerElemento, ElementoConsultado ) => PrimerElemento + ElementoConsultado.util, 0 );
		const EstadoVisual = { publish: [ 'success', 'Publicada', 'check' ], pending: [ 'warning', 'En revision', 'clock' ], oculta: [ 'error', 'Oculta por moderacion', 'alert' ] };
		const Lista = MisResenas.length ? `<div class="jz-impact">${ CrearIcono( 'thumb' ) }<p>${ Impacto ? `Tus reseñas fueron utiles para ${ ProyectoJzing.FormatearCantidad( Impacto, 'estudiante', 'estudiantes' ) }.` : 'Aun nadie marco tus reseñas como utiles. Gracias por aportar.' }</p></div>
			<p class="jz-actions-row"><a class="jz-btn jz-btn--primary" href="#/publicar-resena">${ CrearIcono( 'plus' ) }<span>Nueva reseña</span></a></p>
			<ul class="jz-my-reviews" role="list">${ MisResenas.map( ( ElementoConsultado ) => {
		const SeccionConsultada = EstadoVisual[ ElementoConsultado.status ] || EstadoVisual.pending;
		const CursoConsultado = ProyectoJzing.ResumenCurso( ElementoConsultado.course );
		const DocenteConsultado = ProyectoJzing.ResumenDocente( ElementoConsultado.docente );
		return `<li class="jz-panel jz-my-review" data-review-id="${ EscaparTexto( ElementoConsultado.id ) }"><div class="jz-my-review__head"><div><h2 class="jz-my-review__title">${ EscaparTexto( CursoConsultado.title ) } - ${ EscaparTexto( DocenteConsultado.name ) }</h2><p class="jz-muted">Ciclo ${ EscaparTexto( ElementoConsultado.period ) }</p></div>${ ComponentesHtml.CrearEtiqueta( SeccionConsultada[ 1 ], SeccionConsultada[ 0 ], SeccionConsultada[ 2 ] ) }</div>
				<p>${ EscaparTexto( ElementoConsultado.comment ) }</p><p class="jz-my-review__meta"><span>${ CrearIcono( 'thumb' ) } ${ ProyectoJzing.FormatearCantidad( ElementoConsultado.util, 'marca Util', 'marcas Util' ) }</span>${ ElementoConsultado.editada ? '<span>Editada</span>' : '' }</p>
				<div class="jz-my-review__actions">${ ProyectoJzing.PuedeEditar( ElementoConsultado ) ? `<a class="jz-btn jz-btn--secondary jz-btn--sm" href="${ ProyectoJzing.ConstruirRuta( 'publicar-resena', { editar: ElementoConsultado.id } ) }">${ CrearIcono( 'edit' ) }<span>Editar</span></a>` : '<span class="jz-muted">Plazo de edicion vencido</span>' }<button type="button" class="jz-btn jz-btn--danger jz-btn--sm" data-review-delete="${ EscaparTexto( ElementoConsultado.id ) }">${ CrearIcono( 'trash' ) }<span>Eliminar</span></button></div></li>`;
	} ).join( '' ) }</ul>` : ComponentesHtml.MensajeVacio( 'Todavia no publicaste reseñas', 'Comparte como fue tu experiencia en un curso que llevaste. Ayudaras a otros estudiantes a elegir mejor.', '#/publicar-resena', 'Publicar mi primera reseña', 'chat' );
		return { title: 'Mis reseñas - JZING', html: `${ Principales }<div class="jz-container jz-container--narrow jz-page-body">${ Alerta }<p class="jz-alert jz-alert--sim">${ CrearIcono( 'monitor' ) }<span>Tus reseñas se guardan en este navegador.</span></p>${ Lista }</div>` };
	};


}());

// ============================================================
// MODERACION
// ============================================================
// ===== MODERACION =====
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
	/* Moderacion (SIMULADO) ------------------------------------------------------------------------- */
	// ESTUDIO: Panel de moderacion local de reseñas.
	Pantallas.Moderacion = ( RutaPantalla ) => {
		const Principales = Cabecera( [ Inicio, [ 'Moderacion' ] ], 'Moderacion de reseñas', 'Revisa que las reseñas respeten las normas: sin insultos, sin datos personales y relacionadas con la enseñanza.' );
		if ( ! ProyectoJzing.EsModerador() ) {
			return { title: 'Moderacion - JZING', html: `${ Principales }<div class="jz-container jz-page-body"><p class="jz-alert jz-alert--warning" role="alert">${ CrearIcono( 'alert' ) }<span>Esta seccion es solo para el equipo de moderacion.</span></p><p><a class="jz-btn jz-btn--primary" href="${ ProyectoJzing.ConstruirRuta( 'ingresar', { volver: 'moderacion' } ) }">Entrar como moderador</a></p></div>` };
		}
		const Vista = [ 'pendientes', 'reportadas', 'ocultas' ].includes( RutaPantalla.params.get( 'vista' ) ) ? RutaPantalla.params.get( 'vista' ) : 'pendientes';
		const Todos = ProyectoJzing.ObtenerTodasResenas();
		const EstadoVisual = ProyectoJzing.Almacenamiento.Obtener();
		const Listas = {
			pendientes: Todos.filter( ( ElementoConsultado ) => ElementoConsultado.status === 'pending' ),
			reportadas: Todos.filter( ( ElementoConsultado ) => EstadoVisual.reports[ ElementoConsultado.id ] && ElementoConsultado.status === 'publish' ),
			ocultas: Todos.filter( ( ElementoConsultado ) => ElementoConsultado.status === 'oculta' ),
		};
		const Etiquetas = { pendientes: 'Pendientes de revision', reportadas: 'Reportadas', ocultas: 'Ocultas' };
		const Elementos = Listas[ Vista ];
		const Filas = Elementos.map( ( ElementoConsultado ) => {
			const CursoConsultado = ProyectoJzing.ResumenCurso( ElementoConsultado.course );
			const DocenteConsultado = ProyectoJzing.ResumenDocente( ElementoConsultado.docente );
			const Reporte = EstadoVisual.reports[ ElementoConsultado.id ];
			const Acciones = [];
			if ( ElementoConsultado.status !== 'publish' ) {
				Acciones.push( `<button type="button" class="jz-btn jz-btn--primary jz-btn--sm" data-moderate="approve" data-id="${ EscaparTexto( ElementoConsultado.id ) }">Aprobar y publicar</button>` );
			}
			if ( Reporte ) {
				Acciones.push( `<button type="button" class="jz-btn jz-btn--secondary jz-btn--sm" data-moderate="keep" data-id="${ EscaparTexto( ElementoConsultado.id ) }">Mantener y cerrar reportes</button>` );
			}
			if ( ElementoConsultado.status !== 'oculta' ) {
				Acciones.push( `<button type="button" class="jz-btn jz-btn--danger jz-btn--sm" data-moderate="hide" data-id="${ EscaparTexto( ElementoConsultado.id ) }">Ocultar</button>` );
			}
			return `<li class="jz-panel jz-my-review"><div class="jz-my-review__head"><div><h2 class="jz-my-review__title">${ EscaparTexto( DocenteConsultado.name ) } - ${ EscaparTexto( CursoConsultado.title ) } - ${ EscaparTexto( ElementoConsultado.period ) }</h2><p class="jz-muted">Autor (visible solo para moderacion): ${ ElementoConsultado.author ? EscaparTexto( ProyectoJzing.NombreAutor(ElementoConsultado.author) ) : 'Cuenta demo ficticia' }</p></div>${ Reporte ? ComponentesHtml.CrearEtiqueta( ProyectoJzing.FormatearCantidad( Reporte.count, 'reporte', 'reportes' ), 'warning', 'flag' ) : '' }</div>
				<p>${ EscaparTexto( ElementoConsultado.comment ) }</p><p class="jz-muted">${ ProyectoJzing.Dimensiones.map( ( DatosDimension ) => `${ DatosDimension.short } ${ ElementoConsultado.dims[ DatosDimension.key ] }` ).join( ' - ' ) }</p>
				${ Reporte ? `<p class="jz-muted">Motivos: ${ EscaparTexto( Reporte.reasons.map( ( ClaveElemento ) => ProyectoJzing.MotivosReporte[ ClaveElemento ] ).join( '; ' ) ) }</p>` : '' }
				<div class="jz-my-review__actions">${ Acciones.join( '' ) }</div></li>`;
		} ).join( '' );
		return { title: 'Moderacion - JZING', html: `${ Principales }<div class="jz-container jz-page-body">
			<p class="jz-alert jz-alert--sim">${ CrearIcono( 'monitor' ) }<span><strong>Panel simulado.</strong> Las decisiones se guardan solo en este navegador.</span></p>
			<nav class="jz-tabs" aria-label="Vistas de moderacion"><ul role="list">${ Object.keys( Etiquetas ).map( ( ClaveElemento ) => `<li><a href="${ ProyectoJzing.ConstruirRuta( 'moderacion', { vista: ClaveElemento } ) }" ${ ClaveElemento === Vista ? 'aria-current="page"' : '' }>${ Etiquetas[ ClaveElemento ] } (${ Listas[ ClaveElemento ].length })</a></li>` ).join( '' ) }</ul></nav>
			${ Elementos.length ? `<ul class="jz-my-reviews" role="list">${ Filas }</ul>` : ComponentesHtml.MensajeVacio( 'No hay reseñas en esta vista', Vista === 'pendientes' ? 'Entra como estudiante, publica una reseña y vuelve aqui para aprobarla.' : 'Nada que revisar por ahora.', '', '', 'shield' ) }
		</div>` };
	};


}());

// ============================================================
// ACCESIBILIDAD
// ============================================================
// ===== ACCESIBILIDAD =====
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
	/* Accesibilidad ----------------------------------------------------------------------------------- */
	// ESTUDIO: Declaracion y explicacion de las opciones de accesibilidad.
	Pantallas.Accesibilidad = () => ( { title: 'Accesibilidad - JZING', html: `${ Cabecera( [ Inicio, [ 'Accesibilidad' ] ], 'Accesibilidad', '', true ) }
<div class="jz-container jz-container--narrow jz-page-body"><article class="jz-prose">
	<p>JZING busca cumplir las Pautas de Accesibilidad para el Contenido Web (WCAG) 2.2, nivel AA. Esta declaracion describe lo que ya ofrecemos y como reportar problemas.</p>
	<p><button type="button" class="jz-btn jz-btn--primary" data-a11y-open aria-controls="jz-a11y-panel" aria-expanded="false">${ CrearIcono( 'a11y' ) }<span>Abrir el panel de accesibilidad</span></button></p>
	<h2>Opciones disponibles</h2>
	<ul><li>Panel de accesibilidad: alto contraste, modo oscuro, fondos de lectura (crema, azul suave, gris), tamaño de texto, espaciado entre letras, interlineado, tipografias alternativas, subrayado de enlaces y reduccion de animaciones.</li><li>Navegacion completa con teclado, enlace para saltar al contenido e indicadores de foco visibles.</li><li>La huella de enseñanza siempre muestra el valor numerico y el texto; la informacion nunca depende solo del color.</li><li>Busqueda escrita con sugerencias y uso por teclado.</li></ul>
	<h2>Sobre la lectura amigable para dislexia</h2>
	<p>No existe una combinacion de colores o una tipografia que funcione igual para todas las personas con dislexia, y ninguna opcion de este panel es un tratamiento. Por eso ofrecemos ajustes que puedes combinar segun te resulte mas comodo leer.</p>
	<h2>Privacidad de tus preferencias</h2>
	<p>Tus ajustes se guardan solo en tu navegador (localStorage). No se envian al servidor ni se asocian a tu cuenta, y no registramos informacion sobre discapacidades.</p>
</article></div>` } );


}());

// ============================================================
// INFORMACION DEMO
// ============================================================
// ===== INFORMACION-DEMO =====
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
	/* Sobre esta demostracion ------------------------------------------------------------------------- */
	// ESTUDIO: Explica los limites de la demostracion.
	Pantallas.InformacionDemo = () => {
		const DatosReales = [ 'Diseño completo: colores, tipografia, tarjetas, botones, formularios y responsive (mismos archivos CSS que el tema)', 'Navegacion entre todas las paginas', 'Busqueda escrita con sugerencias e interpretacion ("profesores de Matematica", "cursos que dicta Salinas")', 'Filtros por carrera, ciclo, curso y dimension; orden por dimension', 'Huella de enseñanza, confiabilidad, como evalua y teoria/practica (calculadas en el navegador con la misma logica del plugin)', 'Comparador de 2 o 3 secciones o docentes, solo diferencias, quitar y copiar enlace', 'Panel de accesibilidad completo, menu hamburguesa y navegacion por teclado' ];
		const Similitud = [ [ 'Datos de docentes, cursos, secciones y reseñas', 'Archivo JavaScript fijo con datos ficticios (en el real: MySQL)' ], [ 'Inicio de sesion', 'Registro y acceso local con cuentas de practica; sin autenticacion de servidor' ], [ 'Publicar, editar y eliminar reseñas', 'localStorage de este navegador; cada compañero ve solo sus cambios' ], [ 'Marcar util y reportar', 'localStorage; el ocultamiento automatico por 3 reportes se explica pero no se alcanza con una sola persona' ], [ 'Panel de moderacion', 'Pagina de la demo (en el real: panel de WordPress)' ], [ 'JZING Assistant', 'Integracion con Botpress Cloud preparada; requiere publicar y configurar el bot. No utiliza respuestas locales preprogramadas.' ], [ 'Enlace compartido del comparador', 'Funciona en la misma computadora que tenga la demo; no esta publicado en internet' ] ];
		return { title: 'Sobre esta demostracion - JZING', html: `${ Cabecera( [ Inicio, [ 'Sobre esta demo' ] ], 'Sobre esta demostracion', 'Version estatica para enseñar la interfaz. No necesita servidor, base de datos ni instalacion.', true ) }
<div class="jz-container jz-container--narrow jz-page-body"><article class="jz-prose">
	<h2>Funciona igual que en la plataforma</h2><ul>${ DatosReales.map( ( ElementoConsultado ) => `<li>${ EscaparTexto( ElementoConsultado ) }</li>` ).join( '' ) }</ul>
	<h2>Funciones simuladas ${ ComponentesHtml.IndicadorSimilitud( 'Simulado' ) }</h2>
	<div class="jz-compare-scroll"><table class="jz-compare" style="--cols:1"><thead><tr><th scope="col">Funcion</th><th scope="col">Como se simula</th></tr></thead><tbody>${ Similitud.map( ( [ PrimerElemento, SegundoElemento ] ) => `<tr><th scope="row">${ EscaparTexto( PrimerElemento ) }</th><td>${ EscaparTexto( SegundoElemento ) }</td></tr>` ).join( '' ) }</tbody></table></div>
	<h2>Datos de ejemplo</h2><p>${ ProyectoJzing.ObtenerCursos().length } cursos, ${ ProyectoJzing.ObtenerDocentes().length } docentes y ${ ProyectoJzing.ObtenerResenasPublicadas().length } reseñas publicadas, todos ficticios. Ningun nombre corresponde a un docente real de la UPC.</p>
	<p>JZING es un proyecto academico independiente y no es un servicio oficial de la Universidad Peruana de Ciencias Aplicadas (UPC).</p>
	<h2>Reiniciar la demostracion</h2><p>Borra las cuentas registradas, la sesion, las reseñas creadas, las marcas, los reportes y el comparador guardados en este navegador. Las preferencias de accesibilidad se mantienen.</p>
	<p><button type="button" class="jz-btn jz-btn--danger" data-demo-reset>${ CrearIcono( 'trash' ) }<span>Reiniciar datos de la demo</span></button></p>
</article></div>` };
	};

	// ESTUDIO: Pantalla alternativa para rutas que no existen.
	Pantallas.PaginaNoEncontrada = () => ( { title: 'Pagina no encontrada - JZING', html: `<div class="jz-container jz-container--narrow jz-page-body jz-404"><p class="jz-404__code" aria-hidden="true">404</p><h1 class="jz-page-title">No encontramos esta pagina</h1><p class="jz-lead">Puede que el enlace haya cambiado. Busca el curso o docente que necesitas:</p>${ ComponentesHtml.FormularioBusqueda( { id: 'jz-404-search', size: 'lg' } ) }<p><a class="jz-btn jz-btn--secondary" href="#/">Volver al inicio</a></p></div>` } );

}());

// ============================================================
// RESULTADOS BUSQUEDA
// ============================================================
// ===== RESULTADOS-BUSQUEDA =====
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
	/* Resultados de busqueda ----------------------------------------------------------------- */
	// ESTUDIO: Resultados de la busqueda interpretada.
	Pantallas.Buscar = ( RutaPantalla ) => {
		const TextoBusqueda = RutaPantalla.params.get( 'q' ) || '';
		const ResultadosConsulta = TextoBusqueda.trim() ? ProyectoJzing.Buscar( TextoBusqueda, 'todo', 12 ) : null;
		const Consejos = [ 'profesores de Matematica', 'Base de Datos', 'cursos que dicta Salinas', 'JZ-AE201' ];
		let Cuerpo;
		if ( ! ResultadosConsulta ) {
			Cuerpo = `<div class="jz-search-tips"><h2 class="jz-subtitle">Ideas para buscar</h2><ul class="jz-chips" role="list">${ Consejos.map( ( TextoAuxiliar ) => `<li><a class="jz-chip jz-chip--button" href="${ ProyectoJzing.ConstruirRuta( 'buscar', { q: TextoAuxiliar } ) }">${ EscaparTexto( TextoAuxiliar ) }</a></li>` ).join( '' ) }</ul></div>`;
		} else {
			Cuerpo = `${ ResultadosConsulta.label ? `<p class="jz-interpretation">${ CrearIcono( 'info' ) } <span>Interpretamos tu busqueda como: ${ EscaparTexto( ResultadosConsulta.label ) }</span></p>` : '' }
			${ ! ResultadosConsulta.total ? ComponentesHtml.MensajeVacio( 'Sin resultados', ResultadosConsulta.message, '#/cursos', 'Ver todos los cursos' ) : '' }
			${ ResultadosConsulta.cursos.length ? `<section class="jz-section--tight" aria-labelledby="jz-res-cursos"><h2 class="jz-subtitle" id="jz-res-cursos">${ ProyectoJzing.FormatearCantidad( ResultadosConsulta.cursos.length, 'curso', 'cursos' ) }</h2><div class="jz-grid jz-grid--3">${ ResultadosConsulta.cursos.map( ( CursoConsultado ) => ComponentesHtml.TarjetaCurso( CursoConsultado ) ).join( '' ) }</div></section>` : '' }
			${ ResultadosConsulta.docentes.length ? `<section class="jz-section--tight" aria-labelledby="jz-res-docentes"><h2 class="jz-subtitle" id="jz-res-docentes">${ ProyectoJzing.FormatearCantidad( ResultadosConsulta.docentes.length, 'docente', 'docentes' ) }</h2><div class="jz-grid jz-grid--3">${ ResultadosConsulta.docentes.map( ( DocenteConsultado ) => ComponentesHtml.TarjetaDocente( DocenteConsultado ) ).join( '' ) }</div></section>` : '' }`;
		}
		return { title: 'Buscar - JZING', html: `${ Cabecera( [ Inicio, [ 'Buscar' ] ], TextoBusqueda ? `Resultados para ${ EscaparTexto( TextoBusqueda ) }` : 'Buscar cursos y docentes', '', false, ComponentesHtml.FormularioBusqueda( { id: 'jz-page-search', value: TextoBusqueda, size: 'lg', label: 'Escribe o dicta tu busqueda' } ) ) }<div class="jz-container jz-page-body">${ Cuerpo }</div>` };
	};


}());


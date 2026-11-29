// JZING V10 — Interacciones.js
// Lee cada apartado por separado.

// ============================================================
// BUSCADOR
// ============================================================
// ===== BUSCADOR =====
(function () {
	'use strict';
	const ProyectoJzing = window.ProyectoJzing;
	const ComponentesHtml = ProyectoJzing.ComponentesHtml;
	const EscaparTexto = ProyectoJzing.EscaparTexto;
	const InterfazUsuario = ProyectoJzing.InterfazUsuario;
	/* Buscador con sugerencias (combobox ARIA) -------------------------------------------- */
	let IndiceBusqueda = 0;
	// ESTUDIO: Conecta todos los buscadores de la pantalla con sugerencias y teclado.
	InterfazUsuario.ConectarBuscador = ( Raiz ) => Raiz.querySelectorAll( '[data-search]' ).forEach( ( ContenedorBuscador ) => {
		// ESTUDIO: Localiza los elementos HTML mediante sus atributos data-search.
		const EntradaTexto = ContenedorBuscador.querySelector( '[data-search-input]' );
		const Panel = ContenedorBuscador.querySelector( '[data-search-panel]' );
		const Lista = ContenedorBuscador.querySelector( '[data-search-list]' );
		const Estado = ContenedorBuscador.querySelector( '[data-search-status]' );
		const Interpretacion = ContenedorBuscador.querySelector( '[data-search-interp]' );
		const EnlaceVerResultados = ContenedorBuscador.querySelector( '[data-search-all]' );
		const Tipo = ContenedorBuscador.dataset.searchType || 'todo';
		const PosicionActual = ++IndiceBusqueda;
		// ESTUDIO: Lista de sugerencias, indice seleccionado y temporizador de espera.
		let Opciones = [];
		let Activo = -1;
		let Temporizador = 0;
		// ESTUDIO: Actualiza el mensaje de estado y las clases visuales.
		const MostrarEstado = ( TextoAuxiliar, SeccionConsultada = '' ) => {
			Estado.textContent = TextoAuxiliar;
			Estado.classList.toggle( 'is-error', SeccionConsultada === 'error' );
		};
		// ESTUDIO: Muestra el panel y comunica su apertura mediante ARIA.
		const AbrirPanel = () => {
			Panel.hidden = false;
			EntradaTexto.setAttribute( 'aria-expanded', 'true' );
		};
		// ESTUDIO: Cancela sugerencias pendientes, oculta el panel y borra la seleccion anterior.
		const CerrarPanel = () => {
			clearTimeout( Temporizador );
			Panel.hidden = true;
			EntradaTexto.setAttribute( 'aria-expanded', 'false' );
			EntradaTexto.removeAttribute( 'aria-activedescendant' );
			Activo = -1;
			Opciones.forEach( ( OpcionEncontrada ) => OpcionEncontrada.setAttribute( 'aria-selected', 'false' ) );
		};
		// ESTUDIO: Actualiza la sugerencia activa y desplaza hasta ella.
		const TextoResaltado = ( Cantidad ) => {
			Opciones.forEach( ( OpcionEncontrada, ClaveElemento ) => OpcionEncontrada.setAttribute( 'aria-selected', ClaveElemento === Cantidad ? 'true' : 'false' ) );
			Activo = Cantidad;
			if ( Cantidad >= 0 && Opciones[ Cantidad ] ) {
				EntradaTexto.setAttribute( 'aria-activedescendant', Opciones[ Cantidad ].id );
				Opciones[ Cantidad ].scrollIntoView( { block: 'nearest' } );
			} else {
				EntradaTexto.removeAttribute( 'aria-activedescendant' );
			}
		};
		// ESTUDIO: Busca coincidencias y genera las sugerencias de cursos y docentes.
		function MostrarSugerencias( TextoBusqueda, Forzar ) {
			clearTimeout( Temporizador );
			if ( ! ContenedorBuscador.isConnected ) {
				return;
			}
			TextoBusqueda = TextoBusqueda.trim();
			if ( ! Forzar && TextoBusqueda.length < 3 ) {
				CerrarPanel();
				MostrarEstado( TextoBusqueda ? 'Escribe al menos 3 caracteres para ver sugerencias.' : '' );
				return;
			}
			// ESTUDIO: Llama a la logica compartida de consultas/busqueda.js, con un maximo de seis resultados por tipo.
			const ResultadosBusqueda = ProyectoJzing.Buscar( TextoBusqueda, Tipo, 6 );
			const Partes = [];
			let Cantidad = 0;
			if ( ResultadosBusqueda.cursos.length ) {
				Partes.push( '<li class="jz-search__group" role="presentation">Cursos</li>' );
				ResultadosBusqueda.cursos.forEach( ( CursoConsultado ) => Partes.push( `<li role="option" id="jz-opt-${ PosicionActual }-${ Cantidad++ }" class="jz-search__option" data-url="#/cursos/${ EscaparTexto( CursoConsultado.slug ) }" aria-selected="false"><span class="jz-search__badge">${ ComponentesHtml.CrearIcono( 'book' ) }</span><span><strong>${ EscaparTexto( CursoConsultado.title ) }</strong><small>${ EscaparTexto( CursoConsultado.code ) } - ${ ProyectoJzing.FormatearCantidad( CursoConsultado.sections.length, 'seccion', 'secciones' ) }</small></span></li>` ) );
			}
			if ( ResultadosBusqueda.docentes.length ) {
				Partes.push( '<li class="jz-search__group" role="presentation">Docentes</li>' );
				ResultadosBusqueda.docentes.forEach( ( DocenteConsultado ) => Partes.push( `<li role="option" id="jz-opt-${ PosicionActual }-${ Cantidad++ }" class="jz-search__option" data-url="#/docentes/${ EscaparTexto( DocenteConsultado.slug ) }" aria-selected="false"><span class="jz-avatar jz-avatar--md" aria-hidden="true">${ EscaparTexto( DocenteConsultado.initials ) }</span><span><strong>${ EscaparTexto( DocenteConsultado.name ) }</strong><small>${ EscaparTexto( DocenteConsultado.courses.map( ( CursoConsultado ) => CursoConsultado.title ).slice( 0, 3 ).join( ', ' ) ) }</small></span></li>` ) );
			}
			if ( ! Cantidad ) {
				Partes.push( `<li class="jz-search__empty" role="presentation">${ EscaparTexto( ResultadosBusqueda.message ) }</li>` );
			}
			Lista.innerHTML = ProyectoJzing.EnlacesHtml( Partes.join( '' ) );
			Opciones = Array.from( Lista.querySelectorAll( '[role="option"]' ) );
			Activo = -1;
			Interpretacion.textContent = ResultadosBusqueda.label ? 'Interpretamos: ' + ResultadosBusqueda.label : '';
			if ( EnlaceVerResultados ) {
				EnlaceVerResultados.href = ProyectoJzing.Enlace( ProyectoJzing.ConstruirRuta( 'buscar', { q: TextoBusqueda } ) );
				EnlaceVerResultados.hidden = ! Cantidad;
			}
			AbrirPanel();
			MostrarEstado( Cantidad ? `${ ProyectoJzing.FormatearCantidad( Cantidad, 'sugerencia', 'sugerencias' ) }. Usa las flechas para elegir.` : ResultadosBusqueda.message );
		}
		// ESTUDIO: Al escribir, cierra las sugerencias antiguas y espera 200 ms antes de buscar de nuevo.
		EntradaTexto.addEventListener( 'input', ( Evento ) => {
			clearTimeout( Temporizador );
			CerrarPanel();
			if ( ! Evento.isComposing ) {
				Temporizador = setTimeout( () => MostrarSugerencias( EntradaTexto.value ), 200 );
			}
		} );
		// ESTUDIO: Espera que termine la composicion de caracteres antes de sugerir.
		EntradaTexto.addEventListener( 'compositionend', () => {
			clearTimeout( Temporizador );
			CerrarPanel();
			Temporizador = setTimeout( () => MostrarSugerencias( EntradaTexto.value ), 200 );
		} );
		// ESTUDIO: Gestiona flechas, Enter y Escape sin interferir con la composicion de texto.
		EntradaTexto.addEventListener( 'keydown', ( Evento ) => {
			if ( Evento.isComposing ) {
				return;
			}
			if ( Evento.key === 'ArrowDown' ) {
				if ( Panel.hidden && EntradaTexto.value.trim().length >= 3 ) {
					MostrarSugerencias( EntradaTexto.value );
				}
				if ( ! Panel.hidden ) {
					Evento.preventDefault();
					TextoResaltado( Math.min( Opciones.length - 1, Activo + 1 ) );
				}
			} else if ( Evento.key === 'ArrowUp' && ! Panel.hidden ) {
				Evento.preventDefault();
				TextoResaltado( Math.max( -1, Activo - 1 ) );
			// ESTUDIO: Enter guarda la opcion seleccionada antes de cerrar el panel.
			} else if ( Evento.key === 'Enter' ) {
				Evento.preventDefault();
				clearTimeout( Temporizador );
				const Seleccionado = ! Panel.hidden && Activo >= 0 ? Opciones[ Activo ] : null;
				CerrarPanel();
				if ( Seleccionado ) {
					location.href = ProyectoJzing.Enlace( Seleccionado.dataset.url );
				} else if ( EntradaTexto.form ) {
					// ESTUDIO: Reutiliza el evento submit del boton Buscar cuando no se eligio una sugerencia.
					EntradaTexto.form.requestSubmit();
				}
			// ESTUDIO: Escape cierra el panel y cancela el temporizador pendiente.
			} else if ( Evento.key === 'Escape' ) {
				if ( ! Panel.hidden ) {
					Evento.preventDefault();
				}
				CerrarPanel();
			}
		} );
		// ESTUDIO: Al enviar el formulario cierra las sugerencias. El signo ?. evita llamar si no hay formulario.
		EntradaTexto.form?.addEventListener( 'submit', CerrarPanel );
		Lista.addEventListener('mousedown', function (Evento) {
            Evento.preventDefault();
        });
		Lista.addEventListener( 'click', ( Evento ) => {
			const OpcionEncontrada = Evento.target.closest( '[role="option"]' );
			if ( OpcionEncontrada ) {
				location.href = ProyectoJzing.Enlace( OpcionEncontrada.dataset.url );
			}
		} );
		document.addEventListener( 'click', ( Evento ) => ! ContenedorBuscador.contains( Evento.target ) && CerrarPanel(), {signal: InterfazUsuario.ControlBuscador.signal} );
		ContenedorBuscador.addEventListener( 'focusout', ( Evento ) => Evento.relatedTarget && ! ContenedorBuscador.contains( Evento.relatedTarget ) && CerrarPanel() );
	} );


}());

// ============================================================
// COMPARADOR
// ============================================================
// ===== COMPARADOR =====
(function () {
	'use strict';
	const ProyectoJzing = window.ProyectoJzing;
	const ComponentesHtml = ProyectoJzing.ComponentesHtml;
	const EscaparTexto = ProyectoJzing.EscaparTexto;
	const InterfazUsuario = ProyectoJzing.InterfazUsuario;
	/* Comparador ------------------------------------------------------------------------- */
	const ClaveComparador = 'jzing:compare';
	const MaximoComparaciones = 3;
	const CargarComparaciones = () => {
		try {
			const DocenteConsultado = JSON.parse( localStorage.getItem( ClaveComparador ) || 'null' );
			if ( DocenteConsultado && Array.isArray( DocenteConsultado.items ) ) {
				return DocenteConsultado;
			}
		} catch ( ElementoConsultado ) {}
		return { type: '', courseId: 0, courseName: '', items: [] };
	};
	const GuardarComparaciones = ( SeccionConsultada ) => {
		try {
			localStorage.setItem( ClaveComparador, JSON.stringify( SeccionConsultada ) );
		} catch ( ElementoConsultado ) {}
		InterfazUsuario.ActualizarComparador();
	};
	const Sustantivo = ( Tipo, Cantidad ) => ( Tipo === 'docentes' ? ( Cantidad === 1 ? 'docente' : 'docentes' ) : Cantidad === 1 ? 'seccion' : 'secciones' );
	const RutaComparador = ( SeccionConsultada ) => ProyectoJzing.ConstruirRuta( 'comparar', SeccionConsultada.items.length ? { tipo: SeccionConsultada.type, ids: SeccionConsultada.items.map( ( ElementoConsultado ) => ElementoConsultado.id ).join( ',' ) } : {} );
	// ESTUDIO: Actualiza la bandeja de comparacion con las opciones seleccionadas.
	InterfazUsuario.ActualizarComparador = () => {
		const SeccionConsultada = CargarComparaciones();
		document.querySelectorAll( '[data-compare-add]' ).forEach( ( SegundoElemento ) => {
			const Activar = SeccionConsultada.type === SegundoElemento.dataset.type && SeccionConsultada.items.some( ( ElementoConsultado ) => String( ElementoConsultado.id ) === SegundoElemento.dataset.id );
			SegundoElemento.setAttribute( 'aria-pressed', Activar ? 'true' : 'false' );
			SegundoElemento.querySelector( '[data-compare-text]' ).textContent = Activar ? 'En el comparador' : 'Comparar';
		} );
		const BandejaComparador = document.querySelector( '[data-compare-tray]' );
		const Mostrar = SeccionConsultada.items.length > 0 && ! document.querySelector( '[data-compare-page]' );
		BandejaComparador.hidden = ! Mostrar;
		document.body.classList.toggle( 'has-compare-tray', Mostrar );
		if ( Mostrar ) {
			BandejaComparador.querySelector( '[data-compare-count]' ).textContent = `Comparador - ${ SeccionConsultada.items.length } de ${ MaximoComparaciones } ${ Sustantivo( SeccionConsultada.type, MaximoComparaciones ) }`;
			BandejaComparador.querySelector( '[data-compare-items]' ).textContent = ( SeccionConsultada.courseName ? SeccionConsultada.courseName + ': ' : '' ) + SeccionConsultada.items.map( ( ElementoConsultado ) => ElementoConsultado.label ).join( ' - ' );
			const IrAComparar = BandejaComparador.querySelector( '[data-compare-go]' );
			IrAComparar.href = ProyectoJzing.Enlace( RutaComparador( SeccionConsultada ) );
			IrAComparar.setAttribute( 'aria-disabled', SeccionConsultada.items.length < 2 ? 'true' : 'false' );
		}
	};
	// ESTUDIO: Quita una opcion de la comparacion.
	function QuitarComparacion( Identificador ) {
		const SeccionConsultada = CargarComparaciones();
		SeccionConsultada.items = SeccionConsultada.items.filter( ( ElementoConsultado ) => String( ElementoConsultado.id ) !== String( Identificador ) );
		if ( ! SeccionConsultada.items.length ) {
			Object.assign( SeccionConsultada, { type: '', courseId: 0, courseName: '' } );
		}
		GuardarComparaciones( SeccionConsultada );
		return SeccionConsultada;
	}
	// ESTUDIO: Agrega una opcion y comprueba las restricciones del comparador.
	function AgregarComparacion( SegundoElemento ) {
		let SeccionConsultada = CargarComparaciones();
		const ElementoActual = { id: Number( SegundoElemento.dataset.id ), label: SegundoElemento.dataset.label };
		const Tipo = SegundoElemento.dataset.type;
		const IdCurso = Number( SegundoElemento.dataset.course || 0 );
		const NombreCurso = SegundoElemento.dataset.courseName || '';
		const NuevoEstado = () => {
			GuardarComparaciones( { type: Tipo, courseId: IdCurso, courseName: NombreCurso, items: [ ElementoActual ] } );
			InterfazUsuario.MostrarAviso( `Nueva comparacion: agregaste ${ ElementoActual.label }.`, { type: 'success' } );
		};
		if ( SeccionConsultada.items.length && ( SeccionConsultada.type !== Tipo || ( Tipo === 'secciones' && SeccionConsultada.courseId !== IdCurso ) ) ) {
			InterfazUsuario.MostrarAviso( SeccionConsultada.type !== Tipo ? 'Tu comparador tiene otro tipo de elementos.' : `Solo puedes comparar secciones del mismo curso (tienes secciones de ${ SeccionConsultada.courseName || 'otro curso' }).`, { type: 'error', action: { label: 'Empezar de nuevo', onClick: NuevoEstado } } );
			return;
		}
		if ( SeccionConsultada.items.length >= MaximoComparaciones ) {
			InterfazUsuario.MostrarAviso( `El comparador admite como maximo ${ MaximoComparaciones } ${ Sustantivo( Tipo, MaximoComparaciones ) }. Quita uno para agregar otro.`, { type: 'error' } );
			return;
		}
		SeccionConsultada = { type: Tipo, courseId: IdCurso, courseName: NombreCurso, items: [ ...SeccionConsultada.items, ElementoActual ] };
		GuardarComparaciones( SeccionConsultada );
		InterfazUsuario.MostrarAviso( `Agregaste ${ ElementoActual.label } al comparador (${ SeccionConsultada.items.length } de ${ MaximoComparaciones }).${ SeccionConsultada.items.length < 2 ? ' Agrega al menos uno mas para comparar.' : '' }` );
	}
	async function Copiar( Texto ) {
		try {
			await navigator.clipboard.writeText( Texto );
			return true;
		} catch ( ElementoConsultado ) {
			const PrimerElemento = document.createElement( 'textarea' );
			PrimerElemento.value = Texto;
			PrimerElemento.style.position = 'fixed';
			PrimerElemento.style.opacity = '0';
			document.body.appendChild( PrimerElemento );
			PrimerElemento.select();
			const Correcto = document.execCommand && document.execCommand( 'copy' );
			PrimerElemento.remove();
			return !! Correcto;
		}
	}
	// ESTUDIO: Conecta los controles de la pantalla de comparacion.
	InterfazUsuario.ConectarComparador = ( Raiz ) => {
		const Pagina = Raiz.querySelector( '[data-compare-page]' );
		if ( ! Pagina ) {
			return;
		}
		const Identificadores = Pagina.dataset.ids.split( ',' ).filter( Boolean );
		const Tabla = Pagina.querySelector( '.jz-compare' );
		if ( Identificadores.length && Tabla ) {
			const Nombres = Array.from( Tabla.querySelectorAll( 'thead .jz-compare__name' ) ).map( ( PrimerElemento ) => PrimerElemento.textContent.trim() );
			const TextoInicial = Array.from( Tabla.querySelectorAll( 'thead .jz-chip' ) ).map( ( CursoConsultado ) => CursoConsultado.textContent.trim() );
			GuardarComparaciones( { type: Pagina.dataset.type, courseId: Number( Pagina.dataset.courseId || 0 ), courseName: Pagina.dataset.courseName || '', items: Identificadores.map( ( Identificador, Cantidad ) => ( { id: Number( Identificador ), label: Pagina.dataset.type === 'secciones' ? `${ TextoInicial[ Cantidad ] } - ${ Nombres[ Cantidad ] }` : Nombres[ Cantidad ] } ) ) } );
		} else {
			const SeccionConsultada = CargarComparaciones();
			const Reanudar = Pagina.querySelector( '[data-compare-resume]' );
			if ( Reanudar && SeccionConsultada.items.length ) {
				Reanudar.innerHTML = `<a class="jz-btn jz-btn--primary" href="${ EscaparTexto( ProyectoJzing.Enlace(RutaComparador(SeccionConsultada)) ) }">Ver tu comparacion guardada (${ ProyectoJzing.FormatearCantidad( SeccionConsultada.items.length, Sustantivo( SeccionConsultada.type, 1 ), Sustantivo( SeccionConsultada.type, 2 ) ) })</a>`;
				Reanudar.hidden = false;
			}
		}
		Pagina.querySelectorAll( '[data-compare-remove]' ).forEach( ( EnlaceAuxiliar ) => EnlaceAuxiliar.addEventListener( 'click', () => QuitarComparacion( EnlaceAuxiliar.dataset.compareRemove ) ) );
		const Solo = Pagina.querySelector( '[data-only-diff]' );
		if ( Solo ) {
			Solo.addEventListener( 'change', () => {
				Tabla.classList.toggle( 'only-diff', Solo.checked );
				InterfazUsuario.MostrarAviso( Solo.checked ? `Se ocultaron ${ Tabla.querySelectorAll( 'tr[data-diff="0"]' ).length } filas con valores similares (diferencia menor a 0,5).` : 'Se muestran todas las filas.' );
			} );
		}
		const Compartir = Raiz.querySelector( '[data-share]' );
		if ( Compartir ) {
			Compartir.querySelector( '[data-share-copy]' ).addEventListener( 'click', async () => {
				const Correcto = await Copiar( Compartir.dataset.shareUrl );
				InterfazUsuario.MostrarAviso( Correcto ? 'Enlace copiado. Comparte el enlace con otra persona.' : 'No pudimos copiar. Copia la direccion desde la barra del navegador.', { type: Correcto ? 'success' : 'error' } );
			} );
		}
	};

	/* Acciones globales por delegacion --------------------------------------------------------- */
	document.addEventListener( 'click', ( Evento ) => {
		const TextoAuxiliar = Evento.target;
		let SegundoElemento;
		if ( ( SegundoElemento = TextoAuxiliar.closest( '[data-compare-add]' ) ) ) {
			if ( SegundoElemento.getAttribute( 'aria-pressed' ) === 'true' ) {
				QuitarComparacion( SegundoElemento.dataset.id );
				InterfazUsuario.MostrarAviso( `Quitaste ${ SegundoElemento.dataset.label } del comparador.` );
			} else {
				AgregarComparacion( SegundoElemento );
			}
		} else if ( TextoAuxiliar.closest( '[data-compare-clear]' ) ) {
			GuardarComparaciones( { type: '', courseId: 0, courseName: '', items: [] } );
			InterfazUsuario.MostrarAviso( 'Vaciaste el comparador.' );
		} else if ( ( SegundoElemento = TextoAuxiliar.closest( '[data-compare-go]' ) ) && SegundoElemento.getAttribute( 'aria-disabled' ) === 'true' ) {
			Evento.preventDefault();
			InterfazUsuario.MostrarAviso( 'Agrega al menos dos opciones para comparar.', { type: 'error' } );
		}
	} );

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
	const InterfazUsuario = ProyectoJzing.InterfazUsuario;
	const AvisoInicioSesion = InterfazUsuario.AvisoInicioSesion;
	/* Reseñas (SIMULADAS con localStorage) ---------------------------------------------------- */
	// ESTUDIO: Conecta el formulario de reseñas, validaciones y guardado local.
	InterfazUsuario.ConectarFormularioResena = ( Raiz ) => {
		const Formulario = Raiz.querySelector( '[data-review-form]' );
		if ( ! Formulario ) {
			return;
		}
		const Resumen = Raiz.querySelector( '[data-form-summary]' );
		const ListaResumen = Raiz.querySelector( '[data-form-summary-list]' );
		const ControlRango = Formulario.querySelector( '[data-teoria-range]' );
		const SalidaRango = Formulario.querySelector( '[data-teoria-out]' );
		const Comentario = Formulario.querySelector( '[data-comment]' );
		const Contador = Formulario.querySelector( '[data-comment-count]' );
		const IdEdicion = Formulario.dataset.editId;
		// ESTUDIO: Muestra solo los tipos de evaluacion que corresponden al curso elegido.
		function ActualizarTipos() {
			const Curso = Formulario.elements.target.value.split(':')[1];
			const Permitidos = Curso ? ProyectoJzing.TiposEvaluacion(Curso) : [];
			for (const Campo of Formulario.querySelectorAll('[name="evaluaciones"]')) {
				const Visible = Permitidos.includes(Campo.value);
				Campo.disabled = !Visible;
				Campo.closest('label').hidden = !Visible;
				if (!Visible) Campo.checked = false;
			}
		}
		Formulario.elements.target.addEventListener('change', ActualizarTipos);
		ActualizarTipos();
		const ActualizarRango = () => {
			SalidaRango.textContent = `${ ControlRango.value } % teoria - ${ 100 - ControlRango.value } % practica`;
			ControlRango.setAttribute( 'aria-valuetext', SalidaRango.textContent );
		};
		const ActualizarContador = () => {
			const Cantidad = Comentario.value.trim().length;
			Contador.textContent = `${ Cantidad } de 500 caracteres${ Cantidad < 30 ? ' (minimo 30)' : '' }`;
			Contador.classList.toggle( 'is-invalid', Cantidad > 0 && ( Cantidad < 30 || Cantidad > 500 ) );
		};
		const ActualizarVistaPrevia = () => {
			const Fragmentos = [ Formulario.elements.autor_carrera.value, Number( Formulario.elements.autor_ciclo.value ) ? `ciclo ${ Formulario.elements.autor_ciclo.value }` : '' ].filter( Boolean );
			Formulario.querySelector( '[data-preview-text]' ).textContent = Fragmentos.length ? `Estudiante de ${ Fragmentos.join( ', ' ) }` : 'Estudiante (datos no indicados)';
		};
		ControlRango.addEventListener( 'input', ActualizarRango );
		Comentario.addEventListener( 'input', ActualizarContador );
		Formulario.elements.autor_carrera.addEventListener( 'change', ActualizarVistaPrevia );
		Formulario.elements.autor_ciclo.addEventListener( 'change', ActualizarVistaPrevia );
		ActualizarRango();
		ActualizarContador();
		ActualizarVistaPrevia();
		const BuscarCampo = ( ClaveElemento ) => ( ClaveElemento === 'curso_id' ? Formulario.elements.target : ClaveElemento.startsWith( 'dim_' ) ? Formulario.querySelector( `input[name="${ ClaveElemento }"]` ) : ClaveElemento === 'periodo' ? Formulario.elements.periodo : ClaveElemento === 'comentario' ? Comentario : Formulario.querySelector( `input[name="${ ClaveElemento }"]` ) );
		Formulario.addEventListener( 'submit', ( Evento ) => {
			Evento.preventDefault();
			Formulario.querySelectorAll( '[data-error-for]' ).forEach( ( ElementoConsultado ) => {
				ElementoConsultado.hidden = true;
				ElementoConsultado.textContent = '';
			} );
			Formulario.querySelectorAll( '[aria-invalid]' ).forEach( ( ElementoConsultado ) => ElementoConsultado.removeAttribute( 'aria-invalid' ) );
			Formulario.querySelectorAll( '.jz-rating.is-invalid' ).forEach( ( ElementoConsultado ) => ElementoConsultado.classList.remove( 'is-invalid' ) );
			ListaResumen.innerHTML = '';
			const DatosFormulario = new FormData( Formulario );
			const EstadoVisual = ProyectoJzing.Almacenamiento.Obtener();
			const ResenaExistente = IdEdicion ? EstadoVisual.reviews.find( ( ResenaConsultada ) => ResenaConsultada.id === IdEdicion ) : null;
			const [ DocenteElegido, CursoActual ] = ( ResenaExistente ? `${ ResenaExistente.docente }:${ ResenaExistente.course }` : Formulario.elements.target.value || ':' ).split( ':' );
			const Dimensiones = {};
			ProyectoJzing.ClavesDimensiones.forEach( ( ClaveElemento ) => ( Dimensiones[ ClaveElemento ] = Number( DatosFormulario.get( 'dim_' + ClaveElemento ) || 0 ) ) );
			const Datos = {
				docente: Number( DocenteElegido ) || 0, course: Number( CursoActual ) || 0, period: ResenaExistente ? ResenaExistente.period : DatosFormulario.get( 'periodo' ) || '', dims: Dimensiones,
				respeta: DatosFormulario.get( 'respeta_horario' ) === null ? '' : Number( DatosFormulario.get( 'respeta_horario' ) ),
				fechas: DatosFormulario.get( 'fechas_anticipadas' ) === null ? '' : Number( DatosFormulario.get( 'fechas_anticipadas' ) ),
				vivo: DatosFormulario.get( 'herramientas_vivo' ) ? 1 : 0, evals: DatosFormulario.getAll( 'evaluaciones' ), trabajo: DatosFormulario.get( 'modalidad_trabajo' ) || '',
				teoria: Number( DatosFormulario.get( 'teoria_pct' ) ), comment: String( DatosFormulario.get( 'comentario' ) || '' ).trim(),
				carrera: DatosFormulario.get( 'autor_carrera' ) || '', ciclo: Number( DatosFormulario.get( 'autor_ciclo' ) || 0 ),
			};
			const Errores = ProyectoJzing.ValidarResena( Datos, !! ResenaExistente );
			if ( Errores.length ) {
				Errores.forEach( ( ErrorCampo ) => {
					const ContenedorAuxiliar = Formulario.querySelector( `[data-error-for="${ ErrorCampo.key }"]` );
					const CampoEncontrado = BuscarCampo( ErrorCampo.key );
					if ( ContenedorAuxiliar ) {
						ContenedorAuxiliar.textContent = ErrorCampo.message;
						ContenedorAuxiliar.hidden = false;
					}
					if ( CampoEncontrado ) {
						const GrupoCampo = CampoEncontrado.closest( '.jz-rating' );
						if ( GrupoCampo ) {
							GrupoCampo.classList.add( 'is-invalid' );
						} else {
							CampoEncontrado.setAttribute( 'aria-invalid', 'true' );
						}
					}
					const ElementoLista = document.createElement( 'li' );
					if ( CampoEncontrado && CampoEncontrado.id ) {
						const PrimerElemento = document.createElement( 'a' );
						PrimerElemento.href = '#' + CampoEncontrado.id;
						PrimerElemento.textContent = ErrorCampo.message;
						PrimerElemento.addEventListener( 'click', ( ElementoConsultado ) => {
							ElementoConsultado.preventDefault();
							CampoEncontrado.focus();
						} );
						ElementoLista.appendChild( PrimerElemento );
					} else {
						ElementoLista.textContent = ErrorCampo.message;
						if ( ErrorCampo.key === 'general' ) {
							ElementoLista.innerHTML += ' <a href="#/mis-resenas">Ir a Mis reseñas</a>';
						}
					}
					ListaResumen.appendChild( ElementoLista );
				} );
				Resumen.hidden = false;
				Resumen.focus();
				return;
			}
			if ( ResenaExistente ) {
				Object.assign( ResenaExistente, Datos, { status: 'pending', editada: true } );
			} else {
				EstadoVisual.reviews.push( { ...Datos, id: 'demo-' + EstadoVisual.seq++, author: ProyectoJzing.ObtenerUsuario().id, status: 'pending', util: 0, date: new Date().toISOString().slice( 0, 10 ), editada: false } );
			}
			ProyectoJzing.Almacenamiento.Guardar();
			ProyectoJzing.IrA( 'mis-resenas', { estado: ResenaExistente ? 'editada' : 'enviada' } );
		} );
	};

	// ESTUDIO: Abre el formulario de reporte y guarda el motivo simulado.
	function DialogoReporte( Identificador, BotonControl ) {
		const Dialogo = document.querySelector( '[data-report-dialog]' );
		const Formulario = Dialogo.querySelector( 'form' );
		const ErrorActual = Dialogo.querySelector( '[data-report-error]' );
		Formulario.reset();
		ErrorActual.hidden = true;
		Dialogo.showModal();
		Formulario.onsubmit = ( Evento ) => {
			Evento.preventDefault();
			const Motivo = Formulario.querySelector( 'input[name="motivo"]:checked' );
			if ( ! Motivo ) {
				ErrorActual.textContent = 'Elige un motivo para el reporte.';
				ErrorActual.hidden = false;
				Formulario.querySelector( 'input[name="motivo"]' ).focus();
				return;
			}
			const EstadoVisual = ProyectoJzing.Almacenamiento.Obtener();
			const Reporte = EstadoVisual.reports[ Identificador ] || { count: 0, reasons: [] };
			Reporte.count++;
			Reporte.reasons.push( Motivo.value );
			EstadoVisual.reports[ Identificador ] = Reporte;
			let Oculto = false;
			if ( Reporte.count >= 3 ) {
				EstadoVisual.hidden[ Identificador ] = true;
				Oculto = true;
			}
			ProyectoJzing.Almacenamiento.Guardar();
			Dialogo.close();
			BotonControl.disabled = true;
			BotonControl.querySelector( 'span' ).textContent = 'Reportada';
			InterfazUsuario.MostrarAviso( Oculto ? 'Gracias. La reseña alcanzo 3 reportes y se oculto hasta su revision.' : 'Gracias. Enviamos tu reporte al equipo de moderacion (simulado: aparece en el panel de Moderacion de esta demo).', { type: 'success', duration: 7000 } );
			if ( Oculto ) {
				BotonControl.closest( '[data-review-id]' ).remove();
			}
		};
		Dialogo.querySelector( '[data-report-cancel]' ).onclick = () => Dialogo.close();
		Dialogo.onclose = () => BotonControl.isConnected && BotonControl.focus();
	}

	// ESTUDIO: Detecta votos, reportes, eliminacion y moderacion.
	document.addEventListener('click', function (Evento) {
		const TextoAuxiliar = Evento.target;
		let SegundoElemento;
		if ( ( SegundoElemento = TextoAuxiliar.closest( '[data-review-helpful]' ) ) ) {
			if ( ! ProyectoJzing.ObtenerUsuario() ) {
				AvisoInicioSesion( 'Inicia sesion para marcar reseñas como utiles.' );
				return;
			}
			const Identificador = SegundoElemento.closest( '[data-review-id]' ).dataset.reviewId;
			const EstadoVisual = ProyectoJzing.Almacenamiento.Obtener();
			const Activar = ! EstadoVisual.helpful[ Identificador ];
			if ( Activar ) {
				EstadoVisual.helpful[ Identificador ] = true;
			} else {
				delete EstadoVisual.helpful[ Identificador ];
			}
			ProyectoJzing.Almacenamiento.Guardar();
			const ContadorElementos = SegundoElemento.querySelector( '[data-helpful-count]' );
			ContadorElementos.textContent = Number( ContadorElementos.textContent ) + ( Activar ? 1 : -1 );
			SegundoElemento.setAttribute( 'aria-pressed', Activar ? 'true' : 'false' );
			InterfazUsuario.MostrarAviso( Activar ? 'Marcaste esta reseña como util.' : 'Quitaste tu marca de Util.' );
		} else if ( ( SegundoElemento = TextoAuxiliar.closest( '[data-review-report]' ) ) ) {
			if ( ! ProyectoJzing.ObtenerUsuario() ) {
				AvisoInicioSesion( 'Inicia sesion para reportar una reseña.' );
				return;
			}
			DialogoReporte( SegundoElemento.closest( '[data-review-id]' ).dataset.reviewId, SegundoElemento );
		} else if ( ( SegundoElemento = TextoAuxiliar.closest( '[data-review-delete]' ) ) ) {
			// eslint-disable-next-line no-alert
			if ( window.confirm( 'Eliminar esta reseña? Esta accion la retira de la plataforma y recalcula la evaluacion del docente.' ) ) {
				const EstadoVisual = ProyectoJzing.Almacenamiento.Obtener();
				EstadoVisual.reviews = EstadoVisual.reviews.filter( ( ResenaConsultada ) => ResenaConsultada.id !== SegundoElemento.dataset.reviewDelete );
				ProyectoJzing.Almacenamiento.Guardar();
				InterfazUsuario.MostrarAviso( 'Eliminamos tu reseña.', { type: 'success' } );
				ProyectoJzing.MostrarPantalla();
			}
		} else if ( ( SegundoElemento = TextoAuxiliar.closest( '[data-moderate]' ) ) ) {
			const EstadoVisual = ProyectoJzing.Almacenamiento.Obtener();
			const Identificador = SegundoElemento.dataset.id;
			const DatosLocales = EstadoVisual.reviews.find( ( ResenaConsultada ) => ResenaConsultada.id === Identificador );
			const AccionActual = SegundoElemento.dataset.moderate;
			if ( AccionActual === 'approve' ) {
				if ( DatosLocales ) {
					DatosLocales.status = 'publish';
				}
				delete EstadoVisual.hidden[ Identificador ];
			} else if ( AccionActual === 'keep' ) {
				delete EstadoVisual.reports[ Identificador ];
				delete EstadoVisual.hidden[ Identificador ];
			} else {
				EstadoVisual.hidden[ Identificador ] = true;
			}
			ProyectoJzing.Almacenamiento.Guardar();
			InterfazUsuario.MostrarAviso( { approve: 'Reseña aprobada y publicada: ya cuenta en la huella del docente.', keep: 'Reseña mantenida; reportes cerrados.', hide: 'Reseña ocultada. En el proyecto real se avisa al autor por correo.' }[ AccionActual ], { type: 'success' } );
			ProyectoJzing.MostrarPantalla();
		}
	});

}());


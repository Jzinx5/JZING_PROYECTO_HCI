// JZING V10 — MenuYAccesibilidad.js
// Lee cada apartado por separado.

// ============================================================
// AVISOS Y FOCO
// ============================================================
// ===== AVISOS-Y-FOCO =====
(function () {
	'use strict';
	const ProyectoJzing = window.ProyectoJzing;
	const ComponentesHtml = ProyectoJzing.ComponentesHtml;
	const EscaparTexto = ProyectoJzing.EscaparTexto;
	const InterfazUsuario = (ProyectoJzing.InterfazUsuario = {});
	
	const ReducirMovimiento = () => document.documentElement.dataset.motion === 'reduce' || window.matchMedia( '(prefers-reduced-motion: reduce)' ).matches;

	/* Avisos ----------------------------------------------------------------- */
	// ESTUDIO: Crea un aviso temporal, opcionalmente con un boton de accion.
	InterfazUsuario.MostrarAviso = ( Mensaje, { type: Tipo = 'info', duration: Duracion = 5000, action: Accion } = {} ) => {
		const RegionAvisos = document.querySelector( '[data-toasts]' );
		const ElementoActual = document.createElement( 'div' );
		ElementoActual.className = 'jz-toast jz-toast--' + Tipo;
		ElementoActual.setAttribute( 'role', Tipo === 'error' ? 'alert' : 'status' );
		const ParrafoAviso = document.createElement( 'p' );
		ParrafoAviso.textContent = Mensaje;
		ElementoActual.appendChild( ParrafoAviso );
		if ( Accion ) {
			const BotonAccion = document.createElement( 'button' );
			BotonAccion.type = 'button';
			BotonAccion.textContent = Accion.label;
			BotonAccion.addEventListener( 'click', () => {
				Accion.onClick();
				ElementoActual.remove();
			} );
			ElementoActual.appendChild( BotonAccion );
			Duracion = Math.max( Duracion, 8000 );
		}
		RegionAvisos.appendChild( ElementoActual );
		setTimeout( () => ElementoActual.remove(), Duracion );
	};
	// ESTUDIO: Muestra un aviso de sesion necesaria y permite ir al ingreso.
	const AvisoInicioSesion = ( MensajeAviso ) => InterfazUsuario.MostrarAviso( MensajeAviso, { type: 'error', action: { label: 'Iniciar sesion', onClick: () => ProyectoJzing.IrA( 'ingresar', { volver: ProyectoJzing.ObtenerRutaActual() } ) } } );

	/* Foco en modales ---------------------------------------------------------- */
	const SelectorElementosEnfocables = 'a[href],button:not([disabled]),input:not([disabled]):not([type="hidden"]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';
	const ElementosEnfocables = ( Elemento ) => Array.from( Elemento.querySelectorAll( SelectorElementosEnfocables ) ).filter( ( ElementoConsultado ) => ElementoConsultado.offsetParent !== null );
	// ESTUDIO: Mantiene el foco de Tab dentro de un dialogo abierto.
	function MantenerFoco( Contenedor, Evento ) {
		if ( Evento.key !== 'Tab' ) {
			return;
		}
		const Elementos = ElementosEnfocables( Contenedor );
		if ( ! Elementos.length ) {
			return;
		}
		const Primero = Elementos[ 0 ];
		const Ultimo = Elementos[ Elementos.length - 1 ];
		if ( Evento.shiftKey && document.activeElement === Primero ) {
			Evento.preventDefault();
			Ultimo.focus();
		} else if ( ! Evento.shiftKey && document.activeElement === Ultimo ) {
			Evento.preventDefault();
			Primero.focus();
		}
	}
	// ESTUDIO: Impide temporalmente interactuar con el contenido externo al dialogo.
	function BloquearExterior( VentanaModal, Activar ) {
		const ElementoConservado = VentanaModal.closest( 'body > *' ) || VentanaModal;
		Array.from( document.body.children ).forEach( ( Elemento ) => {
			if ( Elemento === ElementoConservado || Elemento.tagName === 'SCRIPT' ) {
				return;
			}
			if ( Activar && ! Elemento.hasAttribute( 'inert' ) ) {
				Elemento.setAttribute( 'inert', '' );
				Elemento.dataset.jzInert = '1';
			} else if ( ! Activar && Elemento.dataset.jzInert ) {
				Elemento.removeAttribute( 'inert' );
				delete Elemento.dataset.jzInert;
			}
		} );
	}

	InterfazUsuario.ReducirMovimiento = ReducirMovimiento;
	InterfazUsuario.ElementosEnfocables = ElementosEnfocables;
	InterfazUsuario.MantenerFoco = MantenerFoco;
	InterfazUsuario.BloquearExterior = BloquearExterior;
	InterfazUsuario.AvisoInicioSesion = AvisoInicioSesion;

}());

// ============================================================
// MENU
// ============================================================
// ===== MENU =====
(function () {
	'use strict';
	const ProyectoJzing = window.ProyectoJzing;
	const ComponentesHtml = ProyectoJzing.ComponentesHtml;
	const EscaparTexto = ProyectoJzing.EscaparTexto;
	const InterfazUsuario = ProyectoJzing.InterfazUsuario;
	const ReducirMovimiento = InterfazUsuario.ReducirMovimiento;
	const ElementosEnfocables = InterfazUsuario.ElementosEnfocables;
	const MantenerFoco = InterfazUsuario.MantenerFoco;
	const BloquearExterior = InterfazUsuario.BloquearExterior;
	/* Menu hamburguesa ------------------------------------------------------------ */
	const PantallaEscritorio = window.matchMedia( '(min-width: 64em)' );
	let MenuApi = null;
	// ESTUDIO: Conecta el menu hamburguesa, su cierre y el ajuste al ancho disponible.
	InterfazUsuario.IniciarMenu = () => {
		const Alternar = document.querySelector( '[data-menu-toggle]' );
		const Menu = document.querySelector( '[data-mobile-menu]' );
		const Panel = Menu.querySelector( '[role="dialog"]' );
		let Ultimo = null;
		const AlPresionarTecla = ( Evento ) => {
			if ( Evento.key === 'Escape' ) {
				Evento.preventDefault();
				Cerrar();
			} else {
				MantenerFoco( Panel, Evento );
			}
		};
		// ESTUDIO: Abre el menu, cambia sus clases y guarda el foco anterior.
		function Abrir() {
			Ultimo = document.activeElement;
			Menu.hidden = false;
			void Menu.offsetWidth;
			Menu.classList.add( 'is-open' );
			Alternar.setAttribute( 'aria-expanded', 'true' );
			document.body.classList.add( 'jz-lock' );
			BloquearExterior( Menu, true );
			const CursoActual = Panel.querySelector( '[aria-current="page"]' ) || ElementosEnfocables( Panel )[ 0 ];
			requestAnimationFrame( () => CursoActual && CursoActual.focus() );
			document.addEventListener( 'keydown', AlPresionarTecla );
		}
		// ESTUDIO: Cierra el menu, restaura la interaccion y opcionalmente el foco.
		function Cerrar( { restore: Restaurar = true } = {} ) {
			if ( Menu.hidden ) {
				return;
			}
			Menu.classList.remove( 'is-open' );
			Alternar.setAttribute( 'aria-expanded', 'false' );
			document.body.classList.remove( 'jz-lock' );
			BloquearExterior( Menu, false );
			document.removeEventListener( 'keydown', AlPresionarTecla );
			setTimeout( () => ( Menu.hidden = true ), ReducirMovimiento() ? 0 : 240 );
			if ( Restaurar && Ultimo && document.contains( Ultimo ) ) {
				Ultimo.focus();
			}
		}
		Alternar.addEventListener( 'click', () => ( Menu.hidden ? Abrir() : Cerrar() ) );
		Menu.querySelectorAll( '[data-menu-close]' ).forEach( ( SegundoElemento ) => SegundoElemento.addEventListener( 'click', () => Cerrar() ) );
		Menu.addEventListener( 'click', ( Evento ) => {
			if ( Evento.target.closest( 'a[href]' ) ) {
				Cerrar( { restore: false } );
			}
		} );
		// En la demo algunas acciones del menu son botones (p. ej. Salir) que cambian de ruta sin recargar.
		window.addEventListener( 'hashchange', () => Cerrar( { restore: false } ) );
		PantallaEscritorio.addEventListener( 'change', ( Evento ) => {
			if ( Evento.matches && ! document.documentElement.classList.contains( 'jz-nav-compact' ) ) {
				Cerrar( { restore: false } );
			}
		} );
		// ESTUDIO: En escritorio la cabecera puede ocupar dos filas sin ocultar los enlaces.
		const Raiz = document.documentElement;
		// ESTUDIO: El ancho de pantalla, no el rol, decide si se muestra el menu movil.
		const AjustarMenu = () => {
			Raiz.classList.remove( 'jz-nav-compact' );
			if (PantallaEscritorio.matches && !Menu.hidden) Cerrar({restore: false});
		};
		InterfazUsuario.ComprobarEspacioMenu = AjustarMenu;
		AjustarMenu();
		window.addEventListener( 'resize', () => requestAnimationFrame( AjustarMenu ) );
		new MutationObserver( () => requestAnimationFrame( AjustarMenu ) ).observe( Raiz, { attributes: true, attributeFilter: [ 'data-scale', 'data-tracking', 'data-font' ] } );
		if ( document.fonts && document.fonts.ready ) {
			document.fonts.ready.then( AjustarMenu );
		}
		MenuApi = { close: Cerrar };
	};
	const CerrarMenu = () => MenuApi && MenuApi.close( { restore: false } );

	InterfazUsuario.CerrarMenu = CerrarMenu;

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
	const InterfazUsuario = ProyectoJzing.InterfazUsuario;
	const ReducirMovimiento = InterfazUsuario.ReducirMovimiento;
	const ElementosEnfocables = InterfazUsuario.ElementosEnfocables;
	const MantenerFoco = InterfazUsuario.MantenerFoco;
	const BloquearExterior = InterfazUsuario.BloquearExterior;
	const CerrarMenu = InterfazUsuario.CerrarMenu;
	/* Panel de accesibilidad ------------------------------------------------------- */
	// ESTUDIO: Clave localStorage de las preferencias de accesibilidad.
	const ClaveAccesibilidad = 'jzing:a11y';
	// ESTUDIO: Valores predeterminados de tema, fondo, tamaño, espaciado y tipografia.
	const PreferenciasIniciales = { theme: 'light', tint: 'none', scale: '1', tracking: 'normal', leading: 'normal', font: 'poppins', motion: '', links: '' };
	const EscalasTexto = [ '90 %', '100 %', '112 %', '125 %', '150 %' ];
	const FuentesDisponibles = { atkinson: 'https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:wght@400;700&display=swap', lexend: 'https://fonts.googleapis.com/css2?family=Lexend:wght@400;500;600&display=swap' };
	// ESTUDIO: Recupera preferencias JSON guardadas y combina con los valores iniciales.
	const LeerPreferencias = () => {
		try {
			return { ...PreferenciasIniciales, ...JSON.parse( localStorage.getItem( ClaveAccesibilidad ) || '{}' ) };
		} catch ( ElementoConsultado ) {
			return { ...PreferenciasIniciales };
		}
	};
	// ESTUDIO: Aplica atributos data a html para activar las reglas de css/estilos.css y carga fuentes opcionales.
	function AplicarPreferencias( PeriodoConsultado ) {
		const Raiz = document.documentElement;
		Object.keys( PreferenciasIniciales ).forEach( ( ClaveElemento ) => ( PeriodoConsultado[ ClaveElemento ] && PeriodoConsultado[ ClaveElemento ] !== PreferenciasIniciales[ ClaveElemento ] ? Raiz.setAttribute( 'data-' + ClaveElemento, PeriodoConsultado[ ClaveElemento ] ) : Raiz.removeAttribute( 'data-' + ClaveElemento ) ) );
		if ( FuentesDisponibles[ PeriodoConsultado.font ] && ! document.querySelector( `link[data-jz-font="${ PeriodoConsultado.font }"]` ) ) {
			const EnlaceAuxiliar = document.createElement( 'link' );
			EnlaceAuxiliar.rel = 'stylesheet';
			EnlaceAuxiliar.href = FuentesDisponibles[ PeriodoConsultado.font ];
			EnlaceAuxiliar.dataset.jzFont = PeriodoConsultado.font;
			document.head.appendChild( EnlaceAuxiliar );
		}
	}
	// ESTUDIO: Inicializa el panel de lectura y accesibilidad.
	InterfazUsuario.IniciarAccesibilidad = () => {
		const Envoltura = document.querySelector( '[data-a11y-panel]' );
		const Formulario = Envoltura.querySelector( '[data-a11y-form]' );
		const Panel = Envoltura.querySelector( '[role="dialog"]' );
		const Estado = Envoltura.querySelector( '[data-a11y-status]' );
		const Escala = Formulario.elements.scale;
		const ResultadoLista = Formulario.querySelector( '#jz-a11y-scale-out' );
		let Preferencias = LeerPreferencias();
		let BotonApertura = null;
		AplicarPreferencias( Preferencias );
		// ESTUDIO: Sincroniza los controles del formulario con las preferencias activas.
		function Sincronizar() {
			[ 'theme', 'tint', 'tracking', 'leading', 'font' ].forEach( ( Cantidad ) => {
				const CampoEncontrado = Formulario.querySelector( `input[name="${ Cantidad }"][value="${ Preferencias[ Cantidad ] }"]` );
				if ( CampoEncontrado ) {
					CampoEncontrado.checked = true;
				}
			} );
			Escala.value = Preferencias.scale;
			ResultadoLista.textContent = EscalasTexto[ Number( Preferencias.scale ) ] || '100 %';
			Escala.setAttribute( 'aria-valuetext', ResultadoLista.textContent );
			Formulario.elements.motion.checked = Preferencias.motion === 'reduce';
			Formulario.elements.links.checked = Preferencias.links === 'underline';
			Formulario.querySelectorAll( 'input[name="tint"]' ).forEach( ( ElementoConsultado ) => ( ElementoConsultado.disabled = Preferencias.theme !== 'light' ) );
		}
		// ESTUDIO: Actualiza preferencias, guarda solo diferencias y refresca la interfaz.
		function Actualizar( CambiosPreferencias, MensajeAviso ) {
			Preferencias = { ...Preferencias, ...CambiosPreferencias };
			AplicarPreferencias( Preferencias );
			const Diferencia = {};
			Object.keys( Preferencias ).forEach( ( ClaveElemento ) => {
				if ( Preferencias[ ClaveElemento ] && Preferencias[ ClaveElemento ] !== PreferenciasIniciales[ ClaveElemento ] ) {
					Diferencia[ ClaveElemento ] = Preferencias[ ClaveElemento ];
				}
			} );
			try {
				localStorage.setItem( ClaveAccesibilidad, JSON.stringify( Diferencia ) );
			} catch ( ElementoConsultado ) {}
			Sincronizar();
			Estado.textContent = MensajeAviso || '';
		}
		// ESTUDIO: Escucha cambios de controles de lectura como radios e interruptores.
		Formulario.addEventListener( 'change', ( Evento ) => {
			const TextoAuxiliar = Evento.target;
			if ( TextoAuxiliar.type === 'radio' ) {
				Actualizar( { [ TextoAuxiliar.name ]: TextoAuxiliar.value }, 'Preferencia guardada: ' + TextoAuxiliar.closest( 'label' ).textContent.trim() );
			} else if ( TextoAuxiliar.name === 'motion' ) {
				Actualizar( { motion: TextoAuxiliar.checked ? 'reduce' : '' }, TextoAuxiliar.checked ? 'Animaciones reducidas' : 'Animaciones activadas' );
			} else if ( TextoAuxiliar.name === 'links' ) {
				Actualizar( { links: TextoAuxiliar.checked ? 'underline' : '' }, TextoAuxiliar.checked ? 'Enlaces subrayados' : 'Subrayado desactivado' );
			}
		} );
		Escala.addEventListener( 'input', () => Actualizar( { scale: Escala.value }, 'Tamaño del texto: ' + EscalasTexto[ Number( Escala.value ) ] ) );
		Formulario.querySelectorAll( '[data-scale-step]' ).forEach( ( SegundoElemento ) => SegundoElemento.addEventListener( 'click', () => {
			const Cantidad = Math.min( 4, Math.max( 0, Number( Preferencias.scale ) + Number( SegundoElemento.dataset.scaleStep ) ) );
			Actualizar( { scale: String( Cantidad ) }, 'Tamaño del texto: ' + EscalasTexto[ Cantidad ] );
		} ) );
		Formulario.querySelector( '[data-a11y-reset]' ).addEventListener( 'click', () => Actualizar( { ...PreferenciasIniciales }, 'Se restablecieron las preferencias predeterminadas' ) );
		const AlPresionarTecla = ( Evento ) => {
			if ( Evento.key === 'Escape' ) {
				Evento.preventDefault();
				Cerrar();
			} else {
				MantenerFoco( Panel, Evento );
			}
		};
		// ESTUDIO: Abre el panel de accesibilidad y mueve el foco al formulario.
		function Abrir( ControlActivador ) {
			CerrarMenu();
			BotonApertura = ControlActivador || document.activeElement;
			Sincronizar();
			Envoltura.hidden = false;
			void Envoltura.offsetWidth;
			Envoltura.classList.add( 'is-open' );
			document.body.classList.add( 'jz-lock' );
			BloquearExterior( Envoltura, true );
			document.querySelectorAll( '[data-a11y-open]' ).forEach( ( SegundoElemento ) => SegundoElemento.setAttribute( 'aria-expanded', 'true' ) );
			requestAnimationFrame( () => ( Formulario.querySelector( 'input:checked' ) || Panel ).focus() );
			document.addEventListener( 'keydown', AlPresionarTecla );
		}
		// ESTUDIO: Cierra el panel de accesibilidad y devuelve el foco al control que lo abrio.
		function Cerrar() {
			Envoltura.classList.remove( 'is-open' );
			document.body.classList.remove( 'jz-lock' );
			BloquearExterior( Envoltura, false );
			document.querySelectorAll( '[data-a11y-open]' ).forEach( ( SegundoElemento ) => SegundoElemento.setAttribute( 'aria-expanded', 'false' ) );
			document.removeEventListener( 'keydown', AlPresionarTecla );
			setTimeout( () => ( Envoltura.hidden = true ), ReducirMovimiento() ? 0 : 240 );
			const TextoAuxiliar = BotonApertura && document.contains( BotonApertura ) && BotonApertura.offsetParent !== null ? BotonApertura : document.querySelector( '.jz-a11y-trigger' );
			if ( TextoAuxiliar ) {
				TextoAuxiliar.focus();
			}
		}
		document.addEventListener( 'click', ( Evento ) => {
			const SegundoElemento = Evento.target.closest( '[data-a11y-open]' );
			if ( SegundoElemento ) {
				Abrir( SegundoElemento );
			}
		} );
		Envoltura.querySelectorAll( '[data-a11y-close]' ).forEach( ( SegundoElemento ) => SegundoElemento.addEventListener( 'click', Cerrar ) );
	};


}());

// ============================================================
// PREGUNTAS FRECUENTES
// ============================================================
// ===== PREGUNTAS-FRECUENTES =====
(function () {
	'use strict';
	const ProyectoJzing = window.ProyectoJzing;
	const ComponentesHtml = ProyectoJzing.ComponentesHtml;
	const EscaparTexto = ProyectoJzing.EscaparTexto;
	const InterfazUsuario = ProyectoJzing.InterfazUsuario;
	/* Desplegables y preguntas frecuentes --------------------------------------------- */
	document.addEventListener( 'click', ( Evento ) => {
		const SegundoElemento = Evento.target.closest( '.jz-huella__info, [data-jz-disclosure]' );
		if ( ! SegundoElemento ) {
			return;
		}
		const PeriodoConsultado = document.getElementById( SegundoElemento.getAttribute( 'aria-controls' ) );
		if ( PeriodoConsultado ) {
			const Abrir = SegundoElemento.getAttribute( 'aria-expanded' ) === 'true';
			SegundoElemento.setAttribute( 'aria-expanded', Abrir ? 'false' : 'true' );
			PeriodoConsultado.hidden = Abrir;
		}
	} );
	// ESTUDIO: Conecta las preguntas frecuentes de la pantalla actual.
	InterfazUsuario.ConectarPreguntasFrecuentes = ( Raiz ) => {
		const PreguntasFrecuentes = Array.from( Raiz.querySelectorAll( '[data-faq]' ) );
		PreguntasFrecuentes.forEach( ( ElementoActual ) => ElementoActual.addEventListener( 'toggle', () => {
			if ( ElementoActual.open ) {
				PreguntasFrecuentes.forEach( ( OpcionEncontrada ) => OpcionEncontrada !== ElementoActual && ( OpcionEncontrada.open = false ) );
			}
		} ) );
	};


}());


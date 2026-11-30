// JZING V10 — Datos.js
// Lee cada apartado por separado.

// ============================================================
// CONFIGURACION
// ============================================================
// ===== CONFIGURACION =====
/* GUIA DE ESTUDIO JZING. Datos académicos de demostración y dos perfiles reales; no es una base de datos de servidor.
 * Un objeto usa claves y valores. Una lista entre corchetes contiene registros.
 * Los id permiten relacionar registros sin duplicar toda su informacion.
 * No cambies los id sin actualizar las referencias de secciones y reseñas.
 */
/* JZING demo - datos FICTICIOS exportados del plugin JZING Core (datos demostrativos). Los perfiles con perfilReal son reales; los demás son ficticios. */
// Objeto comun: cada archivo agrega una lista de datos.
window.DatosAcademicosJzing = {};

// ============================================================
// DATOS PERIODO
// ============================================================
// ===== DATOS-PERIODO =====
// ESTUDIO: Periodo academico usado por la demo.
window.DatosAcademicosJzing.period = "2026-20";

// ============================================================
// DATOS CARRERAS
// ============================================================
// ===== DATOS-CARRERAS =====
// ESTUDIO: Carreras: slug es un identificador para rutas y filtros; name es el nombre visible.
window.DatosAcademicosJzing.careers = [
    {
        "slug": "ciencias-de-la-computacion",
        "name": "Ciencias de la Computacion"
    },
    {
        "slug": "ingenieria-de-sistemas-de-informacion",
        "name": "Ingenieria de Sistemas de Informacion"
    },
    {
        "slug": "ingenieria-de-software",
        "name": "Ingenieria de Software"
    },
    {
        "slug": "ingenieria-industrial",
        "name": "Ingenieria Industrial"
    }
];

// ============================================================
// DATOS CURSOS
// ============================================================
// ===== DATOS-CURSOS =====
// ESTUDIO: Cursos: id identifica el registro; slug forma la ruta; code es el codigo; title es el nombre.
window.DatosAcademicosJzing.courses = [
    {
        "id": 524,
        "slug": "algoritmos-y-estructura-de-datos",
        "title": "Algoritmos y Estructura de Datos",
        "code": "JZ-AE201",
        "credits": 4,
        "ciclo": 3,
        "excerpt": "Diseño de algoritmos, complejidad y estructuras de datos lineales y no lineales.",
        "content": "Diseño de algoritmos, complejidad y estructuras de datos lineales y no lineales. (Dato demostrativo.)",
        "careers": [
            "ciencias-de-la-computacion",
            "ingenieria-de-sistemas-de-informacion",
            "ingenieria-de-software"
        ]
    },
    {
        "id": 528,
        "slug": "arquitectura-de-computadoras-y-sistemas-operativos",
        "title": "Arquitectura de Computadoras y Sistemas Operativos",
        "code": "1ASI0758-2620",
        "credits": 5,
        "ciclo": 4,
        "excerpt": "Organizacion del computador, procesos, memoria y virtualizacion.",
        "content": "Organizacion del computador, procesos, memoria y virtualizacion. (Dato demostrativo.)",
        "careers": [
            "ciencias-de-la-computacion",
            "ingenieria-de-sistemas-de-informacion"
        ]
    },
    {
        "id": 526,
        "slug": "base-de-datos",
        "title": "Base de Datos",
        "code": "JZ-BD201",
        "credits": 4,
        "ciclo": 4,
        "excerpt": "Modelado entidad-relacion, normalizacion y SQL sobre un motor relacional.",
        "content": "Modelado entidad-relacion, normalizacion y SQL sobre un motor relacional. (Dato demostrativo.)",
        "careers": [
            "ciencias-de-la-computacion",
            "ingenieria-de-sistemas-de-informacion",
            "ingenieria-de-software"
        ]
    },
    {
        "id": 522,
        "slug": "calculo-i",
        "title": "Calculo I",
        "code": "JZ-MA102",
        "credits": 5,
        "ciclo": 2,
        "excerpt": "Limites, derivadas y sus aplicaciones en problemas de ingenieria.",
        "content": "Limites, derivadas y sus aplicaciones en problemas de ingenieria. (Dato demostrativo.)",
        "careers": [
            "ciencias-de-la-computacion",
            "ingenieria-de-sistemas-de-informacion",
            "ingenieria-de-software",
            "ingenieria-industrial"
        ]
    },
    {
        "id": 527,
        "slug": "estadistica-aplicada",
        "title": "Estadistica Aplicada",
        "code": "JZ-ES301",
        "credits": 3,
        "ciclo": 4,
        "excerpt": "Estadistica descriptiva e inferencial con casos de ingenieria.",
        "content": "Estadistica descriptiva e inferencial con casos de ingenieria. (Dato demostrativo.)",
        "careers": [
            "ingenieria-de-sistemas-de-informacion",
            "ingenieria-industrial"
        ]
    },
    {
        "id": 523,
        "slug": "fisica-i",
        "title": "Fisica I",
        "code": "JZ-FI101",
        "credits": 4,
        "ciclo": 2,
        "excerpt": "Mecanica clasica: cinematica, dinamica, trabajo y energia, con laboratorios.",
        "content": "Mecanica clasica: cinematica, dinamica, trabajo y energia, con laboratorios. (Dato demostrativo.)",
        "careers": [
            "ingenieria-de-sistemas-de-informacion",
            "ingenieria-de-software",
            "ingenieria-industrial"
        ]
    },
    {
        "id": 530,
        "slug": "ingenieria-de-requisitos",
        "title": "Ingenieria de Requisitos",
        "code": "JZ-IR301",
        "credits": 3,
        "ciclo": 5,
        "excerpt": "Elicitacion, especificacion y validacion de requisitos con historias de usuario.",
        "content": "Elicitacion, especificacion y validacion de requisitos con historias de usuario. (Dato demostrativo.)",
        "careers": [
            "ingenieria-de-sistemas-de-informacion",
            "ingenieria-de-software"
        ]
    },
    {
        "id": 529,
        "slug": "interaccion-humano-computador",
        "title": "Interaccion Humano-Computador",
        "code": "JZ-HC401",
        "credits": 3,
        "ciclo": 5,
        "excerpt": "Diseño centrado en el usuario, prototipado y evaluacion de usabilidad y accesibilidad.",
        "content": "Diseño centrado en el usuario, prototipado y evaluacion de usabilidad y accesibilidad. (Dato demostrativo.)",
        "careers": [
            "ingenieria-de-sistemas-de-informacion",
            "ingenieria-de-software"
        ]
    },
    {
        "id": 521,
        "slug": "matematica-basica",
        "title": "Matematica Basica",
        "code": "JZ-MA101",
        "credits": 4,
        "ciclo": 1,
        "excerpt": "Fundamentos de algebra, funciones y razonamiento matematico para Ingenieria.",
        "content": "Fundamentos de algebra, funciones y razonamiento matematico para Ingenieria. (Dato demostrativo.)",
        "careers": [
            "ciencias-de-la-computacion",
            "ingenieria-de-sistemas-de-informacion",
            "ingenieria-de-software",
            "ingenieria-industrial"
        ]
    },
    {
        "id": 525,
        "slug": "programacion-ii",
        "title": "Programacion II",
        "code": "JZ-PR202",
        "credits": 4,
        "ciclo": 3,
        "excerpt": "Programacion orientada a objetos, pruebas y buenas practicas de codigo.",
        "content": "Programacion orientada a objetos, pruebas y buenas practicas de codigo. (Dato demostrativo.)",
        "careers": [
            "ciencias-de-la-computacion",
            "ingenieria-de-sistemas-de-informacion",
            "ingenieria-de-software"
        ]
    },
    {
        "id": 578,
        "slug": "hci-for-ux-design",
        "title": "HCI for UX Design",
        "code": "1ASI0784-2620",
        "credits": 4,
        "ciclo": null,
        "excerpt": "Interacción humano-computador y diseño de experiencias de usuario.",
        "content": "Diseño centrado en el usuario, prototipado, accesibilidad y evaluación de usabilidad.",
        "careers": [
            "ingenieria-de-sistemas-de-informacion"
        ]
    }
];

// ============================================================
// DATOS DOCENTES
// ============================================================
// ===== DATOS-DOCENTES =====
// ESTUDIO: Docentes ficticios: identificadores, nombres y otros datos descriptivos.
window.DatosAcademicosJzing.docentes = [
    {
        "id": 531,
        "slug": "andrea-salinas-vettori",
        "name": "Andrea Salinas Vettori",
        "grado": "Magister en Ciencias de la Computacion",
        "area": "Algoritmos y programacion",
        "excerpt": "Docente ficticio del area de algoritmos y programacion. Perfil creado solo para demostrar la plataforma."
    },
    {
        "id": 532,
        "slug": "daniel-paredes-uchima",
        "name": "Daniel Paredes Uchima",
        "grado": "Ingeniero de Software",
        "area": "Programacion y bases de datos",
        "excerpt": "Docente ficticio del area de programacion y bases de datos. Perfil creado solo para demostrar la plataforma."
    },
    {
        "id": 538,
        "slug": "ernesto-farfan-wiesse",
        "name": "Ernesto Farfan Wiesse",
        "grado": "Ingeniero de Sistemas",
        "area": "Bases de datos",
        "excerpt": "Docente ficticio del area de bases de datos. Perfil creado solo para demostrar la plataforma."
    },
    {
        "id": 535,
        "slug": "jorge-medina-arrospide",
        "name": "Jorge Medina Arrospide",
        "grado": "Magister en Estadistica",
        "area": "Estadistica y matematica",
        "excerpt": "Docente ficticio del area de estadistica y matematica. Perfil creado solo para demostrar la plataforma."
    },
    {
        "id": 536,
        "slug": "luis-carranza-hoyle",
        "name": "Luis Carranza Hoyle",
        "grado": "Magister en Sistemas de Informacion",
        "area": "Sistemas e infraestructura",
        "excerpt": "Docente ficticio del area de sistemas e infraestructura. Perfil creado solo para demostrar la plataforma."
    },
    {
        "id": 533,
        "slug": "miguel-rojas-altamirano",
        "name": "Miguel Rojas Altamirano",
        "grado": "Magister en Educacion Matematica",
        "area": "Matematica",
        "excerpt": "Docente ficticio del area de matematica. Perfil creado solo para demostrar la plataforma."
    },
    {
        "id": 534,
        "slug": "rosa-quispe-lindley",
        "name": "Rosa Quispe Lindley",
        "grado": "Doctora en Fisica",
        "area": "Fisica",
        "excerpt": "Docente ficticio del area de fisica. Perfil creado solo para demostrar la plataforma."
    },
    {
        "id": 537,
        "slug": "valeria-montoya-ishikawa",
        "name": "Valeria Montoya Ishikawa",
        "grado": "Magister en Diseño de Interaccion",
        "area": "Experiencia de usuario",
        "excerpt": "Docente ficticio del area de experiencia de usuario. Perfil creado solo para demostrar la plataforma."
    },
    {
        "id": 577,
        "slug": "kevin-edgar-salazar-ruiz",
        "name": "Kevin Edgar Salazar Ruiz",
        "grado": "Magíster en Docencia Universitaria y Gestión Educativa",
        "area": "Ingeniería de Software, UX/UI, HCI e Inteligencia Artificial",
        "excerpt": "Ingeniero de Software y docente universitario especializado en experiencia de usuario, diseño de productos digitales y tecnología educativa.",
        "perfilReal": true,
        "correo": "hola@kevinsalazar.pe",
        "web": "https://kevinsalazar.pe/",
        "linkedin": "https://www.linkedin.com/in/kevin-salazar-ruiz/",
        "formacion": [
            "Ingeniería de Software - UTP",
            "Maestría en Docencia Universitaria y Gestión Educativa - UTP",
            "Candidato a doctor en Educación - UTP",
            "Egresado de Maestría en Gestión de TI - Neumann Business School"
        ],
        "especializaciones": [
            "User Experience - UPC",
            "Growth Hacking Marketing - Universidad del Pacífico",
            "Design Thinking - MIT Professional Education",
            "Liderazgo para la Innovación - MIT Professional Education"
        ],
        "certificaciones": [
            "UX-PM Nivel 3 - UXalliance"
        ],
        "experiencia": [
            "10Pearls - Product Designer",
            "GSE Perú / RENIEC - UX/UI",
            "MEF - Especialista UX",
            "ONPE - Usabilidad y diseño web",
            "MINCETUR - Analista UX",
            "Ministerio de la Producción - Consultor UX",
            "Solera - UX/UI Designer",
            "MDP Consulting - UX Engineer"
        ],
        "habilidades": [
            "UX/UI",
            "Investigación de usuarios",
            "HCI",
            "Diseño de productos",
            "Prototipado",
            "Usabilidad",
            "Desarrollo web",
            "IA",
            "Docencia universitaria"
        ],
        "proyectos": [
            "UXTIfy - https://uxtify.com/",
            "Inteligencia Docente - https://inteligenciadocente.com/"
        ],
        "investigaciones": [
            "Tesis sobre Design Thinking, aprendizaje basado en proyectos y diseño de interfaces gráficas"
        ],
        "fuentes": [
            "https://kevinsalazar.pe/",
            "https://posgrado.ucontinental.edu.pe/docente/kevin-salazar-ruiz/"
        ]
    },
    {
        "id": 580,
        "slug": "daymo-rodrigo-chavez-rodriguez",
        "name": "Daymo Rodrigo Chávez Rodríguez",
        "grado": "Maestro en Dirección de Sistemas y Tecnologías de la Información y Maestro en Gestión Pública",
        "area": "Ingeniería Electrónica, Redes y Telecomunicaciones",
        "excerpt": "Ingeniero electrónico con trayectoria en docencia universitaria, telecomunicaciones, infraestructura tecnológica y gestión de tecnologías de la información.",
        "perfilReal": true,
        "linkedin": "https://www.linkedin.com/in/mg-ing-daymo-rodrigo-chavez-rodriguez-524112205/",
        "formacion": [
            "Bachiller en Ingeniería Electrónica - Universidad Nacional del Callao",
            "Ingeniero Electrónico - Universidad Nacional del Callao",
            "Maestro en Dirección de Sistemas y Tecnologías de la Información - UPC",
            "Maestro en Gestión Pública - Universidad César Vallejo"
        ],
        "especializaciones": [
            "Telecomunicaciones satelitales VSAT - Hughes"
        ],
        "certificaciones": [
            "Alpha - Circular Economy - LiveCase, 2025"
        ],
        "experiencia": [
            "UPC - Docente de Ingeniería",
            "UPN - Docente de pregrado",
            "ELITEC - Fundamentos de TI",
            "Ministerio de Educación - Informática y Telecomunicaciones"
        ],
        "habilidades": [
            "Ingeniería Electrónica",
            "Redes",
            "Telecomunicaciones",
            "Arquitectura de Computadoras",
            "Sistemas Operativos",
            "Gestión Pública",
            "Docencia universitaria",
            "Investigación educativa"
        ],
        "investigaciones": [
            "Competencia digital y desarrollo profesional de los docentes en la institución educativa 22023, Huaytará Huancavelica, 2020 - UCV, 2021"
        ],
        "fuentes": [
            "https://hdl.handle.net/20.500.12692/57909",
            "https://www.gob.pe/institucion/minedu/normas-legales/168231-403-2014-minedu"
        ]
    }
];

// ============================================================
// DATOS SECCIONES
// ============================================================
// ===== DATOS-SECCIONES =====
// ESTUDIO: Secciones: relacionan identificadores de cursos y docentes con horarios y periodo.
window.DatosAcademicosJzing.sections = [
    {
        "id": 540,
        "course": 524,
        "docente": 531,
        "code": "2A",
        "period": "2026-10",
        "modality": "presencial",
        "sessions": [
            {
                "dia": "lun",
                "inicio": "10:00",
                "fin": "12:00",
                "tipo": "teoria",
                "lugar": "Campus demo - Aula A-301"
            },
            {
                "dia": "mie",
                "inicio": "10:00",
                "fin": "12:00",
                "tipo": "practica",
                "lugar": "Campus demo - Lab L-12"
            }
        ]
    },
    {
        "id": 539,
        "course": 524,
        "docente": 531,
        "code": "2A",
        "period": "2026-20",
        "modality": "presencial",
        "sessions": [
            {
                "dia": "lun",
                "inicio": "10:00",
                "fin": "12:00",
                "tipo": "teoria",
                "lugar": "Campus demo - Aula A-301"
            },
            {
                "dia": "mie",
                "inicio": "10:00",
                "fin": "12:00",
                "tipo": "practica",
                "lugar": "Campus demo - Lab L-12"
            }
        ]
    },
    {
        "id": 542,
        "course": 524,
        "docente": 532,
        "code": "4C",
        "period": "2026-10",
        "modality": "presencial",
        "sessions": [
            {
                "dia": "mar",
                "inicio": "14:00",
                "fin": "16:00",
                "tipo": "teoria",
                "lugar": "Campus demo - Aula A-301"
            },
            {
                "dia": "jue",
                "inicio": "14:00",
                "fin": "16:00",
                "tipo": "practica",
                "lugar": "Campus demo - Lab L-10"
            }
        ]
    },
    {
        "id": 541,
        "course": 524,
        "docente": 532,
        "code": "4C",
        "period": "2026-20",
        "modality": "presencial",
        "sessions": [
            {
                "dia": "mar",
                "inicio": "14:00",
                "fin": "16:00",
                "tipo": "teoria",
                "lugar": "Campus demo - Aula A-301"
            },
            {
                "dia": "jue",
                "inicio": "14:00",
                "fin": "16:00",
                "tipo": "practica",
                "lugar": "Campus demo - Lab L-10"
            }
        ]
    },
    {
        "id": 544,
        "course": 524,
        "docente": 536,
        "code": "5A",
        "period": "2026-10",
        "modality": "hibrida",
        "sessions": [
            {
                "dia": "mar",
                "inicio": "18:00",
                "fin": "20:00",
                "tipo": "teoria",
                "lugar": "Campus demo - Aula A-301"
            },
            {
                "dia": "jue",
                "inicio": "18:00",
                "fin": "20:00",
                "tipo": "practica",
                "lugar": "Virtual"
            }
        ]
    },
    {
        "id": 543,
        "course": 524,
        "docente": 536,
        "code": "5A",
        "period": "2026-20",
        "modality": "hibrida",
        "sessions": [
            {
                "dia": "mar",
                "inicio": "18:00",
                "fin": "20:00",
                "tipo": "teoria",
                "lugar": "Campus demo - Aula A-301"
            },
            {
                "dia": "jue",
                "inicio": "18:00",
                "fin": "20:00",
                "tipo": "practica",
                "lugar": "Virtual"
            }
        ]
    },
    {
        "id": 570,
        "course": 528,
        "docente": 536,
        "code": "4B",
        "period": "2026-10",
        "modality": "presencial",
        "sessions": [
            {
                "dia": "lun",
                "inicio": "16:00",
                "fin": "18:00",
                "tipo": "teoria",
                "lugar": "Campus demo - Aula A-301"
            },
            {
                "dia": "jue",
                "inicio": "16:00",
                "fin": "18:00",
                "tipo": "laboratorio",
                "lugar": "Campus demo - Lab L-03"
            }
        ]
    },
    {
        "id": 569,
        "course": 528,
        "docente": 536,
        "code": "4B",
        "period": "2026-20",
        "modality": "presencial",
        "sessions": [
            {
                "dia": "lun",
                "inicio": "16:00",
                "fin": "18:00",
                "tipo": "teoria",
                "lugar": "Campus demo - Aula A-301"
            },
            {
                "dia": "jue",
                "inicio": "16:00",
                "fin": "18:00",
                "tipo": "laboratorio",
                "lugar": "Campus demo - Lab L-03"
            }
        ]
    },
    {
        "id": 550,
        "course": 526,
        "docente": 532,
        "code": "1A",
        "period": "2026-10",
        "modality": "presencial",
        "sessions": [
            {
                "dia": "lun",
                "inicio": "08:00",
                "fin": "10:00",
                "tipo": "teoria",
                "lugar": "Campus demo - Aula A-301"
            },
            {
                "dia": "mie",
                "inicio": "08:00",
                "fin": "10:00",
                "tipo": "laboratorio",
                "lugar": "Campus demo - Lab L-08"
            }
        ]
    },
    {
        "id": 549,
        "course": 526,
        "docente": 532,
        "code": "1A",
        "period": "2026-20",
        "modality": "presencial",
        "sessions": [
            {
                "dia": "lun",
                "inicio": "08:00",
                "fin": "10:00",
                "tipo": "teoria",
                "lugar": "Campus demo - Aula A-301"
            },
            {
                "dia": "mie",
                "inicio": "08:00",
                "fin": "10:00",
                "tipo": "laboratorio",
                "lugar": "Campus demo - Lab L-08"
            }
        ]
    },
    {
        "id": 552,
        "course": 526,
        "docente": 538,
        "code": "2B",
        "period": "2026-10",
        "modality": "presencial",
        "sessions": [
            {
                "dia": "mar",
                "inicio": "10:00",
                "fin": "12:00",
                "tipo": "teoria",
                "lugar": "Campus demo - Aula A-301"
            },
            {
                "dia": "jue",
                "inicio": "10:00",
                "fin": "12:00",
                "tipo": "laboratorio",
                "lugar": "Campus demo - Lab L-08"
            }
        ]
    },
    {
        "id": 551,
        "course": 526,
        "docente": 538,
        "code": "2B",
        "period": "2026-20",
        "modality": "presencial",
        "sessions": [
            {
                "dia": "mar",
                "inicio": "10:00",
                "fin": "12:00",
                "tipo": "teoria",
                "lugar": "Campus demo - Aula A-301"
            },
            {
                "dia": "jue",
                "inicio": "10:00",
                "fin": "12:00",
                "tipo": "laboratorio",
                "lugar": "Campus demo - Lab L-08"
            }
        ]
    },
    {
        "id": 554,
        "course": 526,
        "docente": 536,
        "code": "7N",
        "period": "2026-10",
        "modality": "hibrida",
        "sessions": [
            {
                "dia": "vie",
                "inicio": "19:00",
                "fin": "22:00",
                "tipo": "teoria",
                "lugar": "Campus demo - Aula A-301"
            },
            {
                "dia": "sab",
                "inicio": "08:00",
                "fin": "10:00",
                "tipo": "laboratorio",
                "lugar": "Virtual"
            }
        ]
    },
    {
        "id": 553,
        "course": 526,
        "docente": 536,
        "code": "7N",
        "period": "2026-20",
        "modality": "hibrida",
        "sessions": [
            {
                "dia": "vie",
                "inicio": "19:00",
                "fin": "22:00",
                "tipo": "teoria",
                "lugar": "Campus demo - Aula A-301"
            },
            {
                "dia": "sab",
                "inicio": "08:00",
                "fin": "10:00",
                "tipo": "laboratorio",
                "lugar": "Virtual"
            }
        ]
    },
    {
        "id": 560,
        "course": 522,
        "docente": 533,
        "code": "2A",
        "period": "2026-10",
        "modality": "presencial",
        "sessions": [
            {
                "dia": "mar",
                "inicio": "07:00",
                "fin": "09:00",
                "tipo": "teoria",
                "lugar": "Campus demo - Aula A-301"
            },
            {
                "dia": "vie",
                "inicio": "07:00",
                "fin": "09:00",
                "tipo": "practica",
                "lugar": "Campus demo - Aula A-301"
            }
        ]
    },
    {
        "id": 559,
        "course": 522,
        "docente": 533,
        "code": "2A",
        "period": "2026-20",
        "modality": "presencial",
        "sessions": [
            {
                "dia": "mar",
                "inicio": "07:00",
                "fin": "09:00",
                "tipo": "teoria",
                "lugar": "Campus demo - Aula A-301"
            },
            {
                "dia": "vie",
                "inicio": "07:00",
                "fin": "09:00",
                "tipo": "practica",
                "lugar": "Campus demo - Aula A-301"
            }
        ]
    },
    {
        "id": 562,
        "course": 522,
        "docente": 535,
        "code": "2D",
        "period": "2026-10",
        "modality": "presencial",
        "sessions": [
            {
                "dia": "lun",
                "inicio": "18:00",
                "fin": "20:00",
                "tipo": "teoria",
                "lugar": "Campus demo - Aula A-301"
            },
            {
                "dia": "mie",
                "inicio": "18:00",
                "fin": "20:00",
                "tipo": "practica",
                "lugar": "Campus demo - Aula A-301"
            }
        ]
    },
    {
        "id": 561,
        "course": 522,
        "docente": 535,
        "code": "2D",
        "period": "2026-20",
        "modality": "presencial",
        "sessions": [
            {
                "dia": "lun",
                "inicio": "18:00",
                "fin": "20:00",
                "tipo": "teoria",
                "lugar": "Campus demo - Aula A-301"
            },
            {
                "dia": "mie",
                "inicio": "18:00",
                "fin": "20:00",
                "tipo": "practica",
                "lugar": "Campus demo - Aula A-301"
            }
        ]
    },
    {
        "id": 568,
        "course": 527,
        "docente": 535,
        "code": "4A",
        "period": "2026-10",
        "modality": "presencial",
        "sessions": [
            {
                "dia": "mie",
                "inicio": "14:00",
                "fin": "17:00",
                "tipo": "teoria",
                "lugar": "Campus demo - Aula A-301"
            }
        ]
    },
    {
        "id": 567,
        "course": 527,
        "docente": 535,
        "code": "4A",
        "period": "2026-20",
        "modality": "presencial",
        "sessions": [
            {
                "dia": "mie",
                "inicio": "14:00",
                "fin": "17:00",
                "tipo": "teoria",
                "lugar": "Campus demo - Aula A-301"
            }
        ]
    },
    {
        "id": 564,
        "course": 523,
        "docente": 534,
        "code": "2A",
        "period": "2026-10",
        "modality": "presencial",
        "sessions": [
            {
                "dia": "lun",
                "inicio": "14:00",
                "fin": "16:00",
                "tipo": "teoria",
                "lugar": "Campus demo - Aula A-301"
            },
            {
                "dia": "jue",
                "inicio": "08:00",
                "fin": "10:00",
                "tipo": "laboratorio",
                "lugar": "Campus demo - Lab F-02"
            }
        ]
    },
    {
        "id": 563,
        "course": 523,
        "docente": 534,
        "code": "2A",
        "period": "2026-20",
        "modality": "presencial",
        "sessions": [
            {
                "dia": "lun",
                "inicio": "14:00",
                "fin": "16:00",
                "tipo": "teoria",
                "lugar": "Campus demo - Aula A-301"
            },
            {
                "dia": "jue",
                "inicio": "08:00",
                "fin": "10:00",
                "tipo": "laboratorio",
                "lugar": "Campus demo - Lab F-02"
            }
        ]
    },
    {
        "id": 566,
        "course": 523,
        "docente": 534,
        "code": "2E",
        "period": "2026-10",
        "modality": "presencial",
        "sessions": [
            {
                "dia": "mar",
                "inicio": "19:00",
                "fin": "21:00",
                "tipo": "teoria",
                "lugar": "Campus demo - Aula A-301"
            },
            {
                "dia": "sab",
                "inicio": "10:00",
                "fin": "12:00",
                "tipo": "laboratorio",
                "lugar": "Campus demo - Lab F-02"
            }
        ]
    },
    {
        "id": 565,
        "course": 523,
        "docente": 534,
        "code": "2E",
        "period": "2026-20",
        "modality": "presencial",
        "sessions": [
            {
                "dia": "mar",
                "inicio": "19:00",
                "fin": "21:00",
                "tipo": "teoria",
                "lugar": "Campus demo - Aula A-301"
            },
            {
                "dia": "sab",
                "inicio": "10:00",
                "fin": "12:00",
                "tipo": "laboratorio",
                "lugar": "Campus demo - Lab F-02"
            }
        ]
    },
    {
        "id": 576,
        "course": 530,
        "docente": 536,
        "code": "5C",
        "period": "2026-10",
        "modality": "presencial",
        "sessions": [
            {
                "dia": "mie",
                "inicio": "10:00",
                "fin": "13:00",
                "tipo": "teoria",
                "lugar": "Campus demo - Aula A-301"
            }
        ]
    },
    {
        "id": 575,
        "course": 530,
        "docente": 536,
        "code": "5C",
        "period": "2026-20",
        "modality": "presencial",
        "sessions": [
            {
                "dia": "mie",
                "inicio": "10:00",
                "fin": "13:00",
                "tipo": "teoria",
                "lugar": "Campus demo - Aula A-301"
            }
        ]
    },
    {
        "id": 572,
        "course": 529,
        "docente": 537,
        "code": "5A",
        "period": "2026-10",
        "modality": "presencial",
        "sessions": [
            {
                "dia": "mar",
                "inicio": "10:00",
                "fin": "13:00",
                "tipo": "teoria",
                "lugar": "Campus demo - Aula A-301"
            },
            {
                "dia": "vie",
                "inicio": "10:00",
                "fin": "12:00",
                "tipo": "practica",
                "lugar": "Campus demo - Aula A-301"
            }
        ]
    },
    {
        "id": 571,
        "course": 529,
        "docente": 537,
        "code": "5A",
        "period": "2026-20",
        "modality": "presencial",
        "sessions": [
            {
                "dia": "mar",
                "inicio": "10:00",
                "fin": "13:00",
                "tipo": "teoria",
                "lugar": "Campus demo - Aula A-301"
            },
            {
                "dia": "vie",
                "inicio": "10:00",
                "fin": "12:00",
                "tipo": "practica",
                "lugar": "Campus demo - Aula A-301"
            }
        ]
    },
    {
        "id": 574,
        "course": 529,
        "docente": 537,
        "code": "5B",
        "period": "2026-10",
        "modality": "presencial",
        "sessions": [
            {
                "dia": "jue",
                "inicio": "19:00",
                "fin": "22:00",
                "tipo": "teoria",
                "lugar": "Campus demo - Aula A-301"
            }
        ]
    },
    {
        "id": 573,
        "course": 529,
        "docente": 537,
        "code": "5B",
        "period": "2026-20",
        "modality": "presencial",
        "sessions": [
            {
                "dia": "jue",
                "inicio": "19:00",
                "fin": "22:00",
                "tipo": "teoria",
                "lugar": "Campus demo - Aula A-301"
            }
        ]
    },
    {
        "id": 556,
        "course": 521,
        "docente": 533,
        "code": "1A",
        "period": "2026-10",
        "modality": "presencial",
        "sessions": [
            {
                "dia": "lun",
                "inicio": "07:00",
                "fin": "09:00",
                "tipo": "teoria",
                "lugar": "Campus demo - Aula A-301"
            },
            {
                "dia": "mie",
                "inicio": "07:00",
                "fin": "09:00",
                "tipo": "practica",
                "lugar": "Campus demo - Aula A-301"
            }
        ]
    },
    {
        "id": 555,
        "course": 521,
        "docente": 533,
        "code": "1A",
        "period": "2026-20",
        "modality": "presencial",
        "sessions": [
            {
                "dia": "lun",
                "inicio": "07:00",
                "fin": "09:00",
                "tipo": "teoria",
                "lugar": "Campus demo - Aula A-301"
            },
            {
                "dia": "mie",
                "inicio": "07:00",
                "fin": "09:00",
                "tipo": "practica",
                "lugar": "Campus demo - Aula A-301"
            }
        ]
    },
    {
        "id": 558,
        "course": 521,
        "docente": 535,
        "code": "1C",
        "period": "2026-10",
        "modality": "presencial",
        "sessions": [
            {
                "dia": "mar",
                "inicio": "16:00",
                "fin": "18:00",
                "tipo": "teoria",
                "lugar": "Campus demo - Aula A-301"
            },
            {
                "dia": "jue",
                "inicio": "16:00",
                "fin": "18:00",
                "tipo": "practica",
                "lugar": "Campus demo - Aula A-301"
            }
        ]
    },
    {
        "id": 557,
        "course": 521,
        "docente": 535,
        "code": "1C",
        "period": "2026-20",
        "modality": "presencial",
        "sessions": [
            {
                "dia": "mar",
                "inicio": "16:00",
                "fin": "18:00",
                "tipo": "teoria",
                "lugar": "Campus demo - Aula A-301"
            },
            {
                "dia": "jue",
                "inicio": "16:00",
                "fin": "18:00",
                "tipo": "practica",
                "lugar": "Campus demo - Aula A-301"
            }
        ]
    },
    {
        "id": 546,
        "course": 525,
        "docente": 531,
        "code": "3B",
        "period": "2026-10",
        "modality": "presencial",
        "sessions": [
            {
                "dia": "mar",
                "inicio": "08:00",
                "fin": "10:00",
                "tipo": "teoria",
                "lugar": "Campus demo - Aula A-301"
            },
            {
                "dia": "vie",
                "inicio": "08:00",
                "fin": "10:00",
                "tipo": "laboratorio",
                "lugar": "Campus demo - Lab L-12"
            }
        ]
    },
    {
        "id": 545,
        "course": 525,
        "docente": 531,
        "code": "3B",
        "period": "2026-20",
        "modality": "presencial",
        "sessions": [
            {
                "dia": "mar",
                "inicio": "08:00",
                "fin": "10:00",
                "tipo": "teoria",
                "lugar": "Campus demo - Aula A-301"
            },
            {
                "dia": "vie",
                "inicio": "08:00",
                "fin": "10:00",
                "tipo": "laboratorio",
                "lugar": "Campus demo - Lab L-12"
            }
        ]
    },
    {
        "id": 548,
        "course": 525,
        "docente": 532,
        "code": "6A",
        "period": "2026-10",
        "modality": "presencial",
        "sessions": [
            {
                "dia": "lun",
                "inicio": "19:00",
                "fin": "21:00",
                "tipo": "teoria",
                "lugar": "Campus demo - Aula A-301"
            },
            {
                "dia": "mie",
                "inicio": "19:00",
                "fin": "21:00",
                "tipo": "practica",
                "lugar": "Campus demo - Aula A-301"
            }
        ]
    },
    {
        "id": 547,
        "course": 525,
        "docente": 532,
        "code": "6A",
        "period": "2026-20",
        "modality": "presencial",
        "sessions": [
            {
                "dia": "lun",
                "inicio": "19:00",
                "fin": "21:00",
                "tipo": "teoria",
                "lugar": "Campus demo - Aula A-301"
            },
            {
                "dia": "mie",
                "inicio": "19:00",
                "fin": "21:00",
                "tipo": "practica",
                "lugar": "Campus demo - Aula A-301"
            }
        ]
    },
    {
        "id": 579,
        "course": 578,
        "docente": 577,
        "code": "15340",
        "period": "2026-20",
        "modality": "presencial",
        "sessions": [
            {
                "dia": "lun",
                "inicio": "11:00",
                "fin": "13:00",
                "tipo": "Por confirmar",
                "lugar": "UPC - San Miguel / Villa"
            },
            {
                "dia": "sab",
                "inicio": "11:00",
                "fin": "13:00",
                "tipo": "Por confirmar",
                "lugar": "UPC - San Miguel / Villa"
            }
        ]
    },
    {
        "id": 581,
        "course": 528,
        "docente": 580,
        "code": "7886",
        "period": "2026-20",
        "modality": "presencial",
        "sessions": [
            {
                "dia": "jue",
                "inicio": "19:00",
                "fin": "23:00",
                "tipo": "Por confirmar",
                "lugar": "UPC - San Miguel"
            },
            {
                "dia": "sab",
                "inicio": "19:00",
                "fin": "23:00",
                "tipo": "Por confirmar",
                "lugar": "UPC - San Miguel"
            }
        ]
    }
];

// ============================================================
// DATOS RESENAS
// ============================================================
// ===== DATOS-RESENAS =====
// ESTUDIO: Reseñas ficticias: docente y course relacionan registros; d guarda las siete notas; period indica el ciclo. comment es el texto de la reseña.
window.DatosAcademicosJzing.reviews = [
    {
        "id": 728,
        "docente": 534,
        "course": 523,
        "period": "2026-20",
        "d": [
            4,
            4,
            3,
            4,
            5,
            4,
            4
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes",
            "laboratorios"
        ],
        "trabajo": "individual",
        "teoria": 40,
        "carrera": "Ciencias de la Computacion",
        "ciclo": 5,
        "util": 6,
        "comment": "Califica con criterios claros y publica las rubricas. Me hubiera gustado mas tiempo para resolver dudas. (Demo)",
        "date": "2026-11-22"
    },
    {
        "id": 705,
        "docente": 535,
        "course": 521,
        "period": "2026-20",
        "d": [
            4,
            5,
            4,
            3,
            3,
            5,
            5
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes"
        ],
        "trabajo": "individual",
        "teoria": 50,
        "carrera": "Ing. Industrial",
        "ciclo": 5,
        "util": 1,
        "comment": "Las clases son ordenadas y se entiende la logica de los ejercicios. A veces avanza rapido en la segunda mitad del ciclo. (Demo)",
        "date": "2026-11-22"
    },
    {
        "id": 669,
        "docente": 533,
        "course": 521,
        "period": "2026-20",
        "d": [
            3,
            4,
            3,
            2,
            2,
            4,
            4
        ],
        "respeta": 1,
        "fechas": 0,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes",
            "sorpresa"
        ],
        "trabajo": "individual",
        "teoria": 50,
        "carrera": "Ing. Industrial",
        "ciclo": 7,
        "util": 6,
        "comment": "Las clases son ordenadas y se entiende la logica de los ejercicios. A veces avanza rapido en la segunda mitad del ciclo. (Demo)",
        "date": "2026-11-22"
    },
    {
        "id": 623,
        "docente": 532,
        "course": 524,
        "period": "2026-20",
        "d": [
            5,
            4,
            5,
            3,
            3,
            4,
            3
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 1,
        "evals": [
            "controles",
            "examenes",
            "proyectos"
        ],
        "trabajo": "individual",
        "teoria": 50,
        "carrera": "Ciencias de la Computacion",
        "ciclo": 5,
        "util": 3,
        "comment": "Llega puntual y respeta el horario. Las presentaciones son algo extensas, pero el material esta bien organizado. (Demo)",
        "date": "2026-11-22"
    },
    {
        "id": 584,
        "docente": 531,
        "course": 524,
        "period": "2026-20",
        "d": [
            5,
            4,
            4,
            3,
            4,
            3,
            5
        ],
        "respeta": 0,
        "fechas": 1,
        "vivo": 1,
        "evals": [
            "controles",
            "examenes",
            "proyectos"
        ],
        "trabajo": "mixto",
        "teoria": 30,
        "carrera": "Ing. Industrial",
        "ciclo": 8,
        "util": 4,
        "comment": "Califica con criterios claros y publica las rubricas. Me hubiera gustado mas tiempo para resolver dudas. (Demo)",
        "date": "2026-11-22"
    },
    {
        "id": 763,
        "docente": 536,
        "course": 528,
        "period": "2026-20",
        "d": [
            4,
            4,
            4,
            4,
            4,
            5,
            4
        ],
        "respeta": 1,
        "fechas": 0,
        "vivo": 1,
        "evals": [
            "controles",
            "examenes",
            "proyectos",
            "laboratorios"
        ],
        "trabajo": "individual",
        "teoria": 10,
        "carrera": "Ing. de Sistemas de Informacion",
        "ciclo": 8,
        "util": 6,
        "comment": "La carga de trabajo es alta: proyecto, controles y laboratorios. Si trabajas, planifica bien tus horas. (Reseña demostrativa.)",
        "date": "2026-11-10"
    },
    {
        "id": 750,
        "docente": 537,
        "course": 529,
        "period": "2026-20",
        "d": [
            4,
            4,
            3,
            3,
            5,
            5,
            4
        ],
        "respeta": 0,
        "fechas": 1,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes",
            "proyectos",
            "exposiciones"
        ],
        "trabajo": "grupal",
        "teoria": 10,
        "carrera": "Ing. Industrial",
        "ciclo": 7,
        "util": 6,
        "comment": "A veces cambia las fechas de evaluacion con poca anticipacion, lo que complica si trabajas. El contenido es util. (Demo)",
        "date": "2026-11-10"
    },
    {
        "id": 724,
        "docente": 534,
        "course": 523,
        "period": "2026-20",
        "d": [
            4,
            4,
            2,
            4,
            5,
            3,
            4
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes",
            "laboratorios"
        ],
        "trabajo": "grupal",
        "teoria": 20,
        "carrera": "Ing. de Software",
        "ciclo": 4,
        "util": 6,
        "comment": "Es flexible con los plazos si avisas con tiempo. Los controles son parecidos a lo que se practica en clase. (Reseña demostrativa.)",
        "date": "2026-11-10"
    },
    {
        "id": 717,
        "docente": 535,
        "course": 522,
        "period": "2026-20",
        "d": [
            3,
            5,
            5,
            3,
            3,
            4,
            4
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes"
        ],
        "trabajo": "mixto",
        "teoria": 50,
        "carrera": "Ing. de Software",
        "ciclo": 8,
        "util": 5,
        "comment": "La clase es mas teorica de lo que esperaba. Para mi funciono complementar con los ejercicios del aula virtual. (Demo)",
        "date": "2026-11-10"
    },
    {
        "id": 701,
        "docente": 535,
        "course": 521,
        "period": "2026-20",
        "d": [
            4,
            4,
            4,
            3,
            3,
            3,
            5
        ],
        "respeta": 0,
        "fechas": 1,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes"
        ],
        "trabajo": "mixto",
        "teoria": 50,
        "carrera": "Ciencias de la Computacion",
        "ciclo": 2,
        "util": 0,
        "comment": "El ritmo es tranquilo y deja espacio para preguntas. Ideal para ciclos iniciales que recien se adaptan. (Demo)",
        "date": "2026-11-10"
    },
    {
        "id": 691,
        "docente": 533,
        "course": 522,
        "period": "2026-20",
        "d": [
            3,
            3,
            3,
            3,
            3,
            3,
            4
        ],
        "respeta": 1,
        "fechas": 0,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes",
            "sorpresa"
        ],
        "trabajo": "mixto",
        "teoria": 50,
        "carrera": "Ing. Industrial",
        "ciclo": 2,
        "util": 4,
        "comment": "La carga de trabajo es alta: proyecto, controles y laboratorios. Si trabajas, planifica bien tus horas. (Reseña demostrativa.)",
        "date": "2026-11-10"
    },
    {
        "id": 665,
        "docente": 533,
        "course": 521,
        "period": "2026-20",
        "d": [
            3,
            4,
            4,
            2,
            3,
            4,
            3
        ],
        "respeta": 1,
        "fechas": 0,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes"
        ],
        "trabajo": "individual",
        "teoria": 60,
        "carrera": "Ciencias de la Computacion",
        "ciclo": 8,
        "util": 5,
        "comment": "El ritmo es tranquilo y deja espacio para preguntas. Ideal para ciclos iniciales que recien se adaptan. (Demo)",
        "date": "2026-11-10"
    },
    {
        "id": 654,
        "docente": 538,
        "course": 526,
        "period": "2026-20",
        "d": [
            3,
            4,
            2,
            4,
            3,
            3,
            2
        ],
        "respeta": 0,
        "fechas": 0,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes",
            "laboratorios",
            "sorpresa"
        ],
        "trabajo": "mixto",
        "teoria": 40,
        "carrera": "Ing. de Software",
        "ciclo": 6,
        "util": 2,
        "comment": "Clases dinamicas con participacion constante. Los trabajos grupales tienen fechas claras desde la primera semana. (Demo)",
        "date": "2026-11-10"
    },
    {
        "id": 635,
        "docente": 532,
        "course": 526,
        "period": "2026-20",
        "d": [
            5,
            4,
            4,
            4,
            3,
            4,
            3
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 1,
        "evals": [
            "controles",
            "examenes",
            "proyectos"
        ],
        "trabajo": "grupal",
        "teoria": 30,
        "carrera": "Ing. Industrial",
        "ciclo": 5,
        "util": 3,
        "comment": "Mucha teoria al inicio, pero luego los laboratorios ayudan a aterrizar todo. Responde dudas en el foro del curso. (Demo)",
        "date": "2026-11-10"
    },
    {
        "id": 619,
        "docente": 532,
        "course": 524,
        "period": "2026-20",
        "d": [
            5,
            4,
            4,
            4,
            3,
            4,
            4
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes",
            "proyectos"
        ],
        "trabajo": "individual",
        "teoria": 30,
        "carrera": "Ing. de Sistemas de Informacion",
        "ciclo": 7,
        "util": 4,
        "comment": "La carga de trabajo es alta: proyecto, controles y laboratorios. Si trabajas, planifica bien tus horas. (Reseña demostrativa.)",
        "date": "2026-11-10"
    },
    {
        "id": 608,
        "docente": 531,
        "course": 525,
        "period": "2026-20",
        "d": [
            4,
            4,
            4,
            3,
            4,
            4,
            3
        ],
        "respeta": 0,
        "fechas": 1,
        "vivo": 1,
        "evals": [
            "controles",
            "examenes",
            "proyectos"
        ],
        "trabajo": "grupal",
        "teoria": 40,
        "carrera": "Ing. de Sistemas de Informacion",
        "ciclo": 3,
        "util": 4,
        "comment": "Pide entregas semanales cortas; al principio cuesta, pero al final llegas mejor preparado al examen. (Reseña demostrativa.)",
        "date": "2026-11-10"
    },
    {
        "id": 580,
        "docente": 531,
        "course": 524,
        "period": "2026-20",
        "d": [
            5,
            4,
            3,
            4,
            5,
            3,
            3
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 1,
        "evals": [
            "controles",
            "examenes",
            "proyectos"
        ],
        "trabajo": "grupal",
        "teoria": 20,
        "carrera": "Ing. de Software",
        "ciclo": 7,
        "util": 3,
        "comment": "Es flexible con los plazos si avisas con tiempo. Los controles son parecidos a lo que se practica en clase. (Reseña demostrativa.)",
        "date": "2026-11-10"
    },
    {
        "id": 732,
        "docente": 534,
        "course": 523,
        "period": "2026-20",
        "d": [
            5,
            5,
            3,
            4,
            5,
            3,
            4
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes",
            "laboratorios"
        ],
        "trabajo": "grupal",
        "teoria": 20,
        "carrera": "Ing. de Sistemas de Informacion",
        "ciclo": 5,
        "util": 4,
        "comment": "A veces cambia las fechas de evaluacion con poca anticipacion, lo que complica si trabajas. El contenido es util. (Demo)",
        "date": "2026-11-07"
    },
    {
        "id": 673,
        "docente": 533,
        "course": 521,
        "period": "2026-20",
        "d": [
            4,
            4,
            4,
            3,
            4,
            3,
            2
        ],
        "respeta": 1,
        "fechas": 0,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes"
        ],
        "trabajo": "individual",
        "teoria": 40,
        "carrera": "Ciencias de la Computacion",
        "ciclo": 3,
        "util": 4,
        "comment": "La carga de trabajo es alta: proyecto, controles y laboratorios. Si trabajas, planifica bien tus horas. (Reseña demostrativa.)",
        "date": "2026-11-07"
    },
    {
        "id": 588,
        "docente": 531,
        "course": 524,
        "period": "2026-20",
        "d": [
            5,
            5,
            4,
            4,
            4,
            5,
            4
        ],
        "respeta": 0,
        "fechas": 1,
        "vivo": 1,
        "evals": [
            "controles",
            "examenes",
            "proyectos"
        ],
        "trabajo": "mixto",
        "teoria": 30,
        "carrera": "Ing. Industrial",
        "ciclo": 3,
        "util": 0,
        "comment": "A veces cambia las fechas de evaluacion con poca anticipacion, lo que complica si trabajas. El contenido es util. (Demo)",
        "date": "2026-11-07"
    },
    {
        "id": 753,
        "docente": 537,
        "course": 529,
        "period": "2026-20",
        "d": [
            5,
            4,
            4,
            4,
            5,
            5,
            5
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes",
            "proyectos",
            "exposiciones"
        ],
        "trabajo": "grupal",
        "teoria": 10,
        "carrera": "Ing. Industrial",
        "ciclo": 8,
        "util": 2,
        "comment": "La clase es mas teorica de lo que esperaba. Para mi funciono complementar con los ejercicios del aula virtual. (Demo)",
        "date": "2026-10-19"
    },
    {
        "id": 727,
        "docente": 534,
        "course": 523,
        "period": "2026-20",
        "d": [
            5,
            4,
            3,
            3,
            3,
            3,
            4
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes",
            "laboratorios"
        ],
        "trabajo": "individual",
        "teoria": 30,
        "carrera": "Ing. de Sistemas de Informacion",
        "ciclo": 8,
        "util": 5,
        "comment": "La carga de trabajo es alta: proyecto, controles y laboratorios. Si trabajas, planifica bien tus horas. (Reseña demostrativa.)",
        "date": "2026-10-19"
    },
    {
        "id": 704,
        "docente": 535,
        "course": 521,
        "period": "2026-20",
        "d": [
            4,
            4,
            4,
            3,
            4,
            4,
            5
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes"
        ],
        "trabajo": "individual",
        "teoria": 30,
        "carrera": "Ing. de Software",
        "ciclo": 6,
        "util": 0,
        "comment": "Da retroalimentacion rapida y las rubricas son consistentes. Hay bastante trabajo semanal, conviene organizarse desde el inicio. (Demo)",
        "date": "2026-10-19"
    },
    {
        "id": 668,
        "docente": 533,
        "course": 521,
        "period": "2026-20",
        "d": [
            4,
            4,
            4,
            3,
            4,
            4,
            4
        ],
        "respeta": 1,
        "fechas": 0,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes",
            "sorpresa"
        ],
        "trabajo": "grupal",
        "teoria": 60,
        "carrera": "Ing. Industrial",
        "ciclo": 7,
        "util": 1,
        "comment": "Da retroalimentacion rapida y las rubricas son consistentes. Hay bastante trabajo semanal, conviene organizarse desde el inicio. (Demo)",
        "date": "2026-10-19"
    },
    {
        "id": 638,
        "docente": 532,
        "course": 526,
        "period": "2026-20",
        "d": [
            4,
            3,
            4,
            3,
            3,
            3,
            4
        ],
        "respeta": 1,
        "fechas": 0,
        "vivo": 1,
        "evals": [
            "controles",
            "examenes",
            "proyectos"
        ],
        "trabajo": "individual",
        "teoria": 40,
        "carrera": "Ing. de Sistemas de Informacion",
        "ciclo": 2,
        "util": 5,
        "comment": "Califica con criterios claros y publica las rubricas. Me hubiera gustado mas tiempo para resolver dudas. (Demo)",
        "date": "2026-10-19"
    },
    {
        "id": 622,
        "docente": 532,
        "course": 524,
        "period": "2026-20",
        "d": [
            4,
            4,
            5,
            3,
            4,
            4,
            4
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes",
            "proyectos"
        ],
        "trabajo": "individual",
        "teoria": 30,
        "carrera": "Ing. de Sistemas de Informacion",
        "ciclo": 2,
        "util": 5,
        "comment": "Las explicaciones son claras pero las evaluaciones son exigentes. Repasar los ejercicios propuestos ayuda mucho. (Demo)",
        "date": "2026-10-19"
    },
    {
        "id": 583,
        "docente": 531,
        "course": 524,
        "period": "2026-20",
        "d": [
            5,
            5,
            3,
            3,
            5,
            3,
            4
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 1,
        "evals": [
            "controles",
            "examenes",
            "proyectos"
        ],
        "trabajo": "individual",
        "teoria": 40,
        "carrera": "Ing. de Sistemas de Informacion",
        "ciclo": 3,
        "util": 1,
        "comment": "La carga de trabajo es alta: proyecto, controles y laboratorios. Si trabajas, planifica bien tus horas. (Reseña demostrativa.)",
        "date": "2026-10-19"
    },
    {
        "id": 762,
        "docente": 536,
        "course": 528,
        "period": "2026-20",
        "d": [
            3,
            3,
            4,
            4,
            4,
            5,
            3
        ],
        "respeta": 1,
        "fechas": 0,
        "vivo": 1,
        "evals": [
            "controles",
            "examenes",
            "proyectos",
            "laboratorios"
        ],
        "trabajo": "individual",
        "teoria": 10,
        "carrera": "Ing. de Sistemas de Informacion",
        "ciclo": 5,
        "util": 5,
        "comment": "Clases dinamicas con participacion constante. Los trabajos grupales tienen fechas claras desde la primera semana. (Demo)",
        "date": "2026-10-07"
    },
    {
        "id": 749,
        "docente": 537,
        "course": 529,
        "period": "2026-20",
        "d": [
            4,
            4,
            4,
            4,
            5,
            5,
            5
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes",
            "proyectos",
            "exposiciones"
        ],
        "trabajo": "grupal",
        "teoria": 30,
        "carrera": "Ing. de Sistemas de Informacion",
        "ciclo": 8,
        "util": 0,
        "comment": "Llega puntual y respeta el horario. Las presentaciones son algo extensas, pero el material esta bien organizado. (Demo)",
        "date": "2026-10-07"
    },
    {
        "id": 723,
        "docente": 534,
        "course": 523,
        "period": "2026-20",
        "d": [
            4,
            5,
            3,
            4,
            5,
            3,
            5
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes",
            "laboratorios"
        ],
        "trabajo": "mixto",
        "teoria": 40,
        "carrera": "Ing. de Sistemas de Informacion",
        "ciclo": 3,
        "util": 2,
        "comment": "Las clases son ordenadas y se entiende la logica de los ejercicios. A veces avanza rapido en la segunda mitad del ciclo. (Demo)",
        "date": "2026-10-07"
    },
    {
        "id": 716,
        "docente": 535,
        "course": 522,
        "period": "2026-20",
        "d": [
            5,
            5,
            5,
            2,
            4,
            4,
            4
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes"
        ],
        "trabajo": "grupal",
        "teoria": 50,
        "carrera": "Ciencias de la Computacion",
        "ciclo": 4,
        "util": 5,
        "comment": "Pide entregas semanales cortas; al principio cuesta, pero al final llegas mejor preparado al examen. (Reseña demostrativa.)",
        "date": "2026-10-07"
    },
    {
        "id": 700,
        "docente": 535,
        "course": 521,
        "period": "2026-20",
        "d": [
            4,
            3,
            5,
            2,
            3,
            4,
            3
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes"
        ],
        "trabajo": "grupal",
        "teoria": 50,
        "carrera": "Ing. de Software",
        "ciclo": 3,
        "util": 5,
        "comment": "Retroalimenta cada entrega con comentarios concretos. Se nota que revisa con detalle los trabajos. (Reseña demostrativa.)",
        "date": "2026-10-07"
    },
    {
        "id": 690,
        "docente": 533,
        "course": 522,
        "period": "2026-20",
        "d": [
            4,
            3,
            4,
            2,
            2,
            3,
            3
        ],
        "respeta": 1,
        "fechas": 0,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes",
            "sorpresa"
        ],
        "trabajo": "grupal",
        "teoria": 40,
        "carrera": "Ciencias de la Computacion",
        "ciclo": 6,
        "util": 3,
        "comment": "Clases dinamicas con participacion constante. Los trabajos grupales tienen fechas claras desde la primera semana. (Demo)",
        "date": "2026-10-07"
    },
    {
        "id": 664,
        "docente": 533,
        "course": 521,
        "period": "2026-20",
        "d": [
            5,
            4,
            4,
            3,
            4,
            4,
            3
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes",
            "sorpresa"
        ],
        "trabajo": "individual",
        "teoria": 50,
        "carrera": "Ing. Industrial",
        "ciclo": 8,
        "util": 6,
        "comment": "Retroalimenta cada entrega con comentarios concretos. Se nota que revisa con detalle los trabajos. (Reseña demostrativa.)",
        "date": "2026-10-07"
    },
    {
        "id": 653,
        "docente": 538,
        "course": 526,
        "period": "2026-20",
        "d": [
            4,
            4,
            3,
            5,
            3,
            3,
            3
        ],
        "respeta": 0,
        "fechas": 0,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes",
            "laboratorios",
            "sorpresa"
        ],
        "trabajo": "mixto",
        "teoria": 30,
        "carrera": "Ing. Industrial",
        "ciclo": 3,
        "util": 1,
        "comment": "Mucha teoria al inicio, pero luego los laboratorios ayudan a aterrizar todo. Responde dudas en el foro del curso. (Demo)",
        "date": "2026-10-07"
    },
    {
        "id": 647,
        "docente": 536,
        "course": 524,
        "period": "2026-20",
        "d": [
            3,
            3,
            4,
            5,
            4,
            4,
            2
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes",
            "proyectos",
            "laboratorios"
        ],
        "trabajo": "mixto",
        "teoria": 20,
        "carrera": "Ciencias de la Computacion",
        "ciclo": 4,
        "util": 0,
        "comment": "El ritmo es tranquilo y deja espacio para preguntas. Ideal para ciclos iniciales que recien se adaptan. (Demo)",
        "date": "2026-10-07"
    },
    {
        "id": 634,
        "docente": 532,
        "course": 526,
        "period": "2026-20",
        "d": [
            4,
            4,
            4,
            4,
            4,
            4,
            3
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes",
            "proyectos"
        ],
        "trabajo": "grupal",
        "teoria": 50,
        "carrera": "Ing. Industrial",
        "ciclo": 7,
        "util": 5,
        "comment": "Es flexible con los plazos si avisas con tiempo. Los controles son parecidos a lo que se practica en clase. (Reseña demostrativa.)",
        "date": "2026-10-07"
    },
    {
        "id": 618,
        "docente": 532,
        "course": 524,
        "period": "2026-20",
        "d": [
            5,
            5,
            4,
            3,
            3,
            4,
            4
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 1,
        "evals": [
            "controles",
            "examenes",
            "proyectos"
        ],
        "trabajo": "mixto",
        "teoria": 50,
        "carrera": "Ing. Industrial",
        "ciclo": 5,
        "util": 1,
        "comment": "Clases dinamicas con participacion constante. Los trabajos grupales tienen fechas claras desde la primera semana. (Demo)",
        "date": "2026-10-07"
    },
    {
        "id": 607,
        "docente": 531,
        "course": 525,
        "period": "2026-20",
        "d": [
            5,
            4,
            3,
            3,
            4,
            4,
            4
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 1,
        "evals": [
            "controles",
            "examenes",
            "proyectos"
        ],
        "trabajo": "grupal",
        "teoria": 20,
        "carrera": "Ing. de Sistemas de Informacion",
        "ciclo": 4,
        "util": 0,
        "comment": "Buena disposicion para explicar de nuevo cuando no se entiende. Los ejemplos estan conectados con casos reales. (Demo)",
        "date": "2026-10-07"
    },
    {
        "id": 579,
        "docente": 531,
        "course": 524,
        "period": "2026-20",
        "d": [
            5,
            4,
            4,
            4,
            4,
            4,
            3
        ],
        "respeta": 0,
        "fechas": 1,
        "vivo": 1,
        "evals": [
            "controles",
            "examenes",
            "proyectos"
        ],
        "trabajo": "mixto",
        "teoria": 40,
        "carrera": "Ciencias de la Computacion",
        "ciclo": 2,
        "util": 0,
        "comment": "Las clases son ordenadas y se entiende la logica de los ejercicios. A veces avanza rapido en la segunda mitad del ciclo. (Demo)",
        "date": "2026-10-07"
    },
    {
        "id": 731,
        "docente": 534,
        "course": 523,
        "period": "2026-20",
        "d": [
            4,
            4,
            3,
            4,
            3,
            3,
            4
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes",
            "laboratorios"
        ],
        "trabajo": "grupal",
        "teoria": 30,
        "carrera": "Ing. de Software",
        "ciclo": 2,
        "util": 1,
        "comment": "Llega puntual y respeta el horario. Las presentaciones son algo extensas, pero el material esta bien organizado. (Demo)",
        "date": "2026-10-04"
    },
    {
        "id": 672,
        "docente": 533,
        "course": 521,
        "period": "2026-20",
        "d": [
            3,
            3,
            5,
            3,
            3,
            3,
            3
        ],
        "respeta": 1,
        "fechas": 0,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes",
            "sorpresa"
        ],
        "trabajo": "grupal",
        "teoria": 40,
        "carrera": "Ciencias de la Computacion",
        "ciclo": 5,
        "util": 2,
        "comment": "Clases dinamicas con participacion constante. Los trabajos grupales tienen fechas claras desde la primera semana. (Demo)",
        "date": "2026-10-04"
    },
    {
        "id": 587,
        "docente": 531,
        "course": 524,
        "period": "2026-20",
        "d": [
            4,
            4,
            3,
            4,
            5,
            4,
            5
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 1,
        "evals": [
            "controles",
            "examenes",
            "proyectos"
        ],
        "trabajo": "mixto",
        "teoria": 20,
        "carrera": "Ing. Industrial",
        "ciclo": 8,
        "util": 5,
        "comment": "Llega puntual y respeta el horario. Las presentaciones son algo extensas, pero el material esta bien organizado. (Demo)",
        "date": "2026-10-04"
    },
    {
        "id": 752,
        "docente": 537,
        "course": 529,
        "period": "2026-20",
        "d": [
            4,
            3,
            3,
            4,
            4,
            4,
            5
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes",
            "proyectos",
            "exposiciones"
        ],
        "trabajo": "mixto",
        "teoria": 30,
        "carrera": "Ing. Industrial",
        "ciclo": 8,
        "util": 5,
        "comment": "Pide entregas semanales cortas; al principio cuesta, pero al final llegas mejor preparado al examen. (Reseña demostrativa.)",
        "date": "2026-09-16"
    },
    {
        "id": 726,
        "docente": 534,
        "course": 523,
        "period": "2026-20",
        "d": [
            4,
            5,
            3,
            5,
            4,
            4,
            5
        ],
        "respeta": 0,
        "fechas": 1,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes",
            "laboratorios"
        ],
        "trabajo": "mixto",
        "teoria": 40,
        "carrera": "Ing. de Software",
        "ciclo": 5,
        "util": 0,
        "comment": "Clases dinamicas con participacion constante. Los trabajos grupales tienen fechas claras desde la primera semana. (Demo)",
        "date": "2026-09-16"
    },
    {
        "id": 703,
        "docente": 535,
        "course": 521,
        "period": "2026-20",
        "d": [
            4,
            4,
            5,
            2,
            3,
            4,
            4
        ],
        "respeta": 1,
        "fechas": 0,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes"
        ],
        "trabajo": "mixto",
        "teoria": 40,
        "carrera": "Ciencias de la Computacion",
        "ciclo": 8,
        "util": 0,
        "comment": "Explica cada tema con ejemplos antes de pasar al codigo. Las practicas si preparan para el examen. (Reseña demostrativa.)",
        "date": "2026-09-16"
    },
    {
        "id": 693,
        "docente": 533,
        "course": 522,
        "period": "2026-20",
        "d": [
            3,
            4,
            3,
            4,
            2,
            3,
            3
        ],
        "respeta": 1,
        "fechas": 0,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes"
        ],
        "trabajo": "mixto",
        "teoria": 60,
        "carrera": "Ing. de Sistemas de Informacion",
        "ciclo": 5,
        "util": 3,
        "comment": "Muy practico: programamos en vivo casi todas las clases. Recomendable si aprendes haciendo. (Reseña demostrativa.)",
        "date": "2026-09-16"
    },
    {
        "id": 667,
        "docente": 533,
        "course": 521,
        "period": "2026-20",
        "d": [
            4,
            4,
            4,
            3,
            2,
            3,
            2
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes",
            "sorpresa"
        ],
        "trabajo": "individual",
        "teoria": 50,
        "carrera": "Ciencias de la Computacion",
        "ciclo": 2,
        "util": 5,
        "comment": "Explica cada tema con ejemplos antes de pasar al codigo. Las practicas si preparan para el examen. (Reseña demostrativa.)",
        "date": "2026-09-16"
    },
    {
        "id": 637,
        "docente": 532,
        "course": 526,
        "period": "2026-20",
        "d": [
            4,
            3,
            4,
            3,
            3,
            4,
            4
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 1,
        "evals": [
            "controles",
            "examenes",
            "proyectos"
        ],
        "trabajo": "individual",
        "teoria": 30,
        "carrera": "Ing. Industrial",
        "ciclo": 5,
        "util": 2,
        "comment": "La carga de trabajo es alta: proyecto, controles y laboratorios. Si trabajas, planifica bien tus horas. (Reseña demostrativa.)",
        "date": "2026-09-16"
    },
    {
        "id": 621,
        "docente": 532,
        "course": 524,
        "period": "2026-20",
        "d": [
            4,
            4,
            3,
            3,
            4,
            4,
            3
        ],
        "respeta": 1,
        "fechas": 0,
        "vivo": 1,
        "evals": [
            "controles",
            "examenes",
            "proyectos"
        ],
        "trabajo": "grupal",
        "teoria": 50,
        "carrera": "Ing. de Software",
        "ciclo": 4,
        "util": 0,
        "comment": "Muy practico: programamos en vivo casi todas las clases. Recomendable si aprendes haciendo. (Reseña demostrativa.)",
        "date": "2026-09-16"
    },
    {
        "id": 610,
        "docente": 531,
        "course": 525,
        "period": "2026-20",
        "d": [
            5,
            5,
            3,
            3,
            5,
            4,
            3
        ],
        "respeta": 0,
        "fechas": 1,
        "vivo": 1,
        "evals": [
            "controles",
            "examenes",
            "proyectos"
        ],
        "trabajo": "mixto",
        "teoria": 40,
        "carrera": "Ing. Industrial",
        "ciclo": 8,
        "util": 3,
        "comment": "Retroalimenta cada entrega con comentarios concretos. Se nota que revisa con detalle los trabajos. (Reseña demostrativa.)",
        "date": "2026-09-16"
    },
    {
        "id": 582,
        "docente": 531,
        "course": 524,
        "period": "2026-20",
        "d": [
            4,
            4,
            4,
            4,
            4,
            4,
            5
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes",
            "proyectos"
        ],
        "trabajo": "grupal",
        "teoria": 40,
        "carrera": "Ing. Industrial",
        "ciclo": 6,
        "util": 2,
        "comment": "Clases dinamicas con participacion constante. Los trabajos grupales tienen fechas claras desde la primera semana. (Demo)",
        "date": "2026-09-16"
    },
    {
        "id": 761,
        "docente": 536,
        "course": 528,
        "period": "2026-20",
        "d": [
            4,
            4,
            4,
            3,
            4,
            4,
            4
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 1,
        "evals": [
            "controles",
            "examenes",
            "proyectos",
            "laboratorios"
        ],
        "trabajo": "grupal",
        "teoria": 20,
        "carrera": "Ing. de Software",
        "ciclo": 4,
        "util": 2,
        "comment": "Mucha teoria al inicio, pero luego los laboratorios ayudan a aterrizar todo. Responde dudas en el foro del curso. (Demo)",
        "date": "2026-09-04"
    },
    {
        "id": 748,
        "docente": 537,
        "course": 529,
        "period": "2026-20",
        "d": [
            5,
            5,
            5,
            3,
            5,
            4,
            4
        ],
        "respeta": 1,
        "fechas": 0,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes",
            "proyectos",
            "exposiciones"
        ],
        "trabajo": "grupal",
        "teoria": 20,
        "carrera": "Ing. de Sistemas de Informacion",
        "ciclo": 6,
        "util": 1,
        "comment": "Las explicaciones son claras pero las evaluaciones son exigentes. Repasar los ejercicios propuestos ayuda mucho. (Demo)",
        "date": "2026-09-04"
    },
    {
        "id": 722,
        "docente": 534,
        "course": 523,
        "period": "2026-20",
        "d": [
            5,
            4,
            2,
            4,
            4,
            3,
            5
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes",
            "laboratorios"
        ],
        "trabajo": "grupal",
        "teoria": 30,
        "carrera": "Ing. de Sistemas de Informacion",
        "ciclo": 2,
        "util": 5,
        "comment": "Da retroalimentacion rapida y las rubricas son consistentes. Hay bastante trabajo semanal, conviene organizarse desde el inicio. (Demo)",
        "date": "2026-09-04"
    },
    {
        "id": 715,
        "docente": 535,
        "course": 522,
        "period": "2026-20",
        "d": [
            4,
            4,
            5,
            2,
            4,
            4,
            4
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes"
        ],
        "trabajo": "individual",
        "teoria": 40,
        "carrera": "Ing. de Software",
        "ciclo": 6,
        "util": 5,
        "comment": "Buena disposicion para explicar de nuevo cuando no se entiende. Los ejemplos estan conectados con casos reales. (Demo)",
        "date": "2026-09-04"
    },
    {
        "id": 699,
        "docente": 535,
        "course": 521,
        "period": "2026-20",
        "d": [
            4,
            4,
            5,
            2,
            4,
            4,
            3
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes"
        ],
        "trabajo": "individual",
        "teoria": 30,
        "carrera": "Ing. Industrial",
        "ciclo": 5,
        "util": 3,
        "comment": "La clase es mas teorica de lo que esperaba. Para mi funciono complementar con los ejercicios del aula virtual. (Demo)",
        "date": "2026-09-04"
    },
    {
        "id": 689,
        "docente": 533,
        "course": 522,
        "period": "2026-20",
        "d": [
            3,
            3,
            5,
            3,
            3,
            4,
            4
        ],
        "respeta": 1,
        "fechas": 0,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes"
        ],
        "trabajo": "individual",
        "teoria": 40,
        "carrera": "Ing. de Software",
        "ciclo": 7,
        "util": 3,
        "comment": "Mucha teoria al inicio, pero luego los laboratorios ayudan a aterrizar todo. Responde dudas en el foro del curso. (Demo)",
        "date": "2026-09-04"
    },
    {
        "id": 663,
        "docente": 533,
        "course": 521,
        "period": "2026-20",
        "d": [
            3,
            3,
            5,
            3,
            3,
            3,
            3
        ],
        "respeta": 0,
        "fechas": 1,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes",
            "sorpresa"
        ],
        "trabajo": "grupal",
        "teoria": 50,
        "carrera": "Ing. de Software",
        "ciclo": 8,
        "util": 2,
        "comment": "La clase es mas teorica de lo que esperaba. Para mi funciono complementar con los ejercicios del aula virtual. (Demo)",
        "date": "2026-09-04"
    },
    {
        "id": 652,
        "docente": 538,
        "course": 526,
        "period": "2026-20",
        "d": [
            4,
            3,
            3,
            4,
            3,
            2,
            2
        ],
        "respeta": 0,
        "fechas": 0,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes",
            "laboratorios",
            "sorpresa"
        ],
        "trabajo": "mixto",
        "teoria": 30,
        "carrera": "Ing. de Sistemas de Informacion",
        "ciclo": 4,
        "util": 0,
        "comment": "Es flexible con los plazos si avisas con tiempo. Los controles son parecidos a lo que se practica en clase. (Reseña demostrativa.)",
        "date": "2026-09-04"
    },
    {
        "id": 646,
        "docente": 536,
        "course": 524,
        "period": "2026-20",
        "d": [
            3,
            4,
            4,
            4,
            5,
            5,
            3
        ],
        "respeta": 0,
        "fechas": 0,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes",
            "proyectos",
            "laboratorios"
        ],
        "trabajo": "individual",
        "teoria": 10,
        "carrera": "Ing. de Software",
        "ciclo": 2,
        "util": 4,
        "comment": "Retroalimenta cada entrega con comentarios concretos. Se nota que revisa con detalle los trabajos. (Reseña demostrativa.)",
        "date": "2026-09-04"
    },
    {
        "id": 633,
        "docente": 532,
        "course": 526,
        "period": "2026-20",
        "d": [
            5,
            4,
            4,
            4,
            3,
            4,
            4
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes",
            "proyectos"
        ],
        "trabajo": "individual",
        "teoria": 40,
        "carrera": "Ing. Industrial",
        "ciclo": 4,
        "util": 1,
        "comment": "Las clases son ordenadas y se entiende la logica de los ejercicios. A veces avanza rapido en la segunda mitad del ciclo. (Demo)",
        "date": "2026-09-04"
    },
    {
        "id": 617,
        "docente": 532,
        "course": 524,
        "period": "2026-20",
        "d": [
            4,
            4,
            3,
            4,
            4,
            4,
            4
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes",
            "proyectos"
        ],
        "trabajo": "mixto",
        "teoria": 40,
        "carrera": "Ciencias de la Computacion",
        "ciclo": 3,
        "util": 5,
        "comment": "Mucha teoria al inicio, pero luego los laboratorios ayudan a aterrizar todo. Responde dudas en el foro del curso. (Demo)",
        "date": "2026-09-04"
    },
    {
        "id": 606,
        "docente": 531,
        "course": 525,
        "period": "2026-20",
        "d": [
            4,
            5,
            4,
            3,
            5,
            4,
            3
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 1,
        "evals": [
            "controles",
            "examenes",
            "proyectos"
        ],
        "trabajo": "grupal",
        "teoria": 30,
        "carrera": "Ing. Industrial",
        "ciclo": 2,
        "util": 5,
        "comment": "A veces cambia las fechas de evaluacion con poca anticipacion, lo que complica si trabajas. El contenido es util. (Demo)",
        "date": "2026-09-04"
    },
    {
        "id": 578,
        "docente": 531,
        "course": 524,
        "period": "2026-20",
        "d": [
            5,
            4,
            4,
            3,
            5,
            4,
            5
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 1,
        "evals": [
            "controles",
            "examenes",
            "proyectos"
        ],
        "trabajo": "grupal",
        "teoria": 20,
        "carrera": "Ing. de Sistemas de Informacion",
        "ciclo": 7,
        "util": 5,
        "comment": "Da retroalimentacion rapida y las rubricas son consistentes. Hay bastante trabajo semanal, conviene organizarse desde el inicio. (Demo)",
        "date": "2026-09-04"
    },
    {
        "id": 730,
        "docente": 534,
        "course": 523,
        "period": "2026-20",
        "d": [
            5,
            4,
            4,
            5,
            3,
            3,
            4
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes",
            "laboratorios"
        ],
        "trabajo": "mixto",
        "teoria": 20,
        "carrera": "Ciencias de la Computacion",
        "ciclo": 6,
        "util": 0,
        "comment": "Las explicaciones son claras pero las evaluaciones son exigentes. Repasar los ejercicios propuestos ayuda mucho. (Demo)",
        "date": "2026-09-01"
    },
    {
        "id": 671,
        "docente": 533,
        "course": 521,
        "period": "2026-20",
        "d": [
            4,
            3,
            4,
            3,
            3,
            3,
            4
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes"
        ],
        "trabajo": "individual",
        "teoria": 40,
        "carrera": "Ing. de Software",
        "ciclo": 7,
        "util": 0,
        "comment": "Mucha teoria al inicio, pero luego los laboratorios ayudan a aterrizar todo. Responde dudas en el foro del curso. (Demo)",
        "date": "2026-09-01"
    },
    {
        "id": 586,
        "docente": 531,
        "course": 524,
        "period": "2026-20",
        "d": [
            5,
            3,
            3,
            4,
            5,
            4,
            4
        ],
        "respeta": 0,
        "fechas": 1,
        "vivo": 1,
        "evals": [
            "controles",
            "examenes",
            "proyectos"
        ],
        "trabajo": "individual",
        "teoria": 20,
        "carrera": "Ing. Industrial",
        "ciclo": 7,
        "util": 2,
        "comment": "Las explicaciones son claras pero las evaluaciones son exigentes. Repasar los ejercicios propuestos ayuda mucho. (Demo)",
        "date": "2026-09-01"
    },
    {
        "id": 729,
        "docente": 534,
        "course": 523,
        "period": "2026-20",
        "d": [
            5,
            4,
            2,
            4,
            4,
            3,
            4
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes",
            "laboratorios"
        ],
        "trabajo": "individual",
        "teoria": 30,
        "carrera": "Ing. Industrial",
        "ciclo": 7,
        "util": 0,
        "comment": "Muy practico: programamos en vivo casi todas las clases. Recomendable si aprendes haciendo. (Reseña demostrativa.)",
        "date": "2026-08-25"
    },
    {
        "id": 706,
        "docente": 535,
        "course": 521,
        "period": "2026-20",
        "d": [
            5,
            3,
            5,
            3,
            3,
            3,
            4
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes"
        ],
        "trabajo": "individual",
        "teoria": 50,
        "carrera": "Ing. de Sistemas de Informacion",
        "ciclo": 3,
        "util": 5,
        "comment": "Es flexible con los plazos si avisas con tiempo. Los controles son parecidos a lo que se practica en clase. (Reseña demostrativa.)",
        "date": "2026-08-25"
    },
    {
        "id": 670,
        "docente": 533,
        "course": 521,
        "period": "2026-20",
        "d": [
            3,
            3,
            3,
            2,
            4,
            3,
            3
        ],
        "respeta": 1,
        "fechas": 0,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes",
            "sorpresa"
        ],
        "trabajo": "mixto",
        "teoria": 60,
        "carrera": "Ing. de Sistemas de Informacion",
        "ciclo": 3,
        "util": 2,
        "comment": "Es flexible con los plazos si avisas con tiempo. Los controles son parecidos a lo que se practica en clase. (Reseña demostrativa.)",
        "date": "2026-08-25"
    },
    {
        "id": 585,
        "docente": 531,
        "course": 524,
        "period": "2026-20",
        "d": [
            4,
            3,
            2,
            3,
            4,
            4,
            4
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 1,
        "evals": [
            "controles",
            "examenes",
            "proyectos"
        ],
        "trabajo": "individual",
        "teoria": 40,
        "carrera": "Ing. de Sistemas de Informacion",
        "ciclo": 5,
        "util": 3,
        "comment": "Muy practico: programamos en vivo casi todas las clases. Recomendable si aprendes haciendo. (Reseña demostrativa.)",
        "date": "2026-08-25"
    },
    {
        "id": 751,
        "docente": 537,
        "course": 529,
        "period": "2026-20",
        "d": [
            5,
            5,
            5,
            3,
            5,
            5,
            5
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes",
            "proyectos",
            "exposiciones"
        ],
        "trabajo": "grupal",
        "teoria": 30,
        "carrera": "Ing. de Software",
        "ciclo": 4,
        "util": 2,
        "comment": "Buena disposicion para explicar de nuevo cuando no se entiende. Los ejemplos estan conectados con casos reales. (Demo)",
        "date": "2026-08-13"
    },
    {
        "id": 725,
        "docente": 534,
        "course": 523,
        "period": "2026-20",
        "d": [
            4,
            5,
            3,
            4,
            5,
            3,
            4
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes",
            "laboratorios"
        ],
        "trabajo": "mixto",
        "teoria": 20,
        "carrera": "Ciencias de la Computacion",
        "ciclo": 2,
        "util": 2,
        "comment": "Mucha teoria al inicio, pero luego los laboratorios ayudan a aterrizar todo. Responde dudas en el foro del curso. (Demo)",
        "date": "2026-08-13"
    },
    {
        "id": 702,
        "docente": 535,
        "course": 521,
        "period": "2026-20",
        "d": [
            3,
            4,
            4,
            2,
            4,
            4,
            4
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes"
        ],
        "trabajo": "mixto",
        "teoria": 40,
        "carrera": "Ing. de Sistemas de Informacion",
        "ciclo": 5,
        "util": 2,
        "comment": "Los laboratorios estan bien guiados y el docente acompaña a cada grupo. Hay que leer antes de cada sesion. (Demo)",
        "date": "2026-08-13"
    },
    {
        "id": 692,
        "docente": 533,
        "course": 522,
        "period": "2026-20",
        "d": [
            3,
            4,
            5,
            2,
            3,
            4,
            3
        ],
        "respeta": 1,
        "fechas": 0,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes"
        ],
        "trabajo": "individual",
        "teoria": 40,
        "carrera": "Ciencias de la Computacion",
        "ciclo": 8,
        "util": 4,
        "comment": "Califica con criterios claros y publica las rubricas. Me hubiera gustado mas tiempo para resolver dudas. (Demo)",
        "date": "2026-08-13"
    },
    {
        "id": 666,
        "docente": 533,
        "course": 521,
        "period": "2026-20",
        "d": [
            3,
            4,
            4,
            3,
            3,
            3,
            2
        ],
        "respeta": 1,
        "fechas": 0,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes"
        ],
        "trabajo": "individual",
        "teoria": 50,
        "carrera": "Ing. Industrial",
        "ciclo": 7,
        "util": 6,
        "comment": "Los laboratorios estan bien guiados y el docente acompaña a cada grupo. Hay que leer antes de cada sesion. (Demo)",
        "date": "2026-08-13"
    },
    {
        "id": 655,
        "docente": 538,
        "course": 526,
        "period": "2026-20",
        "d": [
            3,
            3,
            3,
            5,
            3,
            4,
            4
        ],
        "respeta": 0,
        "fechas": 1,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes",
            "laboratorios"
        ],
        "trabajo": "individual",
        "teoria": 50,
        "carrera": "Ing. Industrial",
        "ciclo": 7,
        "util": 0,
        "comment": "La carga de trabajo es alta: proyecto, controles y laboratorios. Si trabajas, planifica bien tus horas. (Reseña demostrativa.)",
        "date": "2026-08-13"
    },
    {
        "id": 636,
        "docente": 532,
        "course": 526,
        "period": "2026-20",
        "d": [
            4,
            5,
            3,
            3,
            5,
            3,
            4
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes",
            "proyectos"
        ],
        "trabajo": "grupal",
        "teoria": 40,
        "carrera": "Ing. de Software",
        "ciclo": 3,
        "util": 5,
        "comment": "Clases dinamicas con participacion constante. Los trabajos grupales tienen fechas claras desde la primera semana. (Demo)",
        "date": "2026-08-13"
    },
    {
        "id": 620,
        "docente": 532,
        "course": 524,
        "period": "2026-20",
        "d": [
            4,
            5,
            3,
            3,
            3,
            5,
            4
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 1,
        "evals": [
            "controles",
            "examenes",
            "proyectos"
        ],
        "trabajo": "individual",
        "teoria": 30,
        "carrera": "Ing. de Software",
        "ciclo": 4,
        "util": 3,
        "comment": "Califica con criterios claros y publica las rubricas. Me hubiera gustado mas tiempo para resolver dudas. (Demo)",
        "date": "2026-08-13"
    },
    {
        "id": 609,
        "docente": 531,
        "course": 525,
        "period": "2026-20",
        "d": [
            5,
            4,
            4,
            4,
            5,
            4,
            4
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 1,
        "evals": [
            "controles",
            "examenes",
            "proyectos"
        ],
        "trabajo": "individual",
        "teoria": 20,
        "carrera": "Ing. de Software",
        "ciclo": 8,
        "util": 3,
        "comment": "La clase es mas teorica de lo que esperaba. Para mi funciono complementar con los ejercicios del aula virtual. (Demo)",
        "date": "2026-08-13"
    },
    {
        "id": 581,
        "docente": 531,
        "course": 524,
        "period": "2026-20",
        "d": [
            4,
            5,
            3,
            3,
            4,
            4,
            4
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 1,
        "evals": [
            "controles",
            "examenes",
            "proyectos"
        ],
        "trabajo": "individual",
        "teoria": 40,
        "carrera": "Ciencias de la Computacion",
        "ciclo": 3,
        "util": 0,
        "comment": "Mucha teoria al inicio, pero luego los laboratorios ayudan a aterrizar todo. Responde dudas en el foro del curso. (Demo)",
        "date": "2026-08-13"
    },
    {
        "id": 589,
        "docente": 531,
        "course": 524,
        "period": "2026-20",
        "d": [
            4,
            3,
            4,
            4,
            4,
            4,
            4
        ],
        "respeta": 1,
        "fechas": 0,
        "vivo": 1,
        "evals": [
            "controles",
            "examenes",
            "proyectos"
        ],
        "trabajo": "individual",
        "teoria": 30,
        "carrera": "Ing. de Software",
        "ciclo": 8,
        "util": 6,
        "comment": "Buena disposicion para explicar de nuevo cuando no se entiende. Los ejemplos estan conectados con casos reales. (Demo)",
        "date": "2026-08-10"
    },
    {
        "id": 760,
        "docente": 536,
        "course": 528,
        "period": "2026-20",
        "d": [
            3,
            3,
            4,
            4,
            5,
            4,
            3
        ],
        "respeta": 1,
        "fechas": 0,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes",
            "proyectos",
            "laboratorios"
        ],
        "trabajo": "grupal",
        "teoria": 10,
        "carrera": "Ciencias de la Computacion",
        "ciclo": 8,
        "util": 4,
        "comment": "Es flexible con los plazos si avisas con tiempo. Los controles son parecidos a lo que se practica en clase. (Reseña demostrativa.)",
        "date": "2026-08-01"
    },
    {
        "id": 747,
        "docente": 537,
        "course": 529,
        "period": "2026-20",
        "d": [
            5,
            4,
            4,
            4,
            5,
            5,
            5
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes",
            "proyectos",
            "exposiciones"
        ],
        "trabajo": "grupal",
        "teoria": 30,
        "carrera": "Ing. Industrial",
        "ciclo": 6,
        "util": 6,
        "comment": "Muy practico: programamos en vivo casi todas las clases. Recomendable si aprendes haciendo. (Reseña demostrativa.)",
        "date": "2026-08-01"
    },
    {
        "id": 721,
        "docente": 534,
        "course": 523,
        "period": "2026-20",
        "d": [
            5,
            5,
            3,
            4,
            4,
            3,
            4
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes",
            "laboratorios"
        ],
        "trabajo": "individual",
        "teoria": 20,
        "carrera": "Ing. Industrial",
        "ciclo": 4,
        "util": 5,
        "comment": "Explica cada tema con ejemplos antes de pasar al codigo. Las practicas si preparan para el examen. (Reseña demostrativa.)",
        "date": "2026-08-01"
    },
    {
        "id": 714,
        "docente": 535,
        "course": 522,
        "period": "2026-20",
        "d": [
            4,
            4,
            5,
            3,
            3,
            4,
            4
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes"
        ],
        "trabajo": "individual",
        "teoria": 50,
        "carrera": "Ing. de Software",
        "ciclo": 4,
        "util": 6,
        "comment": "A veces cambia las fechas de evaluacion con poca anticipacion, lo que complica si trabajas. El contenido es util. (Demo)",
        "date": "2026-08-01"
    },
    {
        "id": 698,
        "docente": 535,
        "course": 521,
        "period": "2026-20",
        "d": [
            3,
            4,
            4,
            3,
            4,
            5,
            4
        ],
        "respeta": 0,
        "fechas": 1,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes"
        ],
        "trabajo": "individual",
        "teoria": 30,
        "carrera": "Ciencias de la Computacion",
        "ciclo": 6,
        "util": 0,
        "comment": "Pide entregas semanales cortas; al principio cuesta, pero al final llegas mejor preparado al examen. (Reseña demostrativa.)",
        "date": "2026-08-01"
    },
    {
        "id": 688,
        "docente": 533,
        "course": 522,
        "period": "2026-20",
        "d": [
            4,
            4,
            5,
            4,
            4,
            4,
            4
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes",
            "sorpresa"
        ],
        "trabajo": "individual",
        "teoria": 40,
        "carrera": "Ciencias de la Computacion",
        "ciclo": 7,
        "util": 3,
        "comment": "Es flexible con los plazos si avisas con tiempo. Los controles son parecidos a lo que se practica en clase. (Reseña demostrativa.)",
        "date": "2026-08-01"
    },
    {
        "id": 662,
        "docente": 533,
        "course": 521,
        "period": "2026-20",
        "d": [
            4,
            3,
            5,
            3,
            3,
            4,
            3
        ],
        "respeta": 1,
        "fechas": 0,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes",
            "sorpresa"
        ],
        "trabajo": "grupal",
        "teoria": 60,
        "carrera": "Ciencias de la Computacion",
        "ciclo": 8,
        "util": 5,
        "comment": "Pide entregas semanales cortas; al principio cuesta, pero al final llegas mejor preparado al examen. (Reseña demostrativa.)",
        "date": "2026-08-01"
    },
    {
        "id": 651,
        "docente": 538,
        "course": 526,
        "period": "2026-20",
        "d": [
            2,
            3,
            3,
            4,
            3,
            3,
            2
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes",
            "laboratorios",
            "sorpresa"
        ],
        "trabajo": "grupal",
        "teoria": 30,
        "carrera": "Ing. de Sistemas de Informacion",
        "ciclo": 3,
        "util": 5,
        "comment": "Las clases son ordenadas y se entiende la logica de los ejercicios. A veces avanza rapido en la segunda mitad del ciclo. (Demo)",
        "date": "2026-08-01"
    },
    {
        "id": 645,
        "docente": 536,
        "course": 524,
        "period": "2026-20",
        "d": [
            3,
            3,
            4,
            3,
            5,
            4,
            2
        ],
        "respeta": 0,
        "fechas": 1,
        "vivo": 1,
        "evals": [
            "controles",
            "examenes",
            "proyectos",
            "laboratorios"
        ],
        "trabajo": "individual",
        "teoria": 10,
        "carrera": "Ing. de Software",
        "ciclo": 8,
        "util": 2,
        "comment": "La clase es mas teorica de lo que esperaba. Para mi funciono complementar con los ejercicios del aula virtual. (Demo)",
        "date": "2026-08-01"
    },
    {
        "id": 632,
        "docente": 532,
        "course": 526,
        "period": "2026-20",
        "d": [
            4,
            3,
            4,
            4,
            4,
            4,
            3
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes",
            "proyectos"
        ],
        "trabajo": "grupal",
        "teoria": 50,
        "carrera": "Ing. de Software",
        "ciclo": 5,
        "util": 1,
        "comment": "Da retroalimentacion rapida y las rubricas son consistentes. Hay bastante trabajo semanal, conviene organizarse desde el inicio. (Demo)",
        "date": "2026-08-01"
    },
    {
        "id": 616,
        "docente": 532,
        "course": 524,
        "period": "2026-20",
        "d": [
            4,
            4,
            4,
            3,
            4,
            4,
            4
        ],
        "respeta": 0,
        "fechas": 1,
        "vivo": 1,
        "evals": [
            "controles",
            "examenes",
            "proyectos"
        ],
        "trabajo": "individual",
        "teoria": 40,
        "carrera": "Ciencias de la Computacion",
        "ciclo": 2,
        "util": 3,
        "comment": "Es flexible con los plazos si avisas con tiempo. Los controles son parecidos a lo que se practica en clase. (Reseña demostrativa.)",
        "date": "2026-08-01"
    },
    {
        "id": 605,
        "docente": 531,
        "course": 525,
        "period": "2026-20",
        "d": [
            4,
            5,
            4,
            3,
            5,
            4,
            5
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 1,
        "evals": [
            "controles",
            "examenes",
            "proyectos"
        ],
        "trabajo": "mixto",
        "teoria": 20,
        "carrera": "Ing. de Software",
        "ciclo": 8,
        "util": 0,
        "comment": "Llega puntual y respeta el horario. Las presentaciones son algo extensas, pero el material esta bien organizado. (Demo)",
        "date": "2026-08-01"
    },
    {
        "id": 577,
        "docente": 531,
        "course": 524,
        "period": "2026-20",
        "d": [
            5,
            5,
            3,
            5,
            4,
            4,
            4
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 1,
        "evals": [
            "controles",
            "examenes",
            "proyectos"
        ],
        "trabajo": "individual",
        "teoria": 20,
        "carrera": "Ing. Industrial",
        "ciclo": 7,
        "util": 3,
        "comment": "Explica cada tema con ejemplos antes de pasar al codigo. Las practicas si preparan para el examen. (Reseña demostrativa.)",
        "date": "2026-08-01"
    },
    {
        "id": 740,
        "docente": 534,
        "course": 523,
        "period": "2026-10",
        "d": [
            4,
            4,
            4,
            4,
            4,
            3,
            4
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes",
            "laboratorios"
        ],
        "trabajo": "individual",
        "teoria": 40,
        "carrera": "Ciencias de la Computacion",
        "ciclo": 7,
        "util": 1,
        "comment": "Da retroalimentacion rapida y las rubricas son consistentes. Hay bastante trabajo semanal, conviene organizarse desde el inicio. (Demo)",
        "date": "2026-06-22"
    },
    {
        "id": 681,
        "docente": 533,
        "course": 521,
        "period": "2026-10",
        "d": [
            4,
            3,
            4,
            2,
            2,
            4,
            4
        ],
        "respeta": 0,
        "fechas": 0,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes"
        ],
        "trabajo": "individual",
        "teoria": 50,
        "carrera": "Ing. de Sistemas de Informacion",
        "ciclo": 3,
        "util": 6,
        "comment": "La clase es mas teorica de lo que esperaba. Para mi funciono complementar con los ejercicios del aula virtual. (Demo)",
        "date": "2026-06-22"
    },
    {
        "id": 597,
        "docente": 531,
        "course": 524,
        "period": "2026-10",
        "d": [
            5,
            4,
            4,
            4,
            5,
            3,
            4
        ],
        "respeta": 0,
        "fechas": 1,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes",
            "proyectos"
        ],
        "trabajo": "individual",
        "teoria": 30,
        "carrera": "Ing. de Software",
        "ciclo": 4,
        "util": 0,
        "comment": "Las clases son ordenadas y se entiende la logica de los ejercicios. A veces avanza rapido en la segunda mitad del ciclo. (Demo)",
        "date": "2026-06-22"
    },
    {
        "id": 767,
        "docente": 536,
        "course": 528,
        "period": "2026-10",
        "d": [
            4,
            4,
            4,
            3,
            4,
            4,
            2
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 1,
        "evals": [
            "controles",
            "examenes",
            "proyectos",
            "laboratorios"
        ],
        "trabajo": "individual",
        "teoria": 10,
        "carrera": "Ciencias de la Computacion",
        "ciclo": 4,
        "util": 1,
        "comment": "Llega puntual y respeta el horario. Las presentaciones son algo extensas, pero el material esta bien organizado. (Demo)",
        "date": "2026-06-10"
    },
    {
        "id": 757,
        "docente": 537,
        "course": 529,
        "period": "2026-10",
        "d": [
            4,
            3,
            4,
            3,
            5,
            5,
            5
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes",
            "proyectos",
            "exposiciones"
        ],
        "trabajo": "grupal",
        "teoria": 20,
        "carrera": "Ciencias de la Computacion",
        "ciclo": 4,
        "util": 4,
        "comment": "Explica cada tema con ejemplos antes de pasar al codigo. Las practicas si preparan para el examen. (Reseña demostrativa.)",
        "date": "2026-06-10"
    },
    {
        "id": 736,
        "docente": 534,
        "course": 523,
        "period": "2026-10",
        "d": [
            4,
            4,
            4,
            5,
            5,
            3,
            4
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes",
            "laboratorios"
        ],
        "trabajo": "grupal",
        "teoria": 20,
        "carrera": "Ciencias de la Computacion",
        "ciclo": 8,
        "util": 1,
        "comment": "Retroalimenta cada entrega con comentarios concretos. Se nota que revisa con detalle los trabajos. (Reseña demostrativa.)",
        "date": "2026-06-10"
    },
    {
        "id": 710,
        "docente": 535,
        "course": 521,
        "period": "2026-10",
        "d": [
            5,
            3,
            5,
            2,
            4,
            3,
            3
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes"
        ],
        "trabajo": "individual",
        "teoria": 50,
        "carrera": "Ing. de Software",
        "ciclo": 3,
        "util": 3,
        "comment": "Califica con criterios claros y publica las rubricas. Me hubiera gustado mas tiempo para resolver dudas. (Demo)",
        "date": "2026-06-10"
    },
    {
        "id": 697,
        "docente": 533,
        "course": 522,
        "period": "2026-10",
        "d": [
            4,
            3,
            5,
            2,
            4,
            3,
            2
        ],
        "respeta": 1,
        "fechas": 0,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes",
            "sorpresa"
        ],
        "trabajo": "mixto",
        "teoria": 50,
        "carrera": "Ing. de Sistemas de Informacion",
        "ciclo": 4,
        "util": 0,
        "comment": "Buena disposicion para explicar de nuevo cuando no se entiende. Los ejemplos estan conectados con casos reales. (Demo)",
        "date": "2026-06-10"
    },
    {
        "id": 677,
        "docente": 533,
        "course": 521,
        "period": "2026-10",
        "d": [
            4,
            4,
            4,
            2,
            4,
            4,
            3
        ],
        "respeta": 0,
        "fechas": 0,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes"
        ],
        "trabajo": "individual",
        "teoria": 60,
        "carrera": "Ing. de Sistemas de Informacion",
        "ciclo": 4,
        "util": 0,
        "comment": "Llega puntual y respeta el horario. Las presentaciones son algo extensas, pero el material esta bien organizado. (Demo)",
        "date": "2026-06-10"
    },
    {
        "id": 659,
        "docente": 538,
        "course": 526,
        "period": "2026-10",
        "d": [
            3,
            3,
            2,
            4,
            4,
            3,
            3
        ],
        "respeta": 0,
        "fechas": 1,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes",
            "laboratorios",
            "sorpresa"
        ],
        "trabajo": "individual",
        "teoria": 30,
        "carrera": "Ing. de Software",
        "ciclo": 8,
        "util": 1,
        "comment": "Llega puntual y respeta el horario. Las presentaciones son algo extensas, pero el material esta bien organizado. (Demo)",
        "date": "2026-06-10"
    },
    {
        "id": 642,
        "docente": 532,
        "course": 526,
        "period": "2026-10",
        "d": [
            4,
            4,
            4,
            4,
            3,
            4,
            5
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 1,
        "evals": [
            "controles",
            "examenes",
            "proyectos"
        ],
        "trabajo": "individual",
        "teoria": 50,
        "carrera": "Ciencias de la Computacion",
        "ciclo": 4,
        "util": 3,
        "comment": "A veces cambia las fechas de evaluacion con poca anticipacion, lo que complica si trabajas. El contenido es util. (Demo)",
        "date": "2026-06-10"
    },
    {
        "id": 627,
        "docente": 532,
        "course": 524,
        "period": "2026-10",
        "d": [
            5,
            4,
            4,
            3,
            3,
            3,
            4
        ],
        "respeta": 1,
        "fechas": 0,
        "vivo": 1,
        "evals": [
            "controles",
            "examenes",
            "proyectos"
        ],
        "trabajo": "individual",
        "teoria": 30,
        "carrera": "Ing. de Software",
        "ciclo": 5,
        "util": 4,
        "comment": "La clase es mas teorica de lo que esperaba. Para mi funciono complementar con los ejercicios del aula virtual. (Demo)",
        "date": "2026-06-10"
    },
    {
        "id": 614,
        "docente": 531,
        "course": 525,
        "period": "2026-10",
        "d": [
            5,
            4,
            2,
            4,
            4,
            5,
            5
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 1,
        "evals": [
            "controles",
            "examenes",
            "proyectos"
        ],
        "trabajo": "individual",
        "teoria": 40,
        "carrera": "Ing. Industrial",
        "ciclo": 3,
        "util": 1,
        "comment": "Da retroalimentacion rapida y las rubricas son consistentes. Hay bastante trabajo semanal, conviene organizarse desde el inicio. (Demo)",
        "date": "2026-06-10"
    },
    {
        "id": 593,
        "docente": 531,
        "course": 524,
        "period": "2026-10",
        "d": [
            5,
            4,
            3,
            4,
            5,
            4,
            4
        ],
        "respeta": 0,
        "fechas": 1,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes",
            "proyectos"
        ],
        "trabajo": "individual",
        "teoria": 30,
        "carrera": "Ciencias de la Computacion",
        "ciclo": 8,
        "util": 1,
        "comment": "El ritmo es tranquilo y deja espacio para preguntas. Ideal para ciclos iniciales que recien se adaptan. (Demo)",
        "date": "2026-06-10"
    },
    {
        "id": 601,
        "docente": 531,
        "course": 524,
        "period": "2026-10",
        "d": [
            4,
            4,
            3,
            4,
            4,
            3,
            4
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 1,
        "evals": [
            "controles",
            "examenes",
            "proyectos"
        ],
        "trabajo": "grupal",
        "teoria": 30,
        "carrera": "Ing. de Sistemas de Informacion",
        "ciclo": 7,
        "util": 5,
        "comment": "La carga de trabajo es alta: proyecto, controles y laboratorios. Si trabajas, planifica bien tus horas. (Reseña demostrativa.)",
        "date": "2026-06-07"
    },
    {
        "id": 739,
        "docente": 534,
        "course": 523,
        "period": "2026-10",
        "d": [
            4,
            4,
            4,
            4,
            3,
            3,
            4
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes",
            "laboratorios"
        ],
        "trabajo": "grupal",
        "teoria": 30,
        "carrera": "Ing. de Software",
        "ciclo": 2,
        "util": 4,
        "comment": "Explica cada tema con ejemplos antes de pasar al codigo. Las practicas si preparan para el examen. (Reseña demostrativa.)",
        "date": "2026-05-19"
    },
    {
        "id": 713,
        "docente": 535,
        "course": 521,
        "period": "2026-10",
        "d": [
            4,
            4,
            5,
            3,
            3,
            4,
            4
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes"
        ],
        "trabajo": "grupal",
        "teoria": 30,
        "carrera": "Ing. de Sistemas de Informacion",
        "ciclo": 7,
        "util": 5,
        "comment": "Llega puntual y respeta el horario. Las presentaciones son algo extensas, pero el material esta bien organizado. (Demo)",
        "date": "2026-05-19"
    },
    {
        "id": 680,
        "docente": 533,
        "course": 521,
        "period": "2026-10",
        "d": [
            4,
            3,
            4,
            2,
            4,
            4,
            3
        ],
        "respeta": 1,
        "fechas": 0,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes",
            "sorpresa"
        ],
        "trabajo": "individual",
        "teoria": 50,
        "carrera": "Ciencias de la Computacion",
        "ciclo": 6,
        "util": 2,
        "comment": "Pide entregas semanales cortas; al principio cuesta, pero al final llegas mejor preparado al examen. (Reseña demostrativa.)",
        "date": "2026-05-19"
    },
    {
        "id": 596,
        "docente": 531,
        "course": 524,
        "period": "2026-10",
        "d": [
            4,
            5,
            3,
            4,
            4,
            4,
            5
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 1,
        "evals": [
            "controles",
            "examenes",
            "proyectos"
        ],
        "trabajo": "individual",
        "teoria": 20,
        "carrera": "Ing. Industrial",
        "ciclo": 8,
        "util": 0,
        "comment": "Da retroalimentacion rapida y las rubricas son consistentes. Hay bastante trabajo semanal, conviene organizarse desde el inicio. (Demo)",
        "date": "2026-05-19"
    },
    {
        "id": 766,
        "docente": 536,
        "course": 528,
        "period": "2026-10",
        "d": [
            3,
            4,
            4,
            4,
            5,
            4,
            4
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 1,
        "evals": [
            "controles",
            "examenes",
            "proyectos",
            "laboratorios"
        ],
        "trabajo": "mixto",
        "teoria": 10,
        "carrera": "Ing. de Sistemas de Informacion",
        "ciclo": 6,
        "util": 4,
        "comment": "Las explicaciones son claras pero las evaluaciones son exigentes. Repasar los ejercicios propuestos ayuda mucho. (Demo)",
        "date": "2026-05-07"
    },
    {
        "id": 756,
        "docente": 537,
        "course": 529,
        "period": "2026-10",
        "d": [
            4,
            5,
            4,
            3,
            5,
            5,
            5
        ],
        "respeta": 1,
        "fechas": 0,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes",
            "proyectos",
            "exposiciones"
        ],
        "trabajo": "grupal",
        "teoria": 30,
        "carrera": "Ing. Industrial",
        "ciclo": 7,
        "util": 3,
        "comment": "Los laboratorios estan bien guiados y el docente acompaña a cada grupo. Hay que leer antes de cada sesion. (Demo)",
        "date": "2026-05-07"
    },
    {
        "id": 735,
        "docente": 534,
        "course": 523,
        "period": "2026-10",
        "d": [
            4,
            4,
            3,
            5,
            4,
            4,
            4
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes",
            "laboratorios"
        ],
        "trabajo": "mixto",
        "teoria": 30,
        "carrera": "Ing. Industrial",
        "ciclo": 4,
        "util": 5,
        "comment": "La clase es mas teorica de lo que esperaba. Para mi funciono complementar con los ejercicios del aula virtual. (Demo)",
        "date": "2026-05-07"
    },
    {
        "id": 720,
        "docente": 535,
        "course": 522,
        "period": "2026-10",
        "d": [
            4,
            3,
            4,
            2,
            4,
            5,
            3
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes"
        ],
        "trabajo": "individual",
        "teoria": 30,
        "carrera": "Ciencias de la Computacion",
        "ciclo": 2,
        "util": 3,
        "comment": "Los laboratorios estan bien guiados y el docente acompaña a cada grupo. Hay que leer antes de cada sesion. (Demo)",
        "date": "2026-05-07"
    },
    {
        "id": 709,
        "docente": 535,
        "course": 521,
        "period": "2026-10",
        "d": [
            4,
            4,
            5,
            3,
            3,
            5,
            5
        ],
        "respeta": 0,
        "fechas": 0,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes"
        ],
        "trabajo": "individual",
        "teoria": 30,
        "carrera": "Ing. de Software",
        "ciclo": 5,
        "util": 3,
        "comment": "La carga de trabajo es alta: proyecto, controles y laboratorios. Si trabajas, planifica bien tus horas. (Reseña demostrativa.)",
        "date": "2026-05-07"
    },
    {
        "id": 696,
        "docente": 533,
        "course": 522,
        "period": "2026-10",
        "d": [
            4,
            3,
            5,
            2,
            3,
            4,
            4
        ],
        "respeta": 1,
        "fechas": 0,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes",
            "sorpresa"
        ],
        "trabajo": "individual",
        "teoria": 40,
        "carrera": "Ing. de Sistemas de Informacion",
        "ciclo": 6,
        "util": 5,
        "comment": "A veces cambia las fechas de evaluacion con poca anticipacion, lo que complica si trabajas. El contenido es util. (Demo)",
        "date": "2026-05-07"
    },
    {
        "id": 676,
        "docente": 533,
        "course": 521,
        "period": "2026-10",
        "d": [
            4,
            4,
            5,
            3,
            2,
            4,
            2
        ],
        "respeta": 1,
        "fechas": 0,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes"
        ],
        "trabajo": "mixto",
        "teoria": 40,
        "carrera": "Ing. Industrial",
        "ciclo": 8,
        "util": 1,
        "comment": "Las explicaciones son claras pero las evaluaciones son exigentes. Repasar los ejercicios propuestos ayuda mucho. (Demo)",
        "date": "2026-05-07"
    },
    {
        "id": 658,
        "docente": 538,
        "course": 526,
        "period": "2026-10",
        "d": [
            3,
            4,
            2,
            3,
            3,
            3,
            2
        ],
        "respeta": 0,
        "fechas": 1,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes",
            "laboratorios",
            "sorpresa"
        ],
        "trabajo": "mixto",
        "teoria": 50,
        "carrera": "Ciencias de la Computacion",
        "ciclo": 4,
        "util": 6,
        "comment": "Las explicaciones son claras pero las evaluaciones son exigentes. Repasar los ejercicios propuestos ayuda mucho. (Demo)",
        "date": "2026-05-07"
    },
    {
        "id": 650,
        "docente": 536,
        "course": 524,
        "period": "2026-10",
        "d": [
            3,
            3,
            3,
            3,
            5,
            5,
            4
        ],
        "respeta": 1,
        "fechas": 0,
        "vivo": 1,
        "evals": [
            "controles",
            "examenes",
            "proyectos",
            "laboratorios"
        ],
        "trabajo": "individual",
        "teoria": 30,
        "carrera": "Ciencias de la Computacion",
        "ciclo": 6,
        "util": 4,
        "comment": "Da retroalimentacion rapida y las rubricas son consistentes. Hay bastante trabajo semanal, conviene organizarse desde el inicio. (Demo)",
        "date": "2026-05-07"
    },
    {
        "id": 641,
        "docente": 532,
        "course": 526,
        "period": "2026-10",
        "d": [
            5,
            5,
            4,
            3,
            3,
            5,
            4
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 1,
        "evals": [
            "controles",
            "examenes",
            "proyectos"
        ],
        "trabajo": "mixto",
        "teoria": 30,
        "carrera": "Ing. Industrial",
        "ciclo": 2,
        "util": 3,
        "comment": "Llega puntual y respeta el horario. Las presentaciones son algo extensas, pero el material esta bien organizado. (Demo)",
        "date": "2026-05-07"
    },
    {
        "id": 626,
        "docente": 532,
        "course": 524,
        "period": "2026-10",
        "d": [
            5,
            4,
            4,
            4,
            3,
            4,
            3
        ],
        "respeta": 0,
        "fechas": 1,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes",
            "proyectos"
        ],
        "trabajo": "mixto",
        "teoria": 30,
        "carrera": "Ing. de Sistemas de Informacion",
        "ciclo": 4,
        "util": 1,
        "comment": "Pide entregas semanales cortas; al principio cuesta, pero al final llegas mejor preparado al examen. (Reseña demostrativa.)",
        "date": "2026-05-07"
    },
    {
        "id": 613,
        "docente": 531,
        "course": 525,
        "period": "2026-10",
        "d": [
            4,
            5,
            4,
            3,
            4,
            3,
            4
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes",
            "proyectos"
        ],
        "trabajo": "individual",
        "teoria": 40,
        "carrera": "Ing. de Sistemas de Informacion",
        "ciclo": 2,
        "util": 4,
        "comment": "Explica cada tema con ejemplos antes de pasar al codigo. Las practicas si preparan para el examen. (Reseña demostrativa.)",
        "date": "2026-05-07"
    },
    {
        "id": 592,
        "docente": 531,
        "course": 524,
        "period": "2026-10",
        "d": [
            5,
            3,
            2,
            3,
            5,
            4,
            4
        ],
        "respeta": 1,
        "fechas": 0,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes",
            "proyectos"
        ],
        "trabajo": "mixto",
        "teoria": 30,
        "carrera": "Ing. de Software",
        "ciclo": 8,
        "util": 1,
        "comment": "Retroalimenta cada entrega con comentarios concretos. Se nota que revisa con detalle los trabajos. (Reseña demostrativa.)",
        "date": "2026-05-07"
    },
    {
        "id": 743,
        "docente": 534,
        "course": 523,
        "period": "2026-10",
        "d": [
            4,
            5,
            3,
            4,
            3,
            4,
            5
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes",
            "laboratorios"
        ],
        "trabajo": "mixto",
        "teoria": 20,
        "carrera": "Ing. de Software",
        "ciclo": 2,
        "util": 0,
        "comment": "Mucha teoria al inicio, pero luego los laboratorios ayudan a aterrizar todo. Responde dudas en el foro del curso. (Demo)",
        "date": "2026-05-04"
    },
    {
        "id": 600,
        "docente": 531,
        "course": 524,
        "period": "2026-10",
        "d": [
            5,
            4,
            3,
            3,
            5,
            4,
            5
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes",
            "proyectos"
        ],
        "trabajo": "mixto",
        "teoria": 30,
        "carrera": "Ing. de Software",
        "ciclo": 4,
        "util": 4,
        "comment": "Clases dinamicas con participacion constante. Los trabajos grupales tienen fechas claras desde la primera semana. (Demo)",
        "date": "2026-05-04"
    },
    {
        "id": 759,
        "docente": 537,
        "course": 529,
        "period": "2026-10",
        "d": [
            4,
            4,
            5,
            3,
            4,
            5,
            5
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes",
            "proyectos",
            "exposiciones"
        ],
        "trabajo": "grupal",
        "teoria": 20,
        "carrera": "Ciencias de la Computacion",
        "ciclo": 8,
        "util": 5,
        "comment": "Las clases son ordenadas y se entiende la logica de los ejercicios. A veces avanza rapido en la segunda mitad del ciclo. (Demo)",
        "date": "2026-04-16"
    },
    {
        "id": 738,
        "docente": 534,
        "course": 523,
        "period": "2026-10",
        "d": [
            4,
            4,
            4,
            5,
            5,
            3,
            5
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes",
            "laboratorios"
        ],
        "trabajo": "individual",
        "teoria": 40,
        "carrera": "Ing. Industrial",
        "ciclo": 8,
        "util": 4,
        "comment": "Los laboratorios estan bien guiados y el docente acompaña a cada grupo. Hay que leer antes de cada sesion. (Demo)",
        "date": "2026-04-16"
    },
    {
        "id": 712,
        "docente": 535,
        "course": 521,
        "period": "2026-10",
        "d": [
            4,
            4,
            5,
            3,
            3,
            3,
            3
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes"
        ],
        "trabajo": "individual",
        "teoria": 40,
        "carrera": "Ing. de Software",
        "ciclo": 8,
        "util": 2,
        "comment": "Las explicaciones son claras pero las evaluaciones son exigentes. Repasar los ejercicios propuestos ayuda mucho. (Demo)",
        "date": "2026-04-16"
    },
    {
        "id": 679,
        "docente": 533,
        "course": 521,
        "period": "2026-10",
        "d": [
            4,
            3,
            3,
            2,
            4,
            4,
            2
        ],
        "respeta": 1,
        "fechas": 0,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes",
            "sorpresa"
        ],
        "trabajo": "mixto",
        "teoria": 50,
        "carrera": "Ing. de Software",
        "ciclo": 6,
        "util": 6,
        "comment": "Buena disposicion para explicar de nuevo cuando no se entiende. Los ejemplos estan conectados con casos reales. (Demo)",
        "date": "2026-04-16"
    },
    {
        "id": 644,
        "docente": 532,
        "course": 526,
        "period": "2026-10",
        "d": [
            3,
            5,
            4,
            4,
            4,
            3,
            4
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 1,
        "evals": [
            "controles",
            "examenes",
            "proyectos"
        ],
        "trabajo": "individual",
        "teoria": 50,
        "carrera": "Ciencias de la Computacion",
        "ciclo": 4,
        "util": 0,
        "comment": "Pide entregas semanales cortas; al principio cuesta, pero al final llegas mejor preparado al examen. (Reseña demostrativa.)",
        "date": "2026-04-16"
    },
    {
        "id": 629,
        "docente": 532,
        "course": 524,
        "period": "2026-10",
        "d": [
            4,
            3,
            3,
            4,
            4,
            4,
            4
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes",
            "proyectos"
        ],
        "trabajo": "mixto",
        "teoria": 40,
        "carrera": "Ciencias de la Computacion",
        "ciclo": 7,
        "util": 6,
        "comment": "El ritmo es tranquilo y deja espacio para preguntas. Ideal para ciclos iniciales que recien se adaptan. (Demo)",
        "date": "2026-04-16"
    },
    {
        "id": 595,
        "docente": 531,
        "course": 524,
        "period": "2026-10",
        "d": [
            4,
            3,
            3,
            4,
            5,
            4,
            3
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 1,
        "evals": [
            "controles",
            "examenes",
            "proyectos"
        ],
        "trabajo": "individual",
        "teoria": 30,
        "carrera": "Ing. de Sistemas de Informacion",
        "ciclo": 4,
        "util": 1,
        "comment": "Explica cada tema con ejemplos antes de pasar al codigo. Las practicas si preparan para el examen. (Reseña demostrativa.)",
        "date": "2026-04-16"
    },
    {
        "id": 765,
        "docente": 536,
        "course": 528,
        "period": "2026-10",
        "d": [
            4,
            4,
            4,
            3,
            5,
            5,
            2
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 1,
        "evals": [
            "controles",
            "examenes",
            "proyectos",
            "laboratorios"
        ],
        "trabajo": "individual",
        "teoria": 10,
        "carrera": "Ing. Industrial",
        "ciclo": 7,
        "util": 2,
        "comment": "Muy practico: programamos en vivo casi todas las clases. Recomendable si aprendes haciendo. (Reseña demostrativa.)",
        "date": "2026-04-04"
    },
    {
        "id": 755,
        "docente": 537,
        "course": 529,
        "period": "2026-10",
        "d": [
            5,
            5,
            4,
            4,
            5,
            4,
            4
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes",
            "proyectos",
            "exposiciones"
        ],
        "trabajo": "mixto",
        "teoria": 20,
        "carrera": "Ing. Industrial",
        "ciclo": 5,
        "util": 0,
        "comment": "El ritmo es tranquilo y deja espacio para preguntas. Ideal para ciclos iniciales que recien se adaptan. (Demo)",
        "date": "2026-04-04"
    },
    {
        "id": 734,
        "docente": 534,
        "course": 523,
        "period": "2026-10",
        "d": [
            4,
            5,
            3,
            3,
            4,
            4,
            5
        ],
        "respeta": 1,
        "fechas": 0,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes",
            "laboratorios"
        ],
        "trabajo": "mixto",
        "teoria": 30,
        "carrera": "Ing. Industrial",
        "ciclo": 2,
        "util": 0,
        "comment": "Pide entregas semanales cortas; al principio cuesta, pero al final llegas mejor preparado al examen. (Reseña demostrativa.)",
        "date": "2026-04-04"
    },
    {
        "id": 719,
        "docente": 535,
        "course": 522,
        "period": "2026-10",
        "d": [
            3,
            4,
            4,
            3,
            4,
            4,
            3
        ],
        "respeta": 1,
        "fechas": 0,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes"
        ],
        "trabajo": "individual",
        "teoria": 40,
        "carrera": "Ing. de Software",
        "ciclo": 8,
        "util": 2,
        "comment": "El ritmo es tranquilo y deja espacio para preguntas. Ideal para ciclos iniciales que recien se adaptan. (Demo)",
        "date": "2026-04-04"
    },
    {
        "id": 708,
        "docente": 535,
        "course": 521,
        "period": "2026-10",
        "d": [
            3,
            4,
            5,
            3,
            3,
            4,
            4
        ],
        "respeta": 1,
        "fechas": 0,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes"
        ],
        "trabajo": "mixto",
        "teoria": 40,
        "carrera": "Ciencias de la Computacion",
        "ciclo": 6,
        "util": 5,
        "comment": "Clases dinamicas con participacion constante. Los trabajos grupales tienen fechas claras desde la primera semana. (Demo)",
        "date": "2026-04-04"
    },
    {
        "id": 695,
        "docente": 533,
        "course": 522,
        "period": "2026-10",
        "d": [
            4,
            3,
            4,
            2,
            3,
            3,
            2
        ],
        "respeta": 1,
        "fechas": 0,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes",
            "sorpresa"
        ],
        "trabajo": "individual",
        "teoria": 60,
        "carrera": "Ciencias de la Computacion",
        "ciclo": 3,
        "util": 1,
        "comment": "Llega puntual y respeta el horario. Las presentaciones son algo extensas, pero el material esta bien organizado. (Demo)",
        "date": "2026-04-04"
    },
    {
        "id": 675,
        "docente": 533,
        "course": 521,
        "period": "2026-10",
        "d": [
            4,
            3,
            4,
            3,
            3,
            4,
            4
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes",
            "sorpresa"
        ],
        "trabajo": "individual",
        "teoria": 50,
        "carrera": "Ing. de Sistemas de Informacion",
        "ciclo": 2,
        "util": 1,
        "comment": "Muy practico: programamos en vivo casi todas las clases. Recomendable si aprendes haciendo. (Reseña demostrativa.)",
        "date": "2026-04-04"
    },
    {
        "id": 657,
        "docente": 538,
        "course": 526,
        "period": "2026-10",
        "d": [
            4,
            3,
            2,
            4,
            3,
            3,
            3
        ],
        "respeta": 0,
        "fechas": 0,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes",
            "laboratorios",
            "sorpresa"
        ],
        "trabajo": "individual",
        "teoria": 50,
        "carrera": "Ing. de Software",
        "ciclo": 5,
        "util": 0,
        "comment": "Muy practico: programamos en vivo casi todas las clases. Recomendable si aprendes haciendo. (Reseña demostrativa.)",
        "date": "2026-04-04"
    },
    {
        "id": 649,
        "docente": 536,
        "course": 524,
        "period": "2026-10",
        "d": [
            3,
            5,
            4,
            4,
            4,
            4,
            3
        ],
        "respeta": 0,
        "fechas": 1,
        "vivo": 1,
        "evals": [
            "controles",
            "examenes",
            "proyectos",
            "laboratorios"
        ],
        "trabajo": "mixto",
        "teoria": 20,
        "carrera": "Ing. de Sistemas de Informacion",
        "ciclo": 2,
        "util": 5,
        "comment": "Explica cada tema con ejemplos antes de pasar al codigo. Las practicas si preparan para el examen. (Reseña demostrativa.)",
        "date": "2026-04-04"
    },
    {
        "id": 640,
        "docente": 532,
        "course": 526,
        "period": "2026-10",
        "d": [
            4,
            4,
            4,
            3,
            4,
            4,
            3
        ],
        "respeta": 1,
        "fechas": 0,
        "vivo": 1,
        "evals": [
            "controles",
            "examenes",
            "proyectos"
        ],
        "trabajo": "grupal",
        "teoria": 30,
        "carrera": "Ing. Industrial",
        "ciclo": 4,
        "util": 1,
        "comment": "Las explicaciones son claras pero las evaluaciones son exigentes. Repasar los ejercicios propuestos ayuda mucho. (Demo)",
        "date": "2026-04-04"
    },
    {
        "id": 625,
        "docente": 532,
        "course": 524,
        "period": "2026-10",
        "d": [
            4,
            4,
            4,
            3,
            3,
            4,
            3
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes",
            "proyectos"
        ],
        "trabajo": "individual",
        "teoria": 50,
        "carrera": "Ing. de Sistemas de Informacion",
        "ciclo": 6,
        "util": 2,
        "comment": "Buena disposicion para explicar de nuevo cuando no se entiende. Los ejemplos estan conectados con casos reales. (Demo)",
        "date": "2026-04-04"
    },
    {
        "id": 612,
        "docente": 531,
        "course": 525,
        "period": "2026-10",
        "d": [
            4,
            3,
            4,
            4,
            4,
            4,
            3
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes",
            "proyectos"
        ],
        "trabajo": "grupal",
        "teoria": 40,
        "carrera": "Ciencias de la Computacion",
        "ciclo": 4,
        "util": 5,
        "comment": "Los laboratorios estan bien guiados y el docente acompaña a cada grupo. Hay que leer antes de cada sesion. (Demo)",
        "date": "2026-04-04"
    },
    {
        "id": 591,
        "docente": 531,
        "course": 524,
        "period": "2026-10",
        "d": [
            4,
            4,
            3,
            3,
            4,
            4,
            5
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes",
            "proyectos"
        ],
        "trabajo": "individual",
        "teoria": 20,
        "carrera": "Ing. Industrial",
        "ciclo": 2,
        "util": 6,
        "comment": "La clase es mas teorica de lo que esperaba. Para mi funciono complementar con los ejercicios del aula virtual. (Demo)",
        "date": "2026-04-04"
    },
    {
        "id": 742,
        "docente": 534,
        "course": 523,
        "period": "2026-10",
        "d": [
            4,
            5,
            3,
            4,
            3,
            3,
            4
        ],
        "respeta": 1,
        "fechas": 0,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes",
            "laboratorios"
        ],
        "trabajo": "mixto",
        "teoria": 20,
        "carrera": "Ing. Industrial",
        "ciclo": 6,
        "util": 6,
        "comment": "Es flexible con los plazos si avisas con tiempo. Los controles son parecidos a lo que se practica en clase. (Reseña demostrativa.)",
        "date": "2026-04-01"
    },
    {
        "id": 683,
        "docente": 533,
        "course": 521,
        "period": "2026-10",
        "d": [
            3,
            3,
            4,
            3,
            2,
            4,
            4
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes",
            "sorpresa"
        ],
        "trabajo": "grupal",
        "teoria": 40,
        "carrera": "Ing. Industrial",
        "ciclo": 6,
        "util": 2,
        "comment": "El ritmo es tranquilo y deja espacio para preguntas. Ideal para ciclos iniciales que recien se adaptan. (Demo)",
        "date": "2026-04-01"
    },
    {
        "id": 599,
        "docente": 531,
        "course": 524,
        "period": "2026-10",
        "d": [
            5,
            4,
            3,
            4,
            4,
            3,
            5
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes",
            "proyectos"
        ],
        "trabajo": "grupal",
        "teoria": 30,
        "carrera": "Ing. de Software",
        "ciclo": 6,
        "util": 4,
        "comment": "Mucha teoria al inicio, pero luego los laboratorios ayudan a aterrizar todo. Responde dudas en el foro del curso. (Demo)",
        "date": "2026-04-01"
    },
    {
        "id": 741,
        "docente": 534,
        "course": 523,
        "period": "2026-10",
        "d": [
            4,
            4,
            3,
            5,
            4,
            3,
            5
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes",
            "laboratorios"
        ],
        "trabajo": "individual",
        "teoria": 40,
        "carrera": "Ing. de Sistemas de Informacion",
        "ciclo": 7,
        "util": 0,
        "comment": "Las clases son ordenadas y se entiende la logica de los ejercicios. A veces avanza rapido en la segunda mitad del ciclo. (Demo)",
        "date": "2026-03-25"
    },
    {
        "id": 682,
        "docente": 533,
        "course": 521,
        "period": "2026-10",
        "d": [
            4,
            3,
            5,
            2,
            3,
            3,
            4
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes",
            "sorpresa"
        ],
        "trabajo": "individual",
        "teoria": 50,
        "carrera": "Ing. de Software",
        "ciclo": 7,
        "util": 6,
        "comment": "Retroalimenta cada entrega con comentarios concretos. Se nota que revisa con detalle los trabajos. (Reseña demostrativa.)",
        "date": "2026-03-25"
    },
    {
        "id": 598,
        "docente": 531,
        "course": 524,
        "period": "2026-10",
        "d": [
            4,
            4,
            3,
            3,
            4,
            4,
            4
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes",
            "proyectos"
        ],
        "trabajo": "grupal",
        "teoria": 40,
        "carrera": "Ing. de Software",
        "ciclo": 5,
        "util": 6,
        "comment": "Es flexible con los plazos si avisas con tiempo. Los controles son parecidos a lo que se practica en clase. (Reseña demostrativa.)",
        "date": "2026-03-25"
    },
    {
        "id": 758,
        "docente": 537,
        "course": 529,
        "period": "2026-10",
        "d": [
            5,
            4,
            4,
            4,
            4,
            4,
            4
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes",
            "proyectos",
            "exposiciones"
        ],
        "trabajo": "grupal",
        "teoria": 20,
        "carrera": "Ciencias de la Computacion",
        "ciclo": 2,
        "util": 3,
        "comment": "Da retroalimentacion rapida y las rubricas son consistentes. Hay bastante trabajo semanal, conviene organizarse desde el inicio. (Demo)",
        "date": "2026-03-13"
    },
    {
        "id": 737,
        "docente": 534,
        "course": 523,
        "period": "2026-10",
        "d": [
            4,
            4,
            4,
            4,
            3,
            3,
            4
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes",
            "laboratorios"
        ],
        "trabajo": "mixto",
        "teoria": 30,
        "carrera": "Ciencias de la Computacion",
        "ciclo": 8,
        "util": 3,
        "comment": "El ritmo es tranquilo y deja espacio para preguntas. Ideal para ciclos iniciales que recien se adaptan. (Demo)",
        "date": "2026-03-13"
    },
    {
        "id": 711,
        "docente": 535,
        "course": 521,
        "period": "2026-10",
        "d": [
            4,
            5,
            4,
            2,
            3,
            3,
            3
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes"
        ],
        "trabajo": "individual",
        "teoria": 30,
        "carrera": "Ing. de Sistemas de Informacion",
        "ciclo": 5,
        "util": 4,
        "comment": "Muy practico: programamos en vivo casi todas las clases. Recomendable si aprendes haciendo. (Reseña demostrativa.)",
        "date": "2026-03-13"
    },
    {
        "id": 678,
        "docente": 533,
        "course": 521,
        "period": "2026-10",
        "d": [
            4,
            3,
            5,
            2,
            3,
            3,
            3
        ],
        "respeta": 1,
        "fechas": 0,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes",
            "sorpresa"
        ],
        "trabajo": "individual",
        "teoria": 40,
        "carrera": "Ing. Industrial",
        "ciclo": 7,
        "util": 0,
        "comment": "A veces cambia las fechas de evaluacion con poca anticipacion, lo que complica si trabajas. El contenido es util. (Demo)",
        "date": "2026-03-13"
    },
    {
        "id": 643,
        "docente": 532,
        "course": 526,
        "period": "2026-10",
        "d": [
            4,
            3,
            3,
            4,
            5,
            4,
            3
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 1,
        "evals": [
            "controles",
            "examenes",
            "proyectos"
        ],
        "trabajo": "individual",
        "teoria": 50,
        "carrera": "Ing. de Sistemas de Informacion",
        "ciclo": 3,
        "util": 6,
        "comment": "Buena disposicion para explicar de nuevo cuando no se entiende. Los ejemplos estan conectados con casos reales. (Demo)",
        "date": "2026-03-13"
    },
    {
        "id": 628,
        "docente": 532,
        "course": 524,
        "period": "2026-10",
        "d": [
            5,
            4,
            3,
            4,
            4,
            4,
            3
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 1,
        "evals": [
            "controles",
            "examenes",
            "proyectos"
        ],
        "trabajo": "grupal",
        "teoria": 30,
        "carrera": "Ing. de Software",
        "ciclo": 7,
        "util": 0,
        "comment": "Retroalimenta cada entrega con comentarios concretos. Se nota que revisa con detalle los trabajos. (Reseña demostrativa.)",
        "date": "2026-03-13"
    },
    {
        "id": 615,
        "docente": 531,
        "course": 525,
        "period": "2026-10",
        "d": [
            5,
            4,
            4,
            4,
            5,
            4,
            4
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 1,
        "evals": [
            "controles",
            "examenes",
            "proyectos"
        ],
        "trabajo": "individual",
        "teoria": 30,
        "carrera": "Ing. de Software",
        "ciclo": 5,
        "util": 2,
        "comment": "Las clases son ordenadas y se entiende la logica de los ejercicios. A veces avanza rapido en la segunda mitad del ciclo. (Demo)",
        "date": "2026-03-13"
    },
    {
        "id": 594,
        "docente": 531,
        "course": 524,
        "period": "2026-10",
        "d": [
            5,
            3,
            2,
            4,
            4,
            4,
            5
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 1,
        "evals": [
            "controles",
            "examenes",
            "proyectos"
        ],
        "trabajo": "grupal",
        "teoria": 30,
        "carrera": "Ing. Industrial",
        "ciclo": 3,
        "util": 3,
        "comment": "Los laboratorios estan bien guiados y el docente acompaña a cada grupo. Hay que leer antes de cada sesion. (Demo)",
        "date": "2026-03-13"
    },
    {
        "id": 764,
        "docente": 536,
        "course": 528,
        "period": "2026-10",
        "d": [
            3,
            4,
            3,
            3,
            4,
            5,
            4
        ],
        "respeta": 0,
        "fechas": 0,
        "vivo": 1,
        "evals": [
            "controles",
            "examenes",
            "proyectos",
            "laboratorios"
        ],
        "trabajo": "grupal",
        "teoria": 10,
        "carrera": "Ing. de Software",
        "ciclo": 4,
        "util": 3,
        "comment": "Califica con criterios claros y publica las rubricas. Me hubiera gustado mas tiempo para resolver dudas. (Demo)",
        "date": "2026-03-01"
    },
    {
        "id": 754,
        "docente": 537,
        "course": 529,
        "period": "2026-10",
        "d": [
            4,
            5,
            4,
            3,
            4,
            5,
            5
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes",
            "proyectos",
            "exposiciones"
        ],
        "trabajo": "grupal",
        "teoria": 10,
        "carrera": "Ing. Industrial",
        "ciclo": 4,
        "util": 5,
        "comment": "Retroalimenta cada entrega con comentarios concretos. Se nota que revisa con detalle los trabajos. (Reseña demostrativa.)",
        "date": "2026-03-01"
    },
    {
        "id": 733,
        "docente": 534,
        "course": 523,
        "period": "2026-10",
        "d": [
            5,
            5,
            3,
            4,
            5,
            4,
            5
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes",
            "laboratorios"
        ],
        "trabajo": "individual",
        "teoria": 40,
        "carrera": "Ing. de Sistemas de Informacion",
        "ciclo": 8,
        "util": 1,
        "comment": "Buena disposicion para explicar de nuevo cuando no se entiende. Los ejemplos estan conectados con casos reales. (Demo)",
        "date": "2026-03-01"
    },
    {
        "id": 718,
        "docente": 535,
        "course": 522,
        "period": "2026-10",
        "d": [
            4,
            5,
            5,
            3,
            4,
            4,
            3
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes"
        ],
        "trabajo": "grupal",
        "teoria": 40,
        "carrera": "Ing. de Sistemas de Informacion",
        "ciclo": 4,
        "util": 0,
        "comment": "Retroalimenta cada entrega con comentarios concretos. Se nota que revisa con detalle los trabajos. (Reseña demostrativa.)",
        "date": "2026-03-01"
    },
    {
        "id": 707,
        "docente": 535,
        "course": 521,
        "period": "2026-10",
        "d": [
            3,
            5,
            5,
            2,
            3,
            4,
            4
        ],
        "respeta": 1,
        "fechas": 0,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes"
        ],
        "trabajo": "individual",
        "teoria": 30,
        "carrera": "Ciencias de la Computacion",
        "ciclo": 7,
        "util": 5,
        "comment": "Mucha teoria al inicio, pero luego los laboratorios ayudan a aterrizar todo. Responde dudas en el foro del curso. (Demo)",
        "date": "2026-03-01"
    },
    {
        "id": 694,
        "docente": 533,
        "course": 522,
        "period": "2026-10",
        "d": [
            4,
            3,
            4,
            2,
            3,
            4,
            3
        ],
        "respeta": 1,
        "fechas": 0,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes"
        ],
        "trabajo": "grupal",
        "teoria": 50,
        "carrera": "Ciencias de la Computacion",
        "ciclo": 4,
        "util": 2,
        "comment": "Las explicaciones son claras pero las evaluaciones son exigentes. Repasar los ejercicios propuestos ayuda mucho. (Demo)",
        "date": "2026-03-01"
    },
    {
        "id": 674,
        "docente": 533,
        "course": 521,
        "period": "2026-10",
        "d": [
            4,
            3,
            4,
            3,
            3,
            4,
            2
        ],
        "respeta": 1,
        "fechas": 0,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes",
            "sorpresa"
        ],
        "trabajo": "grupal",
        "teoria": 40,
        "carrera": "Ciencias de la Computacion",
        "ciclo": 5,
        "util": 2,
        "comment": "Califica con criterios claros y publica las rubricas. Me hubiera gustado mas tiempo para resolver dudas. (Demo)",
        "date": "2026-03-01"
    },
    {
        "id": 656,
        "docente": 538,
        "course": 526,
        "period": "2026-10",
        "d": [
            2,
            3,
            3,
            5,
            3,
            3,
            3
        ],
        "respeta": 0,
        "fechas": 1,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes",
            "laboratorios"
        ],
        "trabajo": "mixto",
        "teoria": 50,
        "carrera": "Ing. Industrial",
        "ciclo": 2,
        "util": 1,
        "comment": "Califica con criterios claros y publica las rubricas. Me hubiera gustado mas tiempo para resolver dudas. (Demo)",
        "date": "2026-03-01"
    },
    {
        "id": 648,
        "docente": 536,
        "course": 524,
        "period": "2026-10",
        "d": [
            3,
            5,
            3,
            4,
            5,
            4,
            3
        ],
        "respeta": 1,
        "fechas": 0,
        "vivo": 1,
        "evals": [
            "controles",
            "examenes",
            "proyectos",
            "laboratorios"
        ],
        "trabajo": "individual",
        "teoria": 30,
        "carrera": "Ing. Industrial",
        "ciclo": 6,
        "util": 3,
        "comment": "Los laboratorios estan bien guiados y el docente acompaña a cada grupo. Hay que leer antes de cada sesion. (Demo)",
        "date": "2026-03-01"
    },
    {
        "id": 639,
        "docente": 532,
        "course": 526,
        "period": "2026-10",
        "d": [
            3,
            5,
            4,
            4,
            5,
            4,
            3
        ],
        "respeta": 0,
        "fechas": 1,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes",
            "proyectos"
        ],
        "trabajo": "individual",
        "teoria": 30,
        "carrera": "Ing. Industrial",
        "ciclo": 2,
        "util": 5,
        "comment": "Muy practico: programamos en vivo casi todas las clases. Recomendable si aprendes haciendo. (Reseña demostrativa.)",
        "date": "2026-03-01"
    },
    {
        "id": 624,
        "docente": 532,
        "course": 524,
        "period": "2026-10",
        "d": [
            4,
            4,
            4,
            4,
            4,
            5,
            4
        ],
        "respeta": 0,
        "fechas": 1,
        "vivo": 1,
        "evals": [
            "controles",
            "examenes",
            "proyectos"
        ],
        "trabajo": "grupal",
        "teoria": 30,
        "carrera": "Ing. Industrial",
        "ciclo": 8,
        "util": 6,
        "comment": "A veces cambia las fechas de evaluacion con poca anticipacion, lo que complica si trabajas. El contenido es util. (Demo)",
        "date": "2026-03-01"
    },
    {
        "id": 611,
        "docente": 531,
        "course": 525,
        "period": "2026-10",
        "d": [
            4,
            5,
            4,
            3,
            5,
            4,
            5
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 1,
        "evals": [
            "controles",
            "examenes",
            "proyectos"
        ],
        "trabajo": "grupal",
        "teoria": 30,
        "carrera": "Ciencias de la Computacion",
        "ciclo": 3,
        "util": 2,
        "comment": "El ritmo es tranquilo y deja espacio para preguntas. Ideal para ciclos iniciales que recien se adaptan. (Demo)",
        "date": "2026-03-01"
    },
    {
        "id": 590,
        "docente": 531,
        "course": 524,
        "period": "2026-10",
        "d": [
            4,
            5,
            3,
            3,
            4,
            4,
            5
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 1,
        "evals": [
            "controles",
            "examenes",
            "proyectos"
        ],
        "trabajo": "mixto",
        "teoria": 20,
        "carrera": "Ing. de Sistemas de Informacion",
        "ciclo": 4,
        "util": 1,
        "comment": "Pide entregas semanales cortas; al principio cuesta, pero al final llegas mejor preparado al examen. (Reseña demostrativa.)",
        "date": "2026-03-01"
    },
    {
        "id": 687,
        "docente": 533,
        "course": 521,
        "period": "2023-20",
        "d": [
            4,
            4,
            4,
            2,
            3,
            3,
            3
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes",
            "sorpresa"
        ],
        "trabajo": "individual",
        "teoria": 60,
        "carrera": "Ing. de Sistemas de Informacion",
        "ciclo": 6,
        "util": 6,
        "comment": "Las clases son ordenadas y se entiende la logica de los ejercicios. A veces avanza rapido en la segunda mitad del ciclo. (Demo)",
        "date": "2023-11-10"
    },
    {
        "id": 746,
        "docente": 534,
        "course": 523,
        "period": "2023-20",
        "d": [
            4,
            5,
            3,
            5,
            4,
            3,
            4
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes",
            "laboratorios"
        ],
        "trabajo": "mixto",
        "teoria": 40,
        "carrera": "Ing. Industrial",
        "ciclo": 8,
        "util": 4,
        "comment": "Califica con criterios claros y publica las rubricas. Me hubiera gustado mas tiempo para resolver dudas. (Demo)",
        "date": "2023-10-07"
    },
    {
        "id": 686,
        "docente": 533,
        "course": 521,
        "period": "2023-20",
        "d": [
            4,
            4,
            5,
            4,
            3,
            4,
            4
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes",
            "sorpresa"
        ],
        "trabajo": "individual",
        "teoria": 50,
        "carrera": "Ing. de Software",
        "ciclo": 4,
        "util": 2,
        "comment": "Da retroalimentacion rapida y las rubricas son consistentes. Hay bastante trabajo semanal, conviene organizarse desde el inicio. (Demo)",
        "date": "2023-10-07"
    },
    {
        "id": 604,
        "docente": 531,
        "course": 524,
        "period": "2023-20",
        "d": [
            5,
            4,
            3,
            4,
            4,
            4,
            4
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 1,
        "evals": [
            "controles",
            "examenes",
            "proyectos"
        ],
        "trabajo": "grupal",
        "teoria": 40,
        "carrera": "Ing. Industrial",
        "ciclo": 7,
        "util": 4,
        "comment": "Las explicaciones son claras pero las evaluaciones son exigentes. Repasar los ejercicios propuestos ayuda mucho. (Demo)",
        "date": "2023-10-07"
    },
    {
        "id": 745,
        "docente": 534,
        "course": 523,
        "period": "2023-20",
        "d": [
            5,
            4,
            2,
            3,
            4,
            4,
            4
        ],
        "respeta": 0,
        "fechas": 1,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes",
            "laboratorios"
        ],
        "trabajo": "individual",
        "teoria": 30,
        "carrera": "Ing. de Sistemas de Informacion",
        "ciclo": 8,
        "util": 4,
        "comment": "La carga de trabajo es alta: proyecto, controles y laboratorios. Si trabajas, planifica bien tus horas. (Reseña demostrativa.)",
        "date": "2023-09-04"
    },
    {
        "id": 685,
        "docente": 533,
        "course": 521,
        "period": "2023-20",
        "d": [
            3,
            4,
            4,
            3,
            4,
            3,
            3
        ],
        "respeta": 1,
        "fechas": 0,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes",
            "sorpresa"
        ],
        "trabajo": "individual",
        "teoria": 40,
        "carrera": "Ciencias de la Computacion",
        "ciclo": 4,
        "util": 2,
        "comment": "Explica cada tema con ejemplos antes de pasar al codigo. Las practicas si preparan para el examen. (Reseña demostrativa.)",
        "date": "2023-09-04"
    },
    {
        "id": 661,
        "docente": 538,
        "course": 526,
        "period": "2023-20",
        "d": [
            3,
            3,
            4,
            4,
            3,
            4,
            2
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes",
            "laboratorios",
            "sorpresa"
        ],
        "trabajo": "mixto",
        "teoria": 40,
        "carrera": "Ciencias de la Computacion",
        "ciclo": 3,
        "util": 2,
        "comment": "Buena disposicion para explicar de nuevo cuando no se entiende. Los ejemplos estan conectados con casos reales. (Demo)",
        "date": "2023-09-04"
    },
    {
        "id": 631,
        "docente": 532,
        "course": 524,
        "period": "2023-20",
        "d": [
            4,
            3,
            3,
            3,
            4,
            5,
            3
        ],
        "respeta": 0,
        "fechas": 1,
        "vivo": 1,
        "evals": [
            "controles",
            "examenes",
            "proyectos"
        ],
        "trabajo": "mixto",
        "teoria": 40,
        "carrera": "Ing. de Sistemas de Informacion",
        "ciclo": 2,
        "util": 5,
        "comment": "Explica cada tema con ejemplos antes de pasar al codigo. Las practicas si preparan para el examen. (Reseña demostrativa.)",
        "date": "2023-09-04"
    },
    {
        "id": 603,
        "docente": 531,
        "course": 524,
        "period": "2023-20",
        "d": [
            5,
            4,
            3,
            4,
            5,
            3,
            3
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 1,
        "evals": [
            "controles",
            "examenes",
            "proyectos"
        ],
        "trabajo": "mixto",
        "teoria": 20,
        "carrera": "Ing. Industrial",
        "ciclo": 6,
        "util": 6,
        "comment": "Muy practico: programamos en vivo casi todas las clases. Recomendable si aprendes haciendo. (Reseña demostrativa.)",
        "date": "2023-09-04"
    },
    {
        "id": 744,
        "docente": 534,
        "course": 523,
        "period": "2023-20",
        "d": [
            4,
            4,
            3,
            5,
            4,
            3,
            5
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes",
            "laboratorios"
        ],
        "trabajo": "mixto",
        "teoria": 40,
        "carrera": "Ing. de Software",
        "ciclo": 2,
        "util": 3,
        "comment": "Clases dinamicas con participacion constante. Los trabajos grupales tienen fechas claras desde la primera semana. (Demo)",
        "date": "2023-08-01"
    },
    {
        "id": 684,
        "docente": 533,
        "course": 521,
        "period": "2023-20",
        "d": [
            3,
            3,
            3,
            3,
            4,
            4,
            4
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes",
            "sorpresa"
        ],
        "trabajo": "individual",
        "teoria": 40,
        "carrera": "Ing. Industrial",
        "ciclo": 2,
        "util": 4,
        "comment": "Los laboratorios estan bien guiados y el docente acompaña a cada grupo. Hay que leer antes de cada sesion. (Demo)",
        "date": "2023-08-01"
    },
    {
        "id": 660,
        "docente": 538,
        "course": 526,
        "period": "2023-20",
        "d": [
            2,
            3,
            3,
            4,
            3,
            2,
            4
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes",
            "laboratorios",
            "sorpresa"
        ],
        "trabajo": "individual",
        "teoria": 50,
        "carrera": "Ing. Industrial",
        "ciclo": 4,
        "util": 0,
        "comment": "A veces cambia las fechas de evaluacion con poca anticipacion, lo que complica si trabajas. El contenido es util. (Demo)",
        "date": "2023-08-01"
    },
    {
        "id": 630,
        "docente": 532,
        "course": 524,
        "period": "2023-20",
        "d": [
            4,
            5,
            4,
            4,
            4,
            4,
            3
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 1,
        "evals": [
            "controles",
            "examenes",
            "proyectos"
        ],
        "trabajo": "mixto",
        "teoria": 40,
        "carrera": "Ing. Industrial",
        "ciclo": 8,
        "util": 6,
        "comment": "Los laboratorios estan bien guiados y el docente acompaña a cada grupo. Hay que leer antes de cada sesion. (Demo)",
        "date": "2023-08-01"
    },
    {
        "id": 602,
        "docente": 531,
        "course": 524,
        "period": "2023-20",
        "d": [
            5,
            3,
            4,
            4,
            4,
            4,
            4
        ],
        "respeta": 1,
        "fechas": 0,
        "vivo": 0,
        "evals": [
            "controles",
            "examenes",
            "proyectos"
        ],
        "trabajo": "mixto",
        "teoria": 40,
        "carrera": "Ing. de Software",
        "ciclo": 3,
        "util": 1,
        "comment": "Califica con criterios claros y publica las rubricas. Me hubiera gustado mas tiempo para resolver dudas. (Demo)",
        "date": "2023-08-01"
    },
    {
        "id": 768,
        "docente": 577,
        "course": 578,
        "period": "2026-20",
        "d": [
            4,
            5,
            4,
            2,
            4,
            5,
            4
        ],
        "respeta": 0,
        "fechas": 0,
        "vivo": 0,
        "evals": [
            "controles",
            "laboratorios"
        ],
        "trabajo": "individual",
        "teoria": 30,
        "carrera": "Ing. de Sistemas de Informacion",
        "ciclo": 5,
        "util": 0,
        "comment": "Ejemplo ficticio de reseña (no es una valoración real): Explicaciones claras y ejemplos prácticos.",
        "date": "2026-11-10",
        "simulada": true
    },
    {
        "id": 769,
        "docente": 577,
        "course": 578,
        "period": "2026-20",
        "d": [
            5,
            4,
            5,
            3,
            5,
            4,
            5
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 1,
        "evals": [
            "proyectos",
            "examenes"
        ],
        "trabajo": "grupal",
        "teoria": 40,
        "carrera": "Ing. de Sistemas de Informacion",
        "ciclo": 6,
        "util": 0,
        "comment": "Ejemplo ficticio de reseña (no es una valoración real): Criterios de evaluación claros y organizados.",
        "date": "2026-11-11",
        "simulada": true
    },
    {
        "id": 770,
        "docente": 577,
        "course": 578,
        "period": "2026-20",
        "d": [
            4,
            5,
            4,
            4,
            4,
            5,
            4
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 1,
        "evals": [
            "proyectos",
            "examenes"
        ],
        "trabajo": "mixto",
        "teoria": 50,
        "carrera": "Ing. de Sistemas de Informacion",
        "ciclo": 7,
        "util": 0,
        "comment": "Ejemplo ficticio de reseña (no es una valoración real): Actividades prácticas útiles para reforzar conceptos.",
        "date": "2026-11-12",
        "simulada": true
    },
    {
        "id": 771,
        "docente": 577,
        "course": 578,
        "period": "2026-20",
        "d": [
            5,
            4,
            5,
            2,
            5,
            4,
            5
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 1,
        "evals": [
            "controles",
            "laboratorios"
        ],
        "trabajo": "individual",
        "teoria": 30,
        "carrera": "Ing. de Sistemas de Informacion",
        "ciclo": 5,
        "util": 0,
        "comment": "Ejemplo ficticio de reseña (no es una valoración real): Buena organización de los temas y materiales.",
        "date": "2026-11-13",
        "simulada": true
    },
    {
        "id": 772,
        "docente": 577,
        "course": 578,
        "period": "2026-20",
        "d": [
            4,
            5,
            4,
            3,
            4,
            5,
            4
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 0,
        "evals": [
            "proyectos",
            "examenes"
        ],
        "trabajo": "grupal",
        "teoria": 40,
        "carrera": "Ing. de Sistemas de Informacion",
        "ciclo": 6,
        "util": 0,
        "comment": "Ejemplo ficticio de reseña (no es una valoración real): Retroalimentación clara sobre los ejercicios.",
        "date": "2026-11-14",
        "simulada": true
    },
    {
        "id": 773,
        "docente": 577,
        "course": 578,
        "period": "2026-20",
        "d": [
            5,
            4,
            5,
            4,
            5,
            4,
            5
        ],
        "respeta": 1,
        "fechas": 0,
        "vivo": 1,
        "evals": [
            "proyectos",
            "examenes"
        ],
        "trabajo": "mixto",
        "teoria": 50,
        "carrera": "Ing. de Sistemas de Informacion",
        "ciclo": 7,
        "util": 0,
        "comment": "Ejemplo ficticio de reseña (no es una valoración real): Clase dinámica con actividades variadas.",
        "date": "2026-11-15",
        "simulada": true
    },
    {
        "id": 774,
        "docente": 577,
        "course": 578,
        "period": "2026-20",
        "d": [
            4,
            5,
            4,
            2,
            4,
            5,
            4
        ],
        "respeta": 0,
        "fechas": 1,
        "vivo": 1,
        "evals": [
            "controles",
            "laboratorios"
        ],
        "trabajo": "individual",
        "teoria": 30,
        "carrera": "Ing. de Sistemas de Informacion",
        "ciclo": 5,
        "util": 0,
        "comment": "Ejemplo ficticio de reseña (no es una valoración real): Buen equilibrio entre teoría y práctica.",
        "date": "2026-11-16",
        "simulada": true
    },
    {
        "id": 775,
        "docente": 577,
        "course": 578,
        "period": "2026-20",
        "d": [
            5,
            4,
            5,
            3,
            5,
            4,
            5
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 1,
        "evals": [
            "proyectos",
            "examenes"
        ],
        "trabajo": "grupal",
        "teoria": 40,
        "carrera": "Ing. de Sistemas de Informacion",
        "ciclo": 6,
        "util": 0,
        "comment": "Ejemplo ficticio de reseña (no es una valoración real): Instrucciones comprensibles para los trabajos.",
        "date": "2026-11-17",
        "simulada": true
    },
    {
        "id": 776,
        "docente": 577,
        "course": 578,
        "period": "2026-20",
        "d": [
            4,
            5,
            4,
            4,
            4,
            5,
            4
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 0,
        "evals": [
            "proyectos",
            "examenes"
        ],
        "trabajo": "mixto",
        "teoria": 50,
        "carrera": "Ing. de Sistemas de Informacion",
        "ciclo": 7,
        "util": 0,
        "comment": "Ejemplo ficticio de reseña (no es una valoración real): Ejemplos que ayudan a comprender temas complejos.",
        "date": "2026-11-18",
        "simulada": true
    },
    {
        "id": 777,
        "docente": 577,
        "course": 578,
        "period": "2026-20",
        "d": [
            2,
            3,
            3,
            4,
            3,
            2,
            2
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 1,
        "evals": [
            "controles",
            "laboratorios"
        ],
        "trabajo": "individual",
        "teoria": 30,
        "carrera": "Ing. de Sistemas de Informacion",
        "ciclo": 5,
        "util": 0,
        "comment": "Ejemplo ficticio de reseña (no es una valoración real): Sería útil dedicar más tiempo a resolver dudas.",
        "date": "2026-11-19",
        "simulada": true
    },
    {
        "id": 778,
        "docente": 577,
        "course": 578,
        "period": "2026-20",
        "d": [
            3,
            2,
            2,
            5,
            3,
            3,
            2
        ],
        "respeta": 1,
        "fechas": 0,
        "vivo": 1,
        "evals": [
            "proyectos",
            "examenes"
        ],
        "trabajo": "grupal",
        "teoria": 40,
        "carrera": "Ing. de Sistemas de Informacion",
        "ciclo": 6,
        "util": 0,
        "comment": "Ejemplo ficticio de reseña (no es una valoración real): Se podría distribuir mejor la carga de actividades.",
        "date": "2026-11-20",
        "simulada": true
    },
    {
        "id": 779,
        "docente": 577,
        "course": 578,
        "period": "2026-20",
        "d": [
            2,
            2,
            3,
            4,
            2,
            3,
            3
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 1,
        "evals": [
            "proyectos",
            "examenes"
        ],
        "trabajo": "mixto",
        "teoria": 50,
        "carrera": "Ing. de Sistemas de Informacion",
        "ciclo": 7,
        "util": 0,
        "comment": "Ejemplo ficticio de reseña (no es una valoración real): Sería conveniente explicar los criterios de evaluación con mayor detalle.",
        "date": "2026-11-21",
        "simulada": true
    },
    {
        "id": 780,
        "docente": 580,
        "course": 528,
        "period": "2026-20",
        "d": [
            4,
            5,
            4,
            2,
            4,
            5,
            4
        ],
        "respeta": 0,
        "fechas": 0,
        "vivo": 0,
        "evals": [
            "controles",
            "laboratorios"
        ],
        "trabajo": "individual",
        "teoria": 30,
        "carrera": "Ing. de Sistemas de Informacion",
        "ciclo": 5,
        "util": 0,
        "comment": "Ejemplo ficticio de reseña (no es una valoración real): Explicaciones claras y ejemplos prácticos.",
        "date": "2026-11-10",
        "simulada": true
    },
    {
        "id": 781,
        "docente": 580,
        "course": 528,
        "period": "2026-20",
        "d": [
            5,
            4,
            5,
            3,
            5,
            4,
            5
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 1,
        "evals": [
            "proyectos",
            "examenes"
        ],
        "trabajo": "grupal",
        "teoria": 40,
        "carrera": "Ing. de Sistemas de Informacion",
        "ciclo": 6,
        "util": 0,
        "comment": "Ejemplo ficticio de reseña (no es una valoración real): Criterios de evaluación claros y organizados.",
        "date": "2026-11-11",
        "simulada": true
    },
    {
        "id": 782,
        "docente": 580,
        "course": 528,
        "period": "2026-20",
        "d": [
            4,
            5,
            4,
            4,
            4,
            5,
            4
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 1,
        "evals": [
            "proyectos",
            "examenes"
        ],
        "trabajo": "mixto",
        "teoria": 50,
        "carrera": "Ing. de Sistemas de Informacion",
        "ciclo": 7,
        "util": 0,
        "comment": "Ejemplo ficticio de reseña (no es una valoración real): Actividades prácticas útiles para reforzar conceptos.",
        "date": "2026-11-12",
        "simulada": true
    },
    {
        "id": 783,
        "docente": 580,
        "course": 528,
        "period": "2026-20",
        "d": [
            5,
            4,
            5,
            2,
            5,
            4,
            5
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 1,
        "evals": [
            "controles",
            "laboratorios"
        ],
        "trabajo": "individual",
        "teoria": 30,
        "carrera": "Ing. de Sistemas de Informacion",
        "ciclo": 5,
        "util": 0,
        "comment": "Ejemplo ficticio de reseña (no es una valoración real): Buena organización de los temas y materiales.",
        "date": "2026-11-13",
        "simulada": true
    },
    {
        "id": 784,
        "docente": 580,
        "course": 528,
        "period": "2026-20",
        "d": [
            4,
            5,
            4,
            3,
            4,
            5,
            4
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 0,
        "evals": [
            "proyectos",
            "examenes"
        ],
        "trabajo": "grupal",
        "teoria": 40,
        "carrera": "Ing. de Sistemas de Informacion",
        "ciclo": 6,
        "util": 0,
        "comment": "Ejemplo ficticio de reseña (no es una valoración real): Retroalimentación clara sobre los ejercicios.",
        "date": "2026-11-14",
        "simulada": true
    },
    {
        "id": 785,
        "docente": 580,
        "course": 528,
        "period": "2026-20",
        "d": [
            5,
            4,
            5,
            4,
            5,
            4,
            5
        ],
        "respeta": 1,
        "fechas": 0,
        "vivo": 1,
        "evals": [
            "proyectos",
            "examenes"
        ],
        "trabajo": "mixto",
        "teoria": 50,
        "carrera": "Ing. de Sistemas de Informacion",
        "ciclo": 7,
        "util": 0,
        "comment": "Ejemplo ficticio de reseña (no es una valoración real): Clase dinámica con actividades variadas.",
        "date": "2026-11-15",
        "simulada": true
    },
    {
        "id": 786,
        "docente": 580,
        "course": 528,
        "period": "2026-20",
        "d": [
            4,
            5,
            4,
            2,
            4,
            5,
            4
        ],
        "respeta": 0,
        "fechas": 1,
        "vivo": 1,
        "evals": [
            "controles",
            "laboratorios"
        ],
        "trabajo": "individual",
        "teoria": 30,
        "carrera": "Ing. de Sistemas de Informacion",
        "ciclo": 5,
        "util": 0,
        "comment": "Ejemplo ficticio de reseña (no es una valoración real): Buen equilibrio entre teoría y práctica.",
        "date": "2026-11-16",
        "simulada": true
    },
    {
        "id": 787,
        "docente": 580,
        "course": 528,
        "period": "2026-20",
        "d": [
            5,
            4,
            5,
            3,
            5,
            4,
            5
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 1,
        "evals": [
            "proyectos",
            "examenes"
        ],
        "trabajo": "grupal",
        "teoria": 40,
        "carrera": "Ing. de Sistemas de Informacion",
        "ciclo": 6,
        "util": 0,
        "comment": "Ejemplo ficticio de reseña (no es una valoración real): Instrucciones comprensibles para los trabajos.",
        "date": "2026-11-17",
        "simulada": true
    },
    {
        "id": 788,
        "docente": 580,
        "course": 528,
        "period": "2026-20",
        "d": [
            4,
            5,
            4,
            4,
            4,
            5,
            4
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 0,
        "evals": [
            "proyectos",
            "examenes"
        ],
        "trabajo": "mixto",
        "teoria": 50,
        "carrera": "Ing. de Sistemas de Informacion",
        "ciclo": 7,
        "util": 0,
        "comment": "Ejemplo ficticio de reseña (no es una valoración real): Ejemplos que ayudan a comprender temas complejos.",
        "date": "2026-11-18",
        "simulada": true
    },
    {
        "id": 789,
        "docente": 580,
        "course": 528,
        "period": "2026-20",
        "d": [
            2,
            3,
            3,
            4,
            3,
            2,
            2
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 1,
        "evals": [
            "controles",
            "laboratorios"
        ],
        "trabajo": "individual",
        "teoria": 30,
        "carrera": "Ing. de Sistemas de Informacion",
        "ciclo": 5,
        "util": 0,
        "comment": "Ejemplo ficticio de reseña (no es una valoración real): Sería útil dedicar más tiempo a resolver dudas.",
        "date": "2026-11-19",
        "simulada": true
    },
    {
        "id": 790,
        "docente": 580,
        "course": 528,
        "period": "2026-20",
        "d": [
            3,
            2,
            2,
            5,
            3,
            3,
            2
        ],
        "respeta": 1,
        "fechas": 0,
        "vivo": 1,
        "evals": [
            "proyectos",
            "examenes"
        ],
        "trabajo": "grupal",
        "teoria": 40,
        "carrera": "Ing. de Sistemas de Informacion",
        "ciclo": 6,
        "util": 0,
        "comment": "Ejemplo ficticio de reseña (no es una valoración real): Se podría distribuir mejor la carga de actividades.",
        "date": "2026-11-20",
        "simulada": true
    },
    {
        "id": 791,
        "docente": 580,
        "course": 528,
        "period": "2026-20",
        "d": [
            2,
            2,
            3,
            4,
            2,
            3,
            3
        ],
        "respeta": 1,
        "fechas": 1,
        "vivo": 1,
        "evals": [
            "proyectos",
            "examenes"
        ],
        "trabajo": "mixto",
        "teoria": 50,
        "carrera": "Ing. de Sistemas de Informacion",
        "ciclo": 7,
        "util": 0,
        "comment": "Ejemplo ficticio de reseña (no es una valoración real): Sería conveniente explicar los criterios de evaluación con mayor detalle.",
        "date": "2026-11-21",
        "simulada": true
    }
];

// ============================================================
// DATOS DIMENSIONES
// ============================================================
// ===== DATOS-DIMENSIONES =====
// ESTUDIO: Definiciones de las siete dimensiones: key identifica el atributo; label es el nombre visible; low y high explican los extremos de la escala.
window.DatosAcademicosJzing.dimensions = [
    {
        "key": "claridad",
        "label": "Claridad al explicar",
        "short": "Claridad",
        "description": "Que tan comprensibles resultan las explicaciones, ejemplos y la secuencia de los temas.",
        "low": "Poco claro",
        "high": "Muy claro"
    },
    {
        "key": "justicia",
        "label": "Justicia al calificar",
        "short": "Justicia",
        "description": "Si las evaluaciones corresponden a lo enseñado y los criterios de calificacion son claros y consistentes.",
        "low": "Poco consistente",
        "high": "Muy consistente"
    },
    {
        "key": "flexibilidad",
        "label": "Flexibilidad",
        "short": "Flexibilidad",
        "description": "Disposicion para atender situaciones particulares: plazos, consultas y adaptacion del ritmo.",
        "low": "Poco flexible",
        "high": "Muy flexible"
    },
    {
        "key": "carga",
        "label": "Carga de trabajo",
        "short": "Carga",
        "description": "Cantidad de trabajo fuera de clase. Un valor alto indica MAS carga; no es mejor ni peor, depende de tu disponibilidad.",
        "low": "Carga ligera",
        "high": "Carga alta"
    },
    {
        "key": "practica",
        "label": "Enfoque practico",
        "short": "Practica",
        "description": "Cuanto se aplican los contenidos con ejercicios, casos, laboratorios o programacion en clase.",
        "low": "Mas teorico",
        "high": "Muy practico"
    },
    {
        "key": "dinamismo",
        "label": "Dinamismo",
        "short": "Dinamismo",
        "description": "Variedad de actividades y participacion durante la clase.",
        "low": "Poco dinamico",
        "high": "Muy dinamico"
    },
    {
        "key": "retroalimentacion",
        "label": "Retroalimentacion",
        "short": "Retroalim.",
        "description": "Frecuencia y utilidad de los comentarios sobre trabajos y evaluaciones.",
        "low": "Escasa",
        "high": "Frecuente y util"
    }
];

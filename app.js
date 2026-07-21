const baseDatos = {
    "derecho": {
        nombre: "Grado en Derecho",
        incidencias: "Fechas de Incidencias: Conv I (19 de enero) | Conv II (31 de mayo) | Conv III (2 de julio)",
        cursos: {
            "Primer Curso": {
                "Primer Cuatrimestre": [
                    { nombre: "Historia del Derecho", c1: "14 de diciembre", c2: "10 de mayo", c3: "14 de junio" },
                    { nombre: "Introducción sistema jco. UE", c1: "17 de diciembre", c2: "12 de mayo", c3: "16 de junio" },
                    { nombre: "Derecho Constitucional I", c1: "21 de diciembre", c2: "14 de mayo", c3: "18 de junio" },
                    { nombre: "Derecho Romano", c1: "8 de enero", c2: "18 de mayo", c3: "22 de junio" },
                    { nombre: "Derecho Civil I", c1: "12 de enero", c2: "24 de mayo", c3: "25 de junio" },
                    { nombre: "Teoría del Derecho", c1: "15 de enero", c2: "27 de mayo", c3: "29 de junio" }
                ],
                "Segundo Cuatrimestre": [
                    { nombre: "Sistema judicial español", c1: "15 de diciembre", c2: "11 de mayo", c3: "15 de junio" },
                    { nombre: "Derecho Civil II", c1: "18 de diciembre", c2: "13 de mayo", c3: "17 de junio" },
                    { nombre: "Economía para Juristas", c1: "22 de diciembre", c2: "17 de mayo", c3: "21 de junio" },
                    { nombre: "Derecho Constitucional II", c1: "11 de enero", c2: "20 de mayo", c3: "23 de junio" },
                    { nombre: "Lengua extranjera", c1: "14 de enero", c2: "25 de mayo", c3: "28 de junio" },
                    { nombre: "Derecho Penal I", c1: "18 de enero", c2: "28 de mayo", c3: "30 de junio" }
                ]
            },
            "Segundo Curso": {
                "Primer Cuatrimestre": [
                    { nombre: "Derecho Constitucional III", c1: "15 de diciembre", c2: "11 de mayo", c3: "15 de junio" },
                    { nombre: "Derecho Civil III", c1: "18 de diciembre", c2: "13 de mayo", c3: "18 de junio" },
                    { nombre: "Derecho Administrativo I", c1: "22 de diciembre", c2: "18 de mayo", c3: "22 de junio" },
                    { nombre: "Derecho Internacional Público", c1: "11 de enero", c2: "21 de mayo", c3: "25 de junio" },
                    { nombre: "Derecho Penal II", c1: "13 de enero", c2: "25 de mayo", c3: "29 de junio" }
                ],
                "Segundo Cuatrimestre": [
                    { nombre: "Derecho Mercantil I", c1: "16 de diciembre", c2: "12 de mayo", c3: "16 de junio" },
                    { nombre: "Derecho de la Unión Europea", c1: "21 de diciembre", c2: "17 de mayo", c3: "21 de junio" },
                    { nombre: "Derecho Penal III", c1: "8 de enero", c2: "19 de mayo", c3: "23 de junio" },
                    { nombre: "Derecho Administrativo II", c1: "12 de enero", c2: "24 de mayo", c3: "28 de junio" },
                    { nombre: "Derecho Civil IV", c1: "15 de enero", c2: "27 de mayo", c3: "30 de junio" }
                ]
            },
            "Tercer Curso": {
                "Primer Cuatrimestre": [
                    { nombre: "Derecho del Trabajo I", c1: "15 de diciembre", c2: "11 de mayo", c3: "15 de junio" },
                    { nombre: "Derecho Civil V", c1: "17 de diciembre", c2: "14 de mayo", c3: "17 de junio" },
                    { nombre: "Derecho Mercantil II", c1: "8 de enero", c2: "20 de mayo", c3: "23 de junio" },
                    { nombre: "Derecho Financiero I", c1: "12 de enero", c2: "24 de mayo", c3: "25 de junio" },
                    { nombre: "Derecho Procesal I", c1: "15 de enero", c2: "27 de mayo", c3: "30 de junio" }
                ],
                "Segundo Cuatrimestre": [
                    { nombre: "Derecho Administrativo III", c1: "14 de diciembre", c2: "10 de mayo", c3: "14 de junio" },
                    { nombre: "Derecho del Trabajo II", c1: "16 de diciembre", c2: "12 de mayo", c3: "16 de junio" },
                    { nombre: "Derecho Procesal II", c1: "18 de diciembre", c2: "17 de mayo", c3: "18 de junio" },
                    { nombre: "Derecho de la Seguridad Social", c1: "11 de enero", c2: "21 de mayo", c3: "24 de junio" },
                    { nombre: "Derecho Financiero II", c1: "13 de enero", c2: "25 de mayo", c3: "28 de junio" },
                    { nombre: "Derecho Mercantil III", c1: "14 de enero", c2: "26 de mayo", c3: "29 de junio" }
                ]
            },
            "Cuarto Curso y Optativas": {
                "Primer Cuatrimestre": [
                    { nombre: "Derecho Procesal III", c1: "14 de diciembre", c2: "10 de mayo", c3: "14 de junio" },
                    { nombre: "Derecho Administrativo IV", c1: "21 de diciembre", c2: "17 de mayo", c3: "21 de junio" },
                    { nombre: "Derecho Internacional Privado", c1: "11 de enero", c2: "19 de mayo", c3: "23 de junio" },
                    { nombre: "Derecho Financiero III", c1: "14 de enero", c2: "25 de mayo", c3: "25 de junio" },
                    { nombre: "Derecho Civil VI", c1: "17 de enero", c2: "13 de mayo", c3: "17 de junio" },
                    { nombre: "Filosofía del Derecho", c1: "18 de enero", c2: "27 de mayo", c3: "28 de junio" }
                ],
                "Segundo Cuatrimestre": [
                    { nombre: "Fiscalidad Empresarial", c1: "14 de diciembre", c2: "3 de marzo", c3: "15 de junio" },
                    { nombre: "La Unión Europea como actor principal RRII", c1: "14 de diciembre", c2: "12 de mayo", c3: "15 de junio" },
                    { nombre: "Derecho de la Responsabilidad Civil", c1: "15 de diciembre", c2: "5 de marzo", c3: "18 de junio" },
                    { nombre: "Derecho de las relaciones Estado y Confesiones Religiosas", c1: "18 de diciembre", c2: "14 de mayo", c3: "22 de junio" },
                    { nombre: "Derecho Marítimo", c1: "18 de diciembre", c2: "18 de mayo", c3: "22 de junio" },
                    { nombre: "Economía del Gasto Público y del Derecho", c1: "18 de diciembre", c2: "18 de mayo", c3: "24 de junio" },
                    { nombre: "Derecho Procesal Laboral", c1: "22 de diciembre", c2: "9 de marzo", c3: "24 de junio" },
                    { nombre: "Oratoria y Casuismo jurídico", c1: "8 de enero", c2: "10 de marzo", c3: "29 de junio" },
                    { nombre: "Derecho Penal Económico", c1: "12 de enero", c2: "24 de mayo", c3: "29 de junio" },
                    { nombre: "Historia de la Represión Jurídica en España", c1: "12 de enero", c2: "11 de marzo", c3: "30 de junio" },
                    { nombre: "Derecho Inmobiliario y registral", c1: "15 de enero", c2: "12 de marzo", c3: "30 de junio" },
                    { nombre: "Derecho Urbanístico y Ordenación del Territorio", c1: "15 de enero", c2: "28 de mayo", c3: "30 de junio" },
                    { nombre: "European Union as main actor of international relations", c1: "14 de diciembre", c2: "12 de mayo", c3: "15 de junio" },
                    { nombre: "Comparative study of judicial systems", c1: "14 de diciembre", c2: "14 de mayo", c3: "18 de junio" },
                    { nombre: "International human rights", c1: "18 de diciembre", c2: "3 de marzo", c3: "22 de junio" },
                    { nombre: "Digital law", c1: "18 de diciembre", c2: "5 de marzo", c3: "22 de junio" },
                    { nombre: "International business law", c1: "15 de enero", c2: "9 de marzo", c3: "30 de junio" },
                    { nombre: "European environmental law", c1: "15 de enero", c2: "11 de marzo", c3: "30 de junio" }
                ],
                "No clasificada en un cuatrimestre": [
                    { nombre: "Economic criminal law", c1: "12 de enero", c2: "24 de mayo", c3: "29 de junio" },
                    { nombre: "Trabajo Fin de Grado", c1: "20 de enero", c2: "2 de junio", c3: "5 de julio" }
                ]
            }
        }
    },
    "politicas": {
        nombre: "Grado en Ciencias Políticas y GAP",
        incidencias: "Fechas de Incidencias: Conv I (19 ENERO) | Conv II (29 JUNIO) | Conv III (2 JULIO)",
        cursos: {
            "Primer Curso": {
                "Primer Cuatrimestre": [
                    { nombre: "Política Comparada", c1: "14 dic", c2: "12 mayo", c3: "14 junio" },
                    { nombre: "Fundamentos de Ciencia Política", c1: "17 dic", c2: "14 mayo", c3: "18 junio" },
                    { nombre: "Fundamentos de Derecho Constitucional", c1: "22 enero", c2: "19 mayo", c3: "21 junio" },
                    { nombre: "Sociología General", c1: "11 enero", c2: "24 mayo", c3: "22 junio" },
                    { nombre: "Gobierno y Administración Pública", c1: "15 enero", c2: "28 mayo", c3: "24 junio" }
                ],
                "Segundo Cuatrimestre": [
                    { nombre: "Teoría y Fundamentos de Economía", c1: "16 dic", c2: "10 mayo", c3: "16 junio" },
                    { nombre: "Métodos y Diseños de Investigación en CC. Política", c1: "18 dic", c2: "13 mayo", c3: "23 junio" },
                    { nombre: "Gobierno y Política de España", c1: "8 enero", c2: "17 mayo", c3: "25 junio" },
                    { nombre: "Partidos Políticos", c1: "12 enero", c2: "21 mayo", c3: "28 junio" },
                    { nombre: "Fundamentos Investigación Aplicada CC. Política", c1: "18 enero", c2: "27 mayo", c3: "29 junio" }
                ]
            },
            "Segundo Curso": {
                "Primer Cuatrimestre": [
                    { nombre: "Historia de los Movimientos Políticos y Sociales", c1: "15 dic", c2: "12 mayo", c3: "14 junio" },
                    { nombre: "Teoría Política I", c1: "22 dic", c2: "17 mayo", c3: "15 junio" },
                    { nombre: "Poderes y Organización Territorial del Estado", c1: "11 enero", c2: "20 mayo", c3: "22 junio" },
                    { nombre: "Comportamiento Político y Análisis Electoral", c1: "14 enero", c2: "24 mayo", c3: "24 junio" },
                    { nombre: "Instituciones Básicas de Derecho Administrativo", c1: "16 enero", c2: "26 mayo", c3: "30 junio" }
                ],
                "Segundo Cuatrimestre": [
                    { nombre: "Estructura y Desigualdad Social", c1: "14 dic", c2: "11 mayo", c3: "16 junio" },
                    { nombre: "Técnicas de Investigación en Ciencia Política", c1: "21 dic", c2: "14 mayo", c3: "17 junio" },
                    { nombre: "Hacienda Pública y Economía del Sector Público", c1: "-", c2: "18 mayo", c3: "21 junio" },
                    { nombre: "Derecho Internacional Público", c1: "13 enero", c2: "19 mayo", c3: "23 junio" },
                    { nombre: "Economía Política", c1: "15 enero", c2: "25 mayo", c3: "29 junio" },
                    { nombre: "Teoría Política II (Sin Docencia)", c1: "18 enero", c2: "28 mayo", c3: "1 julio" }
                ]
            },
            "Tercer Curso": {
                "Primer Cuatrimestre": [
                    { nombre: "Diseño, Implementación y Evaluación PP.PP.", c1: "15 dic", c2: "11 mayo", c3: "15 junio" },
                    { nombre: "Gobierno Comparado e Ingeniería Institucional", c1: "18 dic", c2: "19 mayo", c3: "18 junio" },
                    { nombre: "Hacienda Pública y Economía del Sector Público", c1: "22 dic", c2: "21 mayo", c3: "22 junio" },
                    { nombre: "Medios Personales de las AAPP", c1: "11 enero", c2: "25 mayo", c3: "29 junio" },
                    { nombre: "Fundamentos de Derecho Financiero y Tributario", c1: "14 enero", c2: "27 mayo", c3: "30 junio" }
                ],
                "Segundo Cuatrimestre": [
                    { nombre: "Programas y Políticas Públicas Sectoriales", c1: "16 dic", c2: "10 mayo", c3: "17 junio" },
                    { nombre: "Gobierno Local, Política Autonómica y Relaciones", c1: "21 dic", c2: "13 mayo", c3: "21 junio" },
                    { nombre: "Instrumentos Jurídicos para la Gestión de las AAPP", c1: "12 enero", c2: "18 mayo", c3: "28 junio" },
                    { nombre: "Análisis de la Información Económico-Financiera AAPP", c1: "18 enero", c2: "24 mayo", c3: "1 julio" }
                ]
            },
            "Cuarto Curso": {
                "Primer Cuatrimestre": [
                    { nombre: "Diseño de Proyectos de Investigación al TFG", c1: "14 dic", c2: "10 mayo", c3: "15 junio" },
                    { nombre: "Comunicación Política", c1: "15 dic", c2: "13 mayo", c3: "17 junio" },
                    { nombre: "Relaciones Internacionales", c1: "22 dic", c2: "18 mayo", c3: "18 junio" },
                    { nombre: "Política Mundial", c1: "8 enero", c2: "21 mayo", c3: "24 junio" },
                    { nombre: "Sistema Económico Internacional", c1: "18 enero", c2: "26 mayo", c3: "30 julio" },
                    { nombre: "Estrategias de Negociación Política", c1: "18 dic", c2: "20 mayo", c3: "23 junio" },
                    { nombre: "Cultura Política y Opinión Pública", c1: "13 enero", c2: "25 mayo", c3: "25 junio" },
                    { nombre: "Acción Colectiva y Teoría de Juegos", c1: "15 enero", c2: "27 mayo", c3: "26 junio" }
                ],
                "Segundo Cuatrimestre": [
                    { nombre: "Instituciones y Derecho de la Unión Europea", c1: "17 dic", c2: "11 mayo", c3: "14 junio" },
                    { nombre: "Gobierno Comparado Democracias I: Europa", c1: "16 dic", c2: "17 mayo", c3: "16 junio" },
                    { nombre: "Modelos Aplicados al Análisis Político y Electoral", c1: "21 dic", c2: "19 mayo", c3: "24 junio" },
                    { nombre: "Diseño de Encuestas", c1: "16 enero", c2: "26 mayo", c3: "1 julio" },
                    { nombre: "Gobierno Comparado Democracias II: América Latina", c1: "14 enero", c2: "28 mayo", c3: "28 junio" }
                ]
            }
        }
    },
    "criminologia": {
        nombre: "Grado en Criminología",
        incidencias: "Fechas de Incidencias: Conv I (19 ENERO) | Conv II (31 MAYO) | Conv III (2 JULIO)",
        cursos: {
            "Primer Curso": {
                "No clasificada en un cuatrimestre": [
                    { nombre: "Introducción al Derecho", c1: "14 diciembre", c2: "10 mayo", c3: "14 junio" },
                    { nombre: "Introducción a la Psicología II", c1: "15 diciembre", c2: "12 mayo", c3: "15 junio" },
                    { nombre: "Métodos de investigación en ciencias sociales", c1: "18 diciembre", c2: "14 mayo", c3: "18 junio" },
                    { nombre: "Antropología social", c1: "21 diciembre", c2: "17 mayo", c3: "21 junio" },
                    { nombre: "Introducción a la Criminología I", c1: "22 diciembre", c2: "18 mayo", c3: "22 junio" },
                    { nombre: "Introducción a la Criminología II", c1: "8 enero", c2: "20 mayo", c3: "23 junio" },
                    { nombre: "Introducción a la Sociología", c1: "11 enero", c2: "21 mayo", c3: "24 junio" },
                    { nombre: "Estadística", c1: "13 enero", c2: "24 mayo", c3: "25 junio" },
                    { nombre: "Introducción a la Psicología I", c1: "14 enero", c2: "25 mayo", c3: "28 junio" },
                    { nombre: "Medicina Legal y Forense I", c1: "18 enero", c2: "27 mayo", c3: "29 junio" }
                ]
            },
            "Segundo Curso": {
                "No clasificada en un cuatrimestre": [
                    { nombre: "Políticas de seguridad públicas y privadas", c1: "14 diciembre", c2: "10 mayo", c3: "14 junio" },
                    { nombre: "Medicina Legal y Forense II", c1: "15 diciembre", c2: "11 mayo", c3: "15 junio" },
                    { nombre: "Servicios Sociales para la inclusión social", c1: "17 diciembre", c2: "13 mayo", c3: "16 junio" },
                    { nombre: "Agresión, violencia y comportamiento antisocial", c1: "18 diciembre", c2: "14 mayo", c3: "17 junio" },
                    { nombre: "Protección de la persona en el ámbito del derecho civil", c1: "21 diciembre", c2: "17 mayo", c3: "18 junio" },
                    { nombre: "Contextos educativos y comportamiento delictivo", c1: "22 diciembre", c2: "18 mayo", c3: "21 junio" },
                    { nombre: "Formas específicas de criminalidad", c1: "8 enero", c2: "20 mayo", c3: "22 junio" },
                    { nombre: "Psiquiatría forense", c1: "11 enero", c2: "21 mayo", c3: "23 junio" },
                    { nombre: "Derechos fundamentales", c1: "13 enero", c2: "24 mayo", c3: "24 junio" },
                    { nombre: "Derecho Penal I", c1: "15 enero", c2: "26 mayo", c3: "25 junio" },
                    { nombre: "Sociología de la desviación", c1: "18 enero", c2: "27 mayo", c3: "28 junio" }
                ]
            },
            "Tercer Curso": {
                "No clasificada en un cuatrimestre": [
                    { nombre: "Victimología I", c1: "14 diciembre", c2: "10 mayo", c3: "14 junio" },
                    { nombre: "Victimología II", c1: "15 diciembre", c2: "11 mayo", c3: "15 junio" },
                    { nombre: "Psicología del testimonio", c1: "17 diciembre", c2: "12 mayo", c3: "16 junio" },
                    { nombre: "Psicología Criminal II", c1: "18 diciembre", c2: "14 mayo", c3: "17 junio" },
                    { nombre: "Psicología Criminal I", c1: "21 diciembre", c2: "17 mayo", c3: "18 junio" },
                    { nombre: "Sistema Judicial español", c1: "8 enero", c2: "19 mayo", c3: "22 junio" },
                    { nombre: "Investigación criminalística I", c1: "11 enero", c2: "20 mayo", c3: "23 junio" },
                    { nombre: "Investigación criminalística II", c1: "12 enero", c2: "21 mayo", c3: "24 junio" },
                    { nombre: "Derecho Penal II", c1: "13 enero", c2: "24 mayo", c3: "25 junio" },
                    { nombre: "Introducción al Derecho Penitenciario", c1: "14 enero", c2: "25 mayo", c3: "28 junio" },
                    { nombre: "Derecho Administrativo", c1: "15 enero", c2: "26 mayo", c3: "29 junio" },
                    { nombre: "Psicopatología Forense", c1: "18 enero", c2: "27 mayo", c3: "30 junio" }
                ]
            },
            "Cuarto Curso": {
                "No clasificada en un cuatrimestre": [
                    { nombre: "Mediación y Criminología", c1: "14 diciembre", c2: "10 mayo", c3: "14 junio" },
                    { nombre: "Delincuencia de menores", c1: "14 diciembre", c2: "10 mayo", c3: "14 junio" },
                    { nombre: "Cibercriminalidad", c1: "15 diciembre", c2: "11 mayo", c3: "15 junio" },
                    { nombre: "Biología Forense", c1: "15 diciembre", c2: "11 mayo", c3: "15 junio" },
                    { nombre: "Derecho Procesal Penal", c1: "16 diciembre", c2: "13 mayo", c3: "16 junio" },
                    { nombre: "Peritación Criminalística", c1: "17 diciembre", c2: "14 mayo", c3: "17 junio" },
                    { nombre: "Régimen Jurídico de la Seguridad Ciudadana", c1: "18 diciembre", c2: "17 mayo", c3: "18 junio" },
                    { nombre: "Criminalística Forense", c1: "18 diciembre", c2: "17 mayo", c3: "18 junio" },
                    { nombre: "Criminalidad empresarial", c1: "21 diciembre", c2: "18 mayo", c3: "21 junio" },
                    { nombre: "Intervención Comunitaria", c1: "21 diciembre", c2: "18 mayo", c3: "21 junio" },
                    { nombre: "Perfiles psicológicos", c1: "22 diciembre", c2: "19 mayo", c3: "22 junio" },
                    { nombre: "Agresividad escolar", c1: "22 diciembre", c2: "19 mayo", c3: "22 junio" },
                    { nombre: "Investigación criminalística III", c1: "8 enero", c2: "20 mayo", c3: "23 junio" },
                    { nombre: "Programas de Tratamiento", c1: "11 enero", c2: "21 mayo", c3: "24 junio" },
                    { nombre: "Evaluación y Tratamiento", c1: "12 enero", c2: "24 mayo", c3: "25 junio" },
                    { nombre: "Libertad Religiosa y sus límites", c1: "12 enero", c2: "24 mayo", c3: "25 junio" },
                    { nombre: "Discurso Persuasivo", c1: "13 enero", c2: "25 mayo", c3: "29 junio" },
                    { nombre: "Antropología criminal", c1: "13 enero", c2: "25 mayo", c3: "29 junio" }
                ]
            }
        }
    },
    "doble": {
        nombre: "Doble Titulación Criminología y Seguridad",
        incidencias: "Fechas de Incidencias: Conv I (19 ENERO) | Conv II (31 MAYO) | Conv III (2 JULIO)",
        cursos: {
            "Primer Curso (Doble Titulación)": {
                "No clasificada en un cuatrimestre": [
                    { nombre: "Introducción a la seguridad", c1: "16 diciembre", c2: "11 mayo", c3: "30 junio" },
                    { nombre: "Régimen de la seguridad privada", c1: "16 diciembre", c2: "11 mayo", c3: "30 junio" },
                    { nombre: "Estructura de la seguridad del Estado", c1: "15 enero", c2: "26 mayo", c3: "01 julio" }
                ]
            },
            "Segundo Curso (Doble Titulación)": {
                "No clasificada en un cuatrimestre": [
                    { nombre: "Protección civil y emergencias", c1: "12 enero", c2: "12 mayo", c3: "29 junio" },
                    { nombre: "Gestión y Dirección de Seguridad", c1: "16 diciembre", c2: "25 mayo", c3: "30 junio" }
                ]
            },
            "Tercer Curso (Doble Titulación)": {
                "No clasificada en un cuatrimestre": [
                    { nombre: "Prevención de riesgos laborales", c1: "22 diciembre", c2: "13 mayo", c3: "21 junio" },
                    { nombre: "Seguridad física, electrónica y control de accesos", c1: "16 diciembre", c2: "18 mayo", c3: "1 julio" }
                ]
            },
            "Cuarto Curso (Doble Titulación)": {
                "No clasificada en un cuatrimestre": [
                    { nombre: "Violencia Política", c1: "14 enero", c2: "12 mayo", c3: "28 junio" },
                    { nombre: "Instituciones Europeas / Protección datos", c1: "15 enero", c2: "26 mayo", c3: "30 junio" },
                    { nombre: "Investigación / Prevención de incendios", c1: "18 enero", c2: "27 mayo", c3: "1 julio" },
                    { nombre: "Derecho Civil II", c1: "17 diciembre", c2: "14 mayo", c3: "17 junio" },
                    { nombre: "Derecho Procesal I", c1: "18 diciembre", c2: "17 mayo", c3: "18 junio" }
                ]
            },
            "Quinto Curso (Doble Titulación)": {
                "No clasificada en un cuatrimestre": [
                    { nombre: "Operativas de seguridad", c1: "14 diciembre", c2: "10 mayo", c3: "14 junio" },
                    { nombre: "Deontología de la seguridad", c1: "15 diciembre", c2: "11 mayo", c3: "15 junio" },
                    { nombre: "Investigación privada", c1: "17 diciembre", c2: "13 mayo", c3: "16 junio" },
                    { nombre: "Derecho del Trabajo", c1: "18 diciembre", c2: "14 mayo", c3: "17 junio" },
                    { nombre: "Derecho Mercantil", c1: "22 diciembre", c2: "17 mayo", c3: "21 junio" },
                    { nombre: "Dirección y gestión de recursos humanos", c1: "8 enero", c2: "19 mayo", c3: "22 junio" },
                    { nombre: "Vigilancia y seguimientos", c1: "11 enero", c2: "21 mayo", c3: "23 junio" },
                    { nombre: "Balística Forense", c1: "13 enero", c2: "24 mayo", c3: "24 junio" },
                    { nombre: "Transmisiones, imagen y sonido", c1: "14 enero", c2: "25 mayo", c3: "28 junio" },
                    { nombre: "Seguridad Informática", c1: "15 enero", c2: "26 mayo", c3: "29 junio" },
                    { nombre: "Administración y Gestión de despacho profesional", c1: "18 enero", c2: "27 mayo", c3: "30 junio" }
                ]
            }
        }
    }
};

const selectTitulacion = document.getElementById('titulacion');
const seccionAsignaturas = document.getElementById('seccion-asignaturas');
const listaAsignaturas = document.getElementById('lista-asignaturas');
const botonGenerarVista = document.getElementById('generar-vista');
let datosTitulacionActiva = null;

// Lógica de llenado de selectores
selectTitulacion.addEventListener('change', function() {
    const seleccion = this.value;
    listaAsignaturas.innerHTML = ''; 
    document.getElementById('calendario-resultados').style.display = 'none';

    if (seleccion === "doble") {
        datosTitulacionActiva = {
            nombre: baseDatos["doble"].nombre,
            incidencias: baseDatos["doble"].incidencias,
            cursos: { ...baseDatos["criminologia"].cursos, ...baseDatos["doble"].cursos }
        };
    } else if (seleccion !== "") {
        datosTitulacionActiva = baseDatos[seleccion];
    } else {
        datosTitulacionActiva = null;
    }

    if (datosTitulacionActiva) {
        seccionAsignaturas.style.display = 'block';
        botonGenerarVista.style.display = 'block';

        for (const [curso, cuatrimestres] of Object.entries(datosTitulacionActiva.cursos)) {
            const bloqueCurso = document.createElement('div');
            bloqueCurso.className = 'curso-bloque';
            
            const tituloCurso = document.createElement('div');
            tituloCurso.className = 'curso-titulo';
            tituloCurso.innerText = curso;
            bloqueCurso.appendChild(tituloCurso);

            for (const [cuatri, asignaturas] of Object.entries(cuatrimestres)) {
                if (asignaturas && asignaturas.length > 0) {
                    const subTitulo = document.createElement('div');
                    subTitulo.className = 'cuatri-titulo';
                    subTitulo.innerText = cuatri;
                    bloqueCurso.appendChild(subTitulo);

                    asignaturas.forEach((asignatura, index) => {
                        const asigId = `${curso}-${cuatri}-${index}`.replace(/[\s\(\)]+/g, '-');
                        const div = document.createElement('div');
                        div.className = 'asignatura-item';
                        
                        div.innerHTML = `
                            <input type="checkbox" id="${asigId}" 
                                   data-nombre="${asignatura.nombre}" 
                                   data-c1="${asignatura.c1}" 
                                   data-c2="${asignatura.c2}" 
                                   data-c3="${asignatura.c3}">
                            <label for="${asigId}">${asignatura.nombre}</label>
                        `;
                        bloqueCurso.appendChild(div);
                    });
                }
            }
            listaAsignaturas.appendChild(bloqueCurso);
        }
    } else {
        seccionAsignaturas.style.display = 'none';
        botonGenerarVista.style.display = 'none';
    }
});

// Helper para igualar el formato de fechas y poder compararlas matemáticamente
function normalizarFecha(fecha) {
    if (!fecha || fecha === "-") return Math.random().toString();
    let f = fecha.toLowerCase().trim();
    f = f.replace(/ de /g, ' '); // Elimina los 'de' (ej: 14 de mayo -> 14 mayo)
    if (f.endsWith(' dic')) f = f.replace(' dic', ' diciembre'); // Iguala los meses abreviados
    return f;
}

// Generación de vista y cálculo de colisiones
botonGenerarVista.addEventListener('click', function() {
    const checkboxesMarcados = document.querySelectorAll('#lista-asignaturas input[type="checkbox"]:checked');
    
    if (checkboxesMarcados.length === 0) {
        alert("Selecciona al menos una asignatura para tu calendario.");
        return;
    }

    // Configurar información de cabecera
    document.getElementById('res-titulacion').innerText = datosTitulacionActiva.nombre;
    document.getElementById('res-incidencias').innerText = datosTitulacionActiva.incidencias;
    
    const cuerpoTabla = document.getElementById('cuerpo-tabla-res');
    cuerpoTabla.innerHTML = ''; 

    let hayColision = false;
    let fechasC1 = new Set();
    let fechasC2 = new Set();
    let fechasC3 = new Set();

    // Rellenamos tabla y comprobamos colisiones simultáneamente
    checkboxesMarcados.forEach(checkbox => {
        const c1 = checkbox.getAttribute('data-c1');
        const c2 = checkbox.getAttribute('data-c2');
        const c3 = checkbox.getAttribute('data-c3');
        
        // Comprobar colisiones
        const n1 = normalizarFecha(c1);
        const n2 = normalizarFecha(c2);
        const n3 = normalizarFecha(c3);
        
        if (fechasC1.has(n1) || fechasC2.has(n2) || fechasC3.has(n3)) {
            hayColision = true;
        }

        fechasC1.add(n1);
        fechasC2.add(n2);
        fechasC3.add(n3);

        // Añadir a la tabla
        const fila = document.createElement('tr');
        fila.innerHTML = `
            <td><strong>${checkbox.getAttribute('data-nombre')}</strong></td>
            <td>${c1}</td>
            <td>${c2}</td>
            <td>${c3}</td>
        `;
        cuerpoTabla.appendChild(fila);
    });

    // Mostrar/ocultar alerta de colisión
    const alerta = document.getElementById('alerta-colision');
    if (hayColision) {
        alerta.style.display = 'block';
    } else {
        alerta.style.display = 'none';
    }

    // Mostrar contenedor de resultados
    document.getElementById('calendario-resultados').style.display = 'block';
    
    // Hacer scroll automático hasta los resultados para mejor experiencia de usuario
    document.getElementById('calendario-resultados').scrollIntoView({ behavior: 'smooth' });
});
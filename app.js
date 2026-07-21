const baseDatos = {
    "derecho": {
        nombre: "Grado en Derecho",
        incidencias: "Fechas de Incidencias: Conv I (19 de enero) | Conv II (31 de mayo) | Conv III (2 de julio)",
        cursos: {
            "Primer Curso": [
                { nombre: "Historia Dº (1)", c1: "14 de diciembre", c2: "10 de mayo", c3: "14 de junio" },
                { nombre: "Sistema judicial español (2)", c1: "15 de diciembre", c2: "11 de mayo", c3: "15 de junio" },
                { nombre: "Introducción sistema jco. UE (1)", c1: "17 de diciembre", c2: "12 de mayo", c3: "16 de junio" },
                { nombre: "Dº Civil II (2)", c1: "18 de diciembre", c2: "13 de mayo", c3: "17 de junio" },
                { nombre: "Dº Constitucional I (1)", c1: "21 de diciembre", c2: "14 de mayo", c3: "18 de junio" },
                { nombre: "Economía para Juristas (2)", c1: "22 de diciembre", c2: "17 de mayo", c3: "21 de junio" },
                { nombre: "Dº Romano (1)", c1: "8 de enero", c2: "18 de mayo", c3: "22 de junio" },
                { nombre: "Dº Constitucional II (2)", c1: "11 de enero", c2: "20 de mayo", c3: "23 de junio" },
                { nombre: "Dº Civil I (1)", c1: "12 de enero", c2: "24 de mayo", c3: "25 de junio" },
                { nombre: "Lengua extranjera (2)", c1: "14 de enero", c2: "25 de mayo", c3: "28 de junio" },
                { nombre: "Teoría Dº (1)", c1: "15 de enero", c2: "27 de mayo", c3: "29 de junio" },
                { nombre: "Dº Penal I (2)", c1: "18 de enero", c2: "28 de mayo", c3: "30 de junio" }
            ],
            "Segundo Curso": [
                { nombre: "Dº Constitucional III (1)", c1: "15 de diciembre", c2: "11 de mayo", c3: "15 de junio" },
                { nombre: "Dº Mercantil I (2)", c1: "16 de diciembre", c2: "12 de mayo", c3: "16 de junio" },
                { nombre: "Dº Civil III (1)", c1: "18 de diciembre", c2: "13 de mayo", c3: "18 de junio" },
                { nombre: "Dº Unión Europea (2)", c1: "21 de diciembre", c2: "17 de mayo", c3: "21 de junio" },
                { nombre: "Dº Administrativo I (1)", c1: "22 de diciembre", c2: "18 de mayo", c3: "22 de junio" },
                { nombre: "Dº Penal III (2)", c1: "8 de enero", c2: "19 de mayo", c3: "23 de junio" },
                { nombre: "Dº Int. Público (1)", c1: "11 de enero", c2: "21 de mayo", c3: "25 de junio" },
                { nombre: "Dº Administrativo II (2)", c1: "12 de enero", c2: "24 de mayo", c3: "28 de junio" },
                { nombre: "Dº Penal II (1)", c1: "13 de enero", c2: "25 de mayo", c3: "29 de junio" },
                { nombre: "Dº Civil IV (2)", c1: "15 de enero", c2: "27 de mayo", c3: "30 de junio" }
            ],
            "Tercer Curso": [
                { nombre: "Dº Administrativo III (2)", c1: "14 de diciembre", c2: "10 de mayo", c3: "14 de junio" },
                { nombre: "Dº Trabajo I (1)", c1: "15 de diciembre", c2: "11 de mayo", c3: "15 de junio" },
                { nombre: "Dº Trabajo II (2)", c1: "16 de diciembre", c2: "12 de mayo", c3: "16 de junio" },
                { nombre: "Dº Civil V (1)", c1: "17 de diciembre", c2: "14 de mayo", c3: "17 de junio" },
                { nombre: "Dº Procesal II (2)", c1: "18 de diciembre", c2: "17 de mayo", c3: "18 de junio" },
                { nombre: "Dº Mercantil II (1)", c1: "8 de enero", c2: "20 de mayo", c3: "23 de junio" },
                { nombre: "Dº Seguridad Social (2)", c1: "11 de enero", c2: "21 de mayo", c3: "24 de junio" },
                { nombre: "Dº Financiero I (1)", c1: "12 de enero", c2: "24 de mayo", c3: "25 de junio" },
                { nombre: "Dº Financiero II (2)", c1: "13 de enero", c2: "25 de mayo", c3: "28 de junio" },
                { nombre: "Dº Mercantil III (2)", c1: "14 de enero", c2: "26 de mayo", c3: "29 de junio" },
                { nombre: "Dº Procesal I (1)", c1: "15 de enero", c2: "27 de mayo", c3: "30 de junio" }
            ],
            "Cuarto Curso y Optativas": [
                { nombre: "Fiscalidad Empresarial (2)", c1: "14 de diciembre", c2: "3 de marzo", c3: "15 de junio" },
                { nombre: "La Unión Europea como actor principal RRII (2)", c1: "14 de diciembre", c2: "12 de mayo", c3: "15 de junio" },
                { nombre: "Derecho Procesal III (1)", c1: "14 de diciembre", c2: "10 de mayo", c3: "14 de junio" },
                { nombre: "Derecho de la Responsabilidad Civil (2)", c1: "15 de diciembre", c2: "5 de marzo", c3: "18 de junio" },
                { nombre: "Derecho relaciones Estado y Confesiones Religiosas (2)", c1: "18 de diciembre", c2: "14 de mayo", c3: "22 de junio" },
                { nombre: "Derecho Marítimo (2)", c1: "18 de diciembre", c2: "18 de mayo", c3: "22 de junio" },
                { nombre: "Economía del Gasto Público y del Derecho (2)", c1: "18 de diciembre", c2: "18 de mayo", c3: "24 de junio" },
                { nombre: "Derecho Administrativo IV (1)", c1: "21 de diciembre", c2: "17 de mayo", c3: "21 de junio" },
                { nombre: "Derecho Procesal Laboral (2)", c1: "22 de diciembre", c2: "9 de marzo", c3: "24 de junio" },
                { nombre: "Oratoria y Casuismo jurídico (2)", c1: "8 de enero", c2: "10 de marzo", c3: "29 de junio" },
                { nombre: "Dº Internacional Privado (1)", c1: "11 de enero", c2: "19 de mayo", c3: "23 de junio" },
                { nombre: "Derecho Penal Económico (2)", c1: "12 de enero", c2: "24 de mayo", c3: "29 de junio" },
                { nombre: "Historia de la Represión Jurídica en España (2)", c1: "12 de enero", c2: "11 de marzo", c3: "30 de junio" },
                { nombre: "Derecho Financiero III (1)", c1: "14 de enero", c2: "25 de mayo", c3: "25 de junio" },
                { nombre: "Dº Inmobiliario y registral (2)", c1: "15 de enero", c2: "12 de marzo", c3: "30 de junio" },
                { nombre: "Derecho Urbanístico y Ordenación del Territorio (2)", c1: "15 de enero", c2: "28 de mayo", c3: "30 de junio" },
                { nombre: "Derecho Civil VI (1)", c1: "17 de enero", c2: "13 de mayo", c3: "17 de junio" },
                { nombre: "Filosofía del Derecho (1)", c1: "18 de enero", c2: "27 de mayo", c3: "28 de junio" },
                { nombre: "European Union as main actor (2)", c1: "14 de diciembre", c2: "12 de mayo", c3: "15 de junio" },
                { nombre: "Comparative study of judicial systems (2)", c1: "14 de diciembre", c2: "14 de mayo", c3: "18 de junio" },
                { nombre: "International human rights (2)", c1: "18 de diciembre", c2: "3 de marzo", c3: "22 de junio" },
                { nombre: "Digital law (2)", c1: "18 de diciembre", c2: "5 de marzo", c3: "22 de junio" },
                { nombre: "Economic criminal law", c1: "12 de enero", c2: "24 de mayo", c3: "29 de junio" },
                { nombre: "International business law (2)", c1: "15 de enero", c2: "9 de marzo", c3: "30 de junio" },
                { nombre: "European environmental law (2)", c1: "15 de enero", c2: "11 de marzo", c3: "30 de junio" },
                { nombre: "Trabajo Fin de Grado", c1: "20 de enero", c2: "2 de junio", c3: "5 de julio" }
            ]
        }
    },
    "politicas": {
        nombre: "Grado en Ciencias Políticas y GAP",
        incidencias: "Fechas de Incidencias: Conv I (19 ENERO) | Conv II (29 JUNIO) | Conv III (2 JULIO)",
        cursos: {
            "Primer Curso": [
                { nombre: "Política Comparada", c1: "14 dic", c2: "12 mayo", c3: "14 junio" },
                { nombre: "Fundamentos de Ciencia Política", c1: "17 dic", c2: "14 mayo", c3: "18 junio" },
                { nombre: "Fundamentos de Derecho Constitucional", c1: "22 enero", c2: "19 mayo", c3: "21 junio" },
                { nombre: "Sociología General", c1: "11 enero", c2: "24 mayo", c3: "22 junio" },
                { nombre: "Gobierno y Administración Pública", c1: "15 enero", c2: "28 mayo", c3: "24 junio" },
                { nombre: "Teoría y Fundamentos de Economía", c1: "16 dic", c2: "10 mayo", c3: "16 junio" },
                { nombre: "Métodos y Diseños de Investigación en CC. Política", c1: "18 dic", c2: "13 mayo", c3: "23 junio" },
                { nombre: "Gobierno y Política de España", c1: "8 enero", c2: "17 mayo", c3: "25 junio" },
                { nombre: "Partidos Políticos", c1: "12 enero", c2: "21 mayo", c3: "28 junio" },
                { nombre: "Fundamentos Investigación Aplicada CC. Política", c1: "18 enero", c2: "27 mayo", c3: "29 junio" }
            ],
            "Segundo Curso": [
                { nombre: "Historia de los Movimientos Políticos y Sociales", c1: "15 dic", c2: "12 mayo", c3: "14 junio" },
                { nombre: "Teoría Política I", c1: "22 dic", c2: "17 mayo", c3: "15 junio" },
                { nombre: "Poderes y Organización Territorial del Estado", c1: "11 enero", c2: "20 mayo", c3: "22 junio" },
                { nombre: "Comportamiento Político y Análisis Electoral", c1: "14 enero", c2: "24 mayo", c3: "24 junio" },
                { nombre: "Instituciones Básicas de Derecho Administrativo", c1: "16 enero", c2: "26 mayo", c3: "30 junio" },
                { nombre: "Estructura y Desigualdad Social", c1: "14 dic", c2: "11 mayo", c3: "16 junio" },
                { nombre: "Técnicas de Investigación en Ciencia Política", c1: "21 dic", c2: "14 mayo", c3: "17 junio" },
                { nombre: "Hacienda Pública y Economía del Sector Público", c1: "-", c2: "18 mayo", c3: "21 junio" },
                { nombre: "Derecho Internacional Público", c1: "13 enero", c2: "19 mayo", c3: "23 junio" },
                { nombre: "Economía Política", c1: "15 enero", c2: "25 mayo", c3: "29 junio" },
                { nombre: "Teoría Política II (Sin Docencia)", c1: "18 enero", c2: "28 mayo", c3: "1 julio" }
            ],
            "Tercer Curso": [
                { nombre: "Diseño, Implementación y Evaluación PP.PP.", c1: "15 dic", c2: "11 mayo", c3: "15 junio" },
                { nombre: "Gobierno Comparado e Ingeniería Institucional", c1: "18 dic", c2: "19 mayo", c3: "18 junio" },
                { nombre: "Hacienda Pública y Economía del Sector Público", c1: "22 dic", c2: "21 mayo", c3: "22 junio" },
                { nombre: "Medios Personales de las AAPP", c1: "11 enero", c2: "25 mayo", c3: "29 junio" },
                { nombre: "Fundamentos de Derecho Financiero y Tributario", c1: "14 enero", c2: "27 mayo", c3: "30 junio" },
                { nombre: "Programas y Políticas Públicas Sectoriales", c1: "16 dic", c2: "10 mayo", c3: "17 junio" },
                { nombre: "Gobierno Local, Política Autonómica y Relaciones", c1: "21 dic", c2: "13 mayo", c3: "21 junio" },
                { nombre: "Instrumentos Jurídicos para la Gestión de las AAPP", c1: "12 enero", c2: "18 mayo", c3: "28 junio" },
                { nombre: "Análisis de la Información Económico-Financiera AAPP", c1: "18 enero", c2: "24 mayo", c3: "1 julio" }
            ],
            "Cuarto Curso": [
                { nombre: "Diseño de Proyectos de Investigación al TFG", c1: "14 dic", c2: "10 mayo", c3: "15 junio" },
                { nombre: "Comunicación Política", c1: "15 dic", c2: "13 mayo", c3: "17 junio" },
                { nombre: "Relaciones Internacionales", c1: "22 dic", c2: "18 mayo", c3: "18 junio" },
                { nombre: "Política Mundial", c1: "8 enero", c2: "21 mayo", c3: "24 junio" },
                { nombre: "Sistema Económico Internacional", c1: "18 enero", c2: "26 mayo", c3: "30 julio" },
                { nombre: "Estrategias de Negociación Política", c1: "18 dic", c2: "20 mayo", c3: "23 junio" },
                { nombre: "Cultura Política y Opinión Pública", c1: "13 enero", c2: "25 mayo", c3: "25 junio" },
                { nombre: "Acción Colectiva y Teoría de Juegos", c1: "15 enero", c2: "27 mayo", c3: "26 junio" },
                { nombre: "Instituciones y Derecho de la Unión Europea", c1: "17 dic", c2: "11 mayo", c3: "14 junio" },
                { nombre: "Gobierno Comparado Democracias I: Europa", c1: "16 dic", c2: "17 mayo", c3: "16 junio" },
                { nombre: "Modelos Aplicados al Análisis Político y Electoral", c1: "21 dic", c2: "19 mayo", c3: "24 junio" },
                { nombre: "Diseño de Encuestas", c1: "16 enero", c2: "26 mayo", c3: "1 julio" },
                { nombre: "Gobierno Comparado Democracias II: América Latina", c1: "14 enero", c2: "28 mayo", c3: "28 junio" }
            ]
        }
    },
    "criminologia": {
        nombre: "Grado en Criminología",
        incidencias: "Fechas de Incidencias: Conv I (19 ENERO) | Conv II (31 MAYO) | Conv III (2 JULIO)",
        cursos: {
            "Primer Curso": [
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
            ],
            "Segundo Curso": [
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
            ],
            "Tercer Curso": [
                { nombre: "Victimología I", c1: "14 diciembre", c2: "10 mayo", c3: "14 junio" },
                { nombre: "Victimología II", c1: "15 diciembre", c2: "11 mayo", c3: "15 junio" },
                { nombre: "Psicología del testimonio", c1: "17 diciembre", c2: "12 mayo", c3: "16 junio" },
                { nombre: "Psicología Criminal II", c1: "18 diciembre", c2: "14 mayo", c3: "17 junio" },
                { nombre: "Psicología Criminal I", c1: "21 diciembre", c2: "17 mayo", c3: "18 junio" },
                { nombre: "Sistema Judicial español", c1: "8 enero", c2: "19 mayo", c3: "22 junio" },
                { nombre: "Investigación criminalística I", c1: "11 enero", c2: "20 mayo", c3: "23 junio" },
                { nombre: "Investigación criminalística II", c1: "12 enero", c2: "21 mayo", c3: "24 junio" },
                { nombre: "Derecho Penal II", c1: "13 enero", c2: "24 mayo", c3: "25 junio" },
                { nombre: "Introducción al Der. Penitenciario", c1: "14 enero", c2: "25 mayo", c3: "28 junio" },
                { nombre: "Derecho Administrativo", c1: "15 enero", c2: "26 mayo", c3: "29 junio" },
                { nombre: "Psicopatología Forense", c1: "18 enero", c2: "27 mayo", c3: "30 junio" }
            ],
            "Cuarto Curso": [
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
    },
    "doble": {
        nombre: "Doble Titulación Criminología y Seguridad",
        incidencias: "Fechas de Incidencias: Conv I (19 ENERO) | Conv II (31 MAYO) | Conv III (2 JULIO)",
        cursos: {
            "Primer Curso (Doble Titulación)": [
                { nombre: "Introducción a la seguridad", c1: "16 diciembre", c2: "11 mayo", c3: "30 junio" },
                { nombre: "Régimen de la seguridad privada", c1: "16 diciembre", c2: "11 mayo", c3: "30 junio" },
                { nombre: "Estructura de la seguridad del Estado", c1: "15 enero", c2: "26 mayo", c3: "01 julio" }
            ],
            "Segundo Curso (Doble Titulación)": [
                { nombre: "Protección civil y emergencias", c1: "12 enero", c2: "12 mayo", c3: "29 junio" },
                { nombre: "Gestión y Dirección de Seguridad", c1: "16 diciembre", c2: "25 mayo", c3: "30 junio" }
            ],
            "Tercer Curso (Doble Titulación)": [
                { nombre: "Prevención de riesgos laborales", c1: "22 diciembre", c2: "13 mayo", c3: "21 junio" },
                { nombre: "Seguridad física, electrónica y control de accesos", c1: "16 diciembre", c2: "18 mayo", c3: "1 julio" }
            ],
            "Cuarto Curso (Doble Titulación)": [
                { nombre: "Violencia Política", c1: "14 enero", c2: "12 mayo", c3: "28 junio" },
                { nombre: "Instituciones Europeas / Protección datos", c1: "15 enero", c2: "26 mayo", c3: "30 junio" },
                { nombre: "Investigación / Prevención de incendios", c1: "18 enero", c2: "27 mayo", c3: "1 julio" },
                { nombre: "Derecho Civil II", c1: "17 diciembre", c2: "14 mayo", c3: "17 junio" },
                { nombre: "Derecho Procesal I", c1: "18 diciembre", c2: "17 mayo", c3: "18 junio" }
            ],
            "Quinto Curso (Doble Titulación)": [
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
};

// Referencias HTML
const selectTitulacion = document.getElementById('titulacion');
const seccionAsignaturas = document.getElementById('seccion-asignaturas');
const listaAsignaturas = document.getElementById('lista-asignaturas');
const botonGenerarPDF = document.getElementById('generar-pdf');
let datosTitulacionActiva = null;

// Lógica de interfaz interactiva
selectTitulacion.addEventListener('change', function() {
    const seleccion = this.value;
    listaAsignaturas.innerHTML = ''; 

    if (seleccion === "doble") {
        // Unimos el grado en criminología con las de la doble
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
        botonGenerarPDF.style.display = 'block';

        // Generar agrupaciones por curso
        for (const [curso, asignaturas] of Object.entries(datosTitulacionActiva.cursos)) {
            const bloque = document.createElement('div');
            bloque.className = 'curso-bloque';
            
            const titulo = document.createElement('div');
            titulo.className = 'curso-titulo';
            titulo.innerText = curso;
            bloque.appendChild(titulo);

            asignaturas.forEach((asignatura, index) => {
                const asigId = `${curso}-${index}`.replace(/\s+/g, '-');
                const div = document.createElement('div');
                div.className = 'asignatura-item';
                
                // Guardamos los datos de fechas en atributos data para recuperarlos fácil
                div.innerHTML = `
                    <input type="checkbox" id="${asigId}" 
                           data-nombre="${asignatura.nombre}" 
                           data-c1="${asignatura.c1}" 
                           data-c2="${asignatura.c2}" 
                           data-c3="${asignatura.c3}">
                    <label for="${asigId}">${asignatura.nombre}</label>
                `;
                bloque.appendChild(div);
            });
            listaAsignaturas.appendChild(bloque);
        }
    } else {
        seccionAsignaturas.style.display = 'none';
        botonGenerarPDF.style.display = 'none';
    }
});

// Generar PDF
botonGenerarPDF.addEventListener('click', function() {
    const checkboxesMarcados = document.querySelectorAll('#lista-asignaturas input[type="checkbox"]:checked');
    
    if (checkboxesMarcados.length === 0) {
        alert("Selecciona al menos una asignatura.");
        return;
    }

    document.getElementById('pdf-titulacion').innerText = datosTitulacionActiva.nombre;
    document.getElementById('pdf-incidencias').innerText = datosTitulacionActiva.incidencias;
    
    const cuerpoTabla = document.getElementById('cuerpo-tabla-pdf');
    cuerpoTabla.innerHTML = ''; 

    checkboxesMarcados.forEach(checkbox => {
        const fila = document.createElement('tr');
        fila.innerHTML = `
            <td><strong>${checkbox.getAttribute('data-nombre')}</strong></td>
            <td>${checkbox.getAttribute('data-c1')}</td>
            <td>${checkbox.getAttribute('data-c2')}</td>
            <td>${checkbox.getAttribute('data-c3')}</td>
        `;
        cuerpoTabla.appendChild(fila);
    });

    const elementoPDF = document.getElementById('calendario-pdf');
    elementoPDF.style.display = 'block';

    const opcionesPDF = {
        margin:       15,
        filename:     'Calendario_Examenes_UMU_26_27.pdf',
        image:        { type: 'jpeg', quality: 0.98 },
        html2canvas:  { scale: 2 },
        jsPDF:        { unit: 'mm', format: 'a4', orientation: 'landscape' }
    };

    html2pdf().set(opcionesPDF).from(elementoPDF).save().then(() => {
        elementoPDF.style.display = 'none';
    });
});
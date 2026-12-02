/**
 * @author David Lorenzo Vazquez
 * @author Ozem Ezbai Juarez Perez
 * @author Ailin Alejandra Hernandez Pacheco
 * @author Alexander Pablo Sanches
 * @fileoverview Módulo de gestión de bienestar emocional.
 * Controla la selección de estados de ánimo en la interfaz y renderiza
 * dinámicamente tarjetas con recomendaciones y enlaces de apoyo.
 *
 * @version 1.1.0
 * @author Equipo de Desarrollo
 */

/**
 * Representa un consejo individual asociado a una emoción.
 * @typedef {Object} Consejo
 * @property {string} titulo: Encabezado numerado de la recomendación.
 * @property {string} texto: Descripción detallada de la acción sugerida.
 * @property {string} url: Enlace externo a una fuente de apoyo.
 */

/**
 * Representa la categoría completa de una emoción y sus recomendaciones.
 * @typedef {Object} CategoriaEmocion
 * @property {string} titulo: Título principal que se mostrará en la vista.
 * @property {Consejo[]} consejos: Lista de consejos prácticos.
 */

/**
 * Diccionario estático que mapea cada clave de emoción con su título
 * y lista de recomendaciones correspondientes.
 *
 * @constant {Object.<string, CategoriaEmocion>}
 */

const DATOS_EMOCIONES = {
    enojado: {
        titulo: "Consejos para calmar el enojo",
        consejos: [
            {
                titulo: "1. Respiración profunda pausada",
                texto: "Inhala lento por la nariz durante 4 segundos, sostén 4 segundos y exhala despacio por la boca para bajar la tensión corporal.",
                url: "https://www.mayoclinic.org/es/healthy-lifestyle/stress-management/in-depth/relaxation-technique/art-20045368"
            },
            {
                titulo: "2. Aléjate unos minutos del conflicto",
                texto: "Tomar distancia física antes de hablar evita respuestas impulsivas y te da claridad para expresar lo que te molestó.",
                url: "https://www.apa.org/topics/anger/control"
            },
            {
                titulo: "3. Descarga energía con movimiento",
                texto: "Camina a paso firme, haz ejercicio o estira el cuerpo para liberar la tensión acumulada por la molestia.",
                url: "https://medlineplus.gov/spanish/ency/patientinstructions/000815.htm"
            },
            {
                titulo: "4. Escribe qué detonó el enojo",
                texto: "Anotar el motivo exacto ayuda a ordenar tus ideas y ver si el problema está bajo tu control o requiere otro enfoque.",
                url: "https://www.unicef.org/mexico/salud-mental"
            },
            {
                titulo: "5. Refréscate con agua fría",
                texto: "Lavar tu cara con agua fría ayuda a cortar el pico de irritabilidad y a regresar a un estado más sereno.",
                url: "https://www.healthline.com/health/es/como-controlar-el-enojo"
            }
        ]
    },
    triste: {
        titulo: "Consejos para transitar la tristeza",
        consejos: [
            {
                titulo: "1. Acepta lo que sientes sin culpa",
                texto: "La tristeza es una emoción válida y natural; dársela un espacio te permite procesarla poco a poco.",
                url: "https://www.unicef.org/es/salud-mental/tristeza"
            },
            {
                titulo: "2. Sal a recibir luz natural",
                texto: "Estar unos minutos al aire libre y con luz solar favorece el ánimo y rompe con el encierro.",
                url: "https://www.nimh.nih.gov/health/publications/espanol"
            },
            {
                titulo: "3. Apóyate en alguien cercano",
                texto: "Compartir cómo te sientes con un amigo, familiar o tutor puede aligerar el peso del momento.",
                url: "https://www.gob.mx/salud/acciones-y-programas/linea-de-la-vida"
            },
            {
                titulo: "4. Haz una actividad suave",
                texto: "Escucha música tranquila, dibuja o camina sin exigirte demasiado mientras recuperas el ánimo.",
                url: "https://www.apa.org/topics/depression"
            },
            {
                titulo: "5. Cumple un objetivo pequeño",
                texto: "Terminar algo sencillo en el día brinda una pequeña sensación de avance y estabilidad.",
                url: "https://medlineplus.gov/spanish/teenmentalhealth.html"
            }
        ]
    },
    ansioso: {
        titulo: "Consejos para reducir la ansiedad",
        consejos: [
            {
                titulo: "1. Conecta con tus cinco sentidos",
                texto: "Observa tu entorno e identifica cosas que puedas ver, tocar y escuchar para anclarte al momento presente.",
                url: "https://www.mayoclinic.org/es/diseases-conditions/anxiety/diagnosis-treatment/drc-20350967"
            },
            {
                titulo: "2. Modera estimulantes y azúcar",
                texto: "Evitar exceso de cafeína o bebidas energéticas ayuda a que tu ritmo cardíaco no se acelere todavía más.",
                url: "https://medlineplus.gov/spanish/anxiety.html"
            },
            {
                titulo: "3. Separa hechos de suposiciones",
                texto: "Pregúntate qué está ocurriendo realmente ahora mismo frente a los escenarios negativos que imaginas.",
                url: "https://www.apa.org/topics/anxiety"
            },
            {
                titulo: "4. Suelta la tensión de hombros y mandíbula",
                texto: "A menudo apretamos el cuerpo sin notarlo; relajar esos músculos envía una señal de calma.",
                url: "https://www.nimh.nih.gov/health/topics/anxiety-disorders"
            },
            {
                titulo: "5. Haz una pausa de pantallas",
                texto: "Alejarte un rato del teléfono o redes reduce la saturación mental.",
                url: "https://www.unicef.org/es/salud-mental/ansiedad"
            }
        ]
    },
    decaido: {
        titulo: "Consejos cuando te sientes decaído",
        consejos: [
            {
                titulo: "1. Cuida tus horas de sueño",
                texto: "El descanso insuficiente afecta directamente la energía emocional; procura dormir a una hora razonable.",
                url: "https://www.cdc.gov/sleep/about/index.html"
            },
            {
                titulo: "2. Toma agua y come algo nutritivo",
                texto: "La falta de hidratación o ayunos prolongados intensifican el desánimo y la pesadez.",
                url: "https://www.who.int/es/news-room/fact-sheets/detail/healthy-diet"
            },
            {
                titulo: "3. Haz un movimiento ligero",
                texto: "Estirarte o caminar unos minutos reactiva el cuerpo sin necesidad de un esfuerzo pesado.",
                url: "https://medlineplus.gov/spanish/benefitsofexercise.html"
            },
            {
                titulo: "4. Divide pendientes en partes cortas",
                texto: "Avanzar de poco en poco evita que las tareas se sientan abrumadoras.",
                url: "https://www.apa.org/topics/stress"
            },
            {
                titulo: "5. Trátate con paciencia",
                texto: "No todos los días tienen la misma intensidad; bajar el ritmo un poco también es válido.",
                url: "https://www.unicef.org/mexico/salud-mental"
            }
        ]
    },
    estresado: {
        titulo: "Consejos para manejar el estrés",
        consejos: [
            {
                titulo: "1. Haz una lista de prioridades",
                texto: "Anota lo que urge hoy y deja para después lo que puede esperar; tenerlo por escrito despeja la mente.",
                url: "https://www.apa.org/topics/stress/tips"
            },
            {
                titulo: "2. Trabaja en bloques cortos",
                texto: "Concéntrate 25 minutos en una sola tarea y descansa 5 minutos para no saturarte.",
                url: "https://www.mayoclinic.org/es/healthy-lifestyle/stress-management/in-depth/stress-relief/art-20044476"
            },
            {
                titulo: "3. Aprende a decir que no a lo extra",
                texto: "Si ya estás al límite de compromisos, poner un límite sano protege tu tiempo y tu mente.",
                url: "https://medlineplus.gov/spanish/stress.html"
            },
            {
                titulo: "4. Cambia de espacio por unos minutos",
                texto: "Levantarte de tu lugar de estudio o trabajo ayuda a reiniciar la atención.",
                url: "https://www.who.int/es/news-room/fact-sheets/detail/adolescent-mental-health"
            },
            {
                titulo: "5. Cierra el día con un respiro",
                texto: "Dedica los últimos minutos antes de dormir a bajar el ritmo sin revisar pendientes.",
                url: "https://www.nimh.nih.gov/health/topics/caring-for-your-mental-health"
            }
        ]
    },
    agradecido: {
        titulo: "Consejos para cultivar la gratitud",
        consejos: [
            {
                titulo: "1. Guarda este momento en tu bitácora",
                texto: "Anotar qué agradeces hoy te ayudará a recordarlo en días más complicados.",
                url: "https://www.health.harvard.edu/healthbeat/giving-thanks-can-make-you-happier"
            },
            {
                titulo: "2. Exprésalo a alguien",
                texto: "Decir gracias o reconocer a un compañero, amigo o familiar fortalece los lazos positivos.",
                url: "https://www.apa.org/topics/healthy-relationships"
            },
            {
                titulo: "3. Disfruta lo simple del presente",
                texto: "La gratitud suele nacer de detalles cotidianos como una buena charla, música o un descanso.",
                url: "https://www.unicef.org/es/salud-mental"
            },
            {
                titulo: "4. Impulsa un hábito sano",
                texto: "Aprovecha esta estabilidad para sostener rutinas que te hacen bien.",
                url: "https://www.nimh.nih.gov/health/topics/caring-for-your-mental-health"
            },
            {
                titulo: "5. Comparte buena actitud",
                texto: "El bienestar compartido mejora el ambiente de tu grupo y de tu entorno.",
                url: "https://www.who.int/es/health-topics/mental-health"
            }
        ]
    },
    confundido: {
        titulo: "Consejos cuando te sientes confundido",
        consejos: [
            {
                titulo: "1. Ordena las dudas en papel",
                texto: "Escribir qué es lo que no tienes claro permite ver qué parte es real y cuál es solo duda.",
                url: "https://www.apa.org/topics/stress"
            },
            {
                titulo: "2. No te presiones a decidir todo ya",
                texto: "Está bien no tener todas las respuestas en el mismo día; dales tiempo para madurar.",
                url: "https://www.unicef.org/mexico/salud-mental"
            },
            {
                titulo: "3. Pide orientación clara",
                texto: "Si la confusión es escolar o personal, pregunta directamente a alguien que conozca bien el tema.",
                url: "https://www.who.int/es/news-room/fact-sheets/detail/adolescent-mental-health"
            },
            {
                titulo: "4. Haz una pausa antes de actuar",
                texto: "Evita tomar decisiones importantes cuando sientas demasiada incertidumbre.",
                url: "https://medlineplus.gov/spanish/teenmentalhealth.html"
            },
            {
                titulo: "5. Despeja la cabeza caminando",
                texto: "Cambiar de aire ayuda a ver las cosas con una perspectiva más simple.",
                url: "https://medlineplus.gov/spanish/benefitsofexercise.html"
            }
        ]
    },
    cansado: {
        titulo: "Consejos cuando estás cansado",
        consejos: [
            {
                titulo: "1. Prioriza un descanso real",
                texto: "Dormir bien es indispensable para que tu cerebro recupere energía física y mental.",
                url: "https://www.cdc.gov/sleep/about/index.html"
            },
            {
                titulo: "2. Evita exigirte al máximo agotado",
                texto: "Haz lo indispensable y pospone lo que no sea urgente hasta haber descansado.",
                url: "https://medlineplus.gov/spanish/healthysleep.html"
            },
            {
                titulo: "3. Hidrátate y aliméntate bien",
                texto: "A veces el cansancio se suma a la falta de agua o a comidas poco nutritivas.",
                url: "https://www.who.int/es/news-room/fact-sheets/detail/healthy-diet"
            },
            {
                titulo: "4. Reduce el ruido y las pantallas",
                texto: "Descansar la vista y el oído facilita que el cuerpo baje revoluciones.",
                url: "https://www.nimh.nih.gov/health/topics/caring-for-your-mental-health"
            },
            {
                titulo: "5. Escucha las señales de tu cuerpo",
                texto: "El cansancio es un aviso de que necesitas recuperar fuerzas antes de seguir.",
                url: "https://www.unicef.org/es/salud-mental"
            }
        ]
    },
    bien: {
        titulo: "Consejos para mantenerte bien",
        consejos: [
            {
                titulo: "1. Sostén tus rutinas diarias",
                texto: "Mantener horarios estables de sueño, comida y estudio ayuda a conservar este equilibrio.",
                url: "https://medlineplus.gov/spanish/healthysleep.html"
            },
            {
                titulo: "2. Dedica tiempo a lo que te gusta",
                texto: "Cultivar pasatiempos, deporte o lectura nutre tu bienestar a largo plazo.",
                url: "https://www.who.int/es/news-room/fact-sheets/detail/adolescent-mental-health"
            },
            {
                titulo: "3. Cuida tus relaciones",
                texto: "Rodéate de personas que te respeten, te escuchen y sumen cosas sanas a tu vida.",
                url: "https://www.apa.org/topics/healthy-relationships"
            },
            {
                titulo: "4. Practica la gratitud breve",
                texto: "Reconocer lo que funcionó bien en el día refuerza una mentalidad estable.",
                url: "https://www.health.harvard.edu/healthbeat/giving-thanks-can-make-you-happier"
            },
            {
                titulo: "5. Mantente atento a tus señales",
                texto: "Estar bien también significa notar a tiempo si algo empieza a cansarte o preocuparte.",
                url: "https://www.nimh.nih.gov/health/topics/caring-for-your-mental-health"
            }
        ]
    },
    genial: {
        titulo: "Consejos para aprovechar que estás genial",
        consejos: [
            {
                titulo: "1. Impulsa una meta o proyecto",
                texto: "Usa este buen ánimo y claridad para avanzar en algo que te motive.",
                url: "https://www.apa.org/topics/motivation"
            },
            {
                titulo: "2. Ayuda o anima a alguien más",
                texto: "Un buen gesto o apoyo a un compañero multiplica el bienestar.",
                url: "https://www.unicef.org/es/salud-mental"
            },
            {
                titulo: "3. Identifica qué impulsó este ánimo",
                texto: "Notar qué hábitos o momentos te hicieron sentir así te sirve como referencia positiva.",
                url: "https://www.nimh.nih.gov/health/topics/caring-for-your-mental-health"
            },
            {
                titulo: "4. Mantén el equilibrio",
                texto: "Disfruta el entusiasmo sin descuidar tu descanso ni tus responsabilidades.",
                url: "https://medlineplus.gov/spanish/mentalhealth.html"
            },
            {
                titulo: "5. Aprende o explora algo nuevo",
                texto: "La curiosidad y la buena disposición facilitan asimilar ideas nuevas.",
                url: "https://www.who.int/es/health-topics/mental-health"
            }
        ]
    },
    al100: {
        titulo: "Consejos para canalizar tu energía al 100",
        consejos: [
            {
                titulo: "1. Ataca tu tarea más importante",
                texto: "Aprovecha el alto enfoque para resolver lo que requería mayor concentración.",
                url: "https://www.apa.org/topics/stress/tips"
            },
            {
                titulo: "2. Haz actividad física",
                texto: "Canalizar energía en deporte o ejercicio fortalece el cuerpo y despeja la mente.",
                url: "https://www.who.int/es/news-room/fact-sheets/detail/physical-activity"
            },
            {
                titulo: "3. Organiza tus próximos días",
                texto: "Con mente despejada es buen momento para planear pendientes con calma.",
                url: "https://www.nimh.nih.gov/health/topics/caring-for-your-mental-health"
            },
            {
                titulo: "4. Hidrátate bien",
                texto: "Acompaña tu ritmo con agua para mantener constante tu rendimiento.",
                url: "https://medlineplus.gov/spanish/fluidandelectrolytebalance.html"
            },
            {
                titulo: "5. Comparte tu motivación",
                texto: "Una actitud positiva y enfocada contagia constancia en equipo.",
                url: "https://www.unicef.org/mexico/salud-mental"
            }
        ]
    },
    apoyo: {
        titulo: "Opciones y pasos si necesitas apoyo",
        consejos: [
            {
                titulo: "1. Llama a la Línea de la Vida (800 911 2000)",
                texto: "Es gratuita, confidencial y atiende las 24 horas en México con especialistas.",
                url: "https://www.gob.mx/salud/acciones-y-programas/linea-de-la-vida"
            },
            {
                titulo: "2. Acércate a orientación escolar",
                texto: "Buscar apoyo en tu institución es un paso práctico y confidencial para recibir orientación.",
                url: "https://www.unicef.org/mexico/salud-mental"
            },
            {
                titulo: "3. Habla con un adulto de confianza",
                texto: "Comparte lo que estás pasando con tu familia o alguien en quien confíes.",
                url: "https://www.who.int/es/news-room/fact-sheets/detail/adolescent-mental-health"
            },
            {
                titulo: "4. Enfócate en el paso inmediato",
                texto: "Cuando todo pesa, concentrarte en estar a salvo y pedir ayuda hoy es lo más importante.",
                url: "https://www.nimh.nih.gov/health/find-help"
            },
            {
                titulo: "5. Contacta a SAPTEL (55 5259 8121)",
                texto: "Servicio de apoyo psicológico a distancia disponible todos los días.",
                url: "https://www.saptel.org.mx/"
            }
        ]
    }
};

/**
 * Crea el elemento DOM correspondiente a una tarjeta de consejo individual.
 * Se utilizan nodos DOM nativos y `textContent` para prevenir inyección XSS.
 *
 * @param {Consejo} consejo: Objeto con los datos del consejo a renderizar.
 * @returns {HTMLDivElement} Contenedor HTML de la tarjeta de consejo.
 */

function crearTarjetaConsejo(consejo) {
    const rectangulo = document.createElement("div");
    rectangulo.className = "rectangulo-consejo";

    const contenedorTexto = document.createElement("div");
    contenedorTexto.className = "rectangulo-texto";

    const encabezado = document.createElement("h3");
    encabezado.textContent = consejo.titulo;

    const parrafo = document.createElement("p");
    parrafo.textContent = consejo.texto;

    const enlace = document.createElement("a");
    enlace.href = consejo.url;
    enlace.target = "_blank";
    enlace.rel = "noopener noreferrer";
    enlace.className = "link-saber-mas";
    enlace.textContent = "Saber más →";

    contenedorTexto.append(encabezado, parrafo);
    rectangulo.append(contenedorTexto, enlace);

    return rectangulo;
}

/**
 * Muestra en la interfaz los consejos asociados a la categoría seleccionada.
 *
 * @param {CategoriaEmocion} info: Datos  y recomendaciones de la emoción seleccionada.
 * @param {Object} elementosDOM: Referencias a los contenedores de la interfaz.
 * @param {HTMLElement} elementosDOM.infoInicial: Pantalla de bienvenida.
 * @param {HTMLElement} elementosDOM.resultadosEmocion: Contenedor de resultados.
 * @param {HTMLElement} elementosDOM.tituloEmocion: Encabezado de la sección.
 * @param {HTMLElement} elementosDOM.listaRectangulos: Lista donde se insertan las tarjetas.
 * @returns {void}
 */

function mostrarResultadosEmocion(info, elementosDOM) {
    const { infoInicial, resultadosEmocion, tituloEmocion, listaRectangulos } = elementosDOM;

    infoInicial.style.display = "none";
    resultadosEmocion.style.display = "block";
    tituloEmocion.textContent = info.titulo;
    listaRectangulos.innerHTML = "";

    const fragmento = document.createDocumentFragment();
    info.consejos.forEach((consejo) => {
        fragmento.appendChild(crearTarjetaConsejo(consejo));
    });

    listaRectangulos.appendChild(fragmento);
}

/**
 * Restablece la interfaz a su estado inicial y desactiva los botones seleccionados.
 *
 * @param {NodeListOf<HTMLButtonElement>} botones: Lista de botones de emociones.
 * @param {HTMLElement} infoInicial: Contenedor de la vista inicial.
 * @param {HTMLElement} resultadosEmocion: Contenedor de resultados a ocultar.
 * @returns {void}
 */

function reiniciarVista(botones, infoInicial, resultadosEmocion) {
    botones.forEach((boton) => boton.classList.remove("activo"));
    resultadosEmocion.style.display = "none";
    infoInicial.style.display = "block";
}

/**
 * Inicializa los controladores de eventos una vez cargado el árbol DOM.
 */

document.addEventListener("DOMContentLoaded", () => {
    const botones = document.querySelectorAll(".btn-emocion");
    const infoInicial = document.getElementById("info-inicial");
    const resultadosEmocion = document.getElementById("resultados-emocion");
    const tituloEmocion = document.getElementById("titulo-emocion");
    const listaRectangulos = document.getElementById("lista-rectangulos");
    const btnReset = document.getElementById("btn-reset");

    const elementosValidos =
        botones.length > 0 &&
        infoInicial &&
        resultadosEmocion &&
        tituloEmocion &&
        listaRectangulos;

    if (!elementosValidos) return;

    const elementosDOM = {
        infoInicial,
        resultadosEmocion,
        tituloEmocion,
        listaRectangulos
    };

    botones.forEach((boton) => {
        boton.addEventListener("click", () => {
            botones.forEach((btn) => btn.classList.remove("activo"));
            boton.classList.add("activo");

            const clave = boton.dataset.emocion;
            const info = DATOS_EMOCIONES[clave];

            if (info) {
                mostrarResultadosEmocion(info, elementosDOM);
            }
        });
    });

    if (btnReset) {
        btnReset.addEventListener("click", () => {
            reiniciarVista(botones, infoInicial, resultadosEmocion);
        });
    }
});
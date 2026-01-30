// Banco de preguntas del test
const preguntas = [
    {
        pregunta: "¿Que es CSS?",
        opciones: ["Un lenguaje", "Una función", "Una constante", "Un estilo musical"],
        correcta: 0
    },
    {
        pregunta: "¿Quien es el rey de España?",
        opciones: ["Fernando Alonso", "Juan Carlos I", "Felipe VI", "Fernando V"],
        correcta: 2
    },
    {
        pregunta: "¿Que color se crea cuando juntamos rojo y amarillo?",
        opciones: ["Verde", "Azul", "Naranja", "Rojo Amarillento"],
        correcta: 2
    },
    {
        pregunta: "¿Donde esta situada España?",
        opciones: ["Europa", "África", "América", "Asia"],
        correcta: 0
    },
    {
        pregunta: "¿En qué ciudad se fundó la primera Escuela de Traductores de España, antes incluso de la famosa Escuela de Toledo?",
        opciones: ["Sevilla", "Córdoba", "Tarazona", "Ripoll"],
        correcta: 3
    },
    {
        pregunta: "¿Qué es un array en programación?",
        opciones: ["Una variable numérica", "Una lista ordenada de elementos", "Una función", "Un operador"],
        correcta: 1
    },
    {
        pregunta: "¿Cual es el antonimo de Aprobar?",
        opciones: ["Suspender", "Desaprobar", "Sobresaliente", "Excelente"],
        correcta: 0
    },
    {
        pregunta: "¿Qué es un bucle (loop)?",
        opciones: ["Una variable", "Una estructura que repite código", "Una función especial", "Un tipo de dato"],
        correcta: 1
    },
    {
        pregunta: "¿Cuál es el resultado de 7 × 8?",
        opciones: ["54", "56", "58", "60"],
        correcta: 1
    },
    {
        pregunta: "¿Qué es una función en programación?",
        opciones: ["Un bloque de código reutilizable", "Una variable especial", "Un tipo de dato", "Una constante"],
        correcta: 0
    }
];

// Estado del test
let estadoTest = {
    preguntaActual: 0,
    respuestasCorrectas: 0,
    respuestasIncorrectas: 0,
    preguntasRespondidas: 0,
    respondida: false
};

// Elementos del DOM
const pantallasElementos = {
    inicio: document.getElementById('pantalla-inicio'),
    test: document.getElementById('pantalla-test'),
    resultados: document.getElementById('pantalla-resultados')
};

const botonesElementos = {
    iniciar: document.getElementById('btn-iniciar'),
    siguiente: document.getElementById('btn-siguiente'),
    reiniciar: document.getElementById('btn-reiniciar')
};

const opcionesElementos = {
    container: document.getElementById('opciones-container'),
    botones: document.querySelectorAll('.opcion')
};

// Inicializar evento del botón de inicio
botonesElementos.iniciar.addEventListener('click', iniciarTest);

// Inicializar eventos de opciones
opcionesElementos.botones.forEach((boton, index) => {
    boton.addEventListener('click', () => seleccionarOpcion(index));
});

// Inicializar evento del botón siguiente
botonesElementos.siguiente.addEventListener('click', () => {
    estadoTest.preguntaActual++;
    if (estadoTest.preguntaActual < preguntas.length) {
        mostrarPregunta();
    } else {
        mostrarResultados();
    }
});

// Inicializar evento del botón reiniciar
botonesElementos.reiniciar.addEventListener('click', reiniciarTest);

/**
 * Inicia el test mostrando la primera pregunta
 */
function iniciarTest() {
    // Reiniciar estado
    estadoTest = {
        preguntaActual: 0,
        respuestasCorrectas: 0,
        respuestasIncorrectas: 0,
        preguntasRespondidas: 0,
        respondida: false
    };

    // Cambiar pantalla
    cambiarPantalla('test');
    
    // Mostrar primera pregunta
    mostrarPregunta();
}

/**
 * Muestra la pregunta actual
 */
function mostrarPregunta() {
    const pregunta = preguntas[estadoTest.preguntaActual];
    
    // Actualizar contador y barra de progreso
    const numeroActual = estadoTest.preguntaActual + 1;
    document.getElementById('numero-pregunta').textContent = numeroActual;
    document.getElementById('total-preguntas').textContent = preguntas.length;
    
    const porcentajeProgreso = (numeroActual / preguntas.length) * 100;
    document.getElementById('barra-relleno').style.width = porcentajeProgreso + '%';

    // Mostrar pregunta
    document.getElementById('pregunta-titulo').textContent = pregunta.pregunta;

    // Mostrar opciones
    const botonesOpciones = document.querySelectorAll('.opcion');
    botonesOpciones.forEach((boton, index) => {
        boton.textContent = pregunta.opciones[index];
        boton.classList.remove('correcta', 'incorrecta');
        boton.disabled = false;
    });

    // Ocultar feedback y botón siguiente
    const feedback = document.getElementById('feedback');
    feedback.classList.add('oculto');
    botonesElementos.siguiente.classList.add('oculto');

    // Resetear estado de respuesta
    estadoTest.respondida = false;
}

/**
 * Maneja la selección de una opción de respuesta
 */
function seleccionarOpcion(indiceSeleccionado) {
    // Si ya se respondió, no permitir otra respuesta
    if (estadoTest.respondida) return;

    estadoTest.respondida = true;

    const pregunta = preguntas[estadoTest.preguntaActual];
    const esCorrecta = indiceSeleccionado === pregunta.correcta;

    // Actualizar contadores
    if (esCorrecta) {
        estadoTest.respuestasCorrectas++;
    } else {
        estadoTest.respuestasIncorrectas++;
    }
    estadoTest.preguntasRespondidas++;

    // Obtener elementos
    const botonesOpciones = document.querySelectorAll('.opcion');
    const feedback = document.getElementById('feedback');
    const mensajeFeedback = document.getElementById('mensaje-feedback');

    // Deshabilitar todas las opciones
    botonesOpciones.forEach(boton => {
        boton.disabled = true;
    });

    // Mostrar la respuesta correcta siempre
    botonesOpciones[pregunta.correcta].classList.add('correcta');

    // Mostrar la opción seleccionada si es incorrecta
    if (!esCorrecta) {
        botonesOpciones[indiceSeleccionado].classList.add('incorrecta');
    }

    // Mostrar feedback
    if (esCorrecta) {
        feedback.classList.remove('incorrecto');
        feedback.classList.add('correcto');
        mensajeFeedback.textContent = '✓ ¡Correcto! Excelente respuesta.';
    } else {
        feedback.classList.remove('correcto');
        feedback.classList.add('incorrecto');
        mensajeFeedback.textContent = '✗ Incorrecto. La respuesta correcta es: ' + pregunta.opciones[pregunta.correcta];
    }

    feedback.classList.remove('oculto');

    // Mostrar botón siguiente
    botonesElementos.siguiente.classList.remove('oculto');

    // Si es la última pregunta, cambiar texto del botón
    if (estadoTest.preguntaActual === preguntas.length - 1) {
        botonesElementos.siguiente.textContent = 'Ver Resultados';
    }
}

/**
 * Muestra la pantalla de resultados finales
 */
function mostrarResultados() {
    // Cambiar pantalla
    cambiarPantalla('resultados');

    // Calcular estadísticas
    const correctas = estadoTest.respuestasCorrectas;
    const incorrectas = estadoTest.respuestasIncorrectas;
    const total = preguntas.length;
    const porcentaje = Math.round((correctas / total) * 100);

    // Actualizar puntuación
    document.getElementById('puntuacion-final').textContent = correctas;
    document.getElementById('correctas-final').textContent = correctas;
    document.getElementById('incorrectas-final').textContent = incorrectas;
    document.getElementById('porcentaje-final').textContent = porcentaje + '%';

    // Mostrar mensaje personalizado
    const mensajeDiv = document.getElementById('mensaje-personalizado');
    const textoMensaje = document.getElementById('texto-mensaje');

    let mensaje = '';
    let clase = '';

    if (correctas >= 8) {
        mensaje = '¡Excelente! Dominas el tema completamente. ¡Felicitaciones!';
        clase = 'excelente';
    } else if (correctas >= 5) {
        mensaje = '¡Bien hecho! Vas por buen camino, sigue practicando.';
        clase = 'bueno';
    } else {
        mensaje = 'Necesitas repasar más. No desistas, ¡inténtalo de nuevo!';
        clase = 'necesita-repaso';
    }

    mensajeDiv.className = 'mensaje-personalizado ' + clase;
    textoMensaje.textContent = mensaje;

    // Cambiar texto del botón reiniciar
    botonesElementos.siguiente.textContent = 'Siguiente Pregunta';
}

/**
 * Reinicia el test completamente
 */
function reiniciarTest() {
    cambiarPantalla('inicio');
    iniciarTest();
}

/**
 * Cambia la pantalla visible
 */
function cambiarPantalla(nombrePantalla) {
    // Ocultar todas las pantallas
    Object.values(pantallasElementos).forEach(pantalla => {
        pantalla.classList.remove('activa');
    });

    // Mostrar la pantalla solicitada
    if (nombrePantalla === 'inicio') {
        pantallasElementos.inicio.classList.add('activa');
    } else if (nombrePantalla === 'test') {
        pantallasElementos.test.classList.add('activa');
    } else if (nombrePantalla === 'resultados') {
        pantallasElementos.resultados.classList.add('activa');
    }
}

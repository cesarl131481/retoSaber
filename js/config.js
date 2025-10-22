// ================================================
// CONFIGURACIÓN CENTRALIZADA
// ================================================
// EDITA AQUÍ todos los textos y rutas de archivos

const CONFIG = {
    // ============================================
    // MODELO 3D
    // ============================================
    model: {
        path: 'assets/models/zeb.glb'
    },

    // ============================================
    // SECCIÓN 1: CONTEXTO
    // ============================================
    section1: {
        texts: [
            // TEXTO 0: Propósito
          "Esta actividad tiene como propósito fortalecer tu razonamiento"+ 
            " cuantitativo mediante el análisis de datos generados por modelos"+ 
            " de machine learning que detectan distintos tipos de movimiento de un dispositivo."+
            " Deberás comparar dos modelos, interpretar sus resultados y tomar decisiones"+
            " fundamentadas en evidencias numéricas, tal como se espera en la competencia de"+
            " Razonamiento Cuantitativo de las pruebas Saber Pro.",

            // TEXTO 1: Contexto
            "Imagina que haces parte de un equipo universitario que colabora con una"+
            " empresa tecnológica para diseñar un sistema de detección de movimiento en"+
            " dispositivos electrónicos. El objetivo del sistema es reconocer automáticamente"+
            " el tipo de manipulación que recibe un celular o sensor, con el fin de mejorar la"+
            " seguridad, la interacción con el usuario o el control de procesos."+
            " El modelo de machine learning fue entrenado para reconocer cuatro tipos de"+
            " movimiento del dispositivo:"+
            "• Idle: el dispositivo permanece quieto sobre una superficie (por ejemplo, un escritorio)."+
            "• Snake: el dispositivo se desliza en la superficie, como si siguiera un patrón en forma de 'S'."+
            "• Wave: el dispositivo se mueve de lado a lado, como si saludara o indicara una alerta."+
            "• UpDown: el dispositivo se mueve hacia arriba y hacia abajo, como si respondiera a una pulsación o vibración repetida."+
            "        "+
            " Tu equipo debe evaluar y comparar dos modelos de inteligencia artificial"+
            " (Modelo A y Modelo B) que realizan esta detección. Ambos modelos entregan sus"+
            " predicciones en tiempo real y puedes acceder a ellos mediante códigos QR."+
            " Tu misión es determinar cuál modelo ofrece resultados más confiables y justificar"+
            " tu decisión con base en razonamiento cuantitativo."

        ]
    },

    // ============================================
    // SECCIÓN 2: EXPERIMENTACIÓN
    // ============================================
    section2: {
        gifs: [
            {
                title: 'Experimento 1',
                src: 'assets/gifs/experimento1.gif',
                instruction: "En construcción"
            },
            {
                title: 'Experimento 2',
                src: 'assets/gifs/experimento2.gif',
                instruction: `En construcción`
            },
            {
                title: 'Experimento 3',
                src: 'assets/gifs/experimento3.gif',
                instruction: `En construcción`
            }
        ],

        qrs: [
            {
                title: 'Modelo IA 1',
                src: 'assets/images/qr1.jpeg',
                link: 'https://ejemplo.com/modelo1'  // URL del modelo
            },
            {
                title: 'Modelo IA 2',
                src: 'assets/images/qr2.jpeg',
                link: 'https://ejemplo.com/modelo2'  // URL del modelo
            }
        ]
    },

    // ============================================
    // CONFIGURACIÓN DE VOZ
    // ============================================
    speech: {
        rate: 1,      // Velocidad (0.1 - 10)
        pitch: 1,     // Tono (0 - 2)
        volume: 1,    // Volumen (0 - 1)
        lang: 'es-ES' // Idioma preferido
    }
};
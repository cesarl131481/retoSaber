// ================================================
// SÍNTESIS DE VOZ - SECCIÓN 2
// ================================================

const Section2Speaker = (() => {
    const synth = window.speechSynthesis;
    let voices = [];

    // Inicializar
    function init() {
        loadVoices();
        
        if (synth.onvoiceschanged !== undefined) {
            synth.onvoiceschanged = loadVoices;
        }
    }

    // Cargar voces disponibles
    function loadVoices() {
        voices = synth.getVoices();
        
        // Filtrar voces en español
        const spanishVoices = voices.filter(v => v.lang.startsWith('es'));
        if (spanishVoices.length > 0) {
            voices = spanishVoices;
        }
    }

    // Hablar (llamado desde section2-videos.js)
    function speak(text) {
        if (!text || !text.trim()) {
            console.error('No hay texto para reproducir');
            return;
        }

        // Cancelar si ya está hablando
        if (synth.speaking) {
            synth.cancel();
        }

        const utterance = new SpeechSynthesisUtterance(text);

        // Configurar voz
        const spanishVoice = voices.find(v => v.lang.startsWith(CONFIG.speech.lang.substring(0, 2)));
        if (spanishVoice) {
            utterance.voice = spanishVoice;
        }

        // Configurar parámetros
        utterance.rate = CONFIG.speech.rate;
        utterance.pitch = CONFIG.speech.pitch;
        utterance.volume = CONFIG.speech.volume;

        // Eventos
        utterance.onstart = () => {
            console.log('Reproduciendo instrucción...');
        };

        utterance.onend = () => {
            console.log('Instrucción finalizada');
        };

        utterance.onerror = (e) => {
            console.error('Error en síntesis de voz:', e);
        };

        synth.speak(utterance);
    }

    // Detener
    function stop() {
        synth.cancel();
    }

    // API pública
    return {
        init,
        speak,
        stop
    };
})();

// Inicializar
Section2Speaker.init();
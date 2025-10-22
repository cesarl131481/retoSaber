// ================================================
// SÍNTESIS DE VOZ - SECCIÓN 1
// ================================================

const Section1Speaker = (() => {
    const synth = window.speechSynthesis;
    let voices = [];
    let currentUtterance = null;

    // Inicializar
    function init() {
        loadVoices();
        
        if (synth.onvoiceschanged !== undefined) {
            synth.onvoiceschanged = loadVoices;
        }

        attachEventListeners();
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

    // Adjuntar eventos a botones
    function attachEventListeners() {
        const buttons = document.querySelectorAll('#section1 .speech-btn');
        
        buttons.forEach(btn => {
            btn.addEventListener('click', () => {
                const textIndex = parseInt(btn.dataset.textIndex);
                speak(textIndex);
            });
        });
    }

    // Hablar
    function speak(textIndex) {
        const text = CONFIG.section1.texts[textIndex];

        if (!text || !text.trim()) {
            console.error('No hay texto configurado para el índice:', textIndex);
            return;
        }

        // Cancelar si ya está hablando
        if (synth.speaking) {
            synth.cancel();
        }

        currentUtterance = new SpeechSynthesisUtterance(text);

        // Configurar voz
        const spanishVoice = voices.find(v => v.lang.startsWith(CONFIG.speech.lang.substring(0, 2)));
        if (spanishVoice) {
            currentUtterance.voice = spanishVoice;
        }

        // Configurar parámetros
        currentUtterance.rate = CONFIG.speech.rate;
        currentUtterance.pitch = CONFIG.speech.pitch;
        currentUtterance.volume = CONFIG.speech.volume;

        // Eventos
        currentUtterance.onstart = () => {
            console.log('Reproduciendo audio...');
        };

        currentUtterance.onend = () => {
            console.log('Audio finalizado');
        };

        currentUtterance.onerror = (e) => {
            console.error('Error en síntesis de voz:', e);
        };

        synth.speak(currentUtterance);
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

// Inicializar cuando el DOM esté listo
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', Section1Speaker.init);
} else {
    Section1Speaker.init();
}
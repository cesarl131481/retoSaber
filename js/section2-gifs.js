// ================================================
// CONTROL DE GIFs - SECCIÓN 2
// ================================================

const Section2Gifs = (() => {
    
    // Inicializar
    function init() {
        const container = document.getElementById('gifs-container');
        if (!container) return;

        // Generar HTML de GIFs
        CONFIG.section2.gifs.forEach((gif, index) => {
            const gifItem = createGifElement(gif, index);
            container.appendChild(gifItem);
        });
    }

    // Crear elemento de GIF
    function createGifElement(gifData, index) {
        const div = document.createElement('div');
        div.className = 'gif-item';
        div.innerHTML = `
            <h3>${gifData.title}</h3>
            <img src="${gifData.src}" alt="${gifData.title}">
            <div class="gif-controls">
                <button class="gif-btn" data-index="${index}">
                    🔊 Escuchar Instrucción
                </button>
            </div>
        `;

        // Botón de instrucción
        const instructionBtn = div.querySelector('.gif-btn');
        instructionBtn.addEventListener('click', () => {
            Section2Speaker.speak(gifData.instruction);
        });

        return div;
    }

    // API pública
    return {
        init
    };
})();

// Inicializar cuando el DOM esté listo
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', Section2Gifs.init);
} else {
    Section2Gifs.init();
}
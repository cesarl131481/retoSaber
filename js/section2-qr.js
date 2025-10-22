// ================================================
// MANEJO DE CÓDIGOS QR - SECCIÓN 2
// ================================================

const Section2QR = (() => {
    
    // Inicializar
    function init() {
        const container = document.getElementById('qr-container');
        if (!container) return;

        // Generar HTML de QRs
        CONFIG.section2.qrs.forEach((qr, index) => {
            const qrItem = createQRElement(qr, index);
            container.appendChild(qrItem);
        });
    }

    // Crear elemento de QR
    function createQRElement(qrData, index) {
        const div = document.createElement('div');
        div.className = 'qr-item';
        div.innerHTML = `
            <img src="${qrData.src}" alt="${qrData.title}">
            <p>${qrData.title}</p>
        `;

        // Evento click para abrir link
        div.addEventListener('click', () => {
            if (qrData.link) {
                window.open(qrData.link, '_blank');
            }
        });

        // Cursor pointer
        div.style.cursor = qrData.link ? 'pointer' : 'default';

        return div;
    }

    // API pública
    return {
        init
    };
})();

// Inicializar cuando el DOM esté listo
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', Section2QR.init);
} else {
    Section2QR.init();
}
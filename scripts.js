document.addEventListener('DOMContentLoaded', () => {
    const searchBtn = document.getElementById('search-btn');
    const downloadBtn = document.getElementById('download-btn');

    // Eventos de clique (Simulação)
    searchBtn.addEventListener('click', () => {
        console.log('Iniciando busca...');
        // Aqui você integrará com sua lógica de busca no Electron
    });

    downloadBtn.addEventListener('click', () => {
        console.log('Iniciando download de todos...');
        // Aqui você integrará com sua lógica de download no Electron
    });
});

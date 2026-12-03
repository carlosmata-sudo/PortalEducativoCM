const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);

const isDesktopSite = /Version\/\d+\.\d+\.\d+\.\d+.*Safari\/\d+/.test(navigator.userAgent) && !/Mobile\/\w+/.test(navigator.userAgent);

const miElemento = document.querySelector('.mi-elemento');

if(/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)) {
    miElemento.classList.add('mostrar');
} else {
    miElemento.classList.remove('mostrar');
}
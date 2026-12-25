(() => {
    const measurementId = 'G-83Z6ZZ13GJ';
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + measurementId;

    window.dataLayer = window.dataLayer || [];
    function gtag() {
        window.dataLayer.push(arguments);
    }

    gtag('js', new Date());
    gtag('config', measurementId);
    document.head.appendChild(script);
})();

document.querySelectorAll('[data-print]').forEach((button) => {
    button.addEventListener('click', () => window.print());
});

// Open the common questions so that they appear on paper.
window.addEventListener('beforeprint', () => {
    document.querySelectorAll('details').forEach((item) => { item.open = true; });
});

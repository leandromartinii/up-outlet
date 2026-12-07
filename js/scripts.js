
// Ativa as animações quando a página carregar
document.body.classList.add("js-enabled");

const elementos = document.querySelectorAll(".reveal");

const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
            entrada.target.classList.add("visible");
            observador.unobserve(entrada.target);
        }
    });
}, {
    threshold: 0.12
});

elementos.forEach((elemento) => {
    observador.observe(elemento);
});

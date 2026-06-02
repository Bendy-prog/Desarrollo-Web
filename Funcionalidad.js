document.addEventListener("DOMContentLoaded", () => {

    const estilosEfecto = document.createElement("style");
    estilosEfecto.textContent = `
        .revelar-oculto {
            opacity: 0;
            transform: translateY(30px);
            transition: opacity 0.6s ease-in-out, transform 0.6s ease-in-out;
            will-change: opacity, transform;
        }
        .revelar-visible {
            opacity: 1;
            transform: translateY(0);
        }
    `;
    document.head.appendChild(estilosEfecto);

    const elementosAAnimar = document.querySelectorAll('.bloque-informativo, .contenedor-tabla, .fuente-card, .seccion-intro, .contenedor-imagen-principal, .hito');

    const opciones = {
        root: null,
        rootMargin: "-40px 0px -40px 0px",
        threshold: 0.1
    };

    const observador = new IntersectionObserver((entradas) => {
        entradas.forEach(entrada => {
            if (entrada.isIntersecting) {
                entrada.target.classList.add('revelar-visible');
            } else {
                entrada.target.classList.remove('revelar-visible');
            }
        });
    }, opciones);

    elementosAAnimar.forEach(elemento => {
        elemento.classList.add('revelar-oculto');
        observador.observe(elemento);
    });

});
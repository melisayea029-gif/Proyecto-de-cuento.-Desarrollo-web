const ranita = document.querySelector("#ranita");
const cuentos = document.querySelectorAll(".cuento");

let cuentoActual = null;

function moverRanita() {
    if (!ranita || cuentos.length === 0) return;

    const maximo = Math.max(1, document.body.scrollHeight - window.innerHeight);
    const progreso = window.scrollY / maximo;

    const puntodeLectura = window.innerHeight * progreso;

    let masCercano = null;
    let menorDistancia = Infinity;

    cuentos.forEach((cuento) => {
        const caja = cuento.getBoundingClientRect();
        const centroDelCuento = caja.top + caja.height / 2;
        const distancia = Math.abs(centroDelCuento - puntodeLectura);

        if (distancia < menorDistancia) {
            menorDistancia = distancia;
            masCercano = cuento;
        }
    });

    if (masCercano === cuentoActual) return;
    cuentoActual = masCercano;

    const nenufar = masCercano.querySelector(".nenufar");
    const lugar = nenufar.getBoundingClientRect();

    ranita.style.left = lugar.left + window.scrollX + lugar.width / 2 + "px";
    ranita.style.top = lugar.top + window.scrollY + lugar.height / 2 + "px";

    ranita.classList.remove("saltando");
    void ranita.offsetWidth;
    ranita.classList.add("saltando");
}

    window.addEventListener("scroll", moverRanita);
    window.addEventListener("load", moverRanita);
    window.addEventListener("resize",() => {
        cuentoActual = null;
        moverRanita();
    });
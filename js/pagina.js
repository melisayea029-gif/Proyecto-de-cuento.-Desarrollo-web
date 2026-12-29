//rana que salta
//se busca a la rana en el documento y a todos los cuentos
const ranita = document.querySelector("#ranita");
const cuentos = document.querySelectorAll(".cuento");

//variable para guardar el cuento actual
let cuentoActual = null;

function moverRanita() {
    //si no hay cuentos o no hay ranita, no se hace nada
    if (!ranita || cuentos.length === 0) return;

    //calcula cuanto se ha desplazado la página y el punto de lectura
    const maximo = Math.max(1, document.body.scrollHeight - window.innerHeight);
    const progreso = window.scrollY / maximo;

    //calcula el punto de lectura en la pantalla
    const puntodeLectura = window.innerHeight * progreso;

    //busca el cuento más cercano al punto de lectura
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

    //si el cuento más cercano es el mismo que el actual, no se hace nada
    if (masCercano === cuentoActual) return;
    cuentoActual = masCercano;


    //se busca el nenufar dentro del cuento más cercano y se calcula su posición
    const nenufar = masCercano.querySelector(".nenufar");
    const lugar = nenufar.getBoundingClientRect();

    
    //se mueve la rana al centro del nenufar y se hace saltar
    ranita.style.left = lugar.left + window.scrollX + lugar.width / 2 + "px";
    ranita.style.top = lugar.top + window.scrollY + lugar.height / 2 + "px";

    //se hace saltar la rana quitando y agregando la clase "saltando"
    ranita.classList.remove("saltando");
    void ranita.offsetWidth;
    ranita.classList.add("saltando");
}

    //se agregan los eventos para mover la rana al hacer scroll, al cargar la página y al redimensionar la ventana
    window.addEventListener("scroll", moverRanita);
    window.addEventListener("load", moverRanita);
    window.addEventListener("resize",() => {
        cuentoActual = null;
        moverRanita();
    });
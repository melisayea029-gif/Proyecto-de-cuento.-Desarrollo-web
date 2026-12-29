const login = document.querySelector("#login");
const cuenta = document.querySelector("#cuenta");
const formLogin = document.querySelector("#form-login");
const formCuento = document.querySelector("#form-cuento");
const saludo = document.querySelector("#saludo");
const botonSalir = document.querySelector("#boton-salir");
const listaCuentos = document.querySelector("#lista-cuentos");

function obtenerCuentos() {
    const guardado = localStorage.getItem("misCuentos");
    return guardado ? JSON.parse(guardado) : [];
}

function mostrarCuentos() {
    const cuentos = obtenerCuentos();
    listaCuentos.innerHTML = "";

    if (cuentos.length === 0) {
        listaCuentos.textContent = "Todavía no subiste ningún cuento.";
        return;
    }

    cuentos.forEach((cuento) => {
        const articulo = document.createElement("article");
        articulo.classList.add("mi-cuento");

        const titulo = document.createElement("h3");
        titulo.textContent = cuento.titulo;

        const texto = document.createElement("p");
        texto.textContent = cuento.texto;

        articulo.append(titulo, texto);
        listaCuentos.appendChild(articulo);
        });
    }

        function mostrarPantalla() {
            const usuario = localStorage.getItem("usuario");

            if (usuario) {
                login.hidden = true;
                cuenta.hidden = false;
                saludo.textContent = `¡Hola, ${usuario}!`;
                mostrarCuentos();
            }  else {
                login.hidden = false;
                cuenta.hidden = true;
            }
        }

        formLogin.addEventListener("submit", (evento) => {
            evento.preventDefault();
            const nombre= document.querySelector("#nombre").value.trim();
            if (nombre === "") return;

            localStorage.setItem("usuario", nombre);
            formLogin.reset();
            mostrarPantalla();
        });

        botonSalir.addEventListener("click", () => {
            localStorage.removeItem("usuario");
            mostrarPantalla();
        });

        formCuento.addEventListener("submit", (evento) => {
            evento.preventDefault();
            const titulo = document.querySelector("#titulo").value.trim();
            const texto = document.querySelector("#texto").value.trim();
            if (titulo === "" || texto === "") return;

            const cuentos = obtenerCuentos();
            cuentos.push({ titulo: titulo, texto: texto });
            localStorage.setItem("misCuentos", JSON.stringify(cuentos));

            formCuento.reset();
            mostrarCuentos();
        });

        mostrarPantalla();
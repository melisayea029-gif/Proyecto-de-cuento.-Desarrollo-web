//lIBROS DE OPEN LIBRARY

//se busca el estante donde van a ir los libros
const estante = document.querySelector("#libros-contenido");

async function traerLibros() {
    //si no tiene estante no se hace nada
    if (!estante) return;

    try {
        //la dirección del pedido
    const direccion =
        "https://openlibrary.org/search.json?q=cuentos+infantiles+language:spa&limit=20&fields=key,title,author_name,cover_i";

    //pedimos y esperamos respuesta
    const respuesta = await fetch(direccion);

    //si hubo error se avisa
    if (!respuesta.ok) {
        throw new Error("Open Library respondió con el error " + respuesta.status);
    }

    //el json se convierte en datos de JS
    const datos = await respuesta.json();

    //quedamos con aquetos con portada y un máximo de 6
    const libros = datos.docs.filter((libro) => libro.cover_i).slice(0, 6);

    //se vacia el estante
    estante.innerHTML = "";

    if (libros.length === 0) {
        estante.textContent = "No encontramos libros por ahora.";
        return;
    }

    //se arma una tarjeta por cada libro
    libros.forEach((libro) => {
        const tarjeta = document.createElement("article");
        tarjeta.classList.add("libro");

        const tapa = document.createElement("img");
        tapa.src = "https://covers.openlibrary.org/b/id/" + libro.cover_i + "-M.jpg";
        tapa.alt = "Tapa del libro " + libro.title;

        const titulo = document.createElement("h3");
        titulo.textContent = libro.title;

        const autor = document.createElement("p");
        autor.textContent = libro.author_name ? libro.author_name[0] : "Autor desconocido";

        const enlace = document.createElement("a");
        enlace.href = "https://openlibrary.org" + libro.key;
        enlace.target = "_blank";
        enlace.rel = "noopener";
        enlace.textContent = "Ver libro";

        tarjeta.append(tapa, titulo, autor, enlace);
        estante.appendChild(tarjeta);
    });

    } catch (error) {
    estante.textContent = "No pudimos traer los libros ahora. Probá más tarde.";
    console.error(error);
    }
}

//se ejecuta la funcion al abrir la página
traerLibros();
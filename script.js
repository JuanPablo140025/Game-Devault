let juegos = [
    { nombre: "God of War", plataforma: "PlayStation", precio: 60, rating: 9.8, disponible: true },
    { nombre: "Halo Infinite", plataforma: "Xbox", precio: 50, rating: 8.5, disponible: true },
    { nombre: "Zelda BOTW", plataforma: "Nintendo", precio: 70, rating: 9.9, disponible: true },
    { nombre: "FIFA 24", plataforma: "PlayStation", precio: 55, rating: 8.2, disponible: false },
    { nombre: "Cyberpunk 2077", plataforma: "PC", precio: 40, rating: 8.9, disponible: true },
    { nombre: "Elden Ring", plataforma: "PlayStation", precio: 65, rating: 9.7, disponible: true }
];


// Mostrar juegos en pantalla
function mostrar(lista) {
    let contenedor = document.getElementById("listaJuegos");
    contenedor.innerHTML = "";

    lista.forEach(juego => {
        contenedor.innerHTML += `
            <div class="card ${!juego.disponible ? "no-disponible" : ""}">
                <h3>${juego.nombre}</h3>
                <p>🎮 ${juego.plataforma}</p>
                <p>💰 $${juego.precio}</p>
                <p>⭐ ${juego.rating}</p>
                <p>${juego.disponible ? "Disponible" : "Agotado"}</p>
            </div>
        `;
    });
}


// Destacados
function mostrarDestacados(lista) {
    let contenedor = document.getElementById("destacados");
    contenedor.innerHTML = "";

    let top = lista
        .sort((a, b) => b.rating - a.rating)
        .slice(0, 3);

    top.forEach(juego => {
        contenedor.innerHTML += `
            <div class="card">
                <h3>${juego.nombre}</h3>
                <p>⭐ ${juego.rating}</p>
            </div>
        `;
    });
}


// Filtros combinados
function aplicarFiltros() {
    let plataforma = document.getElementById("plataforma").value;
    let min = document.getElementById("minPrecio").value;
    let max = document.getElementById("maxPrecio").value;

    let resultado = juegos.filter(juego => {
        return (
            (plataforma === "" || juego.plataforma === plataforma) &&
            (min === "" || juego.precio >= min) &&
            (max === "" || juego.precio <= max)
        );
    });

    mostrar(resultado);
    mostrarDestacados(resultado);

    // ⚠️ alerta con some
    if (resultado.some(j => !j.disponible)) {
        console.log("⚠️ Hay juegos agotados en este filtro");
    }
}


// Buscar con find
function buscar() {
    let nombre = document.getElementById("buscar").value;

    let juego = juegos.find(j => j.nombre === nombre);

    if (juego) {
        mostrar([juego]);
        mostrarDestacados([juego]);

        // Mostrar botón volver
        document.getElementById("volverBtn").style.display = "inline-block";

    } else {
        alert("Juego no encontrado");
    }
}

// Return
function volverInicio() {
    mostrar(juegos);
    mostrarDestacados(juegos);

    // Ocultar botón
    document.getElementById("volverBtn").style.display = "none";

    // Limpiar buscador
    document.getElementById("buscar").value = "";
}

// Inicial
mostrar(juegos);
mostrarDestacados(juegos);
let juegos = [
    { nombre: "God of War", plataforma: "PlayStation", precio: 60, rating: 9.8, disponible: true },
    { nombre: "Halo Infinite", plataforma: "Xbox", precio: 50, rating: 8.5, disponible: true },
    { nombre: "Zelda BOTW", plataforma: "Nintendo", precio: 70, rating: 9.9, disponible: true },
    { nombre: "FIFA 24", plataforma: "PlayStation", precio: 55, rating: 8.2, disponible: false },
    { nombre: "Cyberpunk 2077", plataforma: "PC", precio: 40, rating: 8.9, disponible: true },
    { nombre: "Elden Ring", plataforma: "PlayStation", precio: 65, rating: 9.7, disponible: true },

    // Juego gratis (precio 0) para cumplir la regla especial
    { nombre: "Rocket League", plataforma: "PC", precio: 0, rating: 9.0, disponible: true }
];


// Mostrar juegos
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

    // copiamos array para NO modificar original
    let top = [...lista]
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


// Filtros
function aplicarFiltros() {
    let plataforma = document.getElementById("plataforma").value;

    // convertir explícitamente a Number
    let minInput = document.getElementById("minPrecio").value;
    let maxInput = document.getElementById("maxPrecio").value;

    let min = minInput === "" ? "" : Number(minInput);
    let max = maxInput === "" ? "" : Number(maxInput);

    let resultado = juegos.filter(juego => {

        // regla especial: si vale 0 entra siempre
        if (juego.precio === 0) return true;

        return (
            (plataforma === "" || juego.plataforma === plataforma) &&
            (min === "" || juego.precio >= min) &&
            (max === "" || juego.precio <= max)
        );
    });

    mostrar(resultado);
    mostrarDestacados(resultado);

    // some()
    if (resultado.some(j => !j.disponible)) {
        console.log("⚠️ Hay juegos agotados en este filtro");
    }
}


// Buscar
function buscar() {
    let nombre = document.getElementById("buscar").value.trim().toLowerCase();

    let juego = juegos.find(
        j => j.nombre.toLowerCase() === nombre
    );

    if (juego) {
        mostrar([juego]);
        mostrarDestacados([juego]);
        document.getElementById("volverBtn").style.display = "inline-block";
    } else {
        alert("Juego no encontrado");
    }
}


// Volver
function volverInicio() {
    mostrar(juegos);
    mostrarDestacados(juegos);

    document.getElementById("volverBtn").style.display = "none";
    document.getElementById("buscar").value = "";
    document.getElementById("plataforma").value = "";
    document.getElementById("minPrecio").value = "";
    document.getElementById("maxPrecio").value = "";
}


// Inicial
mostrar(juegos);
mostrarDestacados(juegos);

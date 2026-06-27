var frutas = [
  { nombre: "Banana",   precio: 350, icono: "🍌" },
  { nombre: "Manzana",  precio: 480, icono: "🍎" },
  { nombre: "Naranja",  precio: 420, icono: "🍊" },
  { nombre: "Uva",      precio: 900, icono: "🍇" },
  { nombre: "Sandía",   precio: 650, icono: "🍉" },
  { nombre: "Frutilla", precio: 1100, icono: "🍓" }
];

var contenedor = document.getElementById("flex-container");

function renderizar(lista, resaltarBaratas) {
  contenedor.innerHTML = "";

  lista.forEach(function(fruta) {
    var div = document.createElement("div");
    div.className = "flex-card";

    if (resaltarBaratas && fruta.precio < 500) {
      div.classList.add("destacada");
    }

    div.innerHTML =
      '<div class="icono">' + fruta.icono + '</div>' +
      '<h3>' + fruta.nombre + '</h3>' +
      '<p>$' + fruta.precio + '</p>';

    contenedor.appendChild(div);
  });
}

document.getElementById("btn-orden-az").addEventListener("click", function() {
  var copia = frutas.slice().sort(function(a, b) {
    return a.nombre.localeCompare(b.nombre);
  });
  renderizar(copia, false);
});

document.getElementById("btn-orden-precio").addEventListener("click", function() {
  var copia = frutas.slice().sort(function(a, b) {
    return a.precio - b.precio;
  });
  renderizar(copia, false);
});

document.getElementById("btn-resaltar").addEventListener("click", function() {
  renderizar(frutas, true);
});

renderizar(frutas, false);
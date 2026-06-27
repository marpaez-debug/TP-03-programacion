var personas = [];

var tbody = document.getElementById("tabla-personas");
var sinDatos = document.getElementById("sin-datos");
var mensajeError = document.getElementById("mensaje-error");

function calcularIMC(peso, altura) {
  return (peso / (altura * altura)).toFixed(2);
}

function renderizarTabla() {
  tbody.innerHTML = "";

  if (personas.length === 0) {
    sinDatos.style.display = "block";
  } else {
    sinDatos.style.display = "none";
  }

  personas.forEach(function(persona, indice) {
    var fila = document.createElement("tr");
    var imc = calcularIMC(persona.peso, persona.altura);

    fila.innerHTML =
      "<td>" + persona.nombre + "</td>" +
      "<td>" + persona.apellido + "</td>" +
      "<td>" + persona.edad + "</td>" +
      "<td>" + persona.altura + "</td>" +
      "<td>" + persona.peso + "</td>" +
      "<td>" + imc + "</td>" +
      '<td><button class="btn-eliminar" data-indice="' + indice + '">Eliminar</button></td>';

    tbody.appendChild(fila);
  });

  var botonesEliminar = document.querySelectorAll(".btn-eliminar");
  botonesEliminar.forEach(function(boton) {
    boton.addEventListener("click", function() {
      var i = parseInt(boton.getAttribute("data-indice"));
      personas.splice(i, 1);
      renderizarTabla();
    });
  });
}

document.getElementById("btn-agregar").addEventListener("click", function() {
  var nombre = document.getElementById("nombre").value.trim();
  var apellido = document.getElementById("apellido").value.trim();
  var edad = document.getElementById("edad").value;
  var altura = document.getElementById("altura").value;
  var peso = document.getElementById("peso").value;

  if (nombre === "" || apellido === "" || edad === "" || altura === "" || peso === "") {
    mensajeError.textContent = "Completá todos los campos antes de agregar.";
    return;
  }
if (parseFloat(edad) <= 0 || parseFloat(altura) <= 0 || parseFloat(peso) <= 0) {
    mensajeError.textContent = "Edad, altura y peso deben ser valores mayores a cero.";
    return;
  }

  mensajeError.textContent = "";
  mensajeError.style.color = "#2e7d32";

  personas.push({
    nombre: nombre,
    apellido: apellido,
    edad: edad,
    altura: parseFloat(altura),
    peso: parseFloat(peso)
  });

  renderizarTabla();
 mensajeError.textContent = "Persona agregada correctamente.";
 mensajeError.style.color = "#2e7d32";

  document.getElementById("nombre").value = "";
  document.getElementById("apellido").value = "";
  document.getElementById("edad").value = "";
  document.getElementById("altura").value = "";
  document.getElementById("peso").value = "";
});

renderizarTabla();
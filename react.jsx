var useState = React.useState;

function calcularIMC(peso, altura) {
  return (peso / (altura * altura)).toFixed(2);
}

function Formulario(props) {
  var onAgregar = props.onAgregar;

  var nombreState = useState("");
  var nombre = nombreState[0];
  var setNombre = nombreState[1];

  var apellidoState = useState("");
  var apellido = apellidoState[0];
  var setApellido = apellidoState[1];

  var edadState = useState("");
  var edad = edadState[0];
  var setEdad = edadState[1];

  var alturaState = useState("");
  var altura = alturaState[0];
  var setAltura = alturaState[1];

  var pesoState = useState("");
  var peso = pesoState[0];
  var setPeso = pesoState[1];

  var errorState = useState("");
  var error = errorState[0];
  var setError = errorState[1];

  function manejarSubmit() {
    if (nombre.trim() === "" || apellido.trim() === "" || edad === "" || altura === "" || peso === "") {
      setError("Completá todos los campos antes de agregar.");
      return;
    }
    
if (parseFloat(edad) <= 0 || parseFloat(altura) <= 0 || parseFloat(peso) <= 0) {
  setError("Edad, altura y peso deben ser valores mayores a cero.");
  return;
}
    setError("");

    onAgregar({
      nombre: nombre,
      apellido: apellido,
      edad: edad,
      altura: parseFloat(altura),
      peso: parseFloat(peso)
    });

    setNombre("");
    setApellido("");
    setEdad("");
    setAltura("");
    setPeso("");
  }

  return (
    <div>
      <div className="formulario">
        <div className="campo">
          <label>Nombre</label>
          <input type="text" value={nombre} onChange={function(e) { setNombre(e.target.value); }} placeholder="Ej: Juan" />
        </div>
        <div className="campo">
          <label>Apellido</label>
          <input type="text" value={apellido} onChange={function(e) { setApellido(e.target.value); }} placeholder="Ej: Pérez" />
        </div>
        <div className="campo">
          <label>Edad</label>
          <input type="number" value={edad} onChange={function(e) { setEdad(e.target.value); }} placeholder="Años" />
        </div>
        <div className="campo">
          <label>Altura (m)</label>
          <input type="number" step="0.01" value={altura} onChange={function(e) { setAltura(e.target.value); }} placeholder="Ej: 1.75" />
        </div>
        <div className="campo">
          <label>Peso (kg)</label>
          <input type="number" step="0.1" value={peso} onChange={function(e) { setPeso(e.target.value); }} placeholder="Ej: 70" />
        </div>
        <button onClick={manejarSubmit}>Agregar persona</button>
      </div>
      {error !== "" && <p style={{ color: "#d9534f", fontSize: "0.9rem" }}>{error}</p>}
    </div>
  );
}

function TablaPersonas(props) {
  var personas = props.personas;
  var onEliminar = props.onEliminar;

  if (personas.length === 0) {
    return <p className="sin-datos">Todavía no agregaste ninguna persona.</p>;
  }

  return (
    <table>
      <thead>
        <tr>
          <th>Nombre</th>
          <th>Apellido</th>
          <th>Edad</th>
          <th>Altura (m)</th>
          <th>Peso (kg)</th>
          <th>IMC</th>
          <th>Acción</th>
        </tr>
      </thead>
      <tbody>
        {personas.map(function(persona, indice) {
          return (
            <tr key={indice}>
              <td>{persona.nombre}</td>
              <td>{persona.apellido}</td>
              <td>{persona.edad}</td>
              <td>{persona.altura}</td>
              <td>{persona.peso}</td>
              <td>{calcularIMC(persona.peso, persona.altura)}</td>
              <td>
                <button className="btn-eliminar" onClick={function() { onEliminar(indice); }}>
                  Eliminar
                </button>
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

function App() {
  var personasState = useState([]);
  var personas = personasState[0];
  var setPersonas = personasState[1];

  function agregarPersona(nuevaPersona) {
    setPersonas(personas.concat([nuevaPersona]));
  }

  function eliminarPersona(indice) {
    var copia = personas.slice();
    copia.splice(indice, 1);
    setPersonas(copia);
  }

  return (
    <div>
      <h2>Nueva persona</h2>
      <Formulario onAgregar={agregarPersona} />
      <TablaPersonas personas={personas} onEliminar={eliminarPersona} />
    </div>
  );
}

var raiz = ReactDOM.createRoot(document.getElementById("root"));
raiz.render(<App />);
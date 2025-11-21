import { useState } from "react";
import { sumar } from "./service/service";

function App() {

  const [val1, setVal1] = useState("");
  const [val2, setVal2] = useState("");
  const [resultado, setResultado] = useState(null);

  const handleSumar = async () => {
    try {
      const data = await sumar({
        val1: Number(val1),
        val2: Number(val2),
      });

      setResultado(data); 
    } catch (err) {
      console.error(err);
      alert("Error al conectar con el servidor");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Sumador React + Spring</h2>

      <input
        type="number"
        placeholder="Valor 1"
        value={val1}
        onChange={(e) => setVal1(e.target.value)}
      />

      <br /><br />

      <input
        type="number"
        placeholder="Valor 2"
        value={val2}
        onChange={(e) => setVal2(e.target.value)}
      />

      <br /><br />

      <button onClick={handleSumar}>Sumar</button>

      {resultado !== null && (
        <p>Resultado: <strong>{resultado}</strong></p>
      )}
    </div>
  );
}

export default App;

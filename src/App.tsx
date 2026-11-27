import { obtenerProductosDisponibles } from "./services/productoService";

function App() {

  return (
    <>
      <button onClick={async () => {
        const productosDeConsulta = await obtenerProductosDisponibles();
        console.log(productosDeConsulta)
      }}>
        Consulta
      </button>
    </>
  );
}

export default App;
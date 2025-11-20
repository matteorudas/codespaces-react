import { useEffect, useState } from 'react';
import Formulario from './Componentes/Formulario';
import TablaDatos from './Componentes/TablaDatos';

function App() {

  const [autenticacion, setAutenticacion] = useState(false);

  useEffect(() => {
    const sesionGuardada = localStorage.getItem("sesion-activa");
    if (sesionGuardada == "true") {
      setAutenticacion(true);
    }
  }, []);
  
  return (
    <>
    {!autenticacion && (<Formulario setAutenticacion={setAutenticacion}/>)}
    {autenticacion && (<TablaDatos setAutenticacion={setAutenticacion}/>)}
    </>
  );
}

export default App;

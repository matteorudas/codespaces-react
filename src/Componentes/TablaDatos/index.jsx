import React from 'react'
import { useEffect, useState } from 'react'
import "../../Estilos/TablaDatos.css";

const TablaDatos = ({ setAutenticacion }) => {

  const [albums, setAlbums] = useState([]);
  const [pagina, setPagina] = useState(0);
  const [cargando, setCargando] = useState(false);

  useEffect(() => {
    const cargarAlbums = async () => {
      setCargando(true);
      const response = await fetch(
        `https://jsonplaceholder.typicode.com/albums?_start=${pagina}&_limit=10`
      );
      const data = await response.json();
      setAlbums((prev) => [...prev, ...data]);
      setCargando(false);
    };
    cargarAlbums();
  }, [pagina]);

  return (
    <div className='tabla-container'>
      <button
        className='saliendo'
        onClick={() => setAutenticacion(false)} >
        Cerrar Sesion
      </button>
      <h2>Lista</h2>
      <table>
        <thead>
          <tr>
            <th>User ID</th>
            <th>ID</th>
            <th>Titulo</th>
          </tr>
        </thead>
        <tbody>
          {albums.map((item) => (
            <tr key={item.id}>
              <td>{item.userId}</td>
              <td>{item.id}</td>
              <td>{item.title}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <button className='vermas'
        onClick={() => setPagina(pagina + 10)}
        disabled={cargando} >
        {cargando ? "Cargando ..." : "Ver mas"}
      </button>
    </div>
  )
}

export default TablaDatos

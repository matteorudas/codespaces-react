import React from 'react'
import { useState } from 'react'
import "../../Estilos/Formulario.css";

const Formulario = ({ setAutenticacion }) => {

    const [usuario, setUsuario] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [cargando, setCargando] = useState(false);
    const [recordar, setRecordar] = useState(false);

    const USUARIO_VAL = "admin";
    const PASSWORD_VAL = "1234";

    const submitForm = (evento) => {
        evento.preventDefault();
        if (usuario === "" || password === "") {
            setError("Todos los campos son obligatorios ");
            return;
        }
        setCargando(true);
        setError("");

        setTimeout(() => {
            if (usuario === USUARIO_VAL && password === PASSWORD_VAL) {
                if (recordar) {
                    localStorage.setItem("sesion-activa", "true");
                }

                setAutenticacion(true);
            } else {
                setError("Usuario incorrecto. Intente de nuevo");
                setCargando(false);
            }
        }, 1600);
    };
    return (
        <div className="contenedor">
            <form onSubmit={submitForm}>
                <h1>Ingrese al sistema</h1>
                {error && <p className='error'>{error}</p>}

                <div>
                    <input
                        type='text'
                        placeholder='Usuario'
                        onChange={(e) => setUsuario(e.target.value)} />
                </div>
                <div>
                    <input
                        type='password'
                        placeholder='Contraseña'
                        onChange={(e) => setPassword(e.target.value)} />
                </div>
                <div className='recordar'>
                    <label>
                        <input
                            type='checkbox'
                            checked={recordar}
                            onChange={() => setRecordar(!recordar)}
                        />
                        ¿Recordar esta sesion ?
                    </label>
                </div>
                <button disabled={cargando}>
                    {cargando ? "Cargando..." : "Ingresar"}
                </button>
                <div className='nvusuario'>
                    <p>
                        ¿ No tiene usuario ?
                        <a href='#'> Crear nuevo usuario </a>
                    </p>
                </div>
            </form>
        </div>
    )
}

export default Formulario

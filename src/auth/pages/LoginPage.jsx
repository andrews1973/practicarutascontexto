/*
1. mportamos useContext.
2. Importamos AuthContext.
LoginPage accede directamente al contexto con useContext(AuthContext)
*/
import React from "react";
import { AuthContext } from "../context/AuthContext";
import { useContext } from "react";

export const LoginPage = () => {
    // El hook useContext en los componentes hijos que quieran leer o modificar esos datos
    const { mensaje, user, isLoged, login, logout } = useContext(AuthContext);

    // consumimos el contexto AuthContext El contexto devuelve los objetos ect que hemos colocado en value
    // No necesitamos recuperar todo el objeto si solamente queremos utilizar algunas propiedades
    // Desestructuramos y login() resto de propiedades ya no tiene que viajar de componente en componente
    // No hemos pasado ninguna prop desde App hasta LoginPage. LoginPage = ()

    const usuario = { id: 1, name: "Pepe", pass: 123, role: "admin" };

    const handleLogin = () => {
        // al pulsar en el boton Iniciar Sesión la llamo
        login(usuario); // funcion login le paso el usuario para que esta lo setee en aunthProvider
    };
    // Ejecutamos login() cuando pulsamos el botón.
    const handleLogout = () => {
        logout();
    };
    return (
        <div>
            <h2>LoginPage</h2>
            <h3>{mensaje}</h3>
            <p>Estado de sesión: {isLoged ? "Conectado" : "Desconectado"}</p>

            {/*<pre>Usuario logeado: {JSON.stringify(user, null, 2)}</pre>*/}

            {isLoged ? (
                // esto ya no lo voy a ver una vez logueado porque he protegido las rutas para que
                // si estas logueado no veas la pagina de login ni registro en publicRoutes.jsx
                <button onClick={handleLogout}>Cerrar Sesión</button>
            ) : (
                <button
                    className="btn btn-dark text-light "
                    onClick={handleLogin}
                >
                    {/* <button onClick={() => login(usuario)}> directamente tambien */}
                    Iniciar Sesión
                </button>
            )}
        </div>
    );
};

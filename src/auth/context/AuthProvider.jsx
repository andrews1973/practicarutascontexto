// es el componente que gestiona la autenticación de toda nuestra aplicación React
import { useState, useEffect } from "react";
// useState: nos permite guardar información que puede cambiar.
// useEffect: nos permite ejecutar código cuando se cumplen determinadas condiciones del ciclo de vida del componente.
import { useNavigate } from "react-router";
//Este hook nos permite navegar entre páginas
import { AuthContext } from "./AuthContext"; // Importamos nuestro contexto
import { useFetch } from "../../common/hoocks/useFetch"; // importamos nuestro hoock para reutilizar fetchData
import { API_ENDPOINTS } from "../../config/api";

// URL base de nuestra API desplegada en Render.
// Todas las peticiones relacionadas con usuarios partirán de esta URL.
// const API_URL = "https://api-postgresql-cors.onrender.com/api/v1/users";
/*
`${API_URL}/login` --> `${API_ENDPOINTS.users}/login`
`${API_URL}/profile` --> `${API_ENDPOINTS.users}/profile`
`${API_URL}/logout` --> `${API_ENDPOINTS.users}/logout`
*/

// Creamos el componente proveedor AuthProvider.
// Recibe children, que serán los componentes que podrán acceder al contexto.
// A través de AuthContext.Provider compartiremos los datos y funciones de autenticación.
export const AuthProvider = ({ children }) => {

    // ESTADOS DE AUTENTICACIÓN.

    // Almacena los datos del usuario autenticado.
    // Inicialmente es null porque todavía no tenemos ningún usuario autentificado.
    const [user, setUser] = useState(null);

    // Indica si el usuario tiene una sesión iniciada.
    // false = desconectado.
    // true = autenticado.
    const [isLoged, setIsLoged] = useState(false);

    // Indica si estamos comprobando si existe una sesión válida.
    // Empieza en true porque al arrancar la aplicación todavía no sabemos si el usuario está autenticado.
    // isLoged y checkingAuth no significan lo mismo
    const [checkingAuth, setCheckingAuth] = useState(true);

    // useNavigate permite redirigir al usuario entre páginas.
    const navigate = useNavigate();

    // Recuperamos el hook personalizado useFetch.
    // fetchData realiza las peticiones HTTP.
    // loading indica si hay una petición en curso.
    // error almacena los posibles errores de las peticiones.
    const { fetchData, loading, error } = useFetch();


    // COMPROBAR SESIÓN AL INICIAR LA APLICACIÓN.

    // useEffect se ejecuta cuando se monta el proveedor.
    // Su objetivo es comprobar si el navegador conserva una cookie JWT válida.
    useEffect(() => {

        // Función asíncrona para consultar al backend.
        const comprobarSesion = async () => {

            try {

                // Solicitamos al backend el perfil del usuario.
                // El navegador enviará la cookie de autenticación
                // si useFetch está configurado con credentials: "include".
                const data = await fetchData(
                    `${API_ENDPOINTS.users}/profile`,
                    {
                        method: "GET"
                    }
                );

                // Recuperamos los datos del usuario enviados por el backend.
                // Normalizamos el identificador porque puede llegar como uid o id.
                const usuario = {
                    ...data.usuario,
                    id: data.usuario.uid ?? data.usuario.id
                };

                // Guardamos el usuario en el estado global.
                setUser(usuario);

                // Indicamos que el usuario está autenticado.
                setIsLoged(true);

            } catch (error) {

                // Si la petición falla, no existe una sesión válida
                // o el servidor no permite recuperar el perfil.
                setUser(null);
                setIsLoged(false);

            } finally {

                // Independientemente del resultado,
                // terminamos la comprobación inicial de autenticación.
                setCheckingAuth(false);

            }
        };

        // Ejecutamos la comprobación de sesión.
        comprobarSesion();

    }, [fetchData]);


    // INICIAR SESIÓN.

    // Recibe el email y la contraseña introducidos en el formulario.
    const login = async (email, password) => {

        try {

            // Enviamos las credenciales al backend mediante POST.
            const data = await fetchData(
                `${API_ENDPOINTS.users}/login`,
                {
                    method: "POST",
                    body: JSON.stringify({ email, password })
                }
            );

            // Recuperamos los datos del usuario autenticado.
            // Normalizamos el identificador para trabajar siempre con id.
            const usuario = {
                ...data.usuario,
                id: data.usuario.uid ?? data.usuario.id
            };

            // Actualizamos el estado global con el usuario.
            setUser(usuario);

            // Indicamos que la sesión está iniciada.
            setIsLoged(true);

            // Devolvemos un objeto indicando que el login ha sido correcto.
            // El componente LoginPage podrá utilizar este resultado.
            return { ok: true, usuario };

        } catch (error) {

            // Si el backend rechaza las credenciales,
            // devolvemos el mensaje de error al componente que llamó a login.
            return { ok: false, msg: error.message };

        }
    };


    // REGISTRAR USUARIO.

    // Recibe los datos necesarios para crear una nueva cuenta.
    const register = async (name, email, password) => {

        // Pendiente de implementar la petición POST al backend.
        console.log("Registrando usuario:", name);
    };


    // CERRAR SESIÓN.

    const logout = async () => {

        try {

            // Solicitamos al backend que cierre la sesión.
            // El servidor eliminará la cookie que contiene el JWT.
            await fetchData(
                `${API_ENDPOINTS.users}/logout`,
                {
                    method: "POST"
                }
            );

        } catch (error) {

            // Si falla la petición, mostramos el error en consola.
            console.error("Error al cerrar sesión:", error);

        } finally {

            // Limpiamos los estados de autenticación de React.
            // Aunque falle la petición al servidor, eliminamos el usuario
            // del estado local de la aplicación.
            setUser(null);
            setIsLoged(false);

            // Redirigimos al usuario a la página de inicio.
            // replace evita que pueda volver a la página anterior
            // utilizando el botón Atrás del navegador.
            navigate("/", { replace: true });

        }
    };


    // COMPARTIR EL CONTEXTO CON LOS COMPONENTES HIJOS.
    /*
    La propiedad value contiene todo lo que queremos compartir.
    Estamos poniendo a disposición de los componentes estas funciones estados ect
    - user: información del usuario.
    - login: función para iniciar sesión.
    - register: función para registrar usuarios.
    - logout: función para cerrar sesión.
    ect
    */
    return (
        <AuthContext.Provider
            value={{
                // Datos del usuario.
                user,
                isLoged,

                // Funciones de autenticación.
                login,
                register,
                logout,

                // Estados del hook useFetch.
                loading,
                error,

                // Estado de comprobación inicial de sesión.
                checkingAuth
            }}
        >
            {/* Todos los componentes hijos podrán acceder al contexto. */}
            {children}
        </AuthContext.Provider>
    );
};

// Ahora tenemos que hacer que toda nuestra aplicación tenga acceso al contexto
// Envolver nuestra aplicación con el Provider lo haremos en main.jsx y envolvemos toda la aplicacion
/*
Concepto	        Para qué sirve
createContext()	    Crea el contexto.
AuthContext.Provider	Comparte los datos y funciones.
value	            Contiene lo que compartimos.
children	        Son los componentes que reciben el contexto.
useContext()	    Permite acceder a la información y consumir lo que le pasamos por value.
useState()	        Guarda el estado del usuario.

*/

/* AuthProvider es el componente que gestiona la autenticación de toda nuestra aplicación React.
- Saber si hay un usuario conectado.
- Guardar los datos del usuario.
- Iniciar sesión.
- Comprobar si ya existe una sesión al abrir la aplicación.
- Cerrar sesión.
- Compartir toda esa información con los componentes que la necesiten.
*/

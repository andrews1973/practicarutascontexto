import { useState } from "react";
import { AuthContext } from "./AuthContext";
import { useNavigate } from "react-router";

// Un componente Provider que almacena el estado y lo reparte.
// Creamos el componente proveedor AuthProvider.jsx, que recibe { children } 
// y expone los datos y funciones globales a través de la prop value
export const AuthProvider = ({ children }) => {

    // Creamos un Estado useState que almacena el usuario autenticado
    // Inicialmente user vale null, porque todavía no hay ningún usuario autenticado
    // user un objeto con id, name, email, role y su funcion que cambia el estado setUser
    const [user, setUser] = useState(null); // aqui podemos llamar al localstoraje y como valor inicial porener ese user o {}
    const [isLoged, setIsLoged] = useState(false) // Boolean (user)
    const navigate = useNavigate();  // Hook para realizar navegaciones

    // creamos una Función para iniciar sesión
    const login = async (userData) => {
    // Aquí llamaríamos a nuestra API
    // Más adelante, cuando conectemos el backend, será la API quien compruebe el email y la contraseña 
    // y nos devolverá los datos del usuario.
    // Cuando iniciemos sesión correctamente, podremos guardar sus datos    
        setUser(userData)
        setIsLoged(true)

    };

    // Función para registrar un usuario
    const register = async (name, email, password) => {

        // Aquí llamaríamos a nuestra API
        console.log('Registrando usuario:', name);

    };

    // Función para cerrar sesión borramos el usuario del objeto usuario
    const logout = () => {
        setUser(null);
        setIsLoged(false)

        localStorage.removeItem('user')
        // Redirigimos al usuario a la página principal
        navigate('/', { replace: true });
    };

    //Estas funciones estarán disponibles para todos los componentes que consuman nuestro contexto
    // el contexto lo consumiremos en los componentes que queramos y que este disponible para ellos

    /*
    La propiedad value contiene todo lo que queremos compartir.
    Estamos poniendo a disposición de los componentes estas funciones estados ect
    - user: información del usuario.
    - login: función para iniciar sesión.
    - register: función para registrar usuarios.
    - logout: función para cerrar sesión.
    */
    // childrem Son todos los componentes que coloquemos dentro del Provider
    return (
        <AuthContext.Provider value={{ mensaje: 'Hola Mundo', user, login, isLoged, register, logout }} >
            {children}
        </AuthContext.Provider>
    );
};
/*
AuthContext.Provider value={{ user, login, register, logout }}
Estás compartiendo un objeto con cuatro propiedades:
- user Estado
- login Función
- register Función
- logout funcion
y Cualquier componente descendiente puede recuperar las propiedades que necesite
*/

// Ahora tenemos que hacer que toda nuestra aplicación tenga acceso al contexto
// Envolver nuestra aplicación con el Provider lo haremos en main.jsx y envolvemos toda la aplicacion
/*
Concepto	        Para qué sirve
createContext()	    Crea el contexto.
AuProvider	        Comparte los datos y funciones.
value	            Contiene lo que compartimos.
children	        Son los componentes que reciben el contexto.
useContext()	    Permite acceder a la información.
useState()	        Guarda el estado del usuario.

- createContext() crea el contexto.
- AuthContext.Provider proporciona los datos.
- useContext(AuthContext) permite consumirlos.
*/


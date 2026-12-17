
import { useContext } from "react";
import { Navigate, Outlet } from "react-router";
import { AuthContext } from "../auth/context/AuthContext";

// Componente que protege las rutas privadas de la aplicación.
// requiredRole indica el rol que debe tener el usuario para acceder.
// Solo las ves si estás logueado y eres admin.
export const PrivateRoutes = ({ requiredRole }) => {

    // Recuperamos del contexto de autenticación:
    // user: información del usuario que ha iniciado sesión.
    // isLoged: indica si el usuario está autenticado.
    // checkingAuth: indica si estamos comprobando la sesión al iniciar React.
    const { user, isLoged, checkingAuth } = useContext(AuthContext);

    // Esperamos a comprobar si existe una sesión válida.
    // Evitamos redirigir al login antes de comprobar la cookie JWT.
    if (checkingAuth) {
        return <p>Comprobando sesión...</p>;
    }

    // Comprobamos dos condiciones:
    // 1. isLoged: el usuario debe haber iniciado sesión.
    // 2. user?.role === requiredRole: su rol debe coincidir con el requerido.
    //
    // Si ambas condiciones se cumplen:
    // <Outlet /> muestra el componente de la ruta hija.
    //
    // Si alguna condición falla:
    // <Navigate /> redirige al usuario al login.
    // replace evita guardar la ruta actual en el historial de navegación.
    // Si estás logueado y cumples el rol ves las páginas; si no, te manda al login.
    return isLoged && user?.role === requiredRole ? (
        <Outlet />
    ) : (
        <Navigate replace to="/login" />
    );
};


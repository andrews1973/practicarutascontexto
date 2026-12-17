import { useContext } from "react";
import { Navigate, Outlet } from "react-router";
import { AuthContext } from "../auth/context/AuthContext";

// Componente que protege las rutas privadas de la aplicación.
// requiredRole indica el rol que debe tener el usuario para acceder.
// solo las ves si estas logueado y eres admin
export const PrivateRoutes = ({ requiredRole }) => {
    // Recuperamos del contexto de autenticación:
    // user: información del usuario que ha iniciado sesión.
    // isLoged: indica si el usuario está autenticado.
    const { user, isLoged } = useContext(AuthContext);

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
    // si estas logueado y cumples el rol ves las paginas si no te manda al login
    return isLoged && user?.role === requiredRole ? (
        <Outlet />
    ) : (
        <Navigate replace to="/login" />
    );
};

import { useContext } from "react";
import { Navigate, Outlet } from "react-router";
import { AuthContext } from "../auth/context/AuthContext";

// Componente que protege las rutas públicas.
// Evita que un usuario autenticado acceda a páginas como login o registro.
export const PublicRoutes = () => {
    // Recuperamos del contexto de autenticación:
    // isLoged: indica si el usuario ha iniciado sesión.
    const { isLoged } = useContext(AuthContext);

    // Comprobamos si el usuario NO está autenticado.
    //
    // Si no ha iniciado sesión (!isLoged):
    // <Outlet /> permite mostrar la ruta pública solicitada.
    //
    // Si ya ha iniciado sesión:
    // <Navigate /> lo redirige al dashboard.
    // replace sustituye la entrada actual del historial
    // para evitar volver a la página anterior con el botón atrás.
    return !isLoged ? <Outlet /> : <Navigate replace to="/dashboard" />;
};

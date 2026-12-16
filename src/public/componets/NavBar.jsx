import { useContext } from "react";
import { NavLink } from "react-router";
import { AuthContext } from "../../auth/context/AuthContext";

export const NavBar = () => {
    // Clase CSS para identificar el enlace activo
    const getLinkClass = ({ isActive }) =>
        isActive ? "nav-link active fw-bold text-primary" : "nav-link";

    // Recuperamos los datos y funciones del contexto
    const { user, isLoged, logout } = useContext(AuthContext);

    return (
        <>
            <nav className="mb-4">
                <ul className="nav nav-tabs">
                    {/* Enlaces Zona Pública */}
                    <li className="nav-item">
                        <NavLink to="/" className={getLinkClass}>
                            Home
                        </NavLink>
                    </li>

                    <li className="nav-item">
                        <NavLink to="/productos" className={getLinkClass}>
                            Productos
                        </NavLink>
                    </li>

                    {/* Enlaces Zona Privada: solo para administradores */}
                    {isLoged && user?.role === "admin" && (
                        <>
                            <li className="nav-item">
                                <NavLink
                                    to="/dashboard"
                                    className={getLinkClass}
                                >
                                    Dashboard
                                </NavLink>
                            </li>

                            <li className="nav-item">
                                <NavLink to="/perfil" className={getLinkClass}>
                                    Perfil
                                </NavLink>
                            </li>
                        </>
                    )}

                    {/* Acceso */}
                    {isLoged ? (
                        <li className="nav-item">
                            <button className="nav-link" onClick={logout}>
                                Logout
                            </button>
                        </li>
                    ) : (
                        <li className="nav-item">
                            <NavLink to="/login" className={getLinkClass}>
                                Login
                            </NavLink>
                        </li>
                    )}
                </ul>
            </nav>
            {isLoged && (
                <div className="user-login m-2 border border-1 d-inline-block p-2">
                    -- Usuario logueado -- Nombre: <strong>{user?.name}</strong>{" "}
                    - Rol: <strong>{user?.role}</strong>
                </div>
            )}
        </>
    );
};

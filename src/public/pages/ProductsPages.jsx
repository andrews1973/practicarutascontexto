import React from "react";
import { Link, Outlet } from "react-router";

export const ProductsPages = () => {
    return (
        <div>
            <h2>Catálogo de Productos</h2>
            <p>Selecciona una categoría para explorar:</p>

            {/* Submenú de navegación interna */}
            <div className="mb-3">
                <Link to="todoslosproductos" className="btn btn-outline-primary me-2">
                    Todos los producción
                </Link>
                <Link to="destacados" className="btn btn-outline-primary me-2">
                    Destacados
                </Link>
                <Link to="ofertas" className="btn btn-outline-success">
                    Ofertas
                </Link>
            </div>

            {/* Aquí se renderizará el componente de la subruta activa */}
            <div className="p-3 border rounded bg-light">
                <Outlet />
            </div>
        </div>
    );
};

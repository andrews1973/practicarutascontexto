import { useEffect } from "react";
import { useFetch } from "../../../common/hoocks/useFetch";
import { API_ENDPOINTS } from "../../../config/api";


export const DashboardPage = () => {

    const { data, fetchData, loading, error } = useFetch();

    // Consultamos los productos.
    const getProductos = async () => {

        await fetchData(
            API_ENDPOINTS.productos,
            {
                method: "GET"
            }
        );

    };

    // Ejecutamos la consulta cuando se monta el componente.
    useEffect(() => {
        getProductos();
    }, []);

    return (
        <>
            <h2>Dashboard del administrador</h2>

            {loading && <p>Cargando productos...</p>}

            {error && <p>Error: {error}</p>}

            {data?.productos && (
                <ul>
                    {data.productos.map((producto) => (
                        <li key={producto.id}>
                            <h3>{producto.nombre}</h3>
                            <p>{producto.descripcion}</p>
                        </li>
                    ))}
                </ul>
            )}

        </>
    );
};
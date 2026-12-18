import React from 'react'
import { useEffect } from "react";
import { API_ENDPOINTS } from '../../config/api';
import { useFetch } from '../../common/hoocks/useFetch';

export const AllProductsPage = () => {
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
              <h2>Todos los productos</h2>
  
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

import { useState, useCallback } from "react";

export const useFetch = () => {

  const [data, setData] = useState(null); // Aquí guardaremos la respuesta que recibimos del backend
  const [loading, setLoading] = useState(false); // Nos indica si estamos esperando una respuesta del servido
  const [error, setError] = useState(null); // Almacena los errores que se produzcan durante la petición

  // useCallback Nos permite conservar la misma referencia de una función entre renderizados, mientras sus dependencias no cambien.
  // Sin useCallback, cada renderizado de useFetch crearía una función fetchData nueva.
  // fetchData, que utilizaremos desde otros componentes y hooks para get post put delete
  // La URL se la pasaremos a fetchData no a usuFetch
  const fetchData = useCallback(async (url, options = {}) => {
    // url	Dirección del endpoint al que queremos acceder.
    // options	Configuración de la petición HTTP. si no hay options vacio
    setLoading(true); // estamos realizando una petición
    setError(null); // Limpiamos cualquier error anterior.

    try {

      // Comprobamos si enviamos FormData (por ejemplo, imágenes).
      const esFormData = options.body instanceof FormData; // devuelve true o false, 
      // podemos tener imagenes en el body al crear productos que guardaremos en cloudinary
      // Esto permite que tu función useFetch adapte automáticamente las cabeceras según el tipo de datos que envías. 

      const response = await fetch(url, { // realizamos las peticiones http el resultado se guarda en response
        ...options,       
        credentials: options.credentials ?? "include", // Permite enviar y recibir cookies.
        headers: {
          ...(esFormData ? {} : { "Content-Type": "application/json" }), //no debemos añadir nosotros mismos la cabecera "Content-Type": "multipart/form-data" la dejamos vacia el navegador se encarga
          ...options.headers
        }
      });

      // spread ---> ...options copia las propiedades del objeto options
            /* fetchData("/productos", {
                  method: "POST",
                  body: JSON.stringify({ nombre: "Teclado" })
                });
            */
      // credentials: "include" indica al navegador que debe enviar las cookies correspondientes 
      // a la petición y aceptar las cookies que devuelva el servidor. JWT ser garuda en una cookie HttpOnly
      // cuando hacemos login, el navegador recibe la cookie, posteriormente consultamos /profile, el navegador puede enviar esa cookie al backend

      // Convertimos la respuesta del servidor.
      const resultado = await response.json();

      // Comprobamos si la petición ha fallado.
      if (!response.ok) {
        throw new Error(resultado.msg || "Error en la petición");
      }

      // resultado contendrá los datos que nos ha enviado el backend { ok: true, usuario: {id: 1, name: "Andrés", role: "admin" } }
      setData(resultado); // Guardamos la respuesta, resultado, en el estado data.
      // Esto permite que los componentes que utilizan el hook puedan acceder a ella
      // ademas de tenemos dos maneras de utilizar la respuesta por un lado consultar el estado de data y otro...
      return resultado; // tambien Devolvemos el resultado directamente a quien haya llamado a fetchData
      // const data = await fetchData(`${API_URL}/profile`,{ method: "GET" }); en AuthProvider Recibir directamente el resultado mediante await
    } catch (error) {

      setError(error.message);
      throw error;

    } finally {

      setLoading(false);

    }

  }, []); // el array vacio Indica que la función no depende de ningún valor externo que tenga que cambiar.

  return { // Esto permite que otros componentes y hooks utilicen nuestro hook, const { data, loading, error, fetchData } = useFetch();
    data,
    loading,
    error,
    fetchData
  };
};


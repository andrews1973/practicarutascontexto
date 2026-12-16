import { createContext } from 'react';

// Creamos una carpeta context, y dentro un archivo AuthContext.js para inicializar el objeto de contexto
// un canal por el que vamos a compartir información relacionada con la autenticación
export const AuthContext = createContext();
/*
 necesitamos dos piezas:

    Un componente Provider que almacena el estado y lo reparte.
    El hook useContext en los componentes hijos que quieran leer o modificar esos datos
*/
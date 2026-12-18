
import { useContext, useState } from "react"; 
import { AuthContext } from "../context/AuthContext"; 
import { useForm } from "../../common/hoocks/useForm";

export const LoginPage = () => {

  // Recuperamos las funciones y estados del contexto.
  const { user, isLoged, login, logout, loading, checkingAuth } = useContext(AuthContext);

  //teniamos Estados para controlar los campos del formulario. Tenemos tres estados independientes.
  //const [email, setEmail] = useState(""); // Cuando el usuario escribe en el input, actualizamos el estado: onChange={(e) => setEmail(e.target.value)}
  //const [password, setPassword] = useState("");  // onChange={(e) => setPassword(e.target.value)}
  // Pero ahora Utilizamos useForm para gestionar los campos email y password
  // mediante un único objeto de estado.
  const {email, password, onInputChange, onResetForm} = useForm({ email: "", password: ""});
  
  const [mensaje, setMensaje] = useState(""); // Estado para mostrar errores del login. Lo utilizamos para mostrar mensajes de error cuando el inicio de sesión falla.
  // Si el backend devuelve que las credenciales son incorrectas, guardamos el mensaje para mostrarlo en pantalla.
  // Se ejecuta al enviar el formulario.
  const handleLogin = async (e) => {

    e.preventDefault();

    setMensaje("");

    // Llamamos a login del AuthProvider.
    // No estamos haciendo una petición HTTP desde LoginPage. Estamos llamando a login, 
    // que pertenece a AuthProvider, y este utiliza useFetch para comunicarse con el backend
    // login() realiza una petición HTTP al backend, asincrona
    const resultado = await login(email, password);

    // Comprobamos si el login ha sido correcto.
    if (!resultado.ok) { 
      setMensaje(resultado.msg); // Si el backend devuelve que las credenciales son incorrectas, guardamos el mensaje para mostrarlo en pantalla.
    }

    //resultado puede contener dos respuestas diferentes los datos del usuario con ok:true o msg de error con ok: false

  };

  /*
    1. LoginPage llama a login().
    2. AuthProvider ejecuta fetchData().
    3. useFetch realiza la petición HTTP.
    4. Node/Express comprueba las credenciales.
    5. El servidor devuelve una respuesta.
  */

  // Cerramos sesión.
  const handleLogout = async () => {
    await logout(); // Solicita al backend que cierre la sesión y elimine la cookie JWT.
    onResetForm();
  };

  // Esperamos a comprobar si existe una sesión activa.
  if (checkingAuth) {
    return <p>Comprobando sesión...</p>;
  }
  // Mientras checkingAuth sea true, LoginPage muestra <p>Comprobando sesión...</p>

  return (
    <div className="login-container">

      <div className="login-card">

        <div className="text-center mb-4">
          <h2 className="login-title">Bienvenido</h2>

          <p className="login-subtitle">
            Accede a tu cuenta
          </p>
        </div>

        <p className="login-status">
          Estado de sesión:
          <span className={isLoged ? "text-success" : "text-secondary"}>
            {isLoged ? " Conectado" : " Desconectado"}
          </span>
        </p>

        {isLoged ? (

          <>
            <h3 className="welcome-title">
              ¡Hola, {user?.name}!
            </h3>

            <p className="text-muted text-center">
              Rol: {user?.role}
            </p>

            <button
              className="btn btn-outline-danger w-100"
              onClick={handleLogout}
            >
              Cerrar sesión
            </button>
          </>

        ) : (

          <form onSubmit={handleLogin}>

            <div className="mb-4">
              <label htmlFor="email" className="form-label">
                Email
              </label>

              <input
                type="email"
                id="email"
                name="email"
                className="form-control login-input"
                value={email} //muestra en el input el valor que tenemos guardado en React. De esta forma El valor del input está controlado por React, no únicamente por el navegador. Esto se conoce como componente controlado
                onChange={onInputChange} //detecta los cambios y actualiza el estado.
                placeholder="Introduce tu email"
                required
              />
            </div>

            <div className="mb-4">
              <label htmlFor="password" className="form-label">
                Contraseña
              </label>

              <input
                type="password"
                id="password"
                name="password"
                className="form-control login-input"
                value={password}
                onChange={onInputChange}
                placeholder="Introduce tu contraseña"
                required
              />
            </div>

            {mensaje && (
              <div className="alert alert-danger py-2">
                {mensaje}
              </div>
            )}

            <button
              type="submit"
              className="btn btn-login w-100"
              disabled={loading}
            >
              {loading ? "Comprobando..." : "Iniciar sesión"}
            </button>

          </form>

        )}

      </div>

    </div>
  );

};

/*
Cómo funciona LoginPage

1. Obtiene los datos y funciones de AuthContext mediante useContext.
2. Utiliza useForm para gestionar email y password.
3. Utiliza useState para guardar los mensajes de error.
4. Cuando enviamos el formulario, ejecuta handleLogin.
5. handleLogin llama a login() de AuthProvider.
6. Cuando cerramos sesión, handleLogout llama a logout().
7. Mientras checkingAuth sea true, muestra el mensaje de comprobación.
8. Cuando termina la comprobación, muestra el formulario o los datos del usuario según isLoged.
*/
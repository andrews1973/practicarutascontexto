
import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";

export const LoginPage = () => {

  // Recuperamos las funciones y estados del contexto.
  const { user, isLoged, login, logout, loading, checkingAuth } = useContext(AuthContext);

  // Estados para controlar los campos del formulario.
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Estado para mostrar errores del login.
  const [mensaje, setMensaje] = useState("");

  // Se ejecuta al enviar el formulario.
  const handleLogin = async (e) => {

    e.preventDefault();

    setMensaje("");

    // Llamamos a login del AuthProvider.
    const resultado = await login(email, password);

    // Comprobamos si el login ha sido correcto.
    if (!resultado.ok) {
      setMensaje(resultado.msg);
    }
  };

  // Cerramos sesión.
  const handleLogout = async () => {
    await logout();
  };

  // Esperamos a comprobar si existe una sesión activa.
  if (checkingAuth) {
    return <p>Comprobando sesión...</p>;
  }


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
                className="form-control login-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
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
                className="form-control login-input"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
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


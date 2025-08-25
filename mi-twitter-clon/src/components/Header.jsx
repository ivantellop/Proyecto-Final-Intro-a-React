import { Link, useNavigate } from "react-router-dom";

const Header = ({ user, onLogout }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    navigate("/login");
  };

  return (
    <header className="header">
      <nav>
        <Link to="/">Inicio</Link>
        {user ? (
          <>
            <Link to="/profile">Perfil</Link>
            <button onClick={handleLogout}>Cerrar Sesión</button>
          </>
        ) : (
          <>
            <Link to="/login">Iniciar Sesión</Link>
            <Link to="/register">Registrarse</Link>
          </>
        )}
      </nav>
      {user && <span>Bienvenido, {user.username}!</span>}
    </header>
  );
};

export default Header;

import { useNavigate } from "react-router-dom";
import LoginForm from "../components/LoginForm.jsx";

const LoginPage = ({ onLogin }) => {
  const navigate = useNavigate();

  const handleLogin = (username, password) => {
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const userFound = users.find(
      (u) => u.username === username && u.password === password
    );

    if (userFound) {
      onLogin(userFound);
      navigate("/");
    } else {
      alert("Credenciales incorrectas");
    }
  };

  return <LoginForm onLogin={handleLogin} />;
};

export default LoginPage;

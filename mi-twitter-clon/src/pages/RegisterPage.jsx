import { useNavigate } from "react-router-dom";
import RegisterForm from "../components/RegisterForm.jsx";

const RegisterPage = ({ onRegister }) => {
  const navigate = useNavigate();

  const handleRegister = (username, password) => {
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const userExists = users.some((u) => u.username === username);

    if (userExists) {
      alert("El usuario ya existe");
      return;
    }

    const newUser = { username, password };
    localStorage.setItem("users", JSON.stringify([...users, newUser]));
    onRegister(newUser);
    navigate("/");
  };

  return <RegisterForm onRegister={handleRegister} />;
};

export default RegisterPage;

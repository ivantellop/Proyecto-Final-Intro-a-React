import React from "react";

const Profile = ({ user }) => {
  return (
    <div>
      <h2>Página de Perfil</h2>
      {user ? (
        <p>¡Bienvenido a tu perfil, {user.username}!</p>
      ) : (
        <p>Por favor, inicia sesión para ver tu perfil.</p>
      )}
    </div>
  );
};

export default Profile;

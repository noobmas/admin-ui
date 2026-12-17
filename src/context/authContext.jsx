import { createContext, useState } from "react";
import { jwtDecode } from "jwt-decode";
import PropTypes from "prop-types";

export const AuthContext = createContext();

const decodeToken = (token) => {
  const decoded = jwtDecode(token);

  if (decoded.exp && decoded.exp * 1000 <= Date.now()) {
    throw new Error("Token sudah kedaluwarsa.");
  }

  return decoded;
};

export const AuthContextProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const token = localStorage.getItem("token");

    if (token) {
      try {
        return decodeToken(token);
      } catch (err) {
        console.error("Invalid token", err);
        localStorage.removeItem("token");
        return null;
      }
    }

    return null;
  });

  const login = (token) => {
    const decoded = decodeToken(token);
    localStorage.setItem("token", token);
    setUser(decoded);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("token");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

AuthContextProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

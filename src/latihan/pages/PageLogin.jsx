import { useContext, useState } from "react";
import AuthLayout from "../../components/Layouts/AuthLayout.jsx";
import OrganismLoginPanel from "../organisms/OrganismLoginPanel";
import { loginService } from "../../services/authService.jsx";
import { AuthContext } from "../../context/authContext.jsx";

const PageLogin = () => {
  const { login } = useContext(AuthContext);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleLogin = async (email, password) => {
    setIsLoading(true);
    setErrorMessage("");

    try {
      const response = await loginService(email, password);
      const refreshToken =
        response?.refreshToken ??
        response?.data?.refreshToken ??
        response?.token;

      if (!refreshToken) {
        throw new Error("Respons login tidak berisi refreshToken.");
      }

      login(refreshToken);

      if (import.meta.env.DEV) {
        console.log(refreshToken);
      }
    } catch (error) {
      const message =
        error?.msg ??
        error?.message ??
        "Login gagal. Periksa email dan password.";
      setErrorMessage(message);

      if (import.meta.env.DEV) {
        console.error(message);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthLayout>
      <OrganismLoginPanel
        onSubmit={handleLogin}
        isLoading={isLoading}
        errorMessage={errorMessage}
      />
    </AuthLayout>
  );
};

export default PageLogin;
import { useContext, useState } from "react";
import AuthLayout from "../../components/Layouts/AuthLayout.jsx";
import OrganismLoginPanel from "../organisms/OrganismLoginPanel";
import { loginService } from "../../services/authService.jsx";
import { AuthContext } from "../../context/authContext.jsx";
import AppSnackbar from "../../components/Elements/AppSnackbar.jsx";

const PageLogin = () => {
  const { login } = useContext(AuthContext);
  const [isLoading, setIsLoading] = useState(false);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  const handleCloseSnackbar = () => {
    setSnackbar((prev) => ({ ...prev, open: false }));
  };

  const handleLogin = async (email, password) => {
    setIsLoading(true);
    setSnackbar((prev) => ({ ...prev, open: false }));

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
      setSnackbar({ open: true, message, severity: "error" });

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
      />
      <AppSnackbar
        open={snackbar.open}
        message={snackbar.message}
        severity={snackbar.severity}
        onClose={handleCloseSnackbar}
      />
    </AuthLayout>
  );
};

export default PageLogin;
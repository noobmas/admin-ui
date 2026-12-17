import "./App.css";
import PropTypes from "prop-types";
import {
  createBrowserRouter,
  Link,
  Navigate,
  RouterProvider,
  useNavigate,
} from "react-router-dom";
import { useContext, useMemo } from "react";
import PageDashboard from "./latihan/pages/PageDashboard.jsx";
import PageLogin from "./latihan/pages/PageLogin.jsx";
import PageRegister from "./latihan/pages/PageRegister.jsx";
import BalancePage from "./latihan/pages/balance.jsx";
import Parent from "./latihan/Parent.jsx";
import { AuthContext } from "./context/authContext.jsx";

function RequireAuth({ children }) {
  const { user } = useContext(AuthContext);

  return user ? children : <Navigate to="/login" replace />;
}

RequireAuth.propTypes = {
  children: PropTypes.node.isRequired,
};

function NotRequireAuth({ children }) {
  const { user } = useContext(AuthContext);

  return user ? <Navigate to="/" replace /> : children;
}

NotRequireAuth.propTypes = {
  children: PropTypes.node.isRequired,
};

function RegisterRoute() {
  const navigate = useNavigate();

  return <PageRegister onCancel={() => navigate("/login")} />;
}

function ErrorPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-special-mainBg p-6 text-center">
      <h1 className="text-2xl font-bold text-defaultBlack">
        Halaman tidak ditemukan
      </h1>
      <p className="text-gray-02">Rute yang kamu buka tidak tersedia.</p>
      <Link to="/" className="font-semibold text-primary hover:underline">
        Kembali ke Dashboard
      </Link>
    </main>
  );
}

function App() {
  const myRouter = useMemo(
    () =>
      createBrowserRouter([
        {
          path: "/",
          element: (
            <RequireAuth>
              <PageDashboard />
            </RequireAuth>
          ),
          errorElement: <ErrorPage />,
        },
        {
          path: "/login",
          element: (
            <NotRequireAuth>
              <PageLogin />
            </NotRequireAuth>
          ),
        },
        {
          path: "/register",
          element: (
            <NotRequireAuth>
              <RegisterRoute />
            </NotRequireAuth>
          ),
        },
        {
          path: "/balance",
          element: (
            <RequireAuth>
              <BalancePage />
            </RequireAuth>
          ),
        },
        { path: "/context", element: <Parent /> },
        { path: "*", element: <ErrorPage /> },
      ]),
    [],
  );

  return <RouterProvider router={myRouter} />;
}

export default App;

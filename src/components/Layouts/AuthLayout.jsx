import PropTypes from "prop-types";
import { useContext } from "react";
import Logo from "../Elements/Logo.jsx";
import { ThemeContext } from "../../context/themeContext.jsx";

function AuthLayout({ children }) {
  const { theme } = useContext(ThemeContext);

  return (
    <main
      className={`flex min-h-screen items-center justify-center bg-special-mainBg ${theme.name}`}
    >
      <div className="w-full max-w-sm">
        <div className="mb-6">
          <Logo />
        </div>
        {children}
      </div>
    </main>
  );
}

AuthLayout.propTypes = {
  children: PropTypes.node.isRequired,
};

export default AuthLayout;

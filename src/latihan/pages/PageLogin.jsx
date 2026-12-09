import PropTypes from "prop-types";
import AuthLayout from "../../components/Layouts/AuthLayout.jsx";
import OrganismLoginPanel from "../organisms/OrganismLoginPanel";

const PageLogin = ({ onRegister }) => {
  return (
    <AuthLayout>
      <OrganismLoginPanel onRegister={onRegister} />
    </AuthLayout>
  );
};

PageLogin.propTypes = {
  onRegister: PropTypes.func.isRequired,
};

export default PageLogin;
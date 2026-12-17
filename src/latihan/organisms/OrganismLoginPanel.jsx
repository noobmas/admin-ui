import PropTypes from "prop-types";
import FormSignIn from "../../components/Fragments/FormSignIn";

const OrganismLoginPanel = ({ onSubmit, isLoading, errorMessage }) => {
  return (
    <section className="mx-auto w-full max-w-sm text-defaultBlack">
      <FormSignIn
        onSubmit={onSubmit}
        isLoading={isLoading}
        errorMessage={errorMessage}
      />
    </section>
  );
};

OrganismLoginPanel.propTypes = {
  onSubmit: PropTypes.func.isRequired,
  isLoading: PropTypes.bool.isRequired,
  errorMessage: PropTypes.string.isRequired,
};

export default OrganismLoginPanel;
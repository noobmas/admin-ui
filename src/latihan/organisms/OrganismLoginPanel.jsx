import PropTypes from "prop-types";
import FormSignIn from "../../components/Fragments/FormSignIn";

const OrganismLoginPanel = ({ onSubmit, isLoading }) => {
  return (
    <section className="mx-auto w-full max-w-sm text-defaultBlack">
      <FormSignIn
        onSubmit={onSubmit}
        isLoading={isLoading}
      />
    </section>
  );
};

OrganismLoginPanel.propTypes = {
  onSubmit: PropTypes.func.isRequired,
  isLoading: PropTypes.bool.isRequired,
};

export default OrganismLoginPanel;
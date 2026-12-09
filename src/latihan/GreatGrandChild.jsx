import PropTypes from "prop-types";

function GreatGrandChild({ count }) {
  return (
    <div className="p-10 bg-amber-200">
      <p>Nilai count di GreatGrandChild dari Parent: {count}</p>
    </div>
  );
}

GreatGrandChild.propTypes = {
  count: PropTypes.number.isRequired,
};

export default GreatGrandChild;
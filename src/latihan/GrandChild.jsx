import PropTypes from "prop-types";
import GreatGrandChild from "./GreatGrandChild";

function GrandChild({ count }) {
  return (
    <div className="p-10 bg-green-200">
      <GreatGrandChild count={count} />
    </div>
  );
}

GrandChild.propTypes = {
  count: PropTypes.number.isRequired,
};

export default GrandChild;

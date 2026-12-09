import PropTypes from "prop-types";

function Child(props) {
  return (
    <div>
      <p>Nilai count dari Parent: {props.count}</p>
    </div>
  );
}

Child.propTypes = {
  count: PropTypes.number.isRequired,
};

export default Child;

import PropTypes from "prop-types";

function CheckBox({ id, label, ...props }) {
  return (
    <label htmlFor={id} className="flex items-center gap-2 text-sm">
      <input id={id} className="accent-primary" {...props} />
      {label}
    </label>
  );
}

CheckBox.propTypes = {
  id: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
};

export default CheckBox;

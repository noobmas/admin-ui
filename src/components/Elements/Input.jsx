import PropTypes from "prop-types";

function Input(props) {
  const {
    id,
    backgroundColor = "",
    border = "border-gray-03",
    ...rest
  } = props;

  return (
    <input
      className={`py-3 pl-4 text-sm rounded-md w-full border text-gray-01 
        ${border} focus:border-black focus:outline-none focus:ring-0 
        ${backgroundColor}
      `}
      id={id}
      {...rest}
    />
  );
}

Input.propTypes = {
  id: PropTypes.string,
  backgroundColor: PropTypes.string,
  border: PropTypes.string,
};

export default Input;
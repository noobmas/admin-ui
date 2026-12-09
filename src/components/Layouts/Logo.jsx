import PropTypes from "prop-types";

function Logo(props) {
  const { variant = "primary" } = props;

  const variantClasses = {
    primary: "text-primary text-4xl",
    secondary: "text-white text-[8px] sm:text-base",
  };

  return (
    <>
      <div
        className={`flex justify-center font-poppins tracking-wide 
          ${variantClasses[variant] || variantClasses.primary}`}
      >
        <span className="font-bold">FINE</span>
        bank
        <span className="font-bold">.IO</span>
      </div>
    </>
  );
}

Logo.propTypes = {
  variant: PropTypes.oneOf(["primary", "secondary"]),
};

export default Logo;
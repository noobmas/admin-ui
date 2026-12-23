import PropTypes from "prop-types";

function Logo({ variant = "primary" }) {
  const variantClasses = {
    primary: "text-primary text-4xl animate-bounce",
    secondary: "text-primary text-sm sm:text-2xl",
  };

  return (
    <div
      className={`flex justify-center font-poppins tracking-wide ${
        variantClasses[variant] || variantClasses.primary
      }`}
    >
      <span className="font-bold">FINE</span>
      bank
      <span className="font-bold">.IO</span>
    </div>
  );
}

Logo.propTypes = {
  variant: PropTypes.oneOf(["primary", "secondary"]),
};

export default Logo;

import PropTypes from "prop-types";

const variantClasses = {
  primary: "bg-primary text-white",
  secondary: "bg-gray-06 text-gray-01",
};

function Button({
  children,
  type = "submit",
  variant = "primary",
  className = "",
  ...props
}) {
  const classes = [
    "h-12 rounded-md text-sm w-full cursor-pointer hover:scale-105",
    variantClasses[variant] ?? variantClasses.primary,
    className,
  ].join(" ");

  return (
    <button className={classes} type={type} {...props}>
      {children}
    </button>
  );
}

Button.propTypes = {
  children: PropTypes.node,
  type: PropTypes.oneOf(["button", "submit", "reset"]),
  variant: PropTypes.oneOf(Object.keys(variantClasses)),
  className: PropTypes.string,
  disabled: PropTypes.bool,
};

export default Button;

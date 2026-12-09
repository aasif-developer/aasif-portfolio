
function Button({
  children,
  variant = "primary",
  href,
  onClick,
  type = "button",
  className = "",
  ...props
}) {
  const buttonClass = `button button-${variant} ${className}`.trim();

  if (href) {
    return (
      <a
        href={href}
        className={buttonClass}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type={type}
      className={buttonClass}
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  );
}

export default Button;

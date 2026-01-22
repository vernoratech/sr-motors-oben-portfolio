const Button = ({
  variant = "primary",
  size = "default",
  children,
  className = "",
  ...props
}) => {
  const baseStyles =
    "inline-flex items-center justify-center gap-2 font-medium rounded-lg cursor-pointer border-none transition-all duration-200 text-decoration-none";

  const variants = {
    primary:
      "bg-[#E85D04] text-white hover:bg-[#F97316] hover:-translate-y-0.5",
    ghost:
      "bg-transparent text-[#F5F5F5] border border-[#27272A] hover:border-[#E85D04] hover:text-[#E85D04]",
    link: "bg-transparent text-[#F5F5F5] p-0 hover:text-[#E85D04]",
  };

  const sizes = {
    small: "px-4 py-2 text-sm",
    default: "px-6 py-3 text-[0.9375rem]",
    large: "px-8 py-4 text-base",
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;

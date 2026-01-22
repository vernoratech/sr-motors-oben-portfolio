const SectionHeading = ({
  title,
  subtitle,
  align = "left",
  className = "",
}) => {
  const alignStyles = {
    left: "text-left",
    center: "text-center mx-auto",
    right: "text-right ml-auto",
  };

  return (
    <div className={`mb-12 ${alignStyles[align]} ${className}`}>
      <h2 className="text-h2 text-[#F5F5F5]">{title}</h2>
      {subtitle && (
        <p
          className="mt-4 text-body max-w-[65ch]"
          style={{ margin: align === "center" ? "1rem auto 0" : undefined }}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default SectionHeading;

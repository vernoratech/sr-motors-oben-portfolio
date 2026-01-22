import { Link } from "react-router-dom";

const Card = ({
  title,
  description,
  to,
  href,
  icon,
  className = "",
  children,
}) => {
  const cardContent = (
    <>
      {icon && <div className="mb-4 text-[#E85D04]">{icon}</div>}
      {title && <h3 className="text-h3 text-[#F5F5F5] mb-2">{title}</h3>}
      {description && <p className="text-body text-sm">{description}</p>}
      {children}
    </>
  );

  const baseStyles = `block bg-[#141416] border border-[#27272A] rounded-xl p-6 
    transition-all duration-200 hover:border-[#E85D04] hover:-translate-y-1 ${className}`;

  if (to) {
    return (
      <Link to={to} className={baseStyles}>
        {cardContent}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={baseStyles}
      >
        {cardContent}
      </a>
    );
  }

  return <div className={baseStyles}>{cardContent}</div>;
};

export default Card;

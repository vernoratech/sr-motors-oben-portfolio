import useScrollAnimation from "../../hooks/useScrollAnimation";

/**
 * Wrapper component for scroll-triggered animations.
 * @param {Object} props
 * @param {React.ReactNode} props.children - Content to animate
 * @param {'up' | 'left' | 'right' | 'scale' | 'fade'} props.animation - Animation type
 * @param {number} props.delay - Delay in ms
 * @param {string} props.className - Additional classes
 * @param {string} props.as - HTML element to render as
 */
const AnimatedSection = ({
  children,
  animation = "up",
  delay = 0,
  className = "",
  as: Component = "div",
}) => {
  const [ref, isVisible] = useScrollAnimation();

  const animationClass = {
    up: "reveal-up",
    left: "reveal-left",
    right: "reveal-right",
    scale: "reveal-scale",
    fade: "reveal-fade",
  }[animation];

  return (
    <Component
      ref={ref}
      className={`${animationClass} ${isVisible ? "revealed" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Component>
  );
};

export default AnimatedSection;

import { useInView } from "../../hooks";

export default function SectionReveal({ children, className = "", delay = 0, style = {} }) {
  const [ref, inView] = useInView();

  return (
    <div
      ref={ref}
      className={`section-reveal${inView ? " visible" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms`, ...style }}
    >
      {children}
    </div>
  );
}

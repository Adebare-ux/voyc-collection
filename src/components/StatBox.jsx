import { useInView } from "../hooks/useInView";

export function StatBox({ num, label, delay = 0 }) {
  const [ref, visible] = useInView(0.2);

  return (
    <div
      ref={ref}
      className="stat-box"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(24px)",
        transition: `all 0.6s cubic-bezier(0.22,1,0.36,1) ${delay}s`,
      }}
    >
      <div className="stat-number">{num}</div>
      <div className="stat-label">{label}</div>
    </div>
  );
}

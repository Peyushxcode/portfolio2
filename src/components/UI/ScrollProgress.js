import { useScrollProgress } from "../../hooks";

export default function ScrollProgress() {
  const progress = useScrollProgress();
  return (
    <div
      id="scroll-progress"
      aria-hidden="true"
      style={{ transform: `scaleX(${progress})` }}
    />
  );
}

interface WaveDividerProps {
  flip?: boolean;
  color?: string;
  className?: string;
}

export function WaveDivider({
  flip = false,
  color = "#ffffff",
  className = "",
}: WaveDividerProps) {
  return (
    <div
      className={`w-full overflow-hidden leading-none ${flip ? "rotate-180" : ""} ${className}`}
    >
      <svg
        viewBox="0 0 1440 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative block h-[60px] w-full sm:h-[80px] lg:h-[100px]"
        preserveAspectRatio="none"
      >
        <path
          d="M0,64 C360,120 720,0 1080,64 C1260,96 1380,80 1440,64 L1440,120 L0,120 Z"
          fill={color}
        />
      </svg>
    </div>
  );
}

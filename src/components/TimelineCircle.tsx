import React from "react";

type Props = {
  count: number;
  activeIndex: number;
  onSelect: (i: number) => void;
};

const TimelineCircle: React.FC<Props> = ({ count, activeIndex, onSelect }) => {
  const radius = 212;
  const center = 265;

  const points = Array.from({ length: count }).map((_, i) => {
    const angle = (Math.PI * 2 * i) / count - Math.PI / 2;
    const x = center + radius * Math.cos(angle);
    const y = center + radius * Math.sin(angle);
    const isActive = i === activeIndex;

    return (
      <div
        key={i}
        className={`timeline-circle__point ${isActive ? "is-active" : ""}`}
        style={{
          position: "absolute",
          left: x,
          top: y,
          transform: "translate(-50%, -50%)",
          zIndex: isActive ? 40 : 20,
        }}
        onClick={() => onSelect(i)}
        aria-label={`frame ${i + 1}`}
      >
        <span className="timeline-circle__num">{i + 1}</span>
      </div>
    );
  });

  return (
    <div
      className="timeline-circle"
      style={{ width: center * 2, height: center * 2, position: "relative" }}
    >
      <svg
        className="timeline-circle__svg"
        viewBox={`0 0 ${center * 2} ${center * 2}`}
        preserveAspectRatio="xMidYMid meet"
      >
        <circle
          cx={center}
          cy={center}
          r={radius}
          className="timeline-circle__ring"
        />
      </svg>
      {points}
    </div>
  );
};

export default TimelineCircle;

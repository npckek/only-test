import React, { useEffect, useRef, useState } from "react";
import { TimeFrame } from "../data";
import TimelineCircle from "./TimelineCircle";
import EventsSlider from "./EventsSlider";
import gsap from "gsap";

type Props = { frames: TimeFrame[] };

const TimelineBlock: React.FC<Props> = ({ frames }) => {
  const [active, setActive] = useState(0);
  const [showEvents, setShowEvents] = useState(true);

  const leftYearRef = useRef<HTMLDivElement | null>(null);
  const rightYearRef = useRef<HTMLDivElement | null>(null);
  const circleWrapperRef = useRef<HTMLDivElement | null>(null);

  const prevActiveRef = useRef<number>(0);

  const years = frames[active].events.map((e) => parseInt(e.date, 10));
  const leftYear = Math.min(...years);
  const rightYear = Math.max(...years);

  useEffect(() => {
    setShowEvents(false);

    const prevIndex = prevActiveRef.current;
    const prevYears = frames[prevIndex].events.map((e) => parseInt(e.date, 10));
    const prevLeft = Math.min(...prevYears);
    const prevRight = Math.max(...prevYears);

    if (leftYearRef.current) leftYearRef.current.textContent = String(prevLeft);
    if (rightYearRef.current)
      rightYearRef.current.textContent = String(prevRight);

    const animateNum = (
      ref: React.RefObject<HTMLDivElement>,
      fromVal: number,
      toVal: number,
      onComplete?: () => void
    ) => {
      if (!ref.current) return;
      const obj = { val: fromVal };
      gsap.to(obj, {
        val: toVal,
        duration: 0.9,
        ease: "power1.inOut",
        onUpdate: () => {
          if (ref.current)
            ref.current.textContent = String(Math.round(obj.val));
        },
        onComplete,
      });
    };

    animateNum(leftYearRef, prevLeft, leftYear);
    animateNum(rightYearRef, prevRight, rightYear, () => setShowEvents(true));

    if (circleWrapperRef.current) {
      const wrapper = circleWrapperRef.current;
      const points = wrapper.querySelectorAll<HTMLElement>(
        ".timeline-circle__point"
      );
      const count = frames.length;
      const offsetDeg = 30;
      const targetRotation = (-360 * active) / count + offsetDeg;

      gsap.to(wrapper, {
        rotation: targetRotation,
        duration: 0.9,
        ease: "power2.inOut",
        transformOrigin: "50% 50%",
      });

      if (points && points.length) {
        gsap.to(points, {
          rotation: -targetRotation,
          duration: 0.9,
          ease: "power2.inOut",
          transformOrigin: "50% 50%",
        });
      }
    }

    prevActiveRef.current = active;
  }, [active, frames, leftYear, rightYear]);

  const prevFrame = () =>
    setActive((i) => (i - 1 + frames.length) % frames.length);
  const nextFrame = () => setActive((i) => (i + 1) % frames.length);

  return (
    <div className="timeline-block">
      <div className="timeline-block__title">
        <div className="decor" />
        <h2>
          Исторические
          <br />
          даты
        </h2>
      </div>
      <div className="timeline-block__content">
        <div className="timeline-block__numbers">
          <div className="year year--left">
            <div className="year__text" ref={leftYearRef}>
              {leftYear}
            </div>
          </div>
          <div className="year year--right">
            <div className="year__text right" ref={rightYearRef}>
              {rightYear}
            </div>
          </div>
          <div
            className="timeline-block__circle-wrapper"
            ref={circleWrapperRef}
          >
            <TimelineCircle
              count={frames.length}
              activeIndex={active}
              onSelect={(i) => setActive(i)}
            />
          </div>
        </div>
        <div className="timeline-block__frame-indicator" aria-hidden>
          <span className="frame-indicator__dots">
            {String(active + 1).padStart(2, "0")} /{" "}
            {String(frames.length).padStart(2, "0")}
          </span>
          <div>
            <button className="timeline-block__arrow left" onClick={prevFrame}>
              ‹
            </button>
            <button className="timeline-block__arrow right" onClick={nextFrame}>
              ›
            </button>
          </div>
        </div>

        <div
          className={`timeline-block__slider ${
            showEvents ? "is-visible" : "is-hidden"
          }`}
        >
          <EventsSlider events={frames[active].events} />
        </div>
        <div className="timeline-block__mobile">
          <div className="timeline-block__mobile-left">
            <div className="frame-indicator">
              {String(active + 1).padStart(2, "0")} /{" "}
              {String(frames.length).padStart(2, "0")}
            </div>
            <div className="timeline-block__mobile-arrows">
              <button
                className="timeline-block__arrow left"
                onClick={prevFrame}
                disabled={active === 0}
              >
                ‹
              </button>
              <button
                className="timeline-block__arrow right"
                onClick={nextFrame}
                disabled={active === frames.length - 1}
              >
                ›
              </button>
            </div>
          </div>
          <div className="timeline-block__dots">
            {frames.map((_, i) => (
              <span
                key={i}
                className={`dot ${i === active ? "active" : ""}`}
                onClick={() => setActive(i)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TimelineBlock;

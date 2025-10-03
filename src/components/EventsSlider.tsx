import React, { useRef, useState, useEffect } from "react";
import { EventItem } from "../data";

type Props = { events: EventItem[] };

const EventsSlider: React.FC<Props> = ({ events }) => {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const scroll = (dir: number) => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({ left: dir * 340, behavior: "smooth" });
  };

  const startDrag = (pageX: number) => {
    if (!scrollRef.current) return;
    setIsDragging(true);
    setStartX(pageX - scrollRef.current.offsetLeft);
    setScrollLeft(scrollRef.current.scrollLeft);
    document.body.style.userSelect = "none";
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    startDrag(e.pageX);
  };
  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !scrollRef.current) return;
    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = (x - startX) * 1.2;
    scrollRef.current.scrollLeft = scrollLeft - walk;
  };
  const endDrag = () => {
    setIsDragging(false);
    document.body.style.userSelect = "";
  };

  const handleTouchStart = (e: React.TouchEvent) =>
    startDrag(e.touches[0].pageX);
  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging || !scrollRef.current) return;
    const x = e.touches[0].pageX - scrollRef.current.offsetLeft;
    const walk = (x - startX) * 1.2;
    scrollRef.current.scrollLeft = scrollLeft - walk;
  };
  const handleTouchEnd = () => endDrag();

  const checkScroll = () => {
    if (!scrollRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
    setCanScrollLeft(scrollLeft > 0);
    setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 1);
  };

  useEffect(() => {
    checkScroll();
    const el = scrollRef.current;
    if (!el) return;
    el.addEventListener("scroll", checkScroll);
    window.addEventListener("resize", checkScroll);
    return () => {
      el.removeEventListener("scroll", checkScroll);
      window.removeEventListener("resize", checkScroll);
    };
  }, []);

  return (
    <div className="events-slider">
      {canScrollLeft && (
        <button
          className="events-slider__arrow events-slider__arrow--left"
          onClick={() => scroll(-1)}
          aria-label="prev events"
        >
          ‹
        </button>
      )}

      <div
        className="events-slider__track"
        ref={scrollRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={endDrag}
        onMouseLeave={endDrag}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onDragStart={(e) => e.preventDefault()}
      >
        {events.map((ev) => (
          <div key={ev.id} className="events-slider__slide">
            <div className="events-slider__date">{ev.date}</div>
            <p className="events-slider__text">{ev.text}</p>
          </div>
        ))}
      </div>
      {canScrollRight && (
        <button
          className="events-slider__arrow events-slider__arrow--right"
          onClick={() => scroll(1)}
          aria-label="next events"
        >
          ›
        </button>
      )}
    </div>
  );
};

export default EventsSlider;

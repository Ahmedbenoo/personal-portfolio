"use client";

import { useEffect, useRef, useState } from "react";

export const ScrollReveal = ({
  children,
  animation = "reveal-fade-up",
  delay = 0,
  className = "",
  as: Tag = "div",
  once = true,
  eager = false,
}) => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(eager);

  useEffect(() => {
    if (eager) return undefined;
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          if (once) observer.unobserve(element);
        } else if (!once) {
          setVisible(false);
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -32px 0px" }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [once, eager]);

  return (
    <Tag
      ref={ref}
      className={`scroll-reveal ${animation}${visible ? " is-visible" : ""}${className ? ` ${className}` : ""}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  );
};

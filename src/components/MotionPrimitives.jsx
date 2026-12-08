import React, { useState } from "react";
import { motion as Motion } from "framer-motion";
import { FALLBACK_AVATAR } from "../utils/helpers";

export const Reveal = ({
  children,
  delay = 0,
  y = 24,
  className = "",
}) => (
  <Motion.div
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.15 }}
    transition={{
      duration: 0.55,
      delay,
      ease: [0.22, 1, 0.36, 1],
    }}
    className={className}
  >
    {children}
  </Motion.div>
);

export const StaggerGrid = ({ children, className = "" }) => (
  <Motion.div
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.1 }}
    variants={{
      hidden: {},
      visible: {
        transition: {
          staggerChildren: 0.06,
        },
      },
    }}
    className={className}
  >
    {children}
  </Motion.div>
);

export const StaggerItem = ({ children, className = "" }) => (
  <Motion.div
    variants={{
      hidden: { opacity: 0, y: 20, scale: 0.98 },
      visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
      },
    }}
    className={className}
  >
    {children}
  </Motion.div>
);

export const SmartImage = ({
  src,
  alt,
  fallback = FALLBACK_AVATAR,
  className = "",
  containerClassName = "",
  loading = "lazy",
}) => {
  const [loaded, setLoaded] = useState(false);
  const [currentSrc, setCurrentSrc] = useState(src);

  return (
    <div className={`relative overflow-hidden ${containerClassName}`}>
      {!loaded && (
        <div className="absolute inset-0 bg-gradient-to-br from-orange-100/70 via-amber-50 to-emerald-100/70 animate-pulse" />
      )}
      <img
        src={currentSrc}
        alt={alt}
        loading={loading}
        onLoad={() => setLoaded(true)}
        onError={() => {
          if (currentSrc !== fallback) {
            setCurrentSrc(fallback);
          } else {
            setLoaded(true);
          }
        }}
        className={`transition-opacity duration-500 ${
          loaded ? "opacity-100" : "opacity-0"
        } ${className}`}
      />
    </div>
  );
};

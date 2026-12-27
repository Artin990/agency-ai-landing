'use client'
import React, { useEffect, useRef, useState } from "react";

const ServiceCard = ({ service }) => {
  const [visible, setVisible] = useState(false);

  const cardRef = useRef(null);
  const glowRef = useRef(null);
  const targetPos = useRef({ x: 0, y: 0 });
  const currentPos = useRef({ x: 0, y: 0 });
  const rafId = useRef(null);

  const updateGlowTransform = (x, y) => {
    if (glowRef.current) {
      glowRef.current.style.transform = `translate3d(${x - 175}px, ${y - 175}px, 0)`;
    }
  };

  const animate = () => {
    const ease = 0.08; 
    const dx = targetPos.current.x - currentPos.current.x;
    const dy = targetPos.current.y - currentPos.current.y;

    currentPos.current.x += dx * ease;
    currentPos.current.y += dy * ease;

    updateGlowTransform(currentPos.current.x, currentPos.current.y);

    if (Math.abs(dx) > 0.1 || Math.abs(dy) > 0.1) {
      rafId.current = requestAnimationFrame(animate);
    } else {
      rafId.current = null;
    }
  };

  const getRelativePosition = (e) => {
    const bounds = cardRef.current.getBoundingClientRect();
    return {
      x: e.clientX - bounds.left,
      y: e.clientY - bounds.top,
    };
  };

  const handleMouseEnter = (e) => {
    if (!cardRef.current) return;
    const pos = getRelativePosition(e);
    targetPos.current = { ...pos };
    currentPos.current = { ...pos };
    updateGlowTransform(pos.x, pos.y);
    setVisible(true);
  };

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    targetPos.current = getRelativePosition(e);
    if (!rafId.current) {
      rafId.current = requestAnimationFrame(animate);
    }
  };

  const handleMouseLeave = () => {
    setVisible(false);
  };

  useEffect(() => {
    return () => {
      if (rafId.current) cancelAnimationFrame(rafId.current);
    };
  }, []);

  return (
    <div
      ref={cardRef}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onMouseMove={handleMouseMove}
      className="relative isolate overflow-hidden max-w-lg m-2 sm:m-4 p-[2px] rounded-xl bg-gray-200 dark:bg-gray-700 shadow-2xl shadow-gray-100 dark:shadow-white/10 transition-shadow duration-500"
    >
      <div
        ref={glowRef}
        className={`pointer-events-none blur-2xl rounded-full bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 w-[350px] h-[350px] absolute top-0 left-0 z-0 will-change-transform transition-opacity duration-500 ease-out ${
          visible ? "opacity-100" : "opacity-0"
        }`}
      />
      <div className="flex items-center gap-10 p-[30px] h-full transition-colors duration-300 rounded-[10px] bg-white dark:bg-gray-900 z-10 relative">
        <div className="bg-gray-100 dark:bg-gray-700 rounded-full shrink-0">
          <img
            src={service.icon}
            alt=""
            className="max-w-24 bg-white dark:bg-gray-900 rounded-full m-2"
          />
        </div>
        <div className="flex-1">
          <h3 className="font-bold text-gray-900 dark:text-white text-lg">
            {service.title}
          </h3>
          <p className="text-sm mt-2 text-gray-600 dark:text-gray-400">
            {service.description}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ServiceCard;

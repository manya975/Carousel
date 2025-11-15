import React, { useEffect, useState } from "react";
import FirstPage from "./Page1";
import SecondPage from "./Page2";
import ThirdPage from "./Page3";
import FourthPage from "./Page4";

const pages = [
  { id: 1, content: <FirstPage />},
  { id: 2, content: <SecondPage /> },
  { id: 3, content: <ThirdPage /> },
  { id: 4, content: <FourthPage /> },
];

export default function StackedCarousel() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const getTransform = (index) => {
    const vh = window.innerHeight;
    let basePosition = 0;
  
    if (index > 0) {
      const triggerPoint = (index - 1) * vh;
      const speedFactor = 2.5; 
      const progress = Math.max(
        0,
        Math.min(((scrollY - triggerPoint) / vh) * speedFactor, 1)
      );
  
      const targetPosition = 30 * index;
      const startY = 100;
      basePosition = startY - (startY - targetPosition) * progress;
    }
  
    let upwardShift = 0;
    for (let i = index + 1; i < pages.length; i++) {
      const nextTrigger = (i - 1) * vh;
      
      const nextProgress = Math.max(
        0,
        Math.min(((scrollY - nextTrigger) / vh) * 1.5, 1)
      );
  
      if (nextProgress >= 1) {
        const additionalScroll = scrollY - (nextTrigger + vh / 1.5);
        const additionalProgress = Math.max(0, Math.min(additionalScroll / (vh * 0.5), 1));
        upwardShift += 10 * additionalProgress;
      }
    }
  
    return `translateY(${basePosition - upwardShift}%)`;
  };

  return (
    <div
      style={{
        position: "relative",
        width: "100vw",
        height: `${pages.length * 100}vh`,
      }}
    >
      {pages.map((page, index) => (
        <div
          key={page.id}
          style={{
            position: "sticky",
            top: 0,
            height: "100vh",
            width: "100%",
            background: page.bg || "#ffffff",
            transform: getTransform(index),
            transition: "transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)",
            willChange: "transform",
            zIndex: index + 1,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            color: page.content ? "black" : "white",
            fontSize: "4rem",
            fontWeight: "bold",
          }}
        >
          {page.content ? page.content : <h1>{page.text}</h1>}
        </div>
      ))}
    </div>
  );
}
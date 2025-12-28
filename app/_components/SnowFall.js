"use client";

import { useEffect, useState } from "react";

export default function SnowFall() {
  const [snowflakes, setSnowflakes] = useState([]);

  useEffect(() => {
    // Create initial snowflakes
    const createSnowflakes = () => {
      const flakes = [];
      for (let i = 0; i < 50; i++) {
        flakes.push({
          id: i,
          left: Math.random() * 100,
          animationDuration: Math.random() * 3 + 2,
          size: Math.random() * 4 + 1,
          opacity: Math.random() * 0.8 + 0.2,
        });
      }
      setSnowflakes(flakes);
    };

    createSnowflakes();
  }, []);

  const fallAnimation = {
    "@keyframes fall": {
      "0%": {
        transform: "translateY(-10px)",
      },
      "100%": {
        transform: "translateY(100vh)",
      },
    },
  };

  return (
    <>
      <style
        dangerouslySetInnerHTML={{
          __html: `
          @keyframes fall {
            0% {
              transform: translateY(-10px);
            }
            100% {
              transform: translateY(100vh);
            }
          }
        `,
        }}
      />
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          pointerEvents: "none",
          zIndex: 1000,
          overflow: "hidden",
        }}
      >
        {snowflakes.map((flake) => (
          <div
            key={flake.id}
            style={{
              position: "absolute",
              top: "-10px",
              left: `${flake.left}%`,
              width: `${flake.size}px`,
              height: `${flake.size}px`,
              backgroundColor: "white",
              borderRadius: "50%",
              opacity: flake.opacity,
              animation: `fall ${flake.animationDuration}s linear infinite`,
              animationDelay: `${Math.random() * 3}s`,
            }}
          />
        ))}
      </div>
    </>
  );
}

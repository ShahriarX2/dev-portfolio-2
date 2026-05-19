import React from "react";

const Starfield = () => {
  const stars = Array.from({ length: 80 });
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {stars.map((_, index) => (
        <span
          key={index}
          className="star"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 5}s`,
            animationDuration: `${Math.random() * 5 + 3}s`,
          }}
        />
      ))}
    </div>
  );
};

export default Starfield;

import React from "react";

// Each meteor travels briefly along a straight trajectory, then rests invisibly.
const meteors = [
  [78, 12, 12.7, -0.7, 38, 142, 330, 1],
  [33, 7, 17.3, -6.1, 43, 105, 260, .7],
  [95, 36, 19.1, -11.4, 34, 180, 410, .85],
  [54, 48, 14.9, -4.9, 40, 95, 240, .6],
  [89, -4, 22.7, -14.8, 37, 210, 480, 1],
  [21, 30, 23.9, -18.2, 45, 85, 210, .55],
  [68, 70, 21.1, -8.5, 36, 125, 300, .7],
];
const distantStars = Array.from({ length: 38 }, (_, i) => ({
  left: ((i * 47.31 + 7.9) % 100) + "%",
  top: ((i * 29.73 + 3.4) % 100) + "%",
  opacity: .09 + (i % 5) * .055,
  width: i % 9 === 0 ? 2 : 1,
  height: i % 9 === 0 ? 2 : 1,
}));

function Starfield({ paused }) {
  return (
    <div className={`starfield${paused ? " paused" : ""}`} aria-hidden="true">
      {distantStars.map((style, i) => <i className="distant-star" key={i} style={style} />)}
      {meteors.map(([x,y,period,delay,angle,trail,distance,brightness], i) => (
        <span className="meteor" key={i} style={{
          left: x + "%", top: y + "%",
          "--angle": angle + "deg",
          "--trail": trail + "px",
          "--distance": -distance + "px",
          "--brightness": brightness,
          animationDuration: period + "s",
          animationDelay: delay + "s",
        }}><i className="meteor-head" /></span>
      ))}
    </div>
  );
}

export default React.memo(Starfield);

import React from "react";

// One decorative element: a stationary, regular rib pattern and a moving
// light field. No one-element-per-rib rendering or animated background paint.
export default function FractalGlass({ variant = "stage" }) {
  return <div className={`fractal-glass fractal-glass--${variant}`} aria-hidden="true" />;
}

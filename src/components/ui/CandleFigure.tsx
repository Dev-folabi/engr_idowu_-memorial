import type { CSSProperties } from "react";

/** The wax candle with its flame. Add the `lit` class on a parent to light it. */
export function CandleFigure({ haloStyle, candleStyle }: { haloStyle?: CSSProperties; candleStyle?: CSSProperties }) {
  return (
    <>
      <div className="halo" style={haloStyle} />
      <div className="candle" style={candleStyle}>
        <div className="flame">
          <div className="core" />
          <div className="blue" />
        </div>
        <div className="wick" />
        <div className="wax" />
      </div>
    </>
  );
}

import { useId } from "react";

/** Rubber colours for each plate tone; the hub, logo and lighting are shared. */
const tones = {
  black: {
    rubber: ["#2c2c2c", "#161616", "#060606"],
    face: ["#232323", "#0c0c0c"],
    band: ["#ff4a3d", "#d9261c", "#8f150e"],
    cut: "#000",
    edge: "#3b3b3b",
    slot: "#050505",
  },
  red: {
    rubber: ["#f0473b", "#c8231a", "#6e0f09"],
    face: ["#d92c21", "#8e160e"],
    band: ["#3a3a3a", "#141414", "#000000"],
    cut: "#5c0a05",
    edge: "#f2695f",
    slot: "#4a0904",
  },
};

/**
 * The gym's own 25 kg bumper plate, drawn in SVG: black (or red) rubber, a contrasting band,
 * embossed lettering round the rim, a knurled steel hub and the Iron Addicts logo
 * in the centre. [data-plate-roll] turns with scroll and [data-plate-spin] idles (both are divs, rotated
 * with CSS transforms); the shine stays put,
 * so the plate reads as a real object under a fixed light.
 */
export default function Plate({ className = "", tone = "black" }: { className?: string; tone?: keyof typeof tones }) {
  const c = tones[tone];
  // Several plates can share a page, so every gradient/clip id is unique to this instance.
  const uid = useId().replace(/:/g, "");
  const id = (name: string) => `${name}-${uid}`;
  const rim = "IRON ADDICTS · 25 KG · LIFT HEAVY · LIVE LONGER · STAY STRONG · ";
  return (
    <div className={`relative ${className}`} role="img" aria-label="Iron Addicts 25 kg weight plate">
      {/* Turning layer. Rotation is a CSS transform on these divs, so the browser rasterises the
          plate once and the GPU spins the bitmap; nothing is repainted per frame. */}
      <div data-plate-roll className="absolute inset-0 will-change-transform">
        <div data-plate-spin className="absolute inset-0 will-change-transform">
          <svg viewBox="0 0 600 600" className="h-full w-full" aria-hidden>
            <defs>
              <radialGradient id={id("pl-rubber")} cx="45%" cy="40%" r="65%">
                <stop offset="0%" stopColor={c.rubber[0]} />
                <stop offset="55%" stopColor={c.rubber[1]} />
                <stop offset="100%" stopColor={c.rubber[2]} />
              </radialGradient>
              <radialGradient id={id("pl-face")} cx="45%" cy="40%" r="60%">
                <stop offset="0%" stopColor={c.face[0]} />
                <stop offset="100%" stopColor={c.face[1]} />
              </radialGradient>
              <linearGradient id={id("pl-steel")} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#f4f4f4" />
                <stop offset="35%" stopColor="#9a9a9a" />
                <stop offset="60%" stopColor="#e2e2e2" />
                <stop offset="100%" stopColor="#5d5d5d" />
              </linearGradient>
              <linearGradient id={id("pl-band")} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor={c.band[0]} />
                <stop offset="50%" stopColor={c.band[1]} />
                <stop offset="100%" stopColor={c.band[2]} />
              </linearGradient>
              <path id={id("pl-rim")} d="M300 300 m-218 0 a218 218 0 1 1 436 0 a218 218 0 1 1 -436 0" />
            </defs>

            {/* Rubber body and raised lip */}
            <circle cx="300" cy="300" r="292" fill={`url(#${id("pl-rubber")})`} />
            <circle cx="300" cy="300" r="284" fill="none" stroke="#fff" strokeOpacity="0.07" strokeWidth="2" />
            <circle cx="300" cy="300" r="262" fill={`url(#${id("pl-face")})`} />

            {/* Colour band */}
            <circle cx="300" cy="300" r="252" fill="none" stroke={`url(#${id("pl-band")})`} strokeWidth="12" />

            {/* Embossed rim lettering: a dark cut and a light edge, offset like a mould */}
            <text
              fontFamily="var(--font-unbounded), sans-serif"
              fontSize="25"
              fontWeight="700"
              letterSpacing="3"
              fill={c.cut}
              opacity="0.8"
            >
              <textPath href={`#${id("pl-rim")}`} startOffset="0">
                {rim}
              </textPath>
            </text>
            <text
              fontFamily="var(--font-unbounded), sans-serif"
              fontSize="25"
              fontWeight="700"
              letterSpacing="3"
              fill={c.edge}
              transform="translate(-1.2 -1.2)"
            >
              <textPath href={`#${id("pl-rim")}`} startOffset="0">
                {rim}
              </textPath>
            </text>

            {/* Grip slots */}
            {[0, 120, 240].map((a) => (
              <rect
                key={a}
                x="282"
                y="128"
                width="36"
                height="16"
                rx="8"
                fill={c.slot}
                stroke="#fff"
                strokeOpacity="0.06"
                transform={`rotate(${a + 60} 300 300)`}
              />
            ))}

            {/* Steel hub with knurled ring */}
            <circle cx="300" cy="300" r="122" fill="#0a0a0a" />
            <circle cx="300" cy="300" r="113" fill="none" stroke={`url(#${id("pl-steel")})`} strokeWidth="16" />
            <circle cx="300" cy="300" r="113" fill="none" stroke="#000" strokeOpacity="0.35" strokeWidth="16" strokeDasharray="2 4" />
            <circle cx="300" cy="300" r="104" fill="none" stroke="#000" strokeOpacity="0.6" strokeWidth="2" />
          </svg>
        </div>
      </div>

      {/* Fixed layer: logo and light stay put while the plate turns underneath. */}
      <svg viewBox="0 0 600 600" className="absolute inset-0 h-full w-full" aria-hidden>
        <defs>
          <linearGradient id={id("pl-shine")} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fff" stopOpacity="0.22" />
            <stop offset="40%" stopColor="#fff" stopOpacity="0.03" />
            <stop offset="100%" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
          <clipPath id={id("pl-logo")}>
            <circle cx="300" cy="300" r="92" />
          </clipPath>
        </defs>
        {/* Logo in the sleeve hole. It stays upright while the plate turns around it. */}
        <circle cx="300" cy="300" r="96" fill="#000" />
        <image
          href="/brand/iron-addicts-icon-on-dark.svg"
          x="216"
          y="216"
          width="168"
          height="168"
          clipPath={`url(#${id("pl-logo")})`}
          preserveAspectRatio="xMidYMid meet"
        />

        {/* Fixed light: a soft sheen on the upper left and a rim light on the lower right */}
        <circle cx="300" cy="300" r="292" fill={`url(#${id("pl-shine")})`} pointerEvents="none" />
        <path
          d="M 470 470 A 240 240 0 0 0 540 300"
          fill="none"
          stroke="#fff"
          strokeOpacity="0.12"
          strokeWidth="3"
          strokeLinecap="round"
          pointerEvents="none"
        />
      </svg>
    </div>
  );
}

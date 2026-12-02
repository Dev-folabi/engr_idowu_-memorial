import Image from "next/image";
import { useId } from "react";

/** Small round "Lives On" memorial logo used in the navigation. */
export function EmblemMini() {
  return (
    <span className="emblem" aria-hidden="true">
      <Image src="/images/logo-badge.jpg" alt="" width={92} height={92} priority />
    </span>
  );
}

/** The full seal: his portrait ringed by his name and years. */
export function Seal({ size = "md" }: { size?: "md" | "lg" }) {
  const uid = useId().replace(/:/g, "");
  return (
    <svg className={`seal seal-${size}`} viewBox="0 0 200 200" role="img" aria-label="Emblem: portrait of Engr. Samuel Abiodun Idowu, 1943 to 2026">
      <defs>
        <radialGradient id={`sg${uid}`} cx="35%" cy="30%" r="80%">
          <stop offset="0" stopColor="#2d66f0" />
          <stop offset="1" stopColor="#0b1d63" />
        </radialGradient>
        <clipPath id={`sc${uid}`}>
          <circle cx="100" cy="100" r="64" />
        </clipPath>
        <path id={`st${uid}`} d="M100,100 m-80,0 a80,80 0 1,1 160,0 a80,80 0 1,1 -160,0" />
      </defs>
      <circle cx="100" cy="100" r="99" fill={`url(#sg${uid})`} />
      <circle cx="100" cy="100" r="93" fill="none" stroke="#69c3ff" strokeOpacity=".55" strokeWidth="1" />
      <text fontFamily="var(--sans)" fontSize="11.5" fontWeight="700" letterSpacing="3.2" fill="#ffffff">
        <textPath href={`#st${uid}`} startOffset="0" textLength="495" lengthAdjust="spacing">
          ENGR. SAMUEL ABIODUN IDOWU · MNSE · 1943 – 2026 ·
        </textPath>
      </text>
      <circle cx="100" cy="100" r="68" fill="#ffffff" />
      <image href="/images/emblem-face.jpg" clipPath={`url(#sc${uid})`} x="36" y="36" width="128" height="128" preserveAspectRatio="xMidYMid slice" />
      <circle cx="100" cy="100" r="68" fill="none" stroke="#ffffff" strokeWidth="3" />
      <circle cx="100" cy="100" r="71" fill="none" stroke="#69c3ff" strokeWidth="1.2" />
    </svg>
  );
}

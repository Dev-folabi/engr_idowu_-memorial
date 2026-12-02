import type { Metadata } from "next";
import Image from "next/image";
import { Journey } from "@/components/life/Journey";
import { Bene } from "@/components/life/Bene";
import { ValuesLamps } from "@/components/life/ValuesLamps";
import { LittleThings } from "@/components/life/LittleThings";
import { MomentsStrip } from "@/components/life/MomentsStrip";
import { CandleVigil } from "@/components/candles/CandleVigil";
import { Icon } from "@/components/ui/Icon";

export const metadata: Metadata = {
  title: "Life & Memories",
  description: "Celebrating the man, the memories and the values that defined the life of Engr. Samuel Abiodun Idowu.",
};

/** "The Man He Was" photo stack — his suit portrait alongside family photographs. */
const FRAMES = [
  { src: "/images/family-portrait.jpg", alt: "Engr. Samuel Abiodun Idowu seated with his wife and children in a family portrait", pos: "50% 40%" },
  { src: "/images/young.jpg", alt: "Engr. Samuel Abiodun Idowu as a young man, in a pinstripe suit", pos: "50% 30%" },
  { src: "/images/family-together.jpg", alt: "Engr. Samuel Abiodun Idowu at home, surrounded by family", pos: "50% 72%" },
  { src: "/images/family-young-children.jpg", alt: "Engr. Samuel Abiodun Idowu with his wife and young children in a framed family photograph", pos: "50% 45%" },
];

const ROLES = ["Husband", "Father", "Brother", "Uncle", "Grandfather", "Father-in-law", "Friend", "Mentor"];

export default function LifePage() {
  return (
    <>
      <header className="page-hero">
        <div className="wrap">
          <div className="face rv"><Image src="/images/white-agbada-face.jpg" alt="" width={96} height={96} style={{ objectFit: "cover", objectPosition: "50% 30%" }} /></div>
          <span className="eyebrow rv d1">Life &amp; Memories</span>
          <h1 className="h-display rv d1">The man, the memories <br />and the values</h1>
          <p className="lede rv d2">Celebrating the man, the memories and the values that defined his life.</p>
          <div className="line" />
        </div>
      </header>

      <section aria-labelledby="man-h" style={{ paddingTop: 20 }}>
        <div className="wrap split">
          <div className="frame-stack rv">
            {FRAMES.map((f, i) => (
              <div key={f.src} className={`f f${i + 1}`}>
                <Image src={f.src} alt={f.alt} fill sizes="(max-width: 900px) 70vw, 360px" style={{ objectFit: "cover", objectPosition: f.pos }} />
              </div>
            ))}
          </div>
          <div>
            <span className="eyebrow rv">Chapter one</span>
            <h2 className="h-section rv d1" id="man-h">The Man He Was</h2>
            <div className="prose rv d2">
              <p><strong>Engr. Samuel Abiodun Idowu was a man of quiet strength, remarkable character and genuine kindness.</strong></p>
              <p>
                Affectionately known as <Bene />, a nickname derived from his benevolent nature, he carried himself with dignity and humility. His generosity extended beyond material things; he gave his time, knowledge, wisdom and encouragement freely to those around him.
              </p>
              <p>He believed in doing what was right, treating people with respect and remaining steadfast in his principles.</p>
              <p>To many, he was a trusted friend, a mentor, a source of guidance and a dependable presence. To his family, he was a pillar of strength, a protector and a deeply cherished father and husband.</p>
            </div>
            <div className="roles rv d3">{ROLES.map((r) => <span key={r}>{r}</span>)}</div>
          </div>
        </div>
      </section>

      <section aria-labelledby="purpose-h">
        <div className="narrow center">
          <span className="eyebrow rv">Chapter two</span>
          <h2 className="h-section rv d1" id="purpose-h">A Life of Purpose</h2>
          <div className="prose rv d2" style={{ textAlign: "left" }}>
            <p>Born on 30 October 1943, to Pa. Josiah Idowu of Iperu Remo, Engr. Samuel Abiodun Idowu’s journey was shaped by determination, curiosity and a commitment to excellence.</p>
            <p>His pursuit of knowledge took him to the United Kingdom, where he furthered his education before continuing a distinguished career in engineering.</p>
            <p>Throughout his professional journey, he contributed his expertise to established organisations, including the Nigerian Telecommunications Authority (NTA) and Federal Airports Authority of Nigeria (FAAN).</p>
            <p>As an engineer and a member of the Nigerian Society of Engineers, he approached his work with diligence, integrity and a strong sense of responsibility.</p>
            <p>His professional accomplishments reflected not only his technical abilities but also his belief in the importance of hard work, continuous learning and meaningful contributions to society.</p>
          </div>
          <p className="rv" style={{ marginTop: 40, color: "var(--sky-2)", fontFamily: "var(--serif)", fontStyle: "italic", fontSize: 21 }}>Scroll slowly — his journey lights up as you go.</p>
        </div>
        <div className="wrap"><Journey /></div>
      </section>

      <section aria-labelledby="faith-h">
        <div className="wrap">
          <div className="center narrow">
            <span className="eyebrow rv">Chapter three</span>
            <h2 className="h-section rv d1" id="faith-h">Faith, Family &amp; Community</h2>
            <p className="lede rv d2">At the heart of his life were his faith, his family and his commitment to serving others.</p>
          </div>
          <div className="pillars">
            <div className="pillar rv d1"><Icon name="cap" /><h4>Knowledge</h4><p>He believed deeply in the importance of education and encouraged those around him to pursue knowledge, embrace opportunities and strive for excellence.</p></div>
            <div className="pillar rv d2"><Icon name="family" /><h4>Family</h4><p>As a family man, he was supportive, dependable and committed to the wellbeing and aspirations of his loved ones.</p></div>
            <div className="pillar rv d3"><Icon name="people" /><h4>Community</h4><p>His dedication to service extended beyond his immediate family. He actively contributed to community development, offering his knowledge, time and expertise to initiatives aimed at improving the lives of others.</p></div>
          </div>
          <p className="rv center" style={{ maxWidth: 760, margin: "40px auto 0", fontFamily: "var(--serif)", fontSize: "clamp(21px,2.2vw,26px)", color: "var(--mist)" }}>
            His involvement in his church and community reflected his belief that a meaningful life is one that contributes positively to the lives of others.
          </p>
        </div>
      </section>

      <section aria-labelledby="values-h">
        <div className="wrap">
          <span className="eyebrow rv">Chapter four</span>
          <h2 className="h-section rv d1" id="values-h">The Values He Lived By</h2>
          <p className="rv d2" style={{ color: "var(--sky-2)", maxWidth: 620 }}>Five lights he kept burning. Choose one to see it — and hear how those who knew him saw it in his life.</p>
          <ValuesLamps />
        </div>
      </section>

      <section aria-labelledby="things-h">
        <div className="wrap">
          <span className="eyebrow rv">The little things</span>
          <h2 className="h-section rv d1" id="things-h">Things that bring him close</h2>
          <p className="rv d2" style={{ color: "var(--sky-2)", maxWidth: 640 }}>Small, ordinary details his loved ones remember.</p>
          <p className="flip-hint" id="flip-hint"><Icon name="hand" size={22} /> Tap a card to turn it over.</p>
          <LittleThings />
        </div>
      </section>

      <section aria-labelledby="moments-h" style={{ paddingBottom: 60 }}>
        <div className="narrow center">
          <span className="eyebrow rv">Chapter five</span>
          <h2 className="h-section rv d1" id="moments-h">Moments in Time</h2>
          <div className="prose rv d2">
            <p className="lede" style={{ fontStyle: "normal", color: "var(--white)" }}>Every photograph holds a story. Every memory preserves a moment of a life deeply cherished.</p>
            <p>This collection brings together selected photographs from different chapters of his life, celebrating his journey, achievements and the moments that remain close to our hearts.</p>
            <p>Though time moves forward, these memories remain a treasured reminder of the remarkable man he was.</p>
          </div>
        </div>
        <MomentsStrip />
      </section>

      <section className="vigil" aria-labelledby="rem-h">
        <div className="narrow">
          <span className="eyebrow rv">Chapter six</span>
          <h2 className="h-section rv d1" id="rem-h">Remembering Him</h2>
          <div className="vigil-lines">
            <p className="rv">There are lives that leave an impression long after they have ended.</p>
            <p className="rv d1"><em className="glow-text">His was one of them.</em></p>
            <p className="small rv d2">We remember him not only for what he accomplished, but for how he lived, how he loved and how he made others feel.</p>
            <p className="small rv d3">His memory remains with us, and his values continue to guide us.</p>
          </div>
          <CandleVigil />
        </div>
      </section>
    </>
  );
}

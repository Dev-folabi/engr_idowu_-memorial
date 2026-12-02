import type { Metadata } from "next";
import { Seal } from "@/components/ui/Emblem";
import { Icon } from "@/components/ui/Icon";
import { Transforms } from "@/components/legacy/Transforms";
import type { IconName } from "@/content/types";

export const metadata: Metadata = {
  title: "His Legacy",
  description: "A life remembered. A purpose continued. The Engr. S. A. Idowu Foundation — Honouring a Life. Empowering a Generation.",
};

const STEPS: { icon: IconName; title: string; note: string; now?: boolean }[] = [
  { icon: "seed", title: "Laying the foundations", note: "Happening now", now: true },
  { icon: "book", title: "Programmes", note: "To be announced" },
  { icon: "check", title: "Eligibility criteria", note: "To be announced" },
  { icon: "link", title: "Partnerships", note: "To be announced" },
  { icon: "hand", title: "Opportunities to get involved", note: "To be announced" },
];

export default function LegacyPage() {
  return (
    <>
      <header className="page-hero legacy-hero">
        <div className="wrap">
          <div className="seed rv" aria-hidden="true">
            <div className="glow" />
            <svg viewBox="0 0 120 120" fill="none" strokeWidth="2" strokeLinecap="round">
              <path d="M60 104V58" strokeDasharray="50" strokeDashoffset="50">
                <animate attributeName="stroke-dashoffset" from="50" to="0" dur="2s" fill="freeze" begin="0.4s" />
              </path>
              <path d="M60 70c0-16 12-24 28-24 0 16-12 24-28 24z" fill="rgba(105,195,255,.25)" opacity="0">
                <animate attributeName="opacity" from="0" to="1" dur="1.2s" fill="freeze" begin="1.8s" />
              </path>
              <path d="M60 78c0-12-10-20-24-20 0 12 10 20 24 20z" fill="rgba(105,195,255,.18)" opacity="0">
                <animate attributeName="opacity" from="0" to="1" dur="1.2s" fill="freeze" begin="2.3s" />
              </path>
              <path d="M34 104h52" />
            </svg>
          </div>
          <span className="eyebrow rv d1">His Legacy</span>
          <h1 className="h-display rv d1">A life remembered.<br /><span className="glow-text">A purpose continued.</span></h1>
          <div className="line" />
        </div>
      </header>

      <section style={{ paddingTop: 10 }}>
        <div className="narrow prose">
          <p className="lede rv" style={{ fontStyle: "normal", color: "var(--white)" }}>A legacy is not measured solely by what a person achieves during their lifetime, but by what continues to grow because they lived.</p>
          <p className="rv d1">Engineer Samuel Abiodun Idowu believed in the importance of education, integrity, hard work and service to others.</p>
          <p className="rv d2">Throughout his life, he demonstrated that knowledge, kindness and opportunity could make a meaningful difference in the lives of individuals, families and communities.</p>
          <p className="rv d3">In honour of his memory, we are committed to preserving these values and extending their impact beyond his lifetime.</p>
        </div>
      </section>

      <section className="foundation" aria-labelledby="found-h">
        <div className="wrap">
          <div className="found-card rv">
            <Seal size="lg" />
            <h2 className="h-section" id="found-h" style={{ marginBottom: ".2em" }}>The Engr. S. A. Idowu Foundation</h2>
            <p className="lede">Honouring a Life. Empowering a Generation.</p>
          </div>

          <div className="split" style={{ marginTop: "clamp(60px,8vw,110px)" }}>
            <div>
              <span className="eyebrow rv">Our Inspiration</span>
              <h3 className="h-sub rv d1" style={{ fontSize: "clamp(30px,3.4vw,44px)", marginTop: 14 }}>Education was a principle that Engineer Samuel Abiodun Idowu held particularly dear.</h3>
            </div>
            <div className="prose rv d2">
              <p>He understood the value of knowledge, the opportunities that education could create and the importance of equipping young people with the tools to build independent and purposeful lives.</p>
              <p>His belief in education was reflected in the encouragement and support he gave to his family and those around him.</p>
              <p>The Engr. S. A. Idowu Foundation is being developed in honour of this belief and as a continuation of his lifelong commitment to the betterment of others.</p>
            </div>
          </div>

          <div className="mv">
            <div className="box mission rv d1">
              <Icon name="cap" className="bgicon" />
              <span className="eyebrow">Our Mission</span>
              <p>To empower young people through education by reducing financial barriers, expanding access to learning opportunities and supporting them in reaching their full potential.</p>
            </div>
            <div className="box vision rv d2">
              <Icon name="sunrise" className="bgicon" />
              <span className="eyebrow">Our Vision</span>
              <p>A future in which young people, regardless of their financial circumstances, have the opportunity to pursue an education, develop their abilities and build meaningful, fulfilling lives.</p>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="motion-h">
        <div className="wrap center">
          <span className="eyebrow rv">A Legacy in Motion</span>
          <h2 className="h-section rv d1" id="motion-h">The Engr. S. A. Idowu Foundation is currently in development.</h2>
          <p className="rv d2" style={{ maxWidth: 720, margin: "0 auto", color: "var(--mist)" }}>We are laying the foundations for an initiative that will reflect his values, honour his memory and create meaningful, sustainable opportunities for future generations.</p>
          <div className="motion-path rv d2">
            {STEPS.map((s) => (
              <div key={s.title} className={`mstep${s.now ? " now" : ""}`}>
                <div className="dot"><Icon name={s.icon} /></div>
                <div><b>{s.title}</b><span>{s.note}</span></div>
              </div>
            ))}
          </div>
          <p className="rv" style={{ maxWidth: 720, margin: "0 auto 34px", color: "var(--sky-2)" }}>Further information regarding our programmes, eligibility criteria, partnerships and opportunities to get involved will be announced in due course.</p>
          <span className="soon rv"><i /> Coming Soon</span>
        </div>
      </section>

      <section aria-labelledby="beyond2-h">
        <div className="wrap">
          <div className="narrow center">
            <span className="eyebrow rv">Beyond Remembrance</span>
            <h2 className="h-section rv d1" id="beyond2-h">Continuing the good he brought into the world</h2>
            <p className="rv d2" style={{ color: "var(--mist)" }}>We believe that one of the most meaningful ways to honour a life is to continue the good that person brought into the world.</p>
            <p className="rv d2" style={{ color: "var(--sky-2)" }}>Through this foundation, we aspire to transform —</p>
          </div>
          <Transforms />
          <p className="continues rv">His earthly journey may have ended, but <span className="glow-text">the good he inspired will continue.</span></p>
        </div>
      </section>
    </>
  );
}

import Link from "next/link";
import { HeroName } from "@/components/home/HeroName";
import { Portal } from "@/components/home/Portal";
import { VoiceCarousel } from "@/components/home/VoiceCarousel";
import { DoorCard } from "@/components/home/DoorCard";
import { Icon } from "@/components/ui/Icon";
import { SITE } from "@/content/site";

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <div className="kicker rv">In loving memory of</div>
            <HeroName />
            <div className="mnse rv d2">MNSE</div>
            <div className="dates rv d3">
              <span className="d1">{SITE.born}</span> <span className="sep" /> <span className="d2">{SITE.died}</span>
            </div>
            <div className="virtues" aria-label={SITE.tagline}>
              <span className="virtue">A life of service.</span>
              <span className="virtue">Quiet strength.</span>
              <span className="virtue">Discipline.</span>
            </div>
            <div className="hero-actions rv d4">
              <Link className="btn btn-light" href="/life">Explore His Life <Icon name="arrow" /></Link>
              <Link className="btn btn-ghost" href="/tributes">Read Tributes</Link>
            </div>
          </div>
          <Portal />
        </div>
        <a href="#remembering" className="scroll-cue">Remember with us<i /></a>
      </section>

      <section id="remembering">
        <div className="wrap remember-grid">
          <div className="big-quote rv">Though his earthly journey has ended, <em>his legacy continues.</em></div>
          <div>
            <span className="eyebrow rv">Remembering a Remarkable Life</span>
            <div className="prose rv d1" style={{ marginTop: 22 }}>
              <p className="lede" style={{ fontStyle: "normal", color: "var(--white)" }}>
                Engineer Samuel Abiodun Idowu was a devoted family man, an accomplished engineer, a respected member of his community and a gentleman in every sense of the word.
              </p>
              <p>His life was defined by integrity, benevolence, humility and an unwavering commitment to the wellbeing of those around him. Through his wisdom, generosity and dedication to service, he left a lasting impression on the many lives he encountered.</p>
              <p>This website stands as a permanent tribute to his life, a home for cherished memories and a commitment to preserving the values he embodied.</p>
            </div>
            <div className="stats">
              <div className="stat rv d1"><b data-count="30286">0</b><span>days of a life lived with purpose</span></div>
              <div className="stat rv d2"><b>Iperu</b><span>Remo, Ogun State — the hometown he never stopped calling home</span></div>
              <div className="stat rv d3"><b>MNSE</b><span>Member, Nigerian Society of Engineers</span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="voice" aria-labelledby="voice-h">
        <div className="wrap" style={{ position: "relative" }}>
          <span className="eyebrow rv">In his own words</span>
          <h2 className="h-section rv d1" id="voice-h">The things he would say</h2>
          <p className="rv d2" style={{ color: "var(--sky-2)", maxWidth: 620, margin: "0 auto" }}>
            Words he left with the people who loved him — still heard in their homes today.
          </p>
          <VoiceCarousel />
        </div>
      </section>

      <section aria-labelledby="explore-h">
        <div className="wrap">
          <div className="center">
            <span className="eyebrow rv">Walk with him</span>
            <h2 className="h-section rv d1" id="explore-h">Explore His Life and Legacy</h2>
          </div>
          <div className="explore">
            <DoorCard href="/life" num="I." icon="compass" title="Life & Memories" cta="Explore His Life" delay="d1">
              Discover the man he was, the principles he lived by and a few moments that defined his remarkable journey.
            </DoorCard>
            <DoorCard href="/tributes" num="II." icon="chat" title="Tributes" cta="Read Tributes" delay="d2">
              Read heartfelt tributes and cherished memories from family, friends, colleagues and those whose lives he touched.
            </DoorCard>
            <DoorCard href="/legacy" num="III." icon="seed" title="Legacy" cta="Explore His Legacy" delay="d3">
              Discover how his values and commitment to education and service will continue to inspire and empower future generations.
            </DoorCard>
          </div>
        </div>
      </section>

      <section className="dawn" aria-labelledby="beyond-h">
        <div className="wrap">
          <div className="dawn-card rv">
            <div className="sun" aria-hidden="true" />
            <div style={{ position: "relative", maxWidth: 760 }}>
              <span className="eyebrow">The Engr. S. A. Idowu Foundation</span>
              <h2 className="h-section" id="beyond-h">A Legacy Beyond His Lifetime</h2>
              <p style={{ fontSize: 18 }}>In honour of his life and his belief in the transformative power of education, the Engr. S. A. Idowu Foundation is being established to create educational opportunities for young people.</p>
              <p style={{ fontSize: 18 }}>Through this initiative, we hope to carry forward the values he lived by and continue to make a meaningful difference.</p>
              <p className="forever">
                <span>Forever loved.</span> <span>Forever remembered.</span> <span>Never forgotten.</span> <em>His legacy lives on.</em>
              </p>
              <Link className="btn btn-royal" href="/legacy" style={{ marginTop: 20 }}>Explore His Legacy <Icon name="arrow" /></Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

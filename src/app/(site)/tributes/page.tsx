import type { Metadata } from "next";
import { connection } from "next/server";
import { getPublishedTributes } from "@/lib/data";
import { TributesBrowser } from "@/components/tributes/TributesBrowser";
import { ShareTributeForm } from "@/components/tributes/ShareTributeForm";
import { Icon } from "@/components/ui/Icon";
import { SITE } from "@/content/site";

export const metadata: Metadata = {
  title: "Tributes",
  description: "Remembered with love. Honoured with gratitude. Tributes to Engineer Samuel Abiodun Idowu from family, friends and community.",
};

const RELATIONS = ["A husband", "a father", "a brother", "a grandfather", "a friend", "a colleague", "a mentor", "a respected member of his community"];

export default async function TributesPage() {
  await connection(); // always render with the latest approved tributes
  const tributes = await getPublishedTributes();

  return (
    <>
      <header className="page-hero">
        <div className="wrap">
          <span className="eyebrow rv">Tributes</span>
          <h1 className="h-display rv d1">Remembered with love.<br /><span className="glow-text">Honoured with gratitude.</span></h1>
          <div className="line" />
        </div>
      </header>

      <section style={{ paddingTop: 10 }}>
        <div className="wrap">
          <div className="trib-intro">
            <div className="prose rv">
              <p className="lede" style={{ fontStyle: "normal", color: "var(--white)" }}>A person’s legacy is often best understood through the lives they touched.</p>
              <p>Engineer Samuel Abiodun Idowu meant different things to different people.</p>
              <div className="relations reveal-group">
                {RELATIONS.map((r, i) => <span key={r} style={{ transitionDelay: `${i * 0.12}s` }}>{r}</span>)}
              </div>
            </div>
            <div className="prose rv d1">
              <p>Through these words and memories, we celebrate the many ways in which his life made a difference.</p>
              <p>Each tribute is a testament to the man he was and the lasting impression he left on those who had the privilege of knowing him.</p>
              <a className="btn btn-ghost" href="#share" style={{ marginTop: 6 }}>Share a Tribute <Icon name="arrow" /></a>
            </div>
          </div>

          <TributesBrowser tributes={tributes} />
        </div>
      </section>

      <section className="share" id="share" aria-labelledby="share-h">
        <div className="wrap share-grid">
          <div>
            <span className="eyebrow rv">Share a Tribute</span>
            <h2 className="h-section rv d1" id="share-h">Did you have the privilege of knowing Engineer Samuel Abiodun Idowu?</h2>
            <div className="prose rv d2">
              <p>Whether through family, friendship, professional life or community, we welcome you to share a cherished memory, a personal reflection or a few words about the impact he had on your life.</p>
              <p>Your words will help us preserve his memory and celebrate the many ways in which his life touched others.</p>
            </div>
            <a className="btn btn-ghost more-link rv d3" href={SITE.moreTributesUrl} target="_blank" rel="noopener noreferrer">More Tributes <Icon name="link" /></a>
          </div>
          <ShareTributeForm />
        </div>
      </section>

      <section className="center" aria-labelledby="thanks-h">
        <div className="narrow">
          <Icon name="heart" className="rv" size={54} />
          <h2 className="h-section rv d1" id="thanks-h">Thank You for Remembering Him</h2>
          <div className="prose rv d2">
            <p>To everyone who has shared a memory, offered words of comfort or taken a moment to remember him, we extend our heartfelt gratitude.</p>
            <p>Your kindness and reflections are a reminder that his life was meaningful, his presence was valued and his memory will continue to live on.</p>
          </div>
        </div>
      </section>
    </>
  );
}

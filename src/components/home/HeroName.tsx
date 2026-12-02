/** Letters drift into place once the visitor has entered (see `html.entered` in app.css). */
function Chars({ text, start, className }: { text: string; start: number; className?: string }) {
  let i = 0;
  return (
    <span className={className} aria-hidden="true">
      {text.split(" ").map((word, w) => (
        <span key={w} style={{ display: "inline-block", whiteSpace: "nowrap", marginRight: "0.25em" }}>
          {[...word].map((ch) => (
            <span key={i} className="ch" style={{ animationDelay: `${(start + i++ * 0.045).toFixed(3)}s` }}>
              {ch}
            </span>
          ))}
        </span>
      ))}
    </span>
  );
}

export function HeroName() {
  return (
    <h1 className="hero-name" aria-label="Engineer Samuel Abiodun Idowu">
      <span className="title">Engineer</span>
      <Chars text="Samuel Abiodun" start={0} />
      <br />
      <Chars text="Idowu" start={0.7} className="split-chars glow-text" />
    </h1>
  );
}

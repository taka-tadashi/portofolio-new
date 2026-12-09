export default function About() {
  return (
    <section id="about">
      <svg className="brick float" data-c="#e3262f" style={{ "--r": "12deg", right: "6%", top: "18%" } as React.CSSProperties} viewBox="-4 -16 112 66" aria-hidden="true"></svg>
      <svg className="brick float" data-c="#ffcb12" style={{ "--r": "-9deg", right: "12%", bottom: "24%", animationDelay: "-1.5s" } as React.CSSProperties} viewBox="-4 -16 112 66" aria-hidden="true"></svg>
      <svg className="brick float" data-c="#1660d8" style={{ "--r": "-22deg", right: "3%", bottom: "10%", animationDelay: "-3s" } as React.CSSProperties} viewBox="-4 -16 112 66" aria-hidden="true"></svg>
      <div className="wrap">
        <div className="side about-copy">
          <h2><span className="spark">Hi, I&apos;m Tadashi.</span></h2>
          <p>I&apos;m an AI engineer and researcher who enjoys turning ideas into working systems, from agent-based AI to cloud infrastructure, while also exploring how biological intelligence works and what we can learn from it.</p>
          <span className="tag">AI · RESEARCH</span>
        </div>
      </div>
    </section>
  );
}

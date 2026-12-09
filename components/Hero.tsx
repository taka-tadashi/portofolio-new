export default function Hero() {
  return (
    <section id="home">
      <div className="scene-art"><img src="/images/hero-studio.webp" alt="Tadashi waving in his brick studio" loading="eager" /></div>
      <div className="wrap">
        <div className="hero-copy">
          <h1>Building intelligence, <em><span className="spark">brick by brick.</span></em></h1>
          <p className="role">AI ENGINEER · INDEPENDENT RESEARCHER</p>
          <p>I build AI systems, design cloud engineering, and explore biological intelligence.</p>
          <div className="actions"><a className="btn" href="#projects">Explore my builds</a><a className="link" href="#about">About me</a></div>
        </div>
      </div>
    </section>
  );
}

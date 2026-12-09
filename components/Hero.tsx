export default function Hero() {
  return (
    <section id="home">
      <svg id="heroroom" viewBox="0 0 1200 1000" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">
        <image href="/images/hero-room.webp" width="1200" height="1000"/>
        <g id="hfig"><image id="hbody" href="/images/body.webp" x="180" y="135" width="854" height="1088"/><image id="harm" href="/images/arm.webp" x="380" y="455" width="145" height="215"/></g>
        <image href="/images/desk.webp" width="1200" height="1000"/>
        <g className="float">
          <g style={{ filter: "drop-shadow(0 0 22px #ffd53d)" } as React.CSSProperties}><image href="/images/brick.webp" x="800" y="170" width="380" height="300" transform="rotate(-18 940 300)"/></g>
          <path d="M850 410q110 40 240-60" fill="none" stroke="#ffe680" strokeWidth="9" strokeLinecap="round" opacity=".85"/>
          <path d="M1085 180l22-42M1118 208l40-24" stroke="#fff" strokeWidth="12" strokeLinecap="round"/>
        </g>
        <g transform="translate(185 205)" style={{ filter: "drop-shadow(0 12px 14px #0006)" } as React.CSSProperties}>
          <rect width="300" height="118" rx="20" fill="#fff" stroke="#1660d8" strokeWidth="10"/>
          <g fill="none" stroke="#1660d8" strokeWidth="7"><rect x="36" y="34" width="50" height="50" rx="8"/><path d="M48 34V20M61 34V20M74 34V20M48 98V84M61 98V84M74 98V84M36 46H22M36 59H22M36 72H22M100 46H86M100 59H86M100 72H86"/></g>
          <text fontFamily="Poppins,sans-serif" fontWeight="700" fontSize="36" fill="#14214a"><tspan x="126" y="52">AI</tspan><tspan x="126" y="92">systems</tspan></text>
        </g>
      </svg>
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

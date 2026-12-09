export default function Navbar() {
  return (
    <header>
      <div className="wrap">
        <a className="logo" href="#home">
          <svg viewBox="0 0 36 26" aria-hidden="true"><path fill="#e3262f" d="M2 10h4V3h10v7h4V3h10v7h4v14H2z"/></svg>TADASHI
        </a>
        <nav aria-label="Main">
          <a href="#about">About</a><a href="#projects">Projects</a><a href="#research">Research</a><a href="#skills">Skills</a>
        </nav>
        <a className="talk" href="#contact">LET'S TALK</a>
      </div>
    </header>
  );
}

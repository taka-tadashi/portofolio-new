import { projects } from "@/lib/data";

export default function Projects() {
  return (
    <section id="projects">
      <div className="wrap">
        <div className="side">
          <h2>Selected builds</h2>
          <div className="cards">
            {projects.map(({ title, text, color, Art }) => (
              <article key={title} className="card" style={{ "--c": color } as React.CSSProperties}>
                <Art />
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

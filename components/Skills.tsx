import { skills } from "@/lib/data";

export default function Skills() {
  return (
    <section id="skills">
      <div className="wrap">
        <div className="side">
          <h2>Skills in the box</h2>
          <div className="stacks">
            {skills.map(({ group, color, items }) => (
              <div key={group} className="stack" style={{ "--c": color } as React.CSSProperties}>
                <h3>{group}</h3>
                <ul>
                  {items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

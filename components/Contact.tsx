import { EMAIL } from "@/lib/data";

export default function Contact() {
  return (
    <section id="contact">
      <div className="wrap">
        <div className="side">
          <h2>Have an idea to build?</h2>
          <a className="btn" href={`mailto:${EMAIL}`}>Email me</a>
        </div>
      </div>
    </section>
  );
}

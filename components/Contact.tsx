import { EMAIL } from "@/lib/data";

export default function Contact() {
  return (
    <section id="contact">
      <div className="scene-art"><img src="/images/contact-final-brick.webp" alt="Tadashi placing the last red brick on a tower" loading="lazy" /></div>
      <div className="wrap">
        <div className="side">
          <h2>Have an idea to build?</h2>
          <a className="btn" href={`mailto:${EMAIL}`}>Email me</a>
        </div>
      </div>
    </section>
  );
}

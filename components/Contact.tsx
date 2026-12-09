"use client";

import { useRef, useState } from "react";
import { EMAIL } from "@/lib/data";

export default function Contact() {
  const address = useRef<HTMLSpanElement>(null);
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
    } catch {
      if (address.current) getSelection()?.selectAllChildren(address.current);
    }
  };

  return (
    <section id="contact">
      <div className="wrap">
        <div className="side">
          <h2>Have an idea to build?</h2>
          <a className="btn" href={`mailto:${EMAIL}`}>Email me</a>
          <div className="mail">
            <span ref={address}>{EMAIL}</span>
            <button type="button" onClick={copy}>{copied ? "Copied" : "Copy"}</button>
          </div>
        </div>
      </div>
    </section>
  );
}

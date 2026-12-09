// Illustrations for the project cards
export function AgentArt() {
  return (
      <svg viewBox="0 0 200 130" aria-hidden="true">
      <g id="bot"><rect x="22" y="34" width="46" height="36" rx="12" fill="#fff"/><rect x="29" y="42" width="32" height="18" rx="7" fill="#14214a"/><circle cx="38" cy="51" r="3.5" fill="#5ee7ff"/><circle cx="52" cy="51" r="3.5" fill="#5ee7ff"/><rect x="28" y="74" width="34" height="34" rx="9" fill="#fff"/></g>
      <use href="#bot" x="55" y="-14"/><use href="#bot" x="110"/>
      <rect x="82" y="90" width="36" height="22" rx="4" fill="#ffcb12"/><rect x="90" y="80" width="20" height="12" rx="3" fill="#27a04a"/>
    </svg>
  );
}

export function BrainArt() {
  return (
      <svg viewBox="0 0 200 130" aria-hidden="true">
      <path fill="#ef5a6f" d="M62 98c-28-4-30-38-10-46-2-26 28-36 44-24 14-16 46-10 48 10 26 2 34 38 12 50-6 18-32 20-44 10-14 12-40 12-50 0z"/>
      <path d="M64 70l30-24 20 34 32-26M94 46l52 8" fill="none" stroke="#ffe68a" strokeWidth="5"/>
      <g fill="#fff3b0"><circle cx="64" cy="70" r="8"/><circle cx="94" cy="46" r="8"/><circle cx="114" cy="80" r="8"/><circle cx="146" cy="54" r="8"/></g>
    </svg>
  );
}

export function CloudArt() {
  return (
      <svg viewBox="0 0 200 130" aria-hidden="true">
      <path fill="#fff" d="M66 62a20 20 0 0 1 4-40c8-20 40-22 50-2 22-6 40 22 18 42z"/>
      <path d="M100 62v30M100 74H48v18M100 74h52v18" fill="none" stroke="#ffcb12" strokeWidth="5"/>
      <g id="srv"><rect x="30" y="90" width="36" height="30" rx="5" fill="#14214a"/><path d="M37 100h22M37 110h22" stroke="#5ee7a0" strokeWidth="3"/></g>
      <use href="#srv" x="52"/><use href="#srv" x="104"/>
    </svg>
  );
}

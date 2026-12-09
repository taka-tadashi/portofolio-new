export const NS = 'http://www.w3.org/2000/svg';
export const make = (parent: Element, tag: string, attrs: Record<string, string | number>) => {
  const el = document.createElementNS(NS, tag);
  for (const k in attrs) el.setAttribute(k, String(attrs[k]));
  return parent.appendChild(el);
};
// glossy toy block with studs: [light, mid, dark]
const TONES: Record<string, string[]> = {
  red: ['#ff6a6f','#e3262f','#a30f18'], yellow: ['#ffe266','#ffc60a','#cc8f00'],
  blue: ['#4c97ff','#1660d8','#0a3c93'], green: ['#4fd075','#27a04a','#146b2d'],
  pink: ['#ff97a6','#ee5a72','#b82f49'], rose: ['#ffabb6','#f5788a','#c4455c'],
};
export function brick(parent: Element, x: number, y: number, w: number, h: number, tone: string, studs = 2, d = 10) {
  const [light, mid, dark] = TONES[tone], g = make(parent, 'g', {});
  make(g, 'path', {d: `M${x} ${y}l${d} ${-d * .7}h${w}l${-d} ${d * .7}z`, fill: light});
  make(g, 'path', {d: `M${x + w} ${y}l${d} ${-d * .7}v${h}l${-d} ${d * .7}z`, fill: dark});
  make(g, 'rect', {x, y, width: w, height: h, rx: 2, fill: mid});
  make(g, 'rect', {x: x + 3, y: y + 2, width: w - 6, height: Math.max(2, h * .12), rx: 2, fill: '#fff', opacity: .35});
  const step = w / studs, rx = Math.min(step * .32, 13), ry = rx * .38, sh = rx * .5;
  for (let i = 0; i < studs; i++) {
    const cx = x + step * (i + .5) + d / 2, cy = y - d * .35;
    make(g, 'path', {d: `M${cx - rx} ${cy - sh}v${sh}a${rx} ${ry} 0 0 0 ${rx * 2} 0v${-sh}z`, fill: mid});
    make(g, 'ellipse', {cx, cy: cy - sh, rx, ry, fill: light});
  }
  return g;
}

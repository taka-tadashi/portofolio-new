import { NS, make, brick } from "./bricks";

const clamp = (v: number) => Math.max(0, Math.min(1, v));
const ease = (v: number) => { v = clamp(v); return v * v * (3 - 2 * v); };
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const $ = (id: string) => document.getElementById(id) as HTMLElement;

// Draws the bricks and drives the character from the scroll position
export function startAnimation() {
const still = matchMedia('(prefers-reduced-motion: reduce)');
let raf = 0;
let stopped = false;

// baseplate, props and tower on the character stage
brick($('table'), 14, 410, 362, 28, 'green', 9, 14);
brick($('p-build'), 36, 380, 70, 30, 'blue', 2);
brick($('p-build'), 52, 350, 54, 30, 'red', 2);
brick($('p-build'), 292, 380, 86, 30, 'yellow', 3);
brick($('p-build'), 304, 350, 62, 30, 'blue', 2);
brick($('p-tower'), 292, 374, 90, 36, 'green', 3);
brick($('p-tower'), 298, 338, 80, 36, 'blue', 3);
brick($('p-tower'), 304, 302, 68, 36, 'yellow', 2);
brick($('lastbrick'), 0, 0, 66, 36, 'red', 2);
brick($('held'), 164, 184, 60, 30, 'yellow', 2);
document.querySelectorAll<SVGElement>('svg.brick').forEach(el => {
  const tone = ({'#e3262f': 'red', '#ffcb12': 'yellow', '#1660d8': 'blue'} as Record<string, string>)[el.dataset.c as string]!;
  brick(el, 0, 0, 92, 40, tone, 2, 12);
});

// toy room behind each section, redrawn on resize
function pile(svg: Element, x: number, floor: number, tones: string[], flip: boolean) {
  tones.forEach((tone, i) => brick(svg, x + (i % 2) * (flip ? -22 : 22), floor - (i + 1) * 34, i % 2 ? 62 : 92, 34, tone, i % 2 ? 2 : 3));
}
function drawScenes() {
  document.querySelectorAll('.scene').forEach(el => el.remove());
  const vw = document.documentElement.clientWidth, wide = vw > 860;
  document.querySelectorAll<HTMLElement>('main section').forEach(sec => {
    const H = sec.offsetHeight, svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('class', 'scene'); svg.setAttribute('aria-hidden', 'true');
    sec.insertBefore(svg, sec.querySelector('.wrap'));
    const back = make(svg, 'g', {style: 'filter:blur(3px)', opacity: .9});
    const floor = H - 26;
    if (wide && sec.id !== 'home') pile(back, vw - 100, floor, ['red','yellow','blue'], true);
    if (sec.id === 'home') return;
    // studded baseplate floor
    const base = make(svg, 'g', {});
    const tones = ['red','red','yellow','red','blue','red','green'];
    const startX = -10;
    for (let x = startX, i = 0; x < vw; x += 128, i++) brick(base, x, floor, 128, 30, tones[i % tones.length], 4, 12);
  });
}
drawScenes();
document.fonts.ready.then(() => { if (!stopped) drawScenes(); });
addEventListener('resize', drawScenes);

const brain = $('brain'), pieces: { g: Element; dx: number; dy: number }[] = [];
[[3,40],[5,64],[7,88],[8,112],[7,136],[5,160],[2,184]].forEach(([n, y], row) => {
  for (let i = 0; i < n; i++) {
    const x = 180 - n * 16 + i * 32, g = make(brain, 'g', {});
    brick(g, x, y, 28, 22, (i + row) % 2 ? 'pink' : 'rose', 2, 6);
    const a = (i * 2.4 + row * 1.7);
    pieces.push({g, dx: Math.cos(a) * 130, dy: Math.sin(a) * 100});
  }
});
const net = make(brain, 'g', {style: 'filter:drop-shadow(0 0 7px #ffcb12)'});
const nodes = [[100,122],[142,80],[190,108],[236,72],[262,132],[212,164],[150,150]];
make(net, 'path', {d: 'M100 122L142 80 190 108 236 72 262 132 212 164 190 108 150 150 100 122M142 80L236 72', fill: 'none', stroke: '#ffd83d', 'stroke-width': 4});
nodes.forEach(([cx, cy]) => make(net, 'circle', {cx, cy, r: 9, fill: '#fff6b8'}));
make(brain, 'path', {d: 'M60 252H130Q180 252 180 210M300 252H230Q180 252 180 210', fill: 'none', stroke: '#ffcb12', 'stroke-width': 7});
[30, 270].forEach(x => {
  brick(brain, x - 6, 272, 70, 20, 'green', 3);
  make(brain, 'rect', {x, y: 226, width: 60, height: 46, rx: 14, fill: '#fff', stroke: '#14214a', 'stroke-width': 3});
  make(brain, 'rect', {x: x + 9, y: 236, width: 42, height: 24, rx: 9, fill: '#14214a'});
  [20, 40].forEach(d => make(brain, 'circle', {cx: x + d, cy: 248, r: 4, fill: '#5ee7ff'}));
});

const sections = [...document.querySelectorAll('main section')];
const links = [...document.querySelectorAll('nav a')];
const cards = [...document.querySelectorAll<HTMLElement>('.card')];
const stage = $('stage');

function frame(ms: number) {
  const vw = document.documentElement.clientWidth, vh = innerHeight;
  const mobile = vw <= 860, calm = still.matches, time = calm ? 0 : ms / 1000;
  const tops = sections.map(s => s.getBoundingClientRect().top);

  let t = 0;
  for (let i = 1; i < tops.length; i++) t += ease((vh * .75 - tops[i]) / (vh * .55));
  const near = (n: number) => clamp(1 - Math.abs(t - n));       // weight of section n
  const enter = (n: number) => calm ? 1 : ease((vh * .9 - tops[n]) / (vh * .75));

  // stage position
  const navH = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--nav'));
  if (mobile) {
    const h = vh * .33, w = h * 400 / 440;
    stage.style.cssText = `width:${w}px;height:${h}px;transform:translate(${(vw - w) / 2}px,${navH}px)`;
  } else {
    const box = Math.min(vw, 1200), edge = (vw - box) / 2;
    const w = Math.min(box * .37, (vh - navH) * .86), h = w * 1.1;
    const hero = 1 - clamp(t);
    const x = lerp(edge + 8, edge + box - w - 24, hero);
    const y = vh - h - 8 - (calm ? 0 : Math.sin(hero * Math.PI) * 60);
    stage.style.cssText = `width:${w}px;height:${h}px;transform:translate(${x}px,${y}px)`;
  }

  const away = ease(t * 1.8 - .2);
  stage.style.opacity = $('stagebg').style.opacity = String(away);
  $('heroroom').setAttribute('preserveAspectRatio', mobile ? 'xMidYMid slice' : 'xMaxYMax slice');
  $('harm').setAttribute('transform', `rotate(${128 + Math.sin(time * 12) * 4} 459 650)`);
  $('hfig').setAttribute('transform', `translate(0 ${Math.sin(time * 2) * 3})`);

  // one pose per section: [facing (1 or -1), forearm angle]
  const POSES = [[-1, -95], [1, 0], [1, 80], [-1, -65], [1, -35], [-1, -50]];
  const from = Math.min(Math.floor(t), POSES.length - 2), mix = ease(t - from);
  const [face, bend] = POSES[from].map((v, n) => lerp(v, POSES[from + 1][n], mix));
  const swing = Math.sin(time * 7) * 14 * near(1) + Math.sin(time * 12) * 5 * near(0) + Math.sin(time * 4) * 6 * near(2);
  $('arm').setAttribute('transform', `rotate(${bend + swing} 142.0 201.2)`);
  const hop = calm ? 0 : Math.sin((t % 1) * Math.PI) * 18;
  const lean = near(3) * 3 + near(5) * 3 - near(2) * 3;
  $('figure').setAttribute('transform', `translate(0 ${-hop + Math.sin(time * 2) * 1.5}) rotate(${lean} 220 420) translate(220 0) scale(${face} 1) translate(-220 0)`);

  // last brick leaves the hand and lands on the tower
  const place = calm ? 1 : ease((near(5) - .5) * 2);
  $('lastbrick').setAttribute('transform', `translate(305 ${lerp(168, 266, place)})`);
  $('held').style.opacity = String(near(2));

  $('p-build').style.opacity = String(near(2));
  $('p-tower').style.opacity = $('lastbrick').style.opacity = String(near(5));

  // project cards snap together
  const c = enter(2);
  cards.forEach((el, n) => {
    const away = 1 - ease(c * 1.6 - n * .3);
    el.style.transform = `translate(${-away * 60}px,${away * (70 + n * 20)}px) rotate(${-away * 10}deg)`;
    el.style.opacity = String(1 - away * .7);
  });

  // brain builds itself
  const b = enter(3);
  pieces.forEach((pc, n) => {
    const away = 1 - ease(b * 1.8 - n / pieces.length * .8);
    pc.g.setAttribute('transform', `translate(${pc.dx * away} ${pc.dy * away})`);
  });
  net.setAttribute('opacity', String(ease((b - .7) / .3) * (calm ? 1 : .8 + Math.sin(time * 3) * .2)));

  const active = Math.round(t) - 1;
  links.forEach((a, n) => n === active ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));

  raf = requestAnimationFrame(frame);
}
raf = requestAnimationFrame(frame);

return () => {
  stopped = true;
  cancelAnimationFrame(raf);
  removeEventListener('resize', drawScenes);
  document.querySelectorAll('.scene').forEach(el => el.remove());
  document.querySelectorAll('#table, #p-build, #held, #p-tower, #lastbrick, #brain, svg.brick').forEach(el => el.replaceChildren());
};

}

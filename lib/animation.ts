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
brick($('held'), 0, 0, 60, 30, 'yellow', 2);
const lens = make($('table'), 'g', {});
make(lens, 'path', {d:'M0 0L22 -28', stroke:'#14214a', 'stroke-width':11, 'stroke-linecap':'round'});
make(lens, 'circle', {cx:36, cy:-46, r:24, fill:'#a7e8ff', 'fill-opacity':.7, stroke:'#1660d8', 'stroke-width':7});
const hammer = make($('table'), 'g', {});
make(hammer, 'path', {d:'M0 0V-50', stroke:'#94542e', 'stroke-width':10, 'stroke-linecap':'round'});
make(hammer, 'rect', {x:-21,y:-62,width:44,height:20,rx:5,fill:'#496487',stroke:'#14214a','stroke-width':3});
const orbit = make($('table'), 'g', {});
const floatingBricks = ['red', 'yellow', 'blue'].map(tone => {
  const group = make(orbit, 'g', {});
  brick(group, 0, 0, 40, 19, tone, 2, 6);
  return group;
});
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
const artwork = sections.flatMap((section, index) => {
  const image = section.querySelector<HTMLElement>('.scene-art');
  return image ? [{ image, index }] : [];
});

// Backlight the character with the incoming scene's palette.
const palette = ['#ffcb12', '#ff9264', '#58baff', '#bd91ff', '#5edbb4', '#ff7993'];
const spotlight = document.createElementNS(NS, 'ellipse');
spotlight.setAttribute('cx', '192');
spotlight.setAttribute('cy', '235');
spotlight.setAttribute('rx', '161');
spotlight.setAttribute('ry', '157');
const figure = $('figure');
figure.before(spotlight);
const celebration = make($('table'), 'g', {});
const confetti = Array.from({length: 18}, (_, index) =>
  make(celebration, 'rect', {width: 8, height: 15, rx: 2, fill: palette[index % palette.length]})
);
let lastSlide = -1;
let enteredAt = 0;
function frame(ms: number) {
  const vw = document.documentElement.clientWidth, vh = innerHeight;
  const mobile = vw <= 860, calm = still.matches, time = calm ? 0 : ms / 1000;
  const tops = sections.map(s => s.getBoundingClientRect().top);

  let t = 0;
  for (let i = 1; i < tops.length; i++) t += ease((vh * .75 - tops[i]) / (vh * .55));
  const slide = Math.round(t);
  if (slide !== lastSlide) {
    spotlight.setAttribute('fill', palette[slide]);
    lastSlide = slide;
    enteredAt = ms;
  }
  const elapsed = calm ? 0 : (ms - enteredAt) / 1000;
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

  const stageOpacity = Math.min(1, near(1) + near(2) + near(3) + near(4) + near(5));
  stage.style.opacity = $('stagebg').style.opacity = String(stageOpacity);
  artwork.forEach(({ image, index }) => {
    const progress = calm ? 0 : Math.max(-1, Math.min(1, tops[index] / vh));
    image.style.setProperty('--scroll', String(progress));
    if (index === 1 || index === 5) image.style.opacity = String(1 - near(index));
  });

  // Scrub a different entrance for each slide in either scroll direction.
  const entrance = (index: number) => calm ? 0 : Math.sin(Math.PI * clamp(t - index + 1));
  const hello = entrance(1), dive = entrance(2), inspect = entrance(3);
  const toss = entrance(4), finish = entrance(5);
  spotlight.setAttribute('opacity', String(.26 + .16 * (hello + dive + inspect + toss + finish)));
  const wave = near(1), build = near(2), present = near(3), skills = near(4), contact = near(5);
  // A lift, a brief hold and a return. Both ends of the cycle meet at rest.
  const cycle = (period: number, offset = 0) => {
    const phase = (time / period + offset) % 1;
    return ease(phase / .34) * (1 - ease((phase - .55) / .34));
  };
  const buildCycle = (1 - Math.cos(elapsed * 4.5)) / 2;
  const towerBeat = (elapsed % 4.8) / 4.8;
  const towerCycle = 1 - ease((towerBeat - .08) / .42) + ease((towerBeat - .84) / .16);
  const lift = calm ? 1 : ease((t - 1.40) / .32) * (1 - buildCycle);
  
  const place = calm ? 1 : ease((t - 4.55) / .45) * (1 - towerCycle);
  const greeting = calm ? 0 : Math.sin(time * 6) * 36;
  const gesture = calm ? 0 : Math.sin(time * 2.5) * 20;
  const angle = -60 * hello + 74 * dive - 52 * inspect + 92 * toss - 75 * finish + wave * (-12 + greeting) + build * lerp(108, 42, lift)
    + present * (54 + (calm ? 0 : 8 * Math.sin(time * 2.2))) + skills * (-40 + (calm ? 0 : 10 * cycle(2.8))) + contact * lerp(0, 132, place);
  // Keep the silhouette at full width while the arm changes activities.
  const lean = -14 * hello + 19 * dive - 16 * inspect + 15 * toss + wave * (-3 + greeting * .15) + skills * (3 + gesture * .05) + build * lerp(8, -5, lift) + present * (-9 + (calm ? 0 : 2 * Math.sin(time * 2))) + contact * place * 5;
  const mirror = -1;
  const pivot = 200;
  const hop = calm ? 0 : hello * 56 + toss * 47 + finish * 24 + wave * 18 * Math.abs(Math.sin(elapsed * 3));
  const step = calm ? 0 : -44 * hello + 45 * dive + 32 * inspect - 36 * toss + 24 * finish + skills * 34 * Math.sin(elapsed * 2);
  const crouch = calm ? 0 : dive * .18 + inspect * .10 + build * buildCycle * .15 + contact * place * .09;
  const figurePose = `translate(${step} ${-hop}) translate(0 410) scale(1 ${1-crouch}) translate(0 -410) rotate(${lean} 200 410) translate(${pivot} 0) scale(${mirror} 1) translate(${-pivot} 0)`;
  $('figure').setAttribute('transform', figurePose);
  $('arm').setAttribute('transform', `rotate(${angle} 142 201)`);

  orbit.setAttribute('opacity', String(Math.max(present, skills)));
  floatingBricks.forEach((group, index) => {
    const phase = time * 1.8 + index * 2;
    const wanderingX = 180 + Math.cos(phase) * 125;
    const wanderingY = 180 - Math.abs(Math.sin(phase)) * 132;
    const memorySlots: Array<[number, number]> = [
      [132 + Math.cos(phase) * 7, 93 + Math.sin(phase) * 5],
      [200 + Math.cos(phase + .6) * 8, 29 + Math.sin(phase + .6) * 5],
      [268 + Math.cos(phase + 1.2) * 7, 93 + Math.sin(phase + 1.2) * 5],
    ];
    const [memoryX, memoryY] = memorySlots[index] ?? [200, 70];
    const x = lerp(wanderingX, memoryX, present);
    const y = lerp(wanderingY, memoryY, present);
    const rotation = lerp(Math.sin(phase) * 12, Math.sin(phase) * 5, present);
    group.setAttribute('transform', `translate(${x} ${y}) rotate(${rotation})`);
  });

  // Convert the raised hand's local coordinates into stage coordinates.
  const radians = angle * Math.PI / 180;
  const wristX = pivot + mirror * (142 + 70 * Math.sin(radians) - pivot);
  const wristY = 201 - 70 * Math.cos(radians);
  const tilt = lean * Math.PI / 180;
  const gripX = step + 200 + (wristX - 200) * Math.cos(tilt) - (wristY - 410) * Math.sin(tilt);
  const gripY = 410 - hop + (1-crouch) * ((wristX - 200) * Math.sin(tilt) + (wristY - 410) * Math.cos(tilt));
  lens.setAttribute('opacity', String(present));
  lens.setAttribute('transform', `translate(${gripX} ${gripY}) rotate(${gesture})`);
  hammer.setAttribute('opacity', String(build));
  hammer.setAttribute('transform', `translate(${gripX} ${gripY}) rotate(${lerp(35, 125, buildCycle)})`);
  $('held').setAttribute('transform', `translate(305 ${320 - (calm ? 0 : 12 * Math.pow(buildCycle, 7))})`);
  $('held').style.opacity = String(build);
  $('lastbrick').setAttribute('transform', `translate(${lerp(gripX - 33, 305, place)} ${lerp(gripY, 266, place)})`);

  // The final brick triggers a short shower on landing.
  const burst = clamp((towerBeat - .49) / .34);
  const shower = !calm && contact > 0 && burst > 0 && burst < 1;
  celebration.setAttribute('opacity', String(shower ? contact * (1 - ease(burst)) : 0));
  if (shower) confetti.forEach((piece, index) => {
    const direction = Math.PI * (1.06 + .87 * index / (confetti.length - 1));
    const speed = 120 + index % 3 * 22;
    const x = 320 + Math.cos(direction) * speed * burst;
    const y = 265 + Math.sin(direction) * speed * burst + 100 * burst * burst;
    piece.setAttribute('transform', `translate(${x} ${y}) rotate(${index * 23 + burst * 200})`);
  });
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
    const signal = calm ? 0 : Math.max(0, Math.sin(time * 2.4 - n * .17)) ** 4;
    const away = 1 - ease(b * 1.8 - n / pieces.length * .8) + present * b * signal * .21;
    pc.g.setAttribute('transform', `translate(${pc.dx * away} ${pc.dy * away})`);
  });
  net.setAttribute('opacity', String(ease((b - .7) / .3) * (calm ? 1 : .8 + Math.sin(time * 3) * .2)));

  const active = Math.round(t) - 1;
  links.forEach((a, n) => n === active ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));

  raf = requestAnimationFrame(frame);
}
raf = requestAnimationFrame(frame);

return () => {
  spotlight.remove();
  stopped = true;
  cancelAnimationFrame(raf);
  removeEventListener('resize', drawScenes);
  document.querySelectorAll('.scene').forEach(el => el.remove());
  document.querySelectorAll('#table, #p-build, #held, #p-tower, #lastbrick, #brain, svg.brick').forEach(el => el.replaceChildren());
};

}

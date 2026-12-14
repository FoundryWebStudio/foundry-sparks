/**
 * foundry-sparks — a tiny canvas spark burst for the web.
 * One fixed canvas, created on first use and animated only while sparks are alive.
 * Respects prefers-reduced-motion. No dependencies.
 */
const GRAVITY = 1500;
const config = {
    color: "214,255,60",
    hotColor: "252,255,230",
    zIndex: 60,
    maxSparks: 500,
};
const sparks = [];
let canvas = null;
let ctx = null;
let dpr = 1;
let frame = 0;
let last = 0;
let lastScroll = 0;
/** Update the palette or limits. Safe to call before or after the first burst. */
export function configureSparks(next) {
    Object.assign(config, next);
}
const quiet = () => typeof window === "undefined" || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function resize() {
    if (!canvas)
        return;
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(window.innerWidth * dpr);
    canvas.height = Math.round(window.innerHeight * dpr);
}
function ensure() {
    if (canvas && canvas.isConnected)
        return ctx;
    canvas = document.createElement("canvas");
    canvas.setAttribute("aria-hidden", "true");
    canvas.style.cssText = `position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:${config.zIndex}`;
    document.body.appendChild(canvas);
    ctx = canvas.getContext("2d");
    resize();
    window.addEventListener("resize", resize, { passive: true });
    return ctx;
}
function tick(now) {
    const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
    last = now;
    const scroll = window.scrollY;
    const shift = scroll - lastScroll;
    lastScroll = scroll;
    if (!canvas || !ctx)
        return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    ctx.globalCompositeOperation = "lighter";
    ctx.lineCap = "round";
    for (let i = sparks.length - 1; i >= 0; i -= 1) {
        const s = sparks[i];
        s.life -= dt;
        if (s.life <= 0) {
            sparks.splice(i, 1);
            continue;
        }
        s.vy += s.g * dt;
        s.x += s.vx * dt;
        s.y += s.vy * dt - shift;
        const a = s.life / s.max;
        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(s.x - s.vx * 0.032, s.y - s.vy * 0.032);
        ctx.strokeStyle = `rgba(${config.color},${a * 0.28})`;
        ctx.lineWidth = s.w * 3.4;
        ctx.stroke();
        ctx.strokeStyle = a > 0.55 ? `rgba(${config.hotColor},${a})` : `rgba(${config.color},${a})`;
        ctx.lineWidth = s.w;
        ctx.stroke();
    }
    frame = sparks.length ? window.requestAnimationFrame(tick) : 0;
    if (!frame)
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
}
/** Throw sparks from a point in viewport (client) coordinates. */
export function burst(x, y, { count = 24, lift = 520, spread = 560 } = {}) {
    if (quiet() || !ensure())
        return;
    // phones get shorter, finer sparks so they stay in scale with the type
    const unit = Math.min(1, Math.max(0.5, window.innerWidth / 1280));
    for (let i = 0; i < count && sparks.length < config.maxSparks; i += 1) {
        const max = 0.4 + Math.random() * 0.7;
        sparks.push({
            x,
            y,
            vx: (Math.random() - 0.5) * spread * unit,
            vy: -lift * unit * (0.35 + Math.random() * 0.8),
            life: max,
            max,
            w: (0.9 + Math.random() * 1.5) * (0.5 + 0.5 * unit),
            g: GRAVITY * unit,
        });
    }
    if (!frame) {
        last = performance.now();
        lastScroll = window.scrollY;
        frame = window.requestAnimationFrame(tick);
    }
}
/** Throw sparks from a random point along the top edge of an element. */
export function burstAlong(el, options) {
    const r = el.getBoundingClientRect();
    if (r.width <= 0)
        return;
    burst(r.left + Math.random() * r.width, r.top, options);
}

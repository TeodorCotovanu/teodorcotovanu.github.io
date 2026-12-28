// The name: letters swell near the pointer, and one wave runs through them on load.
const box = document.querySelector(".name"), ls = [...box.querySelectorAll(".l")];
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const cur = ls.map(() => 0);
  let goal = ls.map(() => 0), raf = 0, wave = performance.now();
  const tick = (t) => {
    let live = false;
    if (wave) {
      const k = (t - wave) / 1500 * (ls.length + 6) - 3;
      goal = ls.map((_, i) => Math.exp(-((i - k) ** 2) / 3));
      if (k > ls.length + 3) { wave = 0; goal = ls.map(() => 0); }
      live = true;
    }
    ls.forEach((l, i) => {
      cur[i] += (goal[i] - cur[i]) * 0.16;
      if (Math.abs(goal[i] - cur[i]) > 0.002) live = true;
      l.style.setProperty("--g", 700 + 200 * cur[i]); l.style.setProperty("--d", 88 + 34 * cur[i]);
    });
    raf = live ? requestAnimationFrame(tick) : 0;
  };
  const go = () => { raf ||= requestAnimationFrame(tick); };
  box.addEventListener("pointermove", (e) => {
    wave = 0;
    goal = ls.map((l) => { const r = l.getBoundingClientRect(), s = r.height * 0.55; return Math.exp(-(((e.clientX - r.x - r.width / 2) / s) ** 2 + ((e.clientY - r.y - r.height / 2) / s) ** 2)); });
    go();
  });
  box.addEventListener("pointerleave", () => { goal = ls.map(() => 0); go(); });
  document.fonts.ready.then(() => { wave = performance.now(); go(); });
}

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const clamp = (v, min, max) => Math.max(min, Math.min(max, v));

function setupRevealOnScroll() {
  const nodes = document.querySelectorAll("[data-reveal]");
  if (!nodes.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  nodes.forEach((node) => observer.observe(node));
}

function setupMagnet(el, opts = {}) {
  if (!el || reduceMotion) return;

  const strength = opts.strength ?? 20;
  const friction = opts.friction ?? 0.14;
  const area = opts.area ?? window;

  const state = {
    x: 0,
    y: 0,
    tx: 0,
    ty: 0,
    active: false,
  };

  let raf = 0;

  const tick = () => {
    state.x += (state.tx - state.x) * friction;
    state.y += (state.ty - state.y) * friction;

    const done = Math.abs(state.tx - state.x) < 0.03 && Math.abs(state.ty - state.y) < 0.03 && !state.active;
    if (done) {
      el.style.transform = "translate3d(0,0,0)";
      raf = 0;
      return;
    }

    const rotate = clamp(state.x * 0.2, -4, 4);
    el.style.transform = `translate3d(${state.x.toFixed(2)}px, ${state.y.toFixed(2)}px, 0) rotate(${rotate.toFixed(2)}deg)`;
    raf = requestAnimationFrame(tick);
  };

  const ensureTick = () => {
    if (!raf) raf = requestAnimationFrame(tick);
  };

  const onMove = (event) => {
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;

    state.tx = clamp(((event.clientX - cx) / (rect.width / 2 || 1)) * strength, -strength, strength);
    state.ty = clamp(((event.clientY - cy) / (rect.height / 2 || 1)) * strength, -strength, strength);
    state.active = true;
    ensureTick();
  };

  const onLeave = () => {
    state.tx = 0;
    state.ty = 0;
    state.active = false;
    ensureTick();
  };

  area.addEventListener("pointermove", onMove, { passive: true });
  area.addEventListener("pointerleave", onLeave, { passive: true });
}

function createGridField(field) {
  const cols = Number(field.dataset.cols || 20);
  const rows = Number(field.dataset.rows || 8);
  const tones = ["neutral", "neutral", "neutral", "mint", "gold"];

  field.style.setProperty("--cols", cols);
  field.style.setProperty("--rows", rows);

  const tiles = [];

  for (let row = 0; row < rows; row += 1) {
    for (let col = 0; col < cols; col += 1) {
      const el = document.createElement("span");
      el.className = "pixel-tile";
      const tone = tones[Math.floor(Math.random() * tones.length)];
      if (tone !== "neutral") el.dataset.tone = tone;

      el.style.gridColumn = `${col + 1}`;
      el.style.gridRow = `${row + 1}`;
      field.appendChild(el);

      const cx = (col + 0.5) / cols;
      const cy = (row + 0.5) / rows;
      const edgeX = Math.min(cx, 1 - cx) * 2;
      const edgeY = Math.min(cy, 1 - cy) * 2;
      const edgeWeight = Math.pow(clamp(edgeX * edgeY, 0, 1), 0.85);

      const offChance = 0.03 + (1 - edgeWeight) * 0.2;
      const isOff = Math.random() < offChance;
      const base = isOff ? 0 : (0.16 + Math.random() * (0.4 * edgeWeight + 0.1));

      el.style.opacity = base.toFixed(3);

      tiles.push({ el, cx, cy, isOff, base, current: base });
    }
  }

  return tiles;
}

function setupPixelFields() {
  const fields = [...document.querySelectorAll("[data-pixel-field]")];
  if (!fields.length) return;

  const canHover = window.matchMedia("(hover: hover)").matches;

  fields.forEach((field) => {
    const tiles = createGridField(field);
    if (reduceMotion || !canHover) return;
    const trail = [];
    let raf = 0;

    const state = {
      hover: false,
      px: 0.5,
      py: 0.5,
    };

    const render = (now) => {
      while (trail.length && now - trail[0].t > 620) trail.shift();

      let active = trail.length > 0 || state.hover;

      tiles.forEach((tile) => {
        if (tile.isOff) return;

        let influence = 0;
        for (let i = trail.length - 1; i >= 0; i -= 1) {
          const p = trail[i];
          const ageWeight = 1 - (now - p.t) / 620;
          if (ageWeight <= 0) continue;

          const dist = Math.hypot(tile.cx - p.x, tile.cy - p.y);
          const radius = 0.18;
          if (dist > radius) continue;

          const w = ageWeight * (1 - dist / radius);
          if (w > influence) influence = w;
        }

        const hoverBoost = state.hover
          ? Math.max(0, 1 - Math.hypot(tile.cx - state.px, tile.cy - state.py) / 0.35) * 0.13
          : 0;

        const target = clamp(tile.base + influence * 0.82 + hoverBoost, 0, 0.9);
        tile.current += (target - tile.current) * 0.24;
        tile.el.style.opacity = tile.current.toFixed(3);

        if (Math.abs(target - tile.current) > 0.01) active = true;
      });

      if (active) {
        raf = requestAnimationFrame(render);
      } else {
        raf = 0;
      }
    };

    const ensureRender = () => {
      if (!raf) raf = requestAnimationFrame(render);
    };

    field.addEventListener(
      "pointerenter",
      (event) => {
        state.hover = true;
        const rect = field.getBoundingClientRect();
        state.px = clamp((event.clientX - rect.left) / rect.width, 0, 1);
        state.py = clamp((event.clientY - rect.top) / rect.height, 0, 1);
        trail.push({ x: state.px, y: state.py, t: performance.now() });
        ensureRender();
      },
      { passive: true }
    );

    field.addEventListener(
      "pointermove",
      (event) => {
        const rect = field.getBoundingClientRect();
        const x = clamp((event.clientX - rect.left) / rect.width, 0, 1);
        const y = clamp((event.clientY - rect.top) / rect.height, 0, 1);

        state.px = x;
        state.py = y;
        trail.push({ x, y, t: performance.now() });
        while (trail.length > 8) trail.shift();
        ensureRender();
      },
      { passive: true }
    );

    field.addEventListener(
      "pointerleave",
      () => {
        state.hover = false;
        ensureRender();
      },
      { passive: true }
    );
  });
}

function setupScrollDrivenFill() {
  const text = document.querySelector("[data-scroll-fill]");
  if (!text) return;

  const lineNodes = [...text.querySelectorAll(".reveal-line")];
  if (!lineNodes.length) return;

  const estimatedTotalChars = lineNodes.reduce((sum, n) => sum + n.textContent.length, 0);
  let globalIndex = 0;

  const charSpansByLine = lineNodes.map((lineNode) => {
    const chars = [...lineNode.textContent];
    lineNode.textContent = "";

    return chars.map((char, index) => {
      const span = document.createElement("span");
      span.className = "reveal-char";
      span.textContent = char;
      span.dataset.charIndex = String(index);

      const hueProgress = globalIndex / Math.max(1, estimatedTotalChars - 1);
      const warmMix = clamp((hueProgress - 0.32) / 0.68, 0, 1);
      const r = Math.round(255 - warmMix * 1);
      const g = Math.round(255 - warmMix * 35);
      const b = Math.round(255 - warmMix * 115);
      span.style.setProperty("--reveal-color", `rgb(${r} ${g} ${b})`);

      globalIndex += 1;
      lineNode.appendChild(span);
      return span;
    });
  });

  const flatChars = charSpansByLine.flat();
  const totalChars = flatChars.length;
  const fromColor = { r: 50, g: 50, b: 50 };
  const toColors = flatChars.map((node) => {
    const c = node.style.getPropertyValue("--reveal-color").trim();
    const m = c.match(/rgb\((\d+)\s+(\d+)\s+(\d+)\)/);
    if (!m) return { r: 255, g: 255, b: 255 };
    return { r: Number(m[1]), g: Number(m[2]), b: Number(m[3]) };
  });
  let targetProgress = 0;
  let currentProgress = 0;
  let raf = 0;

  const smoothstep = (t) => t * t * (3 - 2 * t);

  const paint = () => {
    const easedProgress = currentProgress * currentProgress * (3 - 2 * currentProgress);
    const point = easedProgress * totalChars;

    flatChars.forEach((charNode, index) => {
      const blend = clamp(point - index, 0, 1);
      const t = smoothstep(blend);
      const to = toColors[index];
      const r = Math.round(fromColor.r + (to.r - fromColor.r) * t);
      const g = Math.round(fromColor.g + (to.g - fromColor.g) * t);
      const b = Math.round(fromColor.b + (to.b - fromColor.b) * t);
      charNode.style.color = `rgb(${r} ${g} ${b})`;
    });

  };

  const animate = () => {
    currentProgress += (targetProgress - currentProgress) * 0.1;
    if (Math.abs(targetProgress - currentProgress) < 0.001) {
      currentProgress = targetProgress;
      paint();
      raf = 0;
      return;
    }
    paint();
    raf = requestAnimationFrame(animate);
  };

  const update = () => {
    const rect = text.getBoundingClientRect();
    const vh = window.innerHeight;
    const start = vh * 0.94;
    const end = vh * 0.2;
    targetProgress = clamp((start - rect.top) / (start - end), 0, 1);
    if (!raf) raf = requestAnimationFrame(animate);
  };

  update();

  let ticking = false;
  const requestUpdate = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
      update();
    });
  };

  window.addEventListener("scroll", requestUpdate, { passive: true });
  window.addEventListener("resize", requestUpdate, { passive: true });
}

function setupBuilderCutout() {
  const card = document.querySelector("[data-magnet='builder']");
  const blurLayer = document.querySelector("[data-cutout-layer]");
  if (!card || !blurLayer || reduceMotion) return;

  const state = { x: 26, y: 42, tx: 26, ty: 42 };
  let raf = 0;

  const tick = () => {
    state.x += (state.tx - state.x) * 0.12;
    state.y += (state.ty - state.y) * 0.12;

    blurLayer.style.setProperty("--mx", `${state.x.toFixed(2)}%`);
    blurLayer.style.setProperty("--my", `${state.y.toFixed(2)}%`);

    if (Math.abs(state.tx - state.x) + Math.abs(state.ty - state.y) < 0.03) {
      raf = 0;
      return;
    }
    raf = requestAnimationFrame(tick);
  };

  const ensureTick = () => {
    if (!raf) raf = requestAnimationFrame(tick);
  };

  card.addEventListener(
    "pointermove",
    (event) => {
      const rect = card.getBoundingClientRect();
      state.tx = clamp(((event.clientX - rect.left) / rect.width) * 100, 16, 42);
      state.ty = clamp(((event.clientY - rect.top) / rect.height) * 100, 24, 66);
      ensureTick();
    },
    { passive: true }
  );

  card.addEventListener(
    "pointerleave",
    () => {
      state.tx = 26;
      state.ty = 42;
      ensureTick();
    },
    { passive: true }
  );
}

function setupWaitlistForm() {
  const form = document.querySelector(".waitlist-form");
  if (!form) return;
  const interestButtons = [...form.querySelectorAll(".interest-options button")];

  interestButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      btn.classList.toggle("is-active");
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const email = form.querySelector("#email");
    if (!email || !email.value.trim()) {
      email?.focus();
      return;
    }

    const button = form.querySelector("button[type='submit']");
    if (!button) return;

    button.textContent = "You are on the list";
    button.disabled = true;
    button.style.opacity = "0.78";
  });
}

function init() {
  setupRevealOnScroll();
  setupPixelFields();
  setupScrollDrivenFill();
  setupBuilderCutout();
  setupWaitlistForm();

  setupMagnet(document.querySelector("[data-magnet='hero']"), {
    strength: 20,
    friction: 0.14,
    area: document.querySelector("#hero"),
  });
}

init();

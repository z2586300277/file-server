import * as THREE from "three";
import { CSS2DObject } from "three/addons/renderers/CSS2DRenderer.js";

const initParams = {};

const THEMES = {
  teal: {
    titleColor: 0xecfdff,
    accentColor: 0x24e0c0,
    arrowColor: 0x24e0c0,
    backgroundColor: 0x04161c,
    borderColor: 0x24e0c0,
  },
  blue: {
    titleColor: 0xe8f4ff,
    accentColor: 0x3fa9ff,
    arrowColor: 0x6ac2ff,
    backgroundColor: 0x03121f,
    borderColor: 0x3fa9ff,
  },
  gold: {
    titleColor: 0xf8e6bd,
    accentColor: 0xd8b46a,
    arrowColor: 0xc9a35e,
    backgroundColor: 0x0d0b08,
    borderColor: 0xc9a35e,
  },
  violet: {
    titleColor: 0xf0e9ff,
    accentColor: 0x9d7bff,
    arrowColor: 0xb79bff,
    backgroundColor: 0x0a0718,
    borderColor: 0x9d7bff,
  },
  rose: {
    titleColor: 0xffeef0,
    accentColor: 0xff5f7a,
    arrowColor: 0xff8a9c,
    backgroundColor: 0x170507,
    borderColor: 0xff5f7a,
  },
  ice: {
    titleColor: 0xffffff,
    accentColor: 0xa8d8ff,
    arrowColor: 0xc2e2ff,
    backgroundColor: 0x0b1014,
    borderColor: 0x8fb6d8,
  },
};

const defaults = {
  theme: "blue",
  title: "开源案例",
  link: "http://threehub.cn/",
  titleColor: 0xe8f4ff,
  accentColor: 0x3fa9ff,
  arrowColor: 0x6ac2ff,
  backgroundColor: 0x03121f,
  borderColor: 0x3fa9ff,
  titleColorHex: "",
  accentColorHex: "",
  arrowColorHex: "",
  backgroundColorHex: "",
  borderColorHex: "",
  fontSize: 18,
  labelScale: 1,
  padX: 0.55,
  padY: 0.42,
  gap: 0.42,
  cutBig: 0.6,
  cutSmall: 0.18,
  letterSpacing: 0.06,
  borderWidth: 1,
  glow: 1,
  arrowSize: 0.48,
  showBar: true,
  showScan: true,
};

const COLOR_KEYS = new Set([
  "titleColor",
  "accentColor",
  "arrowColor",
  "backgroundColor",
  "borderColor",
]);

const HEX_FIELDS = {
  titleColorHex: "titleColor",
  accentColorHex: "accentColor",
  arrowColorHex: "arrowColor",
  backgroundColorHex: "backgroundColor",
  borderColorHex: "borderColor",
};

const COLOR_TO_HEX_KEY = {
  titleColor: "titleColorHex",
  accentColor: "accentColorHex",
  arrowColor: "arrowColorHex",
  backgroundColor: "backgroundColorHex",
  borderColor: "borderColorHex",
};

const meta = {
  init: [],
  props: [
    {
      key: "userData.theme",
      type: "select",
      label: "主题色",
      options: [
        { label: "青绿科技", value: "teal" },
        { label: "科技蓝", value: "blue" },
        { label: "鎏金", value: "gold" },
        { label: "星紫", value: "violet" },
        { label: "赤焰", value: "rose" },
        { label: "冰白", value: "ice" },
      ],
    },
    { key: "userData.title", type: "string", label: "文字" },
    { key: "userData.link", type: "string", label: "跳转链接" },
    { key: "userData.titleColor", type: "color", label: "文字颜色" },
    { key: "userData.titleColorHex", type: "string", label: "文字颜色值(#hex/rgb)" },
    { key: "userData.accentColor", type: "color", label: "强调色(边/竖条/辉光)" },
    { key: "userData.accentColorHex", type: "string", label: "强调色值(#hex/rgb)" },
    { key: "userData.arrowColor", type: "color", label: "箭头颜色" },
    { key: "userData.arrowColorHex", type: "string", label: "箭头颜色值(#hex/rgb)" },
    { key: "userData.backgroundColor", type: "color", label: "底色" },
    { key: "userData.backgroundColorHex", type: "string", label: "底色值(#hex/rgb)" },
    { key: "userData.borderColor", type: "color", label: "边框颜色" },
    { key: "userData.borderColorHex", type: "string", label: "边框颜色值(#hex/rgb)" },
    { key: "userData.fontSize", type: "number", label: "文字字号", min: 8, max: 120, step: 1 },
    { key: "userData.labelScale", type: "number", label: "整体缩放", min: 0.2, max: 5, step: 0.05 },
    { key: "userData.padX", type: "number", label: "左右内边距(em)", min: 0, max: 2, step: 0.01 },
    { key: "userData.padY", type: "number", label: "上下内边距(em)", min: 0, max: 2, step: 0.01 },
    { key: "userData.gap", type: "number", label: "元素间距(em)", min: 0, max: 2, step: 0.01 },
    { key: "userData.cutBig", type: "number", label: "大切角(em)", min: 0, max: 3, step: 0.01 },
    { key: "userData.cutSmall", type: "number", label: "小切角(em)", min: 0, max: 3, step: 0.01 },
    { key: "userData.letterSpacing", type: "number", label: "字距(em)", min: 0, max: 0.6, step: 0.005 },
    { key: "userData.borderWidth", type: "number", label: "描边粗细(px)", min: 0, max: 6, step: 0.5 },
    { key: "userData.glow", type: "number", label: "辉光强度", min: 0, max: 3, step: 0.05 },
    { key: "userData.arrowSize", type: "number", label: "箭头大小(em)", min: 0.2, max: 2, step: 0.02 },
    { key: "userData.showBar", type: "boolean", label: "显示左侧竖条" },
    { key: "userData.showScan", type: "boolean", label: "显示循环扫光" },
  ],
};

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const numOf = (value, fallback) => (Number.isFinite(Number(value)) ? Number(value) : fallback);

const FONT_SANS =
  '"Source Han Sans SC","Noto Sans SC","Microsoft YaHei","PingFang SC","Helvetica Neue",Arial,sans-serif';

const ARROW_SVG =
  '<svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M4.2 11.8L11.8 4.2M11.8 4.2H6.6M11.8 4.2V9.4" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

const cutPoly = (big, small) =>
  `polygon(0 ${big}em, ${big}em 0, calc(100% - ${small}em) 0, 100% ${small}em, 100% calc(100% - ${big}em), calc(100% - ${big}em) 100%, ${small}em 100%, 0 calc(100% - ${small}em))`;

function normalizeColor(value, fallback) {
  if (typeof value === "number" && Number.isFinite(value)) {
    return Math.round(value) & 0xffffff;
  }
  if (typeof value === "string") {
    const hex = value.trim().replace(/^#/, "");
    if (/^[0-9a-fA-F]{6}$/.test(hex)) return parseInt(hex, 16);
    if (/^[0-9a-fA-F]{8}$/.test(hex)) return parseInt(hex.slice(0, 6), 16);
    if (/^[0-9a-fA-F]{3}$/.test(hex)) {
      return parseInt(hex.split("").map((c) => c + c).join(""), 16);
    }
    const rgba = value.match(/rgba?\(([^)]+)\)/i);
    if (rgba) {
      const parts = rgba[1].split(",").map((p) => parseFloat(p));
      if (parts.length >= 3 && parts.slice(0, 3).every((n) => Number.isFinite(n))) {
        const c = (n) => Math.min(255, Math.max(0, Math.round(n)));
        return ((c(parts[0]) << 16) | (c(parts[1]) << 8) | c(parts[2])) & 0xffffff;
      }
    }
  }
  return fallback;
}

const hex6 = (value) =>
  Math.round(Number(value) || 0)
    .toString(16)
    .padStart(6, "0")
    .slice(-6);

const toHex = (value) => `#${hex6(value)}`;

function toRgba(value, alpha) {
  const hex = hex6(value);
  const r = parseInt(hex.slice(0, 2), 16) || 0;
  const g = parseInt(hex.slice(2, 4), 16) || 0;
  const b = parseInt(hex.slice(4, 6), 16) || 0;
  return `rgba(${r},${g},${b},${alpha})`;
}

function el(tag, css, text) {
  const node = document.createElement(tag);
  if (css) node.style.cssText = css;
  if (text !== undefined) node.textContent = text;
  return node;
}

function setArrow(node, sizeEm, color) {
  const svg = node.querySelector("svg");
  if (svg) {
    svg.style.width = `${sizeEm}em`;
    svg.style.height = `${sizeEm}em`;
    svg.style.display = "block";
  }
  node.style.color = toHex(color);
}

/* ============================ DOM 构建 ============================ */
function build(dom) {
  const card = dom.card;
  card.style.cssText = [
    "position:relative",
    "display:inline-block",
    "white-space:nowrap",
    "user-select:none",
    "-webkit-user-select:none",
    "pointer-events:auto",
    "transform-origin:50% 50%",
    "box-sizing:border-box",
    "transition:filter .26s ease",
  ].join(";");

  const shape = el("div", "display:block;box-sizing:border-box;");
  const inner = el("div", "position:relative;display:flex;align-items:center;box-sizing:border-box;");

  const scan = el(
    "div",
    "position:absolute;top:0;bottom:0;left:0;width:38%;pointer-events:none;opacity:.55;"
  );
  const overlay = el(
    "div",
    "position:absolute;inset:0;pointer-events:none;opacity:0;transition:opacity .28s ease;"
  );
  const bar = el(
    "div",
    "flex:0 0 auto;position:relative;z-index:1;width:.12em;height:1.4em;border-radius:.06em;"
  );
  const lineTop = el(
    "div",
    "position:absolute;top:0;height:1px;pointer-events:none;opacity:.85;transition:opacity .22s ease;"
  );
  const titleEl = el(
    "div",
    `position:relative;z-index:1;font-weight:700;line-height:1.1;font-family:${FONT_SANS};`
  );
  const arrow = el(
    "div",
    "position:relative;z-index:1;line-height:0;transition:transform .22s ease,opacity .22s ease;"
  );
  arrow.innerHTML = ARROW_SVG;

  inner.append(scan, overlay, bar, lineTop, titleEl, arrow);
  shape.appendChild(inner);
  card.appendChild(shape);

  dom.parts = { shape, inner, scan, overlay, bar, lineTop, titleEl, arrow };
  dom.scanAnim = null;
  dom.baseFilter = "";

  if (typeof scan.animate === "function") {
    dom.scanAnim = scan.animate(
      [{ transform: "translateX(-120%)" }, { transform: "translateX(360%)" }],
      { duration: 5200, iterations: Infinity, easing: "linear" }
    );
    dom.anims.push(dom.scanAnim);
  }
}

/* ============================ 上色与尺寸 ============================ */
function paint(dom, d, f, scale) {
  const card = dom.card;
  const { shape, inner, scan, overlay, bar, lineTop, titleEl, arrow } = dom.parts;

  const g = clamp(numOf(d.glow, defaults.glow), 0, 3);
  const cutBig = clamp(numOf(d.cutBig, defaults.cutBig), 0, 3);
  const cutSmall = clamp(numOf(d.cutSmall, defaults.cutSmall), 0, 3);
  const padX = clamp(numOf(d.padX, defaults.padX), 0, 3);
  const padY = clamp(numOf(d.padY, defaults.padY), 0, 3);
  const gap = clamp(numOf(d.gap, defaults.gap), 0, 3);
  const ls = clamp(numOf(d.letterSpacing, defaults.letterSpacing), 0, 1);
  const bw = clamp(numOf(d.borderWidth, defaults.borderWidth), 0, 8);
  const as = clamp(numOf(d.arrowSize, defaults.arrowSize), 0.1, 2);
  const showBar = d.showBar !== false;
  const showScan = d.showScan !== false;

  const ga = (alpha) => Math.min(1, alpha * g);
  const poly = cutPoly(cutBig, cutSmall);

  const filter = `drop-shadow(0 0 .55em ${toRgba(d.accentColor, ga(0.45))}) drop-shadow(0 .2em .55em rgba(0, 0, 0, 0.55))`;
  dom.baseFilter = filter;

  card.style.fontSize = `${f}px`;
  card.style.transform = `scale(${scale})`;
  if (!dom.hovered) card.style.filter = filter;

  shape.style.padding = `${bw}px`;
  shape.style.clipPath = poly;
  shape.style.background = `linear-gradient(135deg, ${toRgba(d.borderColor, 1)} 0%, ${toRgba(d.borderColor, 0.28)} 34%, ${toRgba(d.borderColor, 0.9)} 62%, ${toRgba(d.borderColor, 0.24)} 100%)`;

  inner.style.clipPath = poly;
  inner.style.padding = `${padY}em ${(padX * 0.8).toFixed(3)}em ${padY}em ${padX}em`;
  inner.style.gap = `${gap}em`;
  inner.style.background = `linear-gradient(100deg, ${toRgba(d.backgroundColor, 0.98)} 0%, ${toRgba(d.backgroundColor, 0.9)} 55%, ${toRgba(d.backgroundColor, 0.99)} 100%)`;
  inner.style.boxShadow = `inset 0 0 1.5em ${toRgba(d.accentColor, ga(0.16))}`;

  scan.style.display = showScan ? "block" : "none";
  scan.style.background = `linear-gradient(100deg, rgba(255,255,255,0), ${toRgba(d.accentColor, ga(0.2))} 42%, ${toRgba(d.accentColor, ga(0.5))} 50%, ${toRgba(d.accentColor, ga(0.2))} 58%, rgba(255,255,255,0))`;
  if (dom.scanAnim) {
    if (showScan) dom.scanAnim.play();
    else dom.scanAnim.pause();
  }

  overlay.style.background = `linear-gradient(100deg, ${toRgba(d.accentColor, ga(0.3))} 0%, ${toRgba(d.accentColor, ga(0.08))} 46%, rgba(255, 255, 255, 0) 100%)`;

  bar.style.display = showBar ? "block" : "none";
  bar.style.background = `linear-gradient(180deg, rgba(246,251,214,.95) 0%, ${toRgba(d.accentColor, 1)} 30%, ${toRgba(d.accentColor, 0.85)} 72%, ${toRgba(d.accentColor, 0.3)} 100%)`;
  bar.style.boxShadow = `0 0 .28em ${toRgba(d.accentColor, ga(0.95))}, 0 0 .75em ${toRgba(d.accentColor, ga(0.4))}`;

  lineTop.style.left = `${padX}em`;
  lineTop.style.right = `${(padX * 0.8).toFixed(3)}em`;
  lineTop.style.background = `linear-gradient(90deg, ${toRgba(d.accentColor, ga(0.85))}, ${toRgba(d.accentColor, ga(0.25))} 46%, rgba(255,255,255,0))`;

  titleEl.textContent = String(d.title ?? "");
  titleEl.style.fontSize = "1em";
  titleEl.style.letterSpacing = `${ls}em`;
  titleEl.style.color = toHex(d.titleColor);
  titleEl.style.textShadow = `0 0 .16em ${toRgba(d.titleColor, ga(0.4))}, 0 0 .62em ${toRgba(d.accentColor, ga(0.5))}`;

  setArrow(arrow, as, d.arrowColor);
  if (!dom.hovered) arrow.style.opacity = ".9";
}

function applyStyle(root) {
  const data = root.userData;
  const dom = data._dom;
  if (!dom || !dom.card) return;

  if (!dom.built) {
    dom.built = true;
    dom.anims = [];
    dom.parts = {};
    build(dom);
  }

  const f = clamp(Number(data.fontSize) || defaults.fontSize, 6, 200);
  const scale = clamp(Number(data.labelScale) || 1, 0.1, 8);

  paint(dom, data, f, scale);

  dom.baseScale = scale;
  dom.baseTransform = dom.card.style.transform || `scale(${scale})`;
  dom.card.style.cursor = String(data.link ?? "").trim() ? "pointer" : "default";
}

/* ============================ hover 反馈（无缩放） ============================ */
function setHover(root, active) {
  const data = root.userData;
  const dom = data._dom;
  if (!dom?.parts?.titleEl) return;

  const enabled = active && Boolean(String(data.link ?? "").trim());
  dom.hovered = enabled;

  const { overlay, arrow, lineTop } = dom.parts;

  if (enabled) {
    dom.card.style.filter = dom.baseFilter ? `${dom.baseFilter} brightness(1.12)` : "brightness(1.12)";
    overlay.style.opacity = "0.95";
    arrow.style.transform = "translate(.1em, -.1em)";
    arrow.style.opacity = "1";
    lineTop.style.opacity = "1";
    if (dom.scanAnim) dom.scanAnim.playbackRate = 2.6;
  } else {
    dom.card.style.filter = dom.baseFilter || "";
    overlay.style.opacity = "0";
    arrow.style.transform = "";
    arrow.style.opacity = ".9";
    lineTop.style.opacity = ".85";
    if (dom.scanAnim) dom.scanAnim.playbackRate = 1;
  }
}

/* ============================ 清理：移除 CSS2D DOM ============================ */
function cleanup(root) {
  const dom = root?.userData?._dom;
  if (!dom) return;

  if (Array.isArray(dom.anims)) {
    dom.anims.forEach((animation) => {
      try {
        animation.cancel();
      } catch (error) {
        /* ignore */
      }
    });
    dom.anims = [];
  }
  dom.scanAnim = null;
  dom.hovered = false;

  if (dom.anchor && dom.anchor.parentNode) {
    dom.anchor.parentNode.removeChild(dom.anchor);
  }
  if (dom.card) {
    dom.card.innerHTML = "";
    dom.built = false;
    dom.parts = {};
  }
  dom.attached = false;
}

function create(storage) {
  const provided = { ...(storage ?? {}), ...(storage?.initParams ?? {}) };
  const themeName = THEMES[provided.theme] ? provided.theme : defaults.theme;
  const merged = { ...defaults, ...THEMES[themeName], ...provided };

  const root = new THREE.Group();
  root.name = "CSS2D标签";

  const anchor = document.createElement("div");
  anchor.className = "ai-css2d-anchor";
  const label = new CSS2DObject(anchor);
  label.name = "css2dLabel";
  label.center.set(0.5, 0.5);
  label.position.set(0, 0, 0);
  anchor.style.pointerEvents = "none";

  const card = document.createElement("div");
  card.className = "ai-css2d-card";
  anchor.appendChild(card);

  root.userData._dom = {
    anchor,
    card,
    parts: {},
    anims: [],
    scanAnim: null,
    built: false,
    attached: false,
    hovered: false,
    baseFilter: "",
    baseScale: 1,
    baseTransform: "",
  };
  root.userData._cleanup = () => cleanup(root);

  for (const key of Object.keys(defaults)) {
    const raw = merged[key];
    let value;
    if (key === "theme") {
      value = THEMES[raw] ? raw : defaults.theme;
    } else if (HEX_FIELDS[key]) {
      const colorKey = HEX_FIELDS[key];
      const parsed = normalizeColor(raw, null);
      value = parsed !== null ? toHex(parsed) : toHex(merged[colorKey] ?? defaults[colorKey]);
    } else if (COLOR_KEYS.has(key)) {
      value = normalizeColor(raw, defaults[key]);
    } else {
      value = raw === undefined || raw === null ? defaults[key] : raw;
    }

    Object.defineProperty(root.userData, key, {
      enumerable: true,
      configurable: true,
      get() {
        return value;
      },
      set(next) {
        if (key === "theme") {
          const nextName = THEMES[next] ? next : defaults.theme;
          if (nextName === value) return;
          value = nextName;
          const palette = THEMES[nextName];
          for (const colorKey of Object.keys(palette)) {
            root.userData[colorKey] = palette[colorKey];
          }
          applyStyle(root);
          return;
        }

        if (HEX_FIELDS[key]) {
          value = String(next ?? "").trim();
          const colorKey = HEX_FIELDS[key];
          const parsed = normalizeColor(value, null);
          if (parsed !== null && parsed !== root.userData[colorKey]) {
            root.userData[colorKey] = parsed;
          }
          applyStyle(root);
          return;
        }

        if (COLOR_KEYS.has(key)) {
          value = normalizeColor(next, value);
          const hexKey = COLOR_TO_HEX_KEY[key];
          if (hexKey) {
            const hexStr = toHex(value);
            if (root.userData[hexKey] !== hexStr) root.userData[hexKey] = hexStr;
          }
          applyStyle(root);
          return;
        }

        value = next;
        applyStyle(root);
      },
    });
  }

  root.add(label);

  const openLink = () => {
    const link = String(root.userData.link ?? "").trim();
    if (!link) return;
    window.open(link, "_blank", "noopener,noreferrer");
  };

  card.addEventListener("click", (event) => {
    event.stopPropagation();
    openLink();
  });
  card.addEventListener("pointerenter", () => setHover(root, true));
  card.addEventListener("pointerleave", () => setHover(root, false));

  root.addEventListener("removed", () => cleanup(root));
  if (label.element) {
    label.addEventListener("removed", () => {
      if (label.element?.parentNode) label.element.parentNode.removeChild(label.element);
    });
  }

  applyStyle(root);
  return root;
}

function update(root) {
  const dom = root?.userData?._dom;
  if (!dom) return;

  if (root.parent) {
    dom.attached = true;
    return;
  }
  if (dom.attached) cleanup(root);
}

function setStorage(root, storage = {}) {
  if (!root?.userData) return;
  if (storage.theme !== undefined) root.userData.theme = storage.theme;
  for (const key of Object.keys(defaults)) {
    if (key === "theme") continue;
    const value = key === "labelScale" ? storage.labelScale ?? storage.scale : storage[key];
    if (value !== undefined) root.userData[key] = value;
  }
  applyStyle(root);
}

function getStorage(root) {
  const data = root?.userData ?? {};
  return {
    theme: THEMES[data.theme] ? data.theme : defaults.theme,
    title: String(data.title ?? ""),
    link: String(data.link ?? ""),
    titleColor: normalizeColor(data.titleColor, defaults.titleColor),
    accentColor: normalizeColor(data.accentColor, defaults.accentColor),
    arrowColor: normalizeColor(data.arrowColor, defaults.arrowColor),
    backgroundColor: normalizeColor(data.backgroundColor, defaults.backgroundColor),
    borderColor: normalizeColor(data.borderColor, defaults.borderColor),
    titleColorHex: String(data.titleColorHex ?? toHex(data.titleColor)),
    accentColorHex: String(data.accentColorHex ?? toHex(data.accentColor)),
    arrowColorHex: String(data.arrowColorHex ?? toHex(data.arrowColor)),
    backgroundColorHex: String(data.backgroundColorHex ?? toHex(data.backgroundColor)),
    borderColorHex: String(data.borderColorHex ?? toHex(data.borderColor)),
    fontSize: numOf(data.fontSize, defaults.fontSize),
    labelScale: numOf(data.labelScale, defaults.labelScale),
    padX: numOf(data.padX, defaults.padX),
    padY: numOf(data.padY, defaults.padY),
    gap: numOf(data.gap, defaults.gap),
    cutBig: numOf(data.cutBig, defaults.cutBig),
    cutSmall: numOf(data.cutSmall, defaults.cutSmall),
    letterSpacing: numOf(data.letterSpacing, defaults.letterSpacing),
    borderWidth: numOf(data.borderWidth, defaults.borderWidth),
    glow: numOf(data.glow, defaults.glow),
    arrowSize: numOf(data.arrowSize, defaults.arrowSize),
    showBar: data.showBar !== false,
    showScan: data.showScan !== false,
  };
}

export default {
  id: "css2dCardLabel",
  name: "CSS2D 科技切角标签",
  description: "单行文字的切角 CSS2D 标签，默认科技蓝主题，主题色与各颜色值(hex/rgb)均可调，点击跳转，删除时自动清理 DOM",
  meta,
  initParams,
  create,
  setStorage,
  getStorage,
  update,
};

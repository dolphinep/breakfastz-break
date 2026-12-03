import { colors } from "@/config/colors";
import { productBySlug } from "@/features/catalog/products";
import { BOTTOMS, LAYERS, TOPS, type BottomCut, type FormSize, type Hem, type LayerCut, type Look, type TopCut } from "./outfit";

/**
 * The dress form and the pieces on it, drawn as flat fashion drawings in the season's real colours.
 * Everything is measured from the form's size, so a coat on the XL form is cut wider than on the S form.
 * viewBox 400 × 920, the centre line at x = 200.
 */
const CX = 200;
type Body = { sh: number; ch: number; w: number; h: number; arm: number; nk: number };
const BODIES: Record<FormSize, Body> = {
  S: { sh: 64, ch: 56, w: 44, h: 58, arm: 20, nk: 13 },
  M: { sh: 70, ch: 62, w: 50, h: 63, arm: 22, nk: 14 },
  L: { sh: 77, ch: 69, w: 58, h: 69, arm: 24, nk: 15 },
  XL: { sh: 84, ch: 77, w: 67, h: 76, arm: 26, nk: 16 },
};

type Pt = [number, number, boolean?]; // x, y, sharp corner
const lerp = (a: number, b: number, t: number) => a + (b - a) * Math.max(0, Math.min(1, t));

/** A closed outline through the points (Catmull-Rom curves, straight into points marked sharp). */
function smooth(pts: Pt[], k = 1): string {
  const n = pts.length;
  const at = (i: number) => pts[(i + n) % n];
  let d = `M${at(0)[0].toFixed(1)},${at(0)[1].toFixed(1)}`;
  for (let i = 0; i < n; i++) {
    const p0 = at(i - 1), p1 = at(i), p2 = at(i + 1), p3 = at(i + 2);
    const c1 = p1[2] ? [p1[0], p1[1]] : [p1[0] + ((p2[0] - p0[0]) / 6) * k, p1[1] + ((p2[1] - p0[1]) / 6) * k];
    const c2 = p2[2] ? [p2[0], p2[1]] : [p2[0] - ((p3[0] - p1[0]) / 6) * k, p2[1] - ((p3[1] - p1[1]) / 6) * k];
    d += ` C${c1[0].toFixed(1)},${c1[1].toFixed(1)} ${c2[0].toFixed(1)},${c2[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`;
  }
  return d + " Z";
}
/** Left-side points (x as distance from the centre line) → a symmetric closed outline. */
function mirrored(left: Pt[], k = 1): string {
  const L: Pt[] = left.map(([x, y, s]) => [CX - x, y, s]);
  const R: Pt[] = [...left].reverse().map(([x, y, s]) => [CX + x, y, s]);
  return smooth([...L, ...R], k);
}

/* the arm's centre line and half width at a height */
const armX = (b: Body, y: number) => (y <= 300 ? lerp(b.sh - b.arm * 0.3, b.ch + b.arm * 0.75 + 2, (y - 150) / 150) : lerp(b.ch + b.arm * 0.75 + 2, b.h + 20, (y - 300) / 140));
const armW = (b: Body, y: number) => (y <= 300 ? lerp(b.arm * 0.8, b.arm * 0.55, (y - 150) / 150) : lerp(b.arm * 0.55, 9, (y - 300) / 140));

/* ---------------------------------- the form ---------------------------------- */
const STONE = "#E2DCD1";
const LINE = "rgb(14 59 64 / 0.55)";

function legPts(b: Body): Pt[] {
  return [
    [b.nk, 128, true], [b.sh * 0.6, 136], [b.sh, 146], [b.ch, 200], [b.w + (b.ch - b.w) * 0.3, 270], [b.w, 320], [b.h, 395],
    [b.h - 2, 460], [b.h * 0.6 + 22, 640], [b.h * 0.36 + 32, 818], [b.h * 0.36 + 32, 834, true], [22, 834, true], [22, 818], [20, 640], [7, 466],
  ];
}
function Form({ b }: { b: Body }) {
  const arms = [-1, 1].map((s) => {
    const p: Pt[] = [
      [b.sh, 142], [armX(b, 220) + armW(b, 220), 220], [armX(b, 300) + armW(b, 300), 300], [armX(b, 440) + 9, 440, true],
      [armX(b, 440) - 9, 440, true], [armX(b, 300) - armW(b, 300), 300], [armX(b, 220) - armW(b, 220), 222], [b.ch - 4, 196],
    ];
    return smooth(p.map(([x, y, sh]) => [CX + s * x, y, sh]));
  });
  const ankle = (s: number) => {
    const o = b.h * 0.36 + 32, i = 22;
    return `M${CX + s * (i - 2)},834 L${CX + s * (o + 4)},834 Q${CX + s * (o + 10)},860 ${CX + s * (o - 4)},862 L${CX + s * (i - 4)},862 Q${CX + s * (i - 8)},848 ${CX + s * (i - 2)},834 Z`;
  };
  return (
    <g className="form">
      <ellipse cx={CX} cy={866} rx={b.h + 70} ry={12} fill="rgb(14 59 64 / 0.12)" />
      <path d={mirrored([...legPts(b), [0.01, 462, true]])} fill={STONE} stroke={LINE} strokeWidth={1.4} />
      {arms.map((d, i) => <path key={i} d={d} fill={STONE} stroke={LINE} strokeWidth={1.4} />)}
      <rect x={CX - b.nk} y={98} width={b.nk * 2} height={36} fill={STONE} />
      <ellipse cx={CX} cy={72} rx={30} ry={38} fill={STONE} stroke={LINE} strokeWidth={1.4} />
      <path d={ankle(-1)} fill={colors.deep.hex} />
      <path d={ankle(1)} fill={colors.deep.hex} />
    </g>
  );
}
const Hands = ({ b }: { b: Body }) => (
  <g>{[-1, 1].map((s) => <ellipse key={s} cx={CX + s * armX(b, 446)} cy={452} rx={10} ry={15} fill={STONE} stroke={LINE} strokeWidth={1.4} />)}</g>
);

/* ---------------------------------- pieces ---------------------------------- */
type Paint = { fill: string; dark: boolean };
const paintOf = (slug: string): Paint => {
  const c = productBySlug(slug)?.color ?? "aqua";
  return { fill: colors[c].hex, dark: c === "deep" };
};
const seam = (p: Paint) => (p.dark ? "rgb(241 243 242 / 0.4)" : "rgb(14 59 64 / 0.42)");
const edge = (p: Paint) => (p.dark ? "rgb(4 20 22 / 0.9)" : "rgb(14 59 64 / 0.85)");

/** One outline filled with the piece's colour, a soft side shading on top, and its seams. */
function Shape({ d, p, rib, children }: { d: string; p: Paint; rib?: boolean; children?: React.ReactNode }) {
  return (
    <g>
      <path className="fit-shape" d={d} fill={p.fill} stroke={edge(p)} strokeWidth={1.6} strokeLinejoin="round" />
      <path className="fit-shape" d={d} fill="url(#fit-shade)" />
      {rib && <path className="fit-shape" d={d} fill="url(#fit-rib)" />}
      <g stroke={seam(p)} strokeWidth={1.2} fill="none" strokeLinecap="round">{children}</g>
    </g>
  );
}

/* trousers */
const HEM_Y: Record<Hem, number> = { full: 846, cuff: 830, roll: 788 };
function legOf(b: Body, cut: BottomCut) {
  const ankle = (b.h * 0.36 + 32 + 22) / 2;
  if (cut === "shorts") return { hc: b.h * 0.55 + 8, hw: b.h * 0.42 + 8, flare: 4 };
  if (cut === "wide") return { hc: ankle + 10, hw: 42, flare: 10 };
  if (cut === "pleat") return { hc: ankle + 6, hw: 36, flare: 8 };
  if (cut === "cargo") return { hc: ankle + 2, hw: 28, flare: 6 };
  return { hc: ankle, hw: 23, flare: 3 };
}
function Bottom({ b, cut, hem, slug, part = "all" }: { b: Body; cut: BottomCut; hem: Hem; slug: string; part?: "all" | "band-left" }) {
  const p = paintOf(slug);
  const short = cut === "shorts";
  const hemY = short ? { full: 548, cuff: 542, roll: 528 }[hem] : HEM_Y[hem];
  const { hc, hw, flare } = legOf(b, cut);
  const inner = Math.max(3, hc - hw);
  const outer = hc + hw;
  if (part === "band-left") {
    return <Shape d={`M${CX - b.w - 5},310 L${CX + 1},310 L${CX + 1},332 L${CX - b.w - 6},332 Z`} p={p} />;
  }
  const left: Pt[] = [
    [b.w + 5, 310, true], [b.h + 6, 395], [b.h + 6 + flare * 0.3, short ? 470 : 480],
    ...(short ? [] : ([[lerp(b.h + 6, outer, 0.55), 650]] as Pt[])),
    [outer, hemY, true], [inner, hemY, true],
    ...(short ? [] : ([[lerp(inner, 8, 0.45), 640]] as Pt[])),
    [4, 474],
  ];
  const d = smooth([...left.map(([x, y, s]): Pt => [CX - x, y, s]), [CX, 462, true], ...[...left].reverse().map(([x, y, s]): Pt => [CX + x, y, s])]);
  const bands = hem === "full" ? [] : hem === "cuff" ? [hemY - 22] : [hemY - 44, hemY - 22];
  return (
    <g>
      <Shape d={d} p={p}>
        <path d={`M${CX - b.w - 5},331 L${CX + b.w + 5},331`} />
        <path d={`M${CX},331 L${CX},405 Q${CX},420 ${CX + 14},424`} />
        {[-1, 1].map((s) => (
          <g key={s}>
            {[0.35, 0.7].map((f) => <path key={f} d={`M${CX + s * b.w * f},312 L${CX + s * b.w * f},330`} strokeWidth={2} />)}
            {(cut === "tailored" || cut === "pleat" || cut === "wide") && !short && <path d={`M${CX + s * hc},${cut === "tailored" ? 400 : 336} L${CX + s * hc},${hemY - 6}`} />}
            {(cut === "pleat" || cut === "wide") && <path d={`M${CX + s * (b.w * 0.45)},332 L${CX + s * (b.w * 0.5)},400`} />}
            {cut === "cargo" && <path d={`M${CX + s * (b.h + 2)},520 L${CX + s * (b.h - 30)},520 L${CX + s * (b.h - 30)},590 L${CX + s * (b.h + 4)},590 M${CX + s * (b.h - 30)},532 L${CX + s * (b.h + 2)},532`} />}
            {short && <path d={`M${CX + s * (b.h - 4)},350 Q${CX + s * (b.h - 18)},375 ${CX + s * (b.h - 2)},400`} />}
          </g>
        ))}
      </Shape>
      {bands.map((y) => [-1, 1].map((s) => (
        <Shape key={`${y}${s}`} p={p} d={`M${CX + s * (outer + 3)},${y} L${CX + s * Math.max(1, inner - 3)},${y} L${CX + s * Math.max(1, inner - 3)},${y + 22} L${CX + s * (outer + 3)},${y + 22} Z`} />
      )))}
    </g>
  );
}

/* tops: tee (short sleeve) and knit (long sleeve, ribbed) */
function Top({ b, cut, wear, slug }: { b: Body; cut: TopCut; wear: "out" | "in" | "half"; slug: string }) {
  const p = paintOf(slug);
  const W = Math.max(b.ch, b.h);
  const knit = cut === "knit";
  const sy = knit ? 432 : 252; // sleeve end
  const ext = knit ? 5 : 9; // sleeve ease
  const sleeve: Pt[] = [
    [b.sh + 6, 144], [armX(b, Math.min(sy, 220)) + armW(b, Math.min(sy, 220)) + ext, Math.min(sy, 220)],
    ...(knit ? ([[armX(b, 300) + armW(b, 300) + ext, 300]] as Pt[]) : []),
    [armX(b, sy) + armW(b, sy) + ext, sy, true], [armX(b, sy) - armW(b, sy) - ext + 1, sy - (knit ? 0 : 4), true],
    ...(knit ? ([[armX(b, 300) - armW(b, 300) - ext, 300]] as Pt[]) : []),
    [b.ch + 8, 206],
  ];
  const hemOut = knit ? 432 : 448;
  // left side from the neck down, as distance from the centre line
  const side = (tucked: boolean): Pt[] => (tucked ? [[b.w + 16, 290], [b.w + 12, 322, true]] : [[W + 10, hemOut, true]]);
  let d: string;
  if (wear === "half") {
    const L: Pt[] = [[18, 127], ...sleeve, ...side(true)];
    const R: Pt[] = [[18, 127], ...sleeve, ...side(false)];
    d = smooth([
      [CX, 138], ...L.map(([x, y, s]): Pt => [CX - x, y, s]),
      [CX - 6, 326, true], [CX + 6, 372], [CX + 18, hemOut - 10], [CX + 40, hemOut], [CX + W + 10, hemOut, true],
      ...[...R].reverse().slice(1).map(([x, y, s]): Pt => [CX + x, y, s]),
    ]);
  } else {
    const left: Pt[] = [[18, 127], ...sleeve, ...side(wear === "in")];
    d = wear === "in"
      ? smooth([[CX, 138], ...left.map(([x, y, s]): Pt => [CX - x, y, s]), [CX, 326], ...[...left].reverse().map(([x, y, s]): Pt => [CX + x, y, s])])
      : mirrored([[0.01, 138], ...left]);
  }
  return (
    <Shape d={d} p={p} rib={knit}>
      <path d={`M${CX - 18},131 Q${CX},150 ${CX + 18},131`} />
      {knit && [-1, 1].map((s) => <path key={s} d={`M${CX + s * (armX(b, 416) - armW(b, 416) - 5)},416 L${CX + s * (armX(b, 416) + armW(b, 416) + 5)},416`} />)}
      {knit && wear === "out" && <path d={`M${CX - W - 10},412 L${CX + W + 10},412`} />}
      {!knit && [-1, 1].map((s) => <path key={s} d={`M${CX + s * (armX(b, 240) - armW(b, 240) - 8)},240 L${CX + s * (armX(b, 240) + armW(b, 240) + 9)},240`} />)}
    </Shape>
  );
}

/* the second layer, worn open */
const LAYER_CUT: Record<LayerCut, { hem: number; gap: number; flare: number }> = {
  overshirt: { hem: 478, gap: 26, flare: 4 },
  chore: { hem: 462, gap: 24, flare: 4 },
  blouson: { hem: 362, gap: 16, flare: 0 },
  hoodie: { hem: 448, gap: 18, flare: 2 },
  coat: { hem: 672, gap: 28, flare: 18 },
};
function Layer({ b, cut, slug }: { b: Body; cut: LayerCut; slug: string }) {
  const p = paintOf(slug);
  const { hem, gap, flare } = LAYER_CUT[cut];
  const W = Math.max(b.ch, b.h);
  const panel = (s: number) => {
    const pts: Pt[] = [
      [16, 126], [b.sh + 9, 144], [armX(b, 220) + armW(b, 220) + 9, 220], [armX(b, 300) + armW(b, 300) + 9, 300],
      [armX(b, 436) + armW(b, 436) + 8, 436, true], [armX(b, 436) - armW(b, 436) - 8, 436, true], [armX(b, 300) - armW(b, 300) - 9, 300],
      [b.ch + 12, 208], [W + 14 + flare * 0.4, Math.min(hem, 420)], [W + 16 + flare, hem, true], [gap, hem, true], [gap, 250], [12, 142],
    ];
    return smooth(pts.map(([x, y, sh]) => [CX + s * x, y, sh]));
  };
  const cuffY = 418;
  return (
    <g>
      {[-1, 1].map((s) => (
        <Shape key={s} d={panel(s)} p={p}>
          {/* cuff line */}
          <path d={`M${CX + s * (armX(b, cuffY) - armW(b, cuffY) - 8)},${cuffY} L${CX + s * (armX(b, cuffY) + armW(b, cuffY) + 8)},${cuffY}`} />
          {cut === "chore" && <>
            <path d={`M${CX + s * (W - 34)},350 L${CX + s * (gap + 12)},350 L${CX + s * (gap + 12)},410 L${CX + s * (W - 34)},410 Z`} />
            {s === -1 && <path d={`M${CX - (gap + 14)},212 L${CX - (gap + 50)},212 L${CX - (gap + 50)},252 L${CX - (gap + 14)},252 Z`} />}
          </>}
          {cut === "overshirt" && <path d={`M${CX + s * (gap + 14)},214 L${CX + s * (gap + 46)},214 L${CX + s * (gap + 46)},252 L${CX + s * (gap + 14)},252 Z M${CX + s * (gap + 14)},224 L${CX + s * (gap + 46)},224`} />}
          {(cut === "overshirt" || cut === "chore") && s === -1 && [190, 250, 310, 370, 430].filter((y) => y < hem - 20).map((y) => <circle key={y} cx={CX - gap - 7} cy={y} r={3} fill={seam(p)} stroke="none" />)}
          {cut === "blouson" && <><path d={`M${CX + s * (W + 16)},342 L${CX + s * gap},342`} /><path d={`M${CX + s * (gap + 4)},150 L${CX + s * (gap + 4)},${hem - 4}`} strokeDasharray="3 4" /></>}
          {cut === "hoodie" && <><path d={`M${CX + s * (W + 14)},428 L${CX + s * gap},428`} /><path d={`M${CX + s * (gap + 3)},150 L${CX + s * (gap + 3)},${hem - 4}`} strokeDasharray="3 4" /><path d={`M${CX + s * (W - 6)},350 Q${CX + s * (W - 24)},385 ${CX + s * (W - 6)},420`} /></>}
          {cut === "coat" && <>
            <path d={`M${CX + s * (W + 4)},480 L${CX + s * (W - 40)},484`} strokeWidth={2} />
            {s === -1 && [340, 420].map((y) => <circle key={y} cx={CX - gap - 12} cy={y} r={4} fill={seam(p)} stroke="none" />)}
          </>}
        </Shape>
      ))}
      {/* collars and lapels */}
      {(cut === "overshirt" || cut === "chore") && [-1, 1].map((s) => <Shape key={`c${s}`} p={p} d={smooth([[CX + s * 16, 124, true], [CX + s * 40, 150, true], [CX + s * (gap - 2), 178, true], [CX + s * 10, 142, true]])} />)}
      {cut === "coat" && [-1, 1].map((s) => <Shape key={`l${s}`} p={p} d={smooth([[CX + s * 16, 124, true], [CX + s * 56, 186, true], [CX + s * 46, 196, true], [CX + s * (gap + 6), 300, true], [CX + s * gap, 300, true], [CX + s * 12, 142, true]])} />)}
      {cut === "hoodie" && <Shape p={p} d={smooth([[CX - 46, 152], [CX - 36, 122], [CX, 114], [CX + 36, 122], [CX + 46, 152], [CX + 20, 140], [CX, 146], [CX - 20, 140]])}>
        {[-1, 1].map((s) => <path key={s} d={`M${CX + s * 14},146 L${CX + s * 16},236`} strokeWidth={2} />)}
      </Shape>}
      {cut === "blouson" && <Shape p={p} d={smooth([[CX - 30, 150, true], [CX - 24, 122], [CX, 116], [CX + 24, 122], [CX + 30, 150, true], [CX, 136]])} />}
    </g>
  );
}

function Cap({ slug }: { slug: string }) {
  const p = paintOf(slug);
  return (
    <Shape p={p} d={smooth([[CX - 32, 66, true], [CX - 28, 44], [CX, 31], [CX + 28, 44], [CX + 32, 64, true], [CX + 66, 70], [CX + 60, 79, true], [CX + 20, 74], [CX - 32, 72, true]])}>
      <path d={`M${CX},32 L${CX - 4},66 M${CX - 18},40 L${CX - 22},68`} />
    </Shape>
  );
}

export function DressForm({ look, title }: { look: Look; title: string }) {
  const b = BODIES[look.form];
  const top = TOPS.find((x) => x.slug === look.top)!;
  const layer = LAYERS.find((x) => x.slug === look.layer);
  const bottom = BOTTOMS.find((x) => x.slug === look.bottom)!;
  const trousers = <Bottom b={b} cut={bottom.cut} hem={look.hem} slug={bottom.slug} />;
  const shirt = <Top b={b} cut={top.cut} wear={look.wear} slug={top.slug} />;
  return (
    <svg className="dress-form" viewBox="0 0 400 920" role="img" aria-label={title}>
      <defs>
        <linearGradient id="fit-shade" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#000" stopOpacity="0.1" />
          <stop offset="0.35" stopColor="#000" stopOpacity="0" />
          <stop offset="0.7" stopColor="#fff" stopOpacity="0.06" />
          <stop offset="1" stopColor="#000" stopOpacity="0.12" />
        </linearGradient>
        <pattern id="fit-rib" width="5" height="10" patternUnits="userSpaceOnUse">
          <rect width="1.4" height="10" fill="#000" opacity="0.09" />
        </pattern>
      </defs>
      <Form b={b} />
      {look.wear === "in" ? <>{shirt}{trousers}</> : look.wear === "half" ? <>{trousers}{shirt}<Bottom b={b} cut={bottom.cut} hem={look.hem} slug={bottom.slug} part="band-left" /></> : <>{trousers}{shirt}</>}
      {layer && <Layer b={b} cut={layer.cut} slug={layer.slug} />}
      <Hands b={b} />
      {look.cap && <Cap slug="pool-cap" />}
    </svg>
  );
}

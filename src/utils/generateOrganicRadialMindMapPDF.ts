/**
 * generateOrganicRadialMindMapPDF.ts
 * ──────────────────────────────────────────────────────────────────
 * Multi-Page Parmar SSC-Style Mind Map PDF  (v15)
 *
 * Pages generated:
 *   1. 1857 Revolt
 *   2. Advent of Europeans
 *   3. Socio-Religious Reforms
 *   4. INC & Nationalism
 *   5. Gandhian Era
 *   6. Constitutional Acts
 *   7. Governor-Generals & Viceroys
 * ──────────────────────────────────────────────────────────────────
 */

import {
    PDFDocument,
    PDFPage,
    StandardFonts,
    rgb,
    type PDFFont,
} from 'pdf-lib';
import { ALL_PAGES_1_TO_28, type RawNode, type TopicPage } from './mindMapData';

export interface OrganicRadialOptions {
    rootId?: string;
    examMode?: boolean;
}

// ═══ Page — A3 Landscape ═════════════════════════════════════
const PW = 1190.55;
const PH = 841.89;
const CX = PW / 2;
const CY = PH / 2;
const PAGE_PAD = 34;

const ROOT_W = 148;
const ROOT_H = 92;

const COL_GAP = 32; // Balanced horizontal air
const ROW_GAP_MAX = 14;
const ROW_GAP_MIN = 5;
const BRANCH_GAP_MAX = 28;
const BRANCH_GAP_MIN = 10;

// ═══ Colors ══════════════════════════════════════════════════
type R3 = [number, number, number];

const BRANCH_COLORS: R3[] = [
    [0.97, 0.55, 0.10],
    [0.55, 0.25, 0.78],
    [0.18, 0.72, 0.58],
    [0.92, 0.34, 0.55],
    [0.22, 0.58, 0.88],
    [0.55, 0.78, 0.14],
    [0.97, 0.76, 0.06],
    [0.80, 0.30, 0.22],
    [0.28, 0.74, 0.35],
    [0.35, 0.60, 0.92],
    [0.70, 0.90, 0.30],
];

const BG: R3 = [0.05, 0.10, 0.18];
const LEAF_BG: R3 = [0.07, 0.13, 0.23];

// ═══ Types ═══════════════════════════════════════════════════
interface Fonts { b: PDFFont; r: PDFFont }

interface LN {
    id: string;
    label: string;
    depth: number;
    side: 'left' | 'right' | 'center';
    color: R3;
    isLeaf: boolean;
    children: LN[];
    parentId: string | null;
    w: number; h: number;
    lines: string[];
    fs: number; bold: boolean; padH: number; padV: number;
    x: number; y: number;
}

// ═══ Text ════════════════════════════════════════════════════
function san(t: string): string {
    return t
        .replace(/→/g, '>>').replace(/…/g, '...')
        .replace(/–/g, '-').replace(/—/g, '--')
        .replace(/['']/g, "'").replace(/[""]/g, '"')
        .replace(/[^\x00-\xFF]/g, '');
}

function wrap(text: string, font: PDFFont, sz: number, maxW: number): string[] {
    const words = text.split(' ');
    const lines: string[] = [];
    let cur = '';
    for (const w of words) {
        const test = cur ? `${cur} ${w}` : w;
        if (font.widthOfTextAtSize(test, sz) > maxW && cur) { lines.push(cur); cur = w; }
        else cur = test;
    }
    if (cur) lines.push(cur);
    return lines.length ? lines : [''];
}

function nodeParams(depth: number) {
    switch (depth) {
        case 1: return { fs: 15.0, bold: true, maxTW: 200, padH: 10, padV: 6, minW: 72, capW: 240 };
        case 2: return { fs: 12.0, bold: false, maxTW: 240, padH: 7, padV: 4.5, minW: 50, capW: 280 };
        default: return { fs: 11.5, bold: false, maxTW: 260, padH: 6, padV: 4, minW: 46, capW: 300 };
    }
}

let _seq = 0;
function buildLN(raw: RawNode, depth: number, side: 'left' | 'right', color: R3, fonts: Fonts, parentId: string | null): LN {
    const id = `n${++_seq}`;
    const label = san(raw.label);
    const p = nodeParams(depth);
    const font = p.bold ? fonts.b : fonts.r;
    const lines = wrap(label, font, p.fs, p.maxTW);
    const lh = Math.ceil(p.fs * 1.28);
    let widest = 0;
    for (const l of lines) widest = Math.max(widest, font.widthOfTextAtSize(l, p.fs));
    const w = Math.min(Math.max(widest + 2 * p.padH, p.minW), p.capW);
    const h = 2 * p.padV + lines.length * lh;
    const isLeaf = !raw.children || raw.children.length === 0;
    const children: LN[] = [];
    if (!isLeaf) for (const c of raw.children!) children.push(buildLN(c, depth + 1, side, color, fonts, id));
    return { id, label, depth, side, color, isLeaf, children, parentId, x: 0, y: 0, w, h, lines, fs: p.fs, bold: p.bold, padH: p.padH, padV: p.padV };
}

// ═══ Layout ══════════════════════════════════════════════════
function subtreeH(n: LN, rg: number): number {
    if (n.children.length === 0) return n.h + 4; // balanced vertical buffer
    const ch = n.children.reduce((s, c) => s + subtreeH(c, rg), 0) + (n.children.length - 1) * rg;
    return Math.max(n.h + 4, ch);
}

function computeGaps(right: LN[], left: LN[]): { rowGap: number; branchGap: number } {
    let rg = ROW_GAP_MAX, bg = BRANCH_GAP_MAX;
    for (let i = 0; i < 60; i++) {
        const rH = right.reduce((s, b) => s + subtreeH(b, rg), 0) + (right.length - 1) * bg;
        const lH = left.reduce((s, b) => s + subtreeH(b, rg), 0) + (left.length - 1) * bg;
        if (Math.max(rH, lH) <= PH - 2 * PAGE_PAD) break;
        if (rg > ROW_GAP_MIN) rg -= 0.5; else if (bg > BRANCH_GAP_MIN) bg -= 1; else break;
    }
    return { rowGap: rg, branchGap: bg };
}

function placeRight(n: LN, lx: number, ty: number, bh: number, rg: number): void {
    n.x = lx + n.w / 2; n.y = ty + bh / 2;
    if (!n.children.length) return;
    const nx = lx + n.w + COL_GAP;
    const tot = n.children.reduce((s, c) => s + subtreeH(c, rg), 0) + (n.children.length - 1) * rg;
    let cy = n.y - tot / 2;
    for (const c of n.children) { const ch = subtreeH(c, rg); placeRight(c, nx, cy, ch, rg); cy += ch + rg; }
}

function placeLeft(n: LN, rx: number, ty: number, bh: number, rg: number): void {
    n.x = rx - n.w / 2; n.y = ty + bh / 2;
    if (!n.children.length) return;
    const nx = rx - n.w - COL_GAP;
    const tot = n.children.reduce((s, c) => s + subtreeH(c, rg), 0) + (n.children.length - 1) * rg;
    let cy = n.y - tot / 2;
    for (const c of n.children) { const ch = subtreeH(c, rg); placeLeft(c, nx, cy, ch, rg); cy += ch + rg; }
}

function layoutAll(root: LN, right: LN[], left: LN[]): void {
    root.x = CX; root.y = CY; root.w = ROOT_W; root.h = ROOT_H;
    const { rowGap: rg, branchGap: bg } = computeGaps(right, left);
    if (right.length) {
        const tot = right.reduce((s, b) => s + subtreeH(b, rg), 0) + (right.length - 1) * bg;
        let cy = CY - tot / 2;
        const sx = CX + ROOT_W / 2 + COL_GAP;
        for (const b of right) { const bh = subtreeH(b, rg); placeRight(b, sx, cy, bh, rg); cy += bh + bg; }
    }
    if (left.length) {
        const tot = left.reduce((s, b) => s + subtreeH(b, rg), 0) + (left.length - 1) * bg;
        let cy = CY - tot / 2;
        const sx = CX - ROOT_W / 2 - COL_GAP;
        for (const b of left) { const bh = subtreeH(b, rg); placeLeft(b, sx, cy, bh, rg); cy += bh + bg; }
    }
}

function applyGlobalScaling(all: LN[]): void {
    let mnX = Infinity, mxX = -Infinity, mnY = Infinity, mxY = -Infinity;
    for (const n of all) {
        mnX = Math.min(mnX, n.x - n.w / 2); mxX = Math.max(mxX, n.x + n.w / 2);
        mnY = Math.min(mnY, n.y - n.h / 2); mxY = Math.max(mxY, n.y + n.h / 2);
    }
    const cw = mxX - mnX, ch = mxY - mnY;
    if (cw <= 0 || ch <= 0) return;
    const s = Math.min((PW - 2 * PAGE_PAD) / cw, (PH - 2 * PAGE_PAD) / ch, 1.0);
    const gcx = (mnX + mxX) / 2, gcy = (mnY + mxY) / 2;
    for (const n of all) {
        // Position
        n.x = CX + (n.x - gcx) * s;
        n.y = CY + (n.y - gcy) * s;
        // Dimensions
        n.w *= s;
        n.h *= s;
        // Visuals
        n.fs *= s;
        n.padH *= s;
        n.padV *= s;
    }
}

function flatAll(n: LN, out: LN[]): void { out.push(n); for (const c of n.children) flatAll(c, out); }

// ═══ PDF coord ═══════════════════════════════════════════════
function pY(y: number): number { return PH - y; }

// ═══ Drawing ═════════════════════════════════════════════════
function drawBg(page: PDFPage): void {
    page.drawRectangle({ x: 0, y: 0, width: PW, height: PH, color: rgb(...BG) });
}

function rrPath(x: number, y: number, w: number, h: number, r: number): string {
    r = Math.min(r, h / 2, w / 2, 12);
    return `M ${x + r} ${y + h} L ${x + w - r} ${y + h} Q ${x + w} ${y + h} ${x + w} ${y + h - r} `
        + `L ${x + w} ${y + r} Q ${x + w} ${y} ${x + w - r} ${y} `
        + `L ${x + r} ${y} Q ${x} ${y} ${x} ${y + r} `
        + `L ${x} ${y + h - r} Q ${x} ${y + h} ${x + r} ${y + h} Z`;
}

function drawRR(page: PDFPage, x: number, y: number, w: number, h: number, r: number, fill: R3, fop: number, border?: R3, bw?: number, bo?: number): void {
    try {
        page.drawSvgPath(rrPath(x, y, w, h, r), { color: rgb(...fill), opacity: fop, borderColor: border ? rgb(...border) : undefined, borderWidth: bw ?? 0, borderOpacity: bo ?? 0 });
    } catch {
        page.drawRectangle({ x, y, width: w, height: h, color: rgb(...fill), opacity: fop, borderColor: border ? rgb(...border) : undefined, borderWidth: bw ?? 0, borderOpacity: bo ?? 0 });
    }
}

function drawRoot(page: PDFPage, n: LN, cLabel: string, cSub: string, fonts: Fonts): void {
    const sx = n.fs / 20; // scale factor
    const lx = n.x - n.w / 2, botPY = pY(n.y) - n.h / 2;

    // ── Drop shadow
    page.drawRectangle({ x: lx + 4 * sx, y: botPY - 4 * sx, width: n.w, height: n.h, color: rgb(0, 0, 0), opacity: 0.45 });

    // ── Outer accent ring (vivid orange glow)
    drawRR(page, lx - 3 * sx, botPY - 3 * sx, n.w + 6 * sx, n.h + 6 * sx, 12 * sx, [0.97, 0.55, 0.10], 1.0);

    // ── Main border (white/light)
    drawRR(page, lx - 0.5 * sx, botPY - 0.5 * sx, n.w + 1 * sx, n.h + 1 * sx, 10 * sx, [1, 1, 1], 1.0);

    // ── Inner dark navy background
    drawRR(page, lx, botPY, n.w, n.h, 10 * sx, [0.06, 0.11, 0.22], 1.0);

    // ── Subtle inner border (lighter)
    drawRR(page, lx + 2 * sx, botPY + 2 * sx, n.w - 4 * sx, n.h - 4 * sx, 8 * sx, [0.06, 0.11, 0.22], 0, [0.40, 0.52, 0.75], 1.2 * sx, 0.70);

    // ── Main label — auto-size, ALWAYS WHITE & BOLD
    const avail = n.w - 12 * sx;
    let mfs = 26 * sx;
    while (mfs > 8 * sx) {
        if (fonts.b.widthOfTextAtSize(cLabel, mfs) <= avail) break;
        mfs -= 0.5;
    }
    const mw = fonts.b.widthOfTextAtSize(cLabel, mfs);
    const mainY = botPY + n.h * 0.56;
    page.drawText(cLabel, { x: n.x - mw / 2, y: mainY, size: mfs, font: fonts.b, color: rgb(1.0, 1.0, 1.0) });

    // ── Divider line
    const divY = botPY + n.h * 0.38;
    page.drawLine({ start: { x: lx + 10 * sx, y: divY }, end: { x: lx + n.w - 10 * sx, y: divY }, thickness: 0.8 * sx, color: rgb(0.40, 0.52, 0.75), opacity: 0.70 });

    // ── Sub-label — bright cyan
    const sfs = 8.5 * sx;
    const sw = fonts.r.widthOfTextAtSize(cSub, sfs);
    page.drawText(cSub, { x: n.x - sw / 2, y: botPY + n.h * 0.18, size: sfs, font: fonts.r, color: rgb(0.45, 0.82, 0.98) });
}

function drawDashed(page: PDFPage, lx: number, by: number, w: number, h: number, color: R3, thick: number): void {
    const D = 4.2, G = 2.6, op = 0.90, c = rgb(...color);
    const hL = (y: number) => { for (let x = lx; x < lx + w; x += D + G) page.drawLine({ start: { x, y }, end: { x: Math.min(x + D, lx + w), y }, thickness: thick, color: c, opacity: op }); };
    const vL = (x: number) => { for (let y = by; y < by + h; y += D + G) page.drawLine({ start: { x, y }, end: { x, y: Math.min(y + D, by + h) }, thickness: thick, color: c, opacity: op }); };
    hL(by); hL(by + h); vL(lx); vL(lx + w);
}

function drawNode(page: PDFPage, n: LN, fonts: Fonts, cLabel: string, cSub: string): void {
    if (n.depth === 0) { drawRoot(page, n, cLabel, cSub, fonts); return; }
    const lx = n.x - n.w / 2, topPY = pY(n.y) + n.h / 2, botPY = pY(n.y) - n.h / 2;
    const col = n.color, font = n.bold ? fonts.b : fonts.r;
    if (n.isLeaf) {
        page.drawRectangle({ x: lx + 1.5, y: botPY - 1.5, width: n.w, height: n.h, color: rgb(0, 0, 0), opacity: 0.14 });
        page.drawRectangle({ x: lx, y: botPY, width: n.w, height: n.h, color: rgb(...LEAF_BG), opacity: 0.97 });
        drawDashed(page, lx, botPY, n.w, n.h, col, 1.1);
    } else {
        const darker: R3 = [col[0] * 0.65, col[1] * 0.65, col[2] * 0.65];
        const isSubCenter = n.depth === 1;
        page.drawRectangle({ x: lx + 2, y: botPY - 2, width: n.w, height: n.h, color: rgb(0, 0, 0), opacity: 0.22 });
        // Depth-1 nodes get a slightly thicker, brighter border
        const borderColor = isSubCenter ? ([1, 1, 1] as R3) : darker;
        const borderWidth = isSubCenter ? 2.2 : 1.8;
        drawRR(page, lx, botPY, n.w, n.h, 8, col, 1.0, borderColor, borderWidth, 0.9);
    }
    const lh = Math.ceil(n.fs * 1.26), tot = n.lines.length * lh;
    let ty = topPY - (n.h - tot) / 2 - n.fs * 0.80;
    const tc = n.isLeaf ? rgb(0.90, 0.93, 0.98) : rgb(1, 1, 1);
    for (const line of n.lines) {
        if (ty < botPY + 1) break;
        const tw = font.widthOfTextAtSize(line, n.fs);
        page.drawText(line, { x: Math.max(lx + n.padH * 0.5, n.x - tw / 2), y: ty, size: n.fs, font, color: tc });
        ty -= lh;
    }
}

/**
 * Draw a cubic S-curve from parent edge → child edge using line segments.
 * We NEVER use drawSvgPath because setting `opacity:0` on it kills the stroke too.
 * 20-segment polyline gives a smooth visual curve.
 */
function drawConnector(page: PDFPage, parent: LN, child: LN): void {
    const ppy = pY(parent.y);
    const cpy = pY(child.y);

    // Anchor points on node edges
    const sx = child.side === 'right' ? parent.x + parent.w / 2 : parent.x - parent.w / 2;
    const ex = child.side === 'right' ? child.x - child.w / 2 : child.x + child.w / 2;

    // Cubic bezier control points — horizontal tangents at both ends
    const mx = (sx + ex) / 2;
    const p0x = sx, p0y = ppy;
    const p1x = mx, p1y = ppy;   // control 1: same y as start
    const p2x = mx, p2y = cpy;   // control 2: same y as end
    const p3x = ex, p3y = cpy;

    const col = child.color;
    // Scale thickness with the parent node's scaled width factor indirectly
    // (using child.fs as a proxy for the current global scale s)
    const s = child.fs / (child.bold ? 10.0 : child.depth === 2 ? 7.8 : 7.2);
    const thick = (child.depth <= 1 ? 3.0 : child.depth === 2 ? 1.8 : 1.1) * s;
    const op = child.depth <= 1 ? 1.0 : child.depth === 2 ? 0.95 : 0.88;
    const c = rgb(...col);

    const STEPS = 20;
    let prevX = p0x, prevY = p0y;
    for (let i = 1; i <= STEPS; i++) {
        const t = i / STEPS;
        const mt = 1 - t;
        // Cubic bezier formula
        const bx = mt * mt * mt * p0x + 3 * mt * mt * t * p1x + 3 * mt * t * t * p2x + t * t * t * p3x;
        const by = mt * mt * mt * p0y + 3 * mt * mt * t * p1y + 3 * mt * t * t * p2y + t * t * t * p3y;
        page.drawLine({ start: { x: prevX, y: prevY }, end: { x: bx, y: by }, thickness: thick, color: c, opacity: op });
        prevX = bx; prevY = by;
    }
}


function drawPageNum(page: PDFPage, font: PDFFont, num: number, total: number): void {
    const t = `ChronoCGL  •  Page ${num} of ${total}`;
    const tw = font.widthOfTextAtSize(t, 7.5);
    page.drawText(t, { x: (PW - tw) / 2, y: 9, size: 7.5, font, color: rgb(0.35, 0.40, 0.52) });
}

// ═══ Render one page ══════════════════════════════════════════
function renderPage(
    doc: PDFDocument,
    fonts: Fonts,
    topic: TopicPage,
    pageNum: number,
    totalPages: number
): void {
    const page = doc.addPage([PW, PH]);
    _seq = 0;

    // root node
    const root: LN = {
        id: 'root', label: topic.centerLabel, depth: 0, side: 'center', color: BG, isLeaf: false,
        children: [], parentId: null, x: CX, y: CY, w: ROOT_W, h: ROOT_H,
        lines: [topic.centerLabel], fs: 20, bold: true, padH: 10, padV: 8,
    };

    const right: LN[] = topic.right.map((r, i) => {
        const color = BRANCH_COLORS[i % BRANCH_COLORS.length];
        const node = buildLN(r, 1, 'right', color, fonts, root.id);
        root.children.push(node); return node;
    });
    const left: LN[] = topic.left.map((r, i) => {
        const color = BRANCH_COLORS[(i + topic.right.length) % BRANCH_COLORS.length];
        const node = buildLN(r, 1, 'left', color, fonts, root.id);
        root.children.push(node); return node;
    });

    layoutAll(root, right, left);

    const all: LN[] = [];
    flatAll(root, all);
    applyGlobalScaling(all);

    const map = new Map<string, LN>();
    for (const n of all) map.set(n.id, n);

    drawBg(page);
    for (const n of all) if (n.parentId) { const p = map.get(n.parentId); if (p) drawConnector(page, p, n); }
    const sorted = [...all].sort((a, b) => b.depth - a.depth);
    for (const n of sorted) drawNode(page, n, fonts, topic.centerLabel, topic.centerSub);
    drawPageNum(page, fonts.r, pageNum, totalPages);
}

// ═══ 1857 Data (kept inline) ════════════════════════════════
const PAGE_1857: TopicPage = {
    centerLabel: '1857',
    centerSub: 'Revolt of 1857',
    right: [
        {
            label: 'Cause', children: [
                { label: 'Political (Doctrine of Lapse)' }, { label: 'Economic Exploitation' },
                { label: 'Social & Religious Interference' }, { label: 'Military Grievances' },
                { label: 'Immediate Cause: Greased Cartridges' },
            ]
        },
        {
            label: 'Leaders', children: [
                { label: 'Delhi - Bahadur Shah Zafar / Bakht Khan' },
                { label: 'Lucknow - Begum Hazrat Mahal' },
                { label: 'Kanpur - Nana Saheb / Tanti Tope' },
                { label: 'Jhansi - Rani Lakshmi Bai' },
                { label: 'Bihar - Kunwar Singh' },
                { label: 'Bareilly - Khan Bahadur Khan' },
                { label: 'Faizabad - Maulvi Ahmadullah' },
                { label: 'Uttar Pradesh - Shah Mal' },
            ]
        },
        {
            label: 'Hotspot', children: [
                { label: 'In Delhi - Bahadur Shah Zafar' },
                { label: 'actual ruler - General Bhakt Khan' },
                { label: 'Lucknow' }, { label: 'Kanpur' }, { label: 'Jhansi' },
                { label: 'Bareilly' }, { label: 'Faizabad' }, { label: 'Uttar Pradesh' },
            ]
        },
        {
            label: 'Suppressors', children: [
                { label: 'John Nicholson - Delhi' },
                { label: 'Henry Lawrence - Lucknow' },
                { label: 'Colin Campbell - Kanpur' },
                { label: 'Hugh Rose - Jhansi' },
                { label: 'Successfully suppressed on 20th June 1858 (Gwalior)' },
            ]
        },
    ],
    left: [
        {
            label: 'Reason of Failure', children: [
                { label: 'V D Savarkar - 1st War of Independence' },
                { label: 'Limited Territorial & Social Base' },
                { label: 'Lack of Coordination & Leadership' },
                { label: 'Lack of Political Perspective' },
            ]
        },
        {
            label: 'GoI Act 1858', children: [
                { label: 'East India Company abolished' },
                { label: "Queen's Proclamation - Crown rule" },
                { label: 'Minimum Indians in Army' },
                { label: 'Governor General become Viceroy' },
                { label: 'Secretary of General (15 membered council)' },
            ]
        },
        {
            label: 'Doctrine of Lapse', children: [
                { label: 'by Canning' }, { label: 'in 1848, by Dalhousie' },
                { label: '1st - 1848 : Satara' }, { label: '2nd - 1849 : Sambalpur & Jaipur' },
                { label: '3rd - 1854 : Jhansi' },
            ]
        },
        {
            label: 'Immediate Cause', children: [
                { label: 'Greased Cartridge Using Pork & Beef' },
                { label: 'Mangal Pandey - Hanged on 8th April' },
                { label: '34th Native Infantry soldier' },
                { label: '24th April - 3rd Native Cavalry refused to use' },
                { label: '10th May 1857 - revolt Started' },
            ]
        },
        {
            label: 'Pre-1857 Revolts', children: [
                { label: 'Sanyasi Revolt (1763-1800)' }, { label: 'Paika Rebellion (1817)' },
                { label: 'Ahom revolt (1828)' }, { label: 'Pagal Panthis (1825)' },
                { label: 'Moplah Uprising (1836)' }, { label: 'Kol Mutiny (1831)' },
                { label: 'Ho & Munda Uprising (1820)' }, { label: 'Santhal Rebellion (1855)' },
                { label: 'Indigo Revolt (1859)' },
            ]
        },
    ],
};

// ═══ MAIN ════════════════════════════════════════════════════
export async function generateOrganicRadialMindMapPDF(
    _options: OrganicRadialOptions = {}
): Promise<Uint8Array> {
    const doc = await PDFDocument.create();
    doc.setTitle('ChronoCGL - Modern India Mind Map');
    doc.setCreator('ChronoCGL Parmar SSC Style v15');

    const fontB = await doc.embedFont(StandardFonts.HelveticaBold);
    const fontR = await doc.embedFont(StandardFonts.Helvetica);
    const fonts: Fonts = { b: fontB, r: fontR };

    const allPages: TopicPage[] = [PAGE_1857, ...ALL_PAGES_1_TO_28];
    const total = allPages.length;

    for (let i = 0; i < allPages.length; i++) {
        renderPage(doc, fonts, allPages[i], i + 1, total);
    }

    return doc.save();
}
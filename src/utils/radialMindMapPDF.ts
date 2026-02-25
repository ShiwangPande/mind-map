/**
 * radialMindMapPDF.ts — True 360° Radial Mind Map PDF Engine
 * ──────────────────────────────────────────────────────────────────
 * Generates a single-page A3 Landscape PDF with a fully radial layout.
 *
 *  Algorithm:
 *   1. Root placed at page center
 *   2. L1 children distributed evenly across 360 degrees
 *   3. Each parent owns an angular sector; children subdivide it
 *   4. Radius increases per level
 *   5. Collision detection pushes overlapping nodes outward
 *   6. Cubic bezier connectors between parent-child
 *   7. HSL color inheritance: L1 gets distinct hue, descendants lighten
 *
 *  Zero React/ReactFlow. Pure pdf-lib + math.
 * ──────────────────────────────────────────────────────────────────
 */

import {
    PDFDocument,
    PDFPage,
    StandardFonts,
    rgb,
    type PDFFont,
} from 'pdf-lib';
import { buildExportTree, type ExportNode } from './buildExportTree';

// ═════════════════════════════════════════════════════════════════════
// Public API
// ═════════════════════════════════════════════════════════════════════

export interface RadialPDFOptions {
    rootId?: string;
    examMode?: boolean;
}

// ═════════════════════════════════════════════════════════════════════
// Page constants — A3 Landscape
// ═════════════════════════════════════════════════════════════════════

const PAGE_W = 1190.55;
const PAGE_H = 841.89;
const MARGIN = 40;
const CX = PAGE_W / 2;          // center X
const CY = PAGE_H / 2;          // center Y
const USABLE_W = PAGE_W - 2 * MARGIN;
const USABLE_H = PAGE_H - 2 * MARGIN;

// ═════════════════════════════════════════════════════════════════════
// Base radii (will be dynamically scaled to fill 90% of page)
// ═════════════════════════════════════════════════════════════════════

const BASE_RADII = [0, 220, 380, 520, 640, 740];

// ═════════════════════════════════════════════════════════════════════
// Node sizing per depth
// ═════════════════════════════════════════════════════════════════════

interface NodeStyle {
    fontSize: number;
    bold: boolean;
    maxW: number;
    padH: number;
    padV: number;
    borderW: number;
}

function nodeStyle(depth: number, examMode: boolean): NodeStyle {
    const shrink = examMode ? 2 : 0;
    switch (depth) {
        case 0: return { fontSize: 22 - shrink, bold: true, maxW: 200, padH: 18, padV: 14, borderW: 2.5 };
        case 1: return { fontSize: 14 - shrink, bold: true, maxW: 150, padH: 10, padV: 7, borderW: 2.0 };
        case 2: return { fontSize: 11 - shrink, bold: false, maxW: 130, padH: 8, padV: 5, borderW: 1.2 };
        default: return { fontSize: 10 - shrink, bold: false, maxW: 115, padH: 6, padV: 4, borderW: 0.8 };
    }
}

// ═════════════════════════════════════════════════════════════════════
// Color system — HSL per branch
// ═════════════════════════════════════════════════════════════════════

// 12 distinct hues for L1 branches
const BRANCH_HUES = [
    30,    // orange
    200,   // blue
    120,   // green
    330,   // pink
    175,   // teal
    55,    // yellow
    260,   // purple
    15,    // red-orange
    145,   // emerald
    290,   // magenta
    85,    // lime
    215,   // steel blue
];

interface RGB3 { r: number; g: number; b: number; }

function hslToRgb(h: number, s: number, l: number): RGB3 {
    h = h % 360;
    s = s / 100;
    l = l / 100;
    const c = (1 - Math.abs(2 * l - 1)) * s;
    const x = c * (1 - Math.abs((h / 60) % 2 - 1));
    const m = l - c / 2;
    let r = 0, g = 0, b = 0;
    if (h < 60) { r = c; g = x; b = 0; }
    else if (h < 120) { r = x; g = c; b = 0; }
    else if (h < 180) { r = 0; g = c; b = x; }
    else if (h < 240) { r = 0; g = x; b = c; }
    else if (h < 300) { r = x; g = 0; b = c; }
    else { r = c; g = 0; b = x; }
    return { r: r + m, g: g + m, b: b + m };
}

function branchColor(branchIndex: number, depth: number): { fill: RGB3; border: RGB3; text: RGB3 } {
    const hue = BRANCH_HUES[branchIndex % BRANCH_HUES.length];

    if (depth === 0) {
        // Root node
        return {
            fill: hslToRgb(220, 25, 18),
            border: hslToRgb(220, 50, 55),
            text: { r: 1, g: 1, b: 1 },
        };
    }

    // Saturation decreases with depth, lightness of fill stays dark for readability
    const sat = depth === 1 ? 65 : depth === 2 ? 50 : 35;
    const fillL = depth === 1 ? 22 : depth === 2 ? 18 : 15;
    const borderL = depth === 1 ? 55 : depth === 2 ? 48 : 42;

    return {
        fill: hslToRgb(hue, sat, fillL),
        border: hslToRgb(hue, sat, borderL),
        text: { r: 0.92, g: 0.94, b: 0.98 },
    };
}

// ═════════════════════════════════════════════════════════════════════
// Text utilities
// ═════════════════════════════════════════════════════════════════════

function sanitize(text: string): string {
    return text
        .replace(/\u2192/g, '>>')
        .replace(/\u2026/g, '...')
        .replace(/\u2013/g, '-')
        .replace(/\u2014/g, '--')
        .replace(/\u2018/g, "'")
        .replace(/\u2019/g, "'")
        .replace(/\u201C/g, '"')
        .replace(/\u201D/g, '"')
        .replace(/[^\x00-\xFF]/g, '');
}

function wrapText(text: string, font: PDFFont, size: number, maxW: number): string[] {
    const words = text.split(' ');
    const lines: string[] = [];
    let cur = '';
    for (const w of words) {
        const test = cur ? `${cur} ${w}` : w;
        if (font.widthOfTextAtSize(test, size) > maxW && cur) {
            lines.push(cur);
            cur = w;
        } else {
            cur = test;
        }
    }
    if (cur) lines.push(cur);
    return lines.length ? lines : [''];
}

// ═════════════════════════════════════════════════════════════════════
// Layout Node — positioned in polar then converted to cartesian
// ═════════════════════════════════════════════════════════════════════

interface LayoutNode {
    id: string;
    label: string;
    year?: number;
    category: string;
    depth: number;
    branchIndex: number;      // which L1 branch (for coloring)

    // Polar
    angle: number;            // radians from center
    radius: number;           // distance from center

    // Cartesian (PDF coords, computed from polar)
    x: number;                // center X
    y: number;                // center Y

    // Dimensions
    w: number;
    h: number;

    // For collision detection
    titleLines: string[];

    children: LayoutNode[];
    parent: LayoutNode | null;

    // Subtree stats
    leafCount: number;        // total leaves in subtree (for angular weighting)
}

interface Fonts { bold: PDFFont; regular: PDFFont; }

// ═════════════════════════════════════════════════════════════════════
// STEP 1: Build LayoutNode tree + count leaves for angular weighting
// ═════════════════════════════════════════════════════════════════════

function buildLayoutNodes(
    node: ExportNode,
    depth: number,
    branchIndex: number,
    fonts: Fonts,
    examMode: boolean,
    maxDepth: number
): LayoutNode {
    const style = nodeStyle(depth, examMode);
    const font = style.bold ? fonts.bold : fonts.regular;
    const label = sanitize(node.label);
    const textMaxW = style.maxW - 2 * style.padH;

    const titleLines = wrapText(label, font, style.fontSize, textMaxW);
    const lineH = Math.ceil(style.fontSize * 1.35);
    let nodeH = 2 * style.padV + titleLines.length * lineH;
    if (node.yearStart) nodeH += lineH * 0.7;

    const nodeW = style.maxW;

    // Recurse children
    const layoutChildren: LayoutNode[] = [];
    if (depth < maxDepth) {
        for (const child of node.children) {
            layoutChildren.push(
                buildLayoutNodes(child, depth + 1, branchIndex, fonts, examMode, maxDepth)
            );
        }
    }

    // Leaf count for angular weighting
    const leafCount = layoutChildren.length === 0
        ? 1
        : layoutChildren.reduce((s, c) => s + c.leafCount, 0);

    return {
        id: node.id,
        label,
        year: node.yearStart,
        category: node.category ?? 'default',
        depth,
        branchIndex,
        angle: 0,
        radius: 0,
        x: 0,
        y: 0,
        w: nodeW,
        h: nodeH,
        titleLines,
        children: layoutChildren,
        parent: null,
        leafCount,
    };
}

// ═════════════════════════════════════════════════════════════════════
// STEP 2: Assign polar coordinates (angle + radius)
// ═════════════════════════════════════════════════════════════════════

/**
 * Recursively assigns angle and radius to each node.
 *
 * @param node      - The node to position
 * @param sectorStart - Start angle (radians) of this node's angular sector
 * @param sectorEnd   - End angle (radians)
 * @param radii       - Radius values per depth level
 */
function assignPolar(
    node: LayoutNode,
    sectorStart: number,
    sectorEnd: number,
    radii: number[]
): void {
    const sectorMid = (sectorStart + sectorEnd) / 2;
    node.angle = sectorMid;
    node.radius = radii[Math.min(node.depth, radii.length - 1)];

    if (node.children.length === 0) return;

    // Distribute children within this sector, weighted by leaf count
    const totalLeaves = node.children.reduce((s, c) => s + c.leafCount, 0);
    let currentAngle = sectorStart;

    for (const child of node.children) {
        child.parent = node;
        const fraction = child.leafCount / totalLeaves;
        const childSectorSize = (sectorEnd - sectorStart) * fraction;
        const childStart = currentAngle;
        const childEnd = currentAngle + childSectorSize;

        assignPolar(child, childStart, childEnd, radii);
        currentAngle = childEnd;
    }
}

// ═════════════════════════════════════════════════════════════════════
// STEP 3: Convert polar → cartesian + auto-scale to fill page
// ═════════════════════════════════════════════════════════════════════

function polarToCartesian(node: LayoutNode, cx: number, cy: number): void {
    if (node.depth === 0) {
        node.x = cx;
        node.y = cy;
    } else {
        node.x = cx + Math.cos(node.angle) * node.radius;
        node.y = cy + Math.sin(node.angle) * node.radius;
    }
    for (const c of node.children) polarToCartesian(c, cx, cy);
}

function flattenAll(node: LayoutNode, out: LayoutNode[]): void {
    out.push(node);
    for (const c of node.children) flattenAll(c, out);
}

/**
 * Scale all radii so the outermost nodes fit within the usable area (90%).
 */
function autoScaleToFitPage(root: LayoutNode): void {
    const all: LayoutNode[] = [];
    flattenAll(root, all);

    // Find bounding box
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    for (const n of all) {
        minX = Math.min(minX, n.x - n.w / 2);
        maxX = Math.max(maxX, n.x + n.w / 2);
        minY = Math.min(minY, n.y - n.h / 2);
        maxY = Math.max(maxY, n.y + n.h / 2);
    }

    const currentW = maxX - minX;
    const currentH = maxY - minY;
    if (currentW <= 0 || currentH <= 0) return;

    const targetW = USABLE_W * 0.92;
    const targetH = USABLE_H * 0.92;

    const scaleX = targetW / currentW;
    const scaleY = targetH / currentH;
    const scale = Math.min(scaleX, scaleY, 1.3); // don't scale UP too much

    // Scale positions relative to center
    for (const n of all) {
        n.x = CX + (n.x - CX) * scale;
        n.y = CY + (n.y - CY) * scale;
    }
}

// ═════════════════════════════════════════════════════════════════════
// STEP 4: Collision detection — push overlapping nodes outward
// ═════════════════════════════════════════════════════════════════════

function resolveCollisions(root: LayoutNode): void {
    const all: LayoutNode[] = [];
    flattenAll(root, all);

    // Simple O(n^2) pairwise check, 3 passes
    for (let pass = 0; pass < 3; pass++) {
        for (let i = 0; i < all.length; i++) {
            for (let j = i + 1; j < all.length; j++) {
                const a = all[i];
                const b = all[j];
                if (a.depth === 0 || b.depth === 0) continue; // don't move root

                const overlapX = (a.w / 2 + b.w / 2 + 4) - Math.abs(a.x - b.x);
                const overlapY = (a.h / 2 + b.h / 2 + 4) - Math.abs(a.y - b.y);

                if (overlapX > 0 && overlapY > 0) {
                    // Push apart along their angular direction from center
                    const pushAmount = Math.min(overlapX, overlapY) / 2 + 2;

                    const angleA = Math.atan2(a.y - CY, a.x - CX);
                    const angleB = Math.atan2(b.y - CY, b.x - CX);

                    a.x += Math.cos(angleA) * pushAmount;
                    a.y += Math.sin(angleA) * pushAmount;
                    b.x += Math.cos(angleB) * pushAmount;
                    b.y += Math.sin(angleB) * pushAmount;
                }
            }
        }
    }
}

// ═════════════════════════════════════════════════════════════════════
// STEP 5: Determine max renderable depth
// ═════════════════════════════════════════════════════════════════════

function countTotalNodes(node: ExportNode): number {
    let count = 1;
    for (const c of node.children) count += countTotalNodes(c);
    return count;
}

function computeMaxDepth(tree: ExportNode): number {
    const total = countTotalNodes(tree);
    if (total > 200) return 3;
    if (total > 100) return 4;
    return 5;
}

// ═════════════════════════════════════════════════════════════════════
// STEP 6: Render — Background, Edges, Nodes
// ═════════════════════════════════════════════════════════════════════

function drawBackground(page: PDFPage): void {
    page.drawRectangle({
        x: 0, y: 0, width: PAGE_W, height: PAGE_H,
        color: rgb(0.055, 0.07, 0.11), opacity: 1,
    });
}

function drawBezierEdge(
    page: PDFPage,
    parent: LayoutNode,
    child: LayoutNode
): void {
    // PDF coords: y is up
    const px = parent.x;
    const py = PAGE_H - parent.y;
    const cx = child.x;
    const cy = PAGE_H - child.y;

    // Control points: push outward from center for nice curves
    const midX = (px + cx) / 2;
    const midY = (py + cy) / 2;

    // Curve control: push perpendicular to the line for organic feel
    const dx = cx - px;
    const dy = cy - py;
    const len = Math.sqrt(dx * dx + dy * dy) || 1;

    // Control point 1: closer to parent, slightly perpendicular
    const cp1x = px + dx * 0.35;
    const cp1y = py + dy * 0.15;
    // Control point 2: closer to child
    const cp2x = px + dx * 0.65;
    const cp2y = py + dy * 0.85;

    const path = `M ${px} ${py} C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${cx} ${cy}`;

    const colors = branchColor(child.branchIndex, child.depth);
    const thickness = child.depth <= 1 ? 2.5 : child.depth <= 2 ? 1.8 : 1.0;

    try {
        page.drawSvgPath(path, {
            borderColor: rgb(colors.border.r, colors.border.g, colors.border.b),
            borderWidth: thickness,
            borderOpacity: 0.75,
            color: rgb(0, 0, 0),
            opacity: 0, // no fill
        });
    } catch {
        // Fallback: straight line
        page.drawLine({
            start: { x: px, y: py },
            end: { x: cx, y: cy },
            thickness,
            color: rgb(colors.border.r, colors.border.g, colors.border.b),
            opacity: 0.75,
        });
    }
}

function drawAllEdges(page: PDFPage, node: LayoutNode): void {
    for (const child of node.children) {
        drawBezierEdge(page, node, child);
        drawAllEdges(page, child);
    }
}

function drawNodeBox(
    page: PDFPage,
    node: LayoutNode,
    fonts: Fonts,
    examMode: boolean
): void {
    const colors = branchColor(node.branchIndex, node.depth);
    const style = nodeStyle(node.depth, examMode);
    const font = style.bold ? fonts.bold : fonts.regular;
    const fs = style.fontSize;

    // PDF coordinates (y-up)
    const leftX = node.x - node.w / 2;
    const pdfY = PAGE_H - node.y;      // center Y in PDF space
    const topY = pdfY + node.h / 2;
    const botY = pdfY - node.h / 2;

    // ── Drop shadow ─────────────────────────────────────────────
    page.drawRectangle({
        x: leftX + 2, y: botY - 2,
        width: node.w, height: node.h,
        color: rgb(0, 0, 0), opacity: 0.12,
        borderWidth: 0,
    });

    // ── Background fill ─────────────────────────────────────────
    page.drawRectangle({
        x: leftX, y: botY,
        width: node.w, height: node.h,
        color: rgb(colors.fill.r, colors.fill.g, colors.fill.b),
        opacity: 0.95,
        borderColor: rgb(colors.border.r, colors.border.g, colors.border.b),
        borderWidth: style.borderW,
        borderOpacity: 0.9,
    });

    // ── Left accent stripe (depth >= 2) ─────────────────────────
    if (node.depth >= 2) {
        const stripeW = 3;
        page.drawRectangle({
            x: leftX, y: botY,
            width: stripeW, height: node.h,
            color: rgb(colors.border.r, colors.border.g, colors.border.b),
            opacity: 0.9, borderWidth: 0,
        });
    }

    // ── Text ────────────────────────────────────────────────────
    const lineH = Math.ceil(fs * 1.35);
    const stripeOffset = node.depth >= 2 ? 4 : 0;
    const textLeft = leftX + style.padH + stripeOffset;

    // Center text block vertically
    let totalTextH = node.titleLines.length * lineH;
    if (node.year) totalTextH += lineH * 0.7;
    let textY = topY - (node.h - totalTextH) / 2 - fs * 0.85;

    for (const line of node.titleLines) {
        if (textY < botY + 2) break;
        // Center text horizontally for root/L1
        let lx = textLeft;
        if (node.depth <= 1) {
            const tw = font.widthOfTextAtSize(line, fs);
            lx = node.x - tw / 2;
        }
        page.drawText(line, {
            x: lx, y: textY,
            size: fs, font,
            color: rgb(colors.text.r, colors.text.g, colors.text.b),
        });
        textY -= lineH;
    }

    // Year
    if (node.year && textY > botY + 2) {
        const yearFs = Math.max(8, fs - 3);
        const yearText = `${node.year}`;
        let yx = textLeft;
        if (node.depth <= 1) {
            const yw = fonts.regular.widthOfTextAtSize(yearText, yearFs);
            yx = node.x - yw / 2;
        }
        page.drawText(yearText, {
            x: yx, y: textY,
            size: yearFs, font: fonts.regular,
            color: rgb(colors.border.r, colors.border.g, colors.border.b),
            opacity: 0.8,
        });
    }
}

function drawAllNodes(page: PDFPage, node: LayoutNode, fonts: Fonts, examMode: boolean): void {
    drawNodeBox(page, node, fonts, examMode);
    for (const child of node.children) {
        drawAllNodes(page, child, fonts, examMode);
    }
}

// ═════════════════════════════════════════════════════════════════════
// Page decorations
// ═════════════════════════════════════════════════════════════════════

function drawFooter(page: PDFPage, font: PDFFont): void {
    const brand = 'ChronoCGL - Visual History Engine';
    const bw = font.widthOfTextAtSize(brand, 7);
    page.drawText(brand, {
        x: (PAGE_W - bw) / 2, y: 10,
        size: 7, font, color: rgb(0.40, 0.44, 0.55),
    });

    const dateStr = new Date().toLocaleDateString('en-IN', {
        day: '2-digit', month: 'short', year: 'numeric',
    });
    page.drawText(dateStr, {
        x: PAGE_W - MARGIN - 60, y: 10,
        size: 7, font, color: rgb(0.40, 0.44, 0.55),
    });
}

// ═════════════════════════════════════════════════════════════════════
// Main Entry Point
// ═════════════════════════════════════════════════════════════════════

export async function generateRadialMindMapPDF(
    options: RadialPDFOptions = {}
): Promise<Uint8Array> {
    const {
        rootId = 'modern-history-root',
        examMode = false,
    } = options;

    const tree = buildExportTree(rootId, {});
    if (!tree) throw new Error(`[ChronoCGL] no tree for rootId="${rootId}"`);

    // ── Create PDF ────────────────────────────────────────────────
    const doc = await PDFDocument.create();
    doc.setTitle('ChronoCGL - Radial Mind Map');
    doc.setCreator('ChronoCGL Radial Engine v6.0');

    const fontBold = await doc.embedFont(StandardFonts.HelveticaBold);
    const fontReg = await doc.embedFont(StandardFonts.Helvetica);
    const fonts: Fonts = { bold: fontBold, regular: fontReg };

    // ── Compute max depth ─────────────────────────────────────────
    const maxDepth = computeMaxDepth(tree);

    // ── Build layout tree ─────────────────────────────────────────
    // Root node
    const root = buildLayoutNodes(tree, 0, 0, fonts, examMode, maxDepth);

    // Assign branch indices to L1 children (for coloring)
    for (let i = 0; i < root.children.length; i++) {
        assignBranchIndex(root.children[i], i);
    }

    // ── Compute radii based on max depth ──────────────────────────
    const radiusScale = examMode ? 0.9 : 1.0;
    const radii: number[] = [0];
    for (let d = 1; d <= maxDepth; d++) {
        const baseR = BASE_RADII[Math.min(d, BASE_RADII.length - 1)];
        radii.push(baseR * radiusScale);
    }

    // ── Assign polar coordinates ──────────────────────────────────
    root.angle = 0;
    root.radius = 0;

    const totalLeaves = root.children.reduce((s, c) => s + c.leafCount, 0);
    let currentAngle = -Math.PI / 2; // start at top

    for (const child of root.children) {
        child.parent = root;
        const fraction = child.leafCount / totalLeaves;
        const sectorSize = 2 * Math.PI * fraction;
        const sectorStart = currentAngle;
        const sectorEnd = currentAngle + sectorSize;

        assignPolar(child, sectorStart, sectorEnd, radii);
        currentAngle = sectorEnd;
    }

    // ── Convert to cartesian ──────────────────────────────────────
    polarToCartesian(root, CX, CY);

    // ── Auto-scale to fill page ───────────────────────────────────
    autoScaleToFitPage(root);

    // ── Collision detection ───────────────────────────────────────
    resolveCollisions(root);

    // ── Render ────────────────────────────────────────────────────
    const page = doc.addPage([PAGE_W, PAGE_H]);
    drawBackground(page);
    drawAllEdges(page, root);
    drawAllNodes(page, root, fonts, examMode);
    drawFooter(page, fontReg);

    return doc.save();
}

// ═════════════════════════════════════════════════════════════════════
// Helper: recursively set branchIndex on all descendants
// ═════════════════════════════════════════════════════════════════════

function assignBranchIndex(node: LayoutNode, index: number): void {
    node.branchIndex = index;
    for (const c of node.children) assignBranchIndex(c, index);
}

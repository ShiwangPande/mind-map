/**
 * pdfMindmapGenerator.ts — Canvas-Preserving Mind Map PDF
 * ──────────────────────────────────────────────────────────────────────
 * Exports the ACTUAL ReactFlow canvas geometry as a one-page poster PDF.
 *
 *  - Preserves live node positions from the ReactFlow canvas
 *  - Scales entire graph to fit ONE A3 Landscape page
 *  - Draws smooth bezier edges between connected nodes
 *  - Depth-based node styling (root=large, L1=medium, L2/L3+=compact)
 *  - Category-based color accents
 *  - Professional poster-style output
 *
 * Zero React imports. Takes raw Node[] and Edge[] arrays.
 * ──────────────────────────────────────────────────────────────────────
 */

import {
    PDFDocument,
    PDFPage,
    StandardFonts,
    rgb,
    type PDFFont,
} from 'pdf-lib';
import { buildExportTree, type ExportNode } from './buildExportTree';

// ═══════════════════════════════════════════════════════════════════════
// Public API
// ═══════════════════════════════════════════════════════════════════════

export interface MindMapPosterOptions {
    landscape?: boolean;
    examMode?: boolean;
    watermark?: boolean;
    title?: string;
}

// ═══════════════════════════════════════════════════════════════════════
// Page Constants (A3 Landscape)
// ═══════════════════════════════════════════════════════════════════════

const PAGE_W = 1190.55;   // A3 landscape width
const PAGE_H = 841.89;    // A3 landscape height
const MARGIN = 40;
const TITLE_AREA_H = 36;  // space for top title

const CONTENT_LEFT = MARGIN;
const CONTENT_RIGHT = PAGE_W - MARGIN;
const CONTENT_TOP = PAGE_H - MARGIN - TITLE_AREA_H;
const CONTENT_BOTTOM = MARGIN + 20;  // footer space
const CONTENT_W = CONTENT_RIGHT - CONTENT_LEFT;
const CONTENT_H = CONTENT_TOP - CONTENT_BOTTOM;

// ═══════════════════════════════════════════════════════════════════════
// Depth-based rendering config
// ═══════════════════════════════════════════════════════════════════════

interface DepthStyle {
    fontSize: number;
    bold: boolean;
    nodeW: number;
    nodeH: number;
    borderW: number;
    opacity: number;
}

function depthStyle(depth: number): DepthStyle {
    switch (depth) {
        case 0: return { fontSize: 16, bold: true, nodeW: 200, nodeH: 52, borderW: 2.0, opacity: 1.0 };
        case 1: return { fontSize: 13, bold: true, nodeW: 170, nodeH: 44, borderW: 1.5, opacity: 1.0 };
        case 2: return { fontSize: 11, bold: false, nodeW: 150, nodeH: 38, borderW: 1.2, opacity: 0.95 };
        default: return { fontSize: 10, bold: false, nodeW: 135, nodeH: 34, borderW: 0.8, opacity: 0.90 };
    }
}

// ═══════════════════════════════════════════════════════════════════════
// Category colors
// ═══════════════════════════════════════════════════════════════════════

type RGB3 = [number, number, number];

function catColor(cat: string): { fill: RGB3; border: RGB3; text: RGB3 } {
    switch (cat) {
        case 'root':
            return { fill: [0.22, 0.24, 0.42], border: [0.45, 0.50, 0.85], text: [1, 1, 1] };
        case 'phase':
            return { fill: [0.38, 0.30, 0.12], border: [0.78, 0.62, 0.18], text: [1, 0.96, 0.82] };
        case 'war':
            return { fill: [0.40, 0.16, 0.10], border: [0.85, 0.38, 0.15], text: [1, 0.92, 0.88] };
        case 'revolt':
            return { fill: [0.40, 0.12, 0.12], border: [0.85, 0.22, 0.22], text: [1, 0.90, 0.90] };
        case 'movement':
            return { fill: [0.10, 0.32, 0.18], border: [0.20, 0.68, 0.38], text: [0.88, 1, 0.92] };
        case 'congress':
            return { fill: [0.12, 0.24, 0.42], border: [0.22, 0.52, 0.88], text: [0.90, 0.95, 1] };
        case 'act':
            return { fill: [0.10, 0.30, 0.36], border: [0.12, 0.65, 0.78], text: [0.88, 0.98, 1] };
        case 'reform':
            return { fill: [0.28, 0.14, 0.38], border: [0.58, 0.32, 0.80], text: [0.95, 0.90, 1] };
        case 'cluster':
            return { fill: [0.18, 0.22, 0.32], border: [0.38, 0.45, 0.65], text: [0.90, 0.93, 1] };
        default:
            return { fill: [0.14, 0.17, 0.26], border: [0.35, 0.40, 0.58], text: [0.90, 0.93, 1] };
    }
}

// ═══════════════════════════════════════════════════════════════════════
// WinAnsi text sanitizer
// ═══════════════════════════════════════════════════════════════════════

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

// ═══════════════════════════════════════════════════════════════════════
// Fonts
// ═══════════════════════════════════════════════════════════════════════

interface Fonts { bold: PDFFont; regular: PDFFont; }

// ═══════════════════════════════════════════════════════════════════════
// Text wrapping
// ═══════════════════════════════════════════════════════════════════════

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

// ═══════════════════════════════════════════════════════════════════════
// BBox + Scaling
// ═══════════════════════════════════════════════════════════════════════

interface BBox { minX: number; maxX: number; minY: number; maxY: number; }

function computeBBox(nodes: any[]): BBox {
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    for (const n of nodes) {
        const x = n.position.x;
        const y = n.position.y;
        const w = (n.width ?? 200);
        const h = (n.height ?? 50);
        minX = Math.min(minX, x);
        maxX = Math.max(maxX, x + w);
        minY = Math.min(minY, y);
        maxY = Math.max(maxY, y + h);
    }
    return { minX, maxX, minY, maxY };
}

interface Transform {
    scale: number;
    offsetX: number;
    offsetY: number;
}

/**
 * Compute a uniform scale factor + offset so the entire graph
 * fits within the content area of the PDF page.
 */
function computeTransform(bbox: BBox): Transform {
    const graphW = bbox.maxX - bbox.minX;
    const graphH = bbox.maxY - bbox.minY;

    if (graphW <= 0 || graphH <= 0) {
        return { scale: 1, offsetX: CONTENT_LEFT, offsetY: CONTENT_TOP };
    }

    const scaleX = CONTENT_W / graphW;
    const scaleY = CONTENT_H / graphH;
    const scale = Math.min(scaleX, scaleY);

    // Center the scaled graph in content area
    const scaledW = graphW * scale;
    const scaledH = graphH * scale;
    const offsetX = CONTENT_LEFT + (CONTENT_W - scaledW) / 2;
    const offsetY = CONTENT_TOP - (CONTENT_H - scaledH) / 2;  // PDF y-up

    return { scale, offsetX, offsetY };
}

/** Transform a canvas point (x,y) to PDF coordinates */
function toPdf(
    canvasX: number, canvasY: number,
    bbox: BBox, tf: Transform
): { x: number; y: number } {
    const x = tf.offsetX + (canvasX - bbox.minX) * tf.scale;
    const y = tf.offsetY - (canvasY - bbox.minY) * tf.scale;  // flip Y
    return { x, y };
}

// ═══════════════════════════════════════════════════════════════════════
// Edge Rendering — Bezier Curves
// ═══════════════════════════════════════════════════════════════════════

function drawEdge(
    page: PDFPage,
    srcNode: any,
    tgtNode: any,
    bbox: BBox,
    tf: Transform,
    srcDepth: number
): void {
    const srcW = (srcNode.width ?? 200) * tf.scale;
    const srcH = (srcNode.height ?? 50) * tf.scale;
    const tgtW = (tgtNode.width ?? 200) * tf.scale;
    const tgtH = (tgtNode.height ?? 50) * tf.scale;

    const srcCenter = toPdf(
        srcNode.position.x + (srcNode.width ?? 200) / 2,
        srcNode.position.y + (srcNode.height ?? 50) / 2,
        bbox, tf
    );
    const tgtCenter = toPdf(
        tgtNode.position.x + (tgtNode.width ?? 200) / 2,
        tgtNode.position.y + (tgtNode.height ?? 50) / 2,
        bbox, tf
    );

    // Source bottom-center, Target top-center
    const srcBottom = toPdf(
        srcNode.position.x + (srcNode.width ?? 200) / 2,
        srcNode.position.y + (srcNode.height ?? 50),
        bbox, tf
    );
    const tgtTop = toPdf(
        tgtNode.position.x + (tgtNode.width ?? 200) / 2,
        tgtNode.position.y,
        bbox, tf
    );

    // Curved bezier: control points push toward the midpoint vertically
    const midY = (srcBottom.y + tgtTop.y) / 2;
    const cp1x = srcBottom.x;
    const cp1y = midY;
    const cp2x = tgtTop.x;
    const cp2y = midY;

    // Draw bezier using SVG path
    const path = `M ${srcBottom.x} ${srcBottom.y} C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${tgtTop.x} ${tgtTop.y}`;

    const thickness = srcDepth <= 0 ? 2.0 : srcDepth <= 1 ? 1.5 : 1.0;
    const opacity = srcDepth <= 0 ? 0.35 : srcDepth <= 1 ? 0.25 : 0.20;

    try {
        page.drawSvgPath(path, {
            borderColor: rgb(0.50, 0.55, 0.68),
            borderWidth: thickness,
            borderOpacity: opacity,
            color: rgb(0, 0, 0),
            opacity: 0,  // no fill
        });
    } catch {
        // Fallback to straight line if SVG path fails
        page.drawLine({
            start: srcBottom,
            end: tgtTop,
            thickness,
            color: rgb(0.50, 0.55, 0.68),
            opacity,
        });
    }
}

// ═══════════════════════════════════════════════════════════════════════
// Node Rendering
// ═══════════════════════════════════════════════════════════════════════

function drawNode(
    page: PDFPage,
    node: any,
    bbox: BBox,
    tf: Transform,
    fonts: Fonts,
    examMode: boolean
): void {
    const data = node.data as {
        label?: string;
        depth?: number;
        meta?: { category?: string; yearStart?: number };
    };

    const depth = data.depth ?? 3;
    const cat = data.meta?.category ?? 'default';
    const label = sanitize(data.label ?? node.id);
    const year = data.meta?.yearStart;
    const style = depthStyle(depth);
    const colors = catColor(cat);
    const font = style.bold ? fonts.bold : fonts.regular;

    // Scale the node dimensions
    const origW = node.width ?? 200;
    const origH = node.height ?? 50;
    const scaledW = origW * tf.scale;
    const scaledH = origH * tf.scale;

    // Use a minimum visible size so text remains readable
    const nodeW = Math.max(scaledW, 50);
    const nodeH = Math.max(scaledH, 22);

    const topLeft = toPdf(node.position.x, node.position.y, bbox, tf);

    // ── Drop shadow ──────────────────────────────────────────────────
    page.drawRectangle({
        x: topLeft.x + 1.5,
        y: topLeft.y - nodeH - 1.5,
        width: nodeW,
        height: nodeH,
        color: rgb(0, 0, 0),
        opacity: 0.06,
        borderWidth: 0,
    });

    // ── Node background ──────────────────────────────────────────────
    page.drawRectangle({
        x: topLeft.x,
        y: topLeft.y - nodeH,
        width: nodeW,
        height: nodeH,
        color: rgb(...colors.fill),
        opacity: style.opacity,
        borderColor: rgb(...colors.border),
        borderWidth: style.borderW * Math.min(tf.scale, 1),
        borderOpacity: 0.85,
    });

    // ── Accent stripe (left, 2.5pt) ──────────────────────────────────
    const stripeW = Math.max(2, 3 * tf.scale);
    page.drawRectangle({
        x: topLeft.x,
        y: topLeft.y - nodeH,
        width: stripeW,
        height: nodeH,
        color: rgb(...colors.border),
        opacity: 0.9,
        borderWidth: 0,
    });

    // ── Text rendering ───────────────────────────────────────────────
    // Scale font size with the transform but clamp to readable range
    const scaledFs = Math.max(6, Math.min(style.fontSize * tf.scale, style.fontSize));
    const textPad = Math.max(4, 6 * tf.scale);
    const maxTextW = nodeW - 2 * textPad - stripeW;

    if (maxTextW < 15 || scaledFs < 5) return;  // too small to render text

    const titleLines = wrapText(node.label, font, scaledFs, maxTextW);
    const lineH = Math.ceil(scaledFs * 1.3);
    const textLeft = topLeft.x + textPad + stripeW;

    // Calculate total text block height to center vertically
    let totalTextH = titleLines.length * lineH;
    if (year && !examMode) totalTextH += lineH * 0.8;

    let textY = topLeft.y - (nodeH - totalTextH) / 2 - scaledFs * 0.9;

    // Only render lines that fit
    const maxLines = Math.max(1, Math.floor((nodeH - 2 * textPad) / lineH));
    const visibleLines = titleLines.slice(0, maxLines);

    for (const line of visibleLines) {
        if (textY < topLeft.y - nodeH + 2) break;
        page.drawText(line, {
            x: textLeft, y: textY,
            size: scaledFs, font,
            color: rgb(...colors.text),
            opacity: style.opacity,
        });
        textY -= lineH;
    }

    // Year label (small, below title)
    if (year && !examMode && textY > topLeft.y - nodeH + 2) {
        const yearFs = Math.max(5, scaledFs * 0.75);
        page.drawText(`${year}`, {
            x: textLeft, y: textY,
            size: yearFs, font: fonts.regular,
            color: rgb(...colors.border), opacity: 0.75,
        });
    }
}

// ═══════════════════════════════════════════════════════════════════════
// Page Decorations
// ═══════════════════════════════════════════════════════════════════════

function drawBackground(page: PDFPage): void {
    // Dark background matching the app's theme
    page.drawRectangle({
        x: 0, y: 0, width: PAGE_W, height: PAGE_H,
        color: rgb(0.055, 0.07, 0.12),
        opacity: 1,
    });
}

function drawTitle(page: PDFPage, fonts: Fonts, title: string): void {
    const fs = 14;
    const tw = fonts.bold.widthOfTextAtSize(title, fs);
    page.drawText(title, {
        x: (PAGE_W - tw) / 2,
        y: PAGE_H - MARGIN - 4,
        size: fs, font: fonts.bold,
        color: rgb(0.85, 0.88, 0.95),
    });

    // Thin separator
    page.drawLine({
        start: { x: (PAGE_W - tw) / 2 - 40, y: PAGE_H - MARGIN - 18 },
        end: { x: (PAGE_W + tw) / 2 + 40, y: PAGE_H - MARGIN - 18 },
        thickness: 0.5,
        color: rgb(0.30, 0.35, 0.50),
        opacity: 0.5,
    });
}

function drawFooter(page: PDFPage, font: PDFFont, scale: number): void {
    const scaleText = `Scale: ${Math.round(scale * 100)}%`;
    page.drawText(scaleText, {
        x: MARGIN, y: 10,
        size: 7, font, color: rgb(0.40, 0.44, 0.55),
    });

    const brand = 'ChronoCGL - Visual History Engine';
    const bw = font.widthOfTextAtSize(brand, 7);
    page.drawText(brand, {
        x: PAGE_W - MARGIN - bw, y: 10,
        size: 7, font, color: rgb(0.40, 0.44, 0.55),
    });

    const dateStr = new Date().toLocaleDateString('en-IN', {
        day: '2-digit', month: 'short', year: 'numeric',
    });
    const dw = font.widthOfTextAtSize(dateStr, 7);
    page.drawText(dateStr, {
        x: (PAGE_W - dw) / 2, y: 10,
        size: 7, font, color: rgb(0.40, 0.44, 0.55),
    });
}

// ═══════════════════════════════════════════════════════════════════════
// Main Entry Point
// ═══════════════════════════════════════════════════════════════════════

/**
 * Generates a one-page poster-style PDF that preserves the actual
 * ReactFlow canvas layout. All nodes and edges are scaled to fit
 * within a single A3 Landscape page.
 *
 * @param nodes - Live ReactFlow nodes (with position, width, height)
 * @param edges - Live ReactFlow edges (source/target IDs)
 * @param options - Export options
 * @returns PDF bytes
 */
export async function generateMindMapPDF(
    nodes: any[],
    edges: any[],
    options: MindMapPosterOptions = {}
): Promise<Uint8Array> {
    const {
        examMode = false,
        title = 'ChronoCGL - Mind Map View',
    } = options;

    if (!nodes || nodes.length === 0) {
        throw new Error('[ChronoCGL] generateMindMapPDF: no nodes provided');
    }

    // ── Create PDF document ──────────────────────────────────────────
    const doc = await PDFDocument.create();
    doc.setTitle('ChronoCGL - Mind Map');
    doc.setAuthor('ChronoCGL');
    doc.setCreator('ChronoCGL Canvas PDF Engine v5.0');

    const fontBold = await doc.embedFont(StandardFonts.HelveticaBold);
    const fontReg = await doc.embedFont(StandardFonts.Helvetica);
    const fonts: Fonts = { bold: fontBold, regular: fontReg };

    // ── Create page ──────────────────────────────────────────────────
    const page = doc.addPage([PAGE_W, PAGE_H]);
    drawBackground(page);
    drawTitle(page, fonts, sanitize(title));

    // ── Compute transform ────────────────────────────────────────────
    const bbox = computeBBox(nodes);
    const tf = computeTransform(bbox);

    // ── Build node lookup for edge rendering ─────────────────────────
    const nodeMap = new Map<string, any>();
    for (const n of nodes) nodeMap.set(n.id, n);

    // ── Draw edges (behind nodes) ────────────────────────────────────
    for (const edge of edges) {
        const src = nodeMap.get(edge.source);
        const tgt = nodeMap.get(edge.target);
        if (!src || !tgt) continue;

        const srcDepth = (src.data as { depth?: number })?.depth ?? 3;
        drawEdge(page, src, tgt, bbox, tf, srcDepth);
    }

    // ── Draw nodes (sorted: deeper nodes first so root renders on top)
    const sortedNodes = [...nodes].sort((a, b) => {
        const da = (a.data as { depth?: number })?.depth ?? 3;
        const db = (b.data as { depth?: number })?.depth ?? 3;
        return db - da; // deeper nodes drawn first
    });

    for (const node of sortedNodes) {
        drawNode(page, node, bbox, tf, fonts, examMode);
    }

    // ── Footer ───────────────────────────────────────────────────────
    drawFooter(page, fontReg, tf.scale);

    return doc.save();
}

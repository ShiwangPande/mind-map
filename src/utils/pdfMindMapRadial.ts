/**
 * pdfMindMapRadial.ts — True Visual Mind Map PDF Engine (v4)
 * ──────────────────────────────────────────────────────────────────────
 * Generates a professional, visually connected mind map PDF.
 *
 *  - Root at top-center, children fan out horizontally below
 *  - Edges (lines) connect every parent to its children
 *  - White rounded-rectangle nodes with drop shadows
 *  - Per-phase pagination: each L1 branch gets its own page
 *  - A3 Landscape, 10-16pt fonts, NO global scaling
 *
 * Zero React/ReactFlow imports. Pure layout + pdf-lib rendering.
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

export interface RadialMindMapOptions {
    rootId?: string;
    examMode?: boolean;
    watermark?: boolean;
}

// ═══════════════════════════════════════════════════════════════════════
// Page Constants (A3 Landscape)
// ═══════════════════════════════════════════════════════════════════════

const PAGE_W = 1190.55;   // A3 landscape width  (420mm)
const PAGE_H = 841.89;    // A3 landscape height  (297mm)
const MARGIN = 40;

const CONTENT_LEFT = MARGIN;
const CONTENT_RIGHT = PAGE_W - MARGIN;
const CONTENT_W = CONTENT_RIGHT - CONTENT_LEFT;
const CONTENT_TOP = PAGE_H - MARGIN - 50; // leave room for page title
const CONTENT_BOTTOM = MARGIN + 24;          // footer space
const CONTENT_H = CONTENT_TOP - CONTENT_BOTTOM;

// ═══════════════════════════════════════════════════════════════════════
// Layout Constants
// ═══════════════════════════════════════════════════════════════════════

const LEVEL_SPACING_Y = 130;    // vertical gap between depth levels
const MIN_SIBLING_GAP_X = 12;     // minimum horizontal gap between siblings
const NODE_H_PAD = 10;     // horizontal text padding inside node
const NODE_V_PAD = 8;      // vertical text padding inside node
const NODE_RADIUS = 6;      // corner radius

// Font sizes per depth (clamped to 10-16pt range)
const FONT_SIZES: Record<number, number> = {
    0: 14,   // root / phase header
    1: 12,   // major section
    2: 11,   // topic
    3: 10,   // event
    4: 10,   // leaf
};
const MIN_FONT = 10;

// Node width limits per depth
const NODE_MAX_W: Record<number, number> = {
    0: 260,
    1: 200,
    2: 170,
    3: 155,
    4: 145,
};

// ═══════════════════════════════════════════════════════════════════════
// Category colors (border accent on white cards)
// ═══════════════════════════════════════════════════════════════════════

function catAccent(cat: string): [number, number, number] {
    switch (cat) {
        case 'root': return [0.30, 0.30, 0.70];
        case 'phase': return [0.65, 0.50, 0.10];
        case 'war': return [0.75, 0.30, 0.10];
        case 'revolt': return [0.78, 0.15, 0.15];
        case 'movement': return [0.10, 0.55, 0.30];
        case 'congress': return [0.15, 0.40, 0.75];
        case 'act': return [0.05, 0.55, 0.65];
        case 'reform': return [0.50, 0.25, 0.70];
        case 'cluster': return [0.35, 0.40, 0.60];
        default: return [0.40, 0.45, 0.55];
    }
}

// ═══════════════════════════════════════════════════════════════════════
// Fonts container
// ═══════════════════════════════════════════════════════════════════════

interface Fonts {
    bold: PDFFont;
    regular: PDFFont;
}

// ═══════════════════════════════════════════════════════════════════════
// Layout Node (computed positions for PDF)
// ═══════════════════════════════════════════════════════════════════════

interface LayoutNode {
    id: string;
    label: string;
    year?: number;
    description?: string;
    category: string;
    depth: number;         // tree depth (0 = branch root)

    // Computed by layout engine
    x: number;             // center X in content-space
    y: number;             // top Y in content-space (y increases downward)
    w: number;             // node width
    h: number;             // node height

    subtreeW: number;      // total width needed by this subtree
    children: LayoutNode[];
}

// ═══════════════════════════════════════════════════════════════════════
// Text Utilities
// ═══════════════════════════════════════════════════════════════════════

function wrapText(text: string, font: PDFFont, size: number, maxW: number): string[] {
    if (!text) return [''];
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

/** Sanitize text for WinAnsi encoding (pdf-lib standard fonts) */
function sanitize(text: string): string {
    return text
        .replace(/\u2192/g, '>>')   // →
        .replace(/\u2026/g, '...')   // …
        .replace(/\u2013/g, '-')     // –
        .replace(/\u2014/g, '--')    // —
        .replace(/\u2018/g, "'")     // '
        .replace(/\u2019/g, "'")     // '
        .replace(/\u201C/g, '"')     // "
        .replace(/\u201D/g, '"')     // "
        .replace(/[^\x00-\xFF]/g, ''); // strip anything else outside Latin-1
}

// ═══════════════════════════════════════════════════════════════════════
// STEP 1: Build LayoutNode tree from ExportNode
// ═══════════════════════════════════════════════════════════════════════

function buildLayoutTree(
    node: ExportNode,
    depth: number,
    fonts: Fonts,
    examMode: boolean,
    maxDepth: number
): LayoutNode {
    const fs = FONT_SIZES[Math.min(depth, 4)] ?? MIN_FONT;
    const font = depth <= 1 ? fonts.bold : fonts.regular;
    const maxNodeW = NODE_MAX_W[Math.min(depth, 4)] ?? 145;
    const textMaxW = maxNodeW - 2 * NODE_H_PAD;

    const label = sanitize(node.label);
    const titleLines = wrapText(label, font, fs, textMaxW);
    const lineH = Math.ceil(fs * 1.35);
    let nodeH = 2 * NODE_V_PAD + titleLines.length * lineH;

    // Year line
    if (node.yearStart) {
        nodeH += lineH * 0.85;
    }

    // Description (only if not examMode and depth <= 2)
    let descLines: string[] = [];
    if (!examMode && node.description && depth <= 2) {
        const desc = sanitize(node.description);
        descLines = wrapText(desc, fonts.regular, Math.max(MIN_FONT, fs - 2), textMaxW);
        if (descLines.length > 3) descLines = [...descLines.slice(0, 3), '...'];
        nodeH += descLines.length * Math.ceil((fs - 2) * 1.3) + 4;
    }

    const nodeW = maxNodeW;

    // Recurse children (cap depth to keep layout manageable)
    const layoutChildren: LayoutNode[] = [];
    if (depth < maxDepth) {
        for (const child of node.children) {
            layoutChildren.push(buildLayoutTree(child, depth + 1, fonts, examMode, maxDepth));
        }
    }

    // Compute subtreeW: sum of children subtreeW + gaps, or own nodeW if leaf
    let subtreeW = nodeW;
    if (layoutChildren.length > 0) {
        const childrenTotalW = layoutChildren.reduce((s, c) => s + c.subtreeW, 0)
            + (layoutChildren.length - 1) * MIN_SIBLING_GAP_X;
        subtreeW = Math.max(nodeW, childrenTotalW);
    }

    return {
        id: node.id,
        label,
        year: node.yearStart,
        description: !examMode && descLines.length > 0 ? descLines.join('\n') : undefined,
        category: node.category ?? 'default',
        depth,
        x: 0,    // assigned in step 2
        y: 0,    // assigned in step 2
        w: nodeW,
        h: nodeH,
        subtreeW,
        children: layoutChildren,
    };
}

// ═══════════════════════════════════════════════════════════════════════
// STEP 2: Assign X,Y positions (top-down tree layout)
// ═══════════════════════════════════════════════════════════════════════

/**
 * Assigns center-X and top-Y.
 * `centerX` = the center of the horizontal space allocated to this node.
 * `topY`    = the Y where this depth level starts (content-space, y-down).
 */
function assignPositions(node: LayoutNode, centerX: number, topY: number): void {
    node.x = centerX;
    node.y = topY;

    if (node.children.length === 0) return;

    const childY = topY + node.h + LEVEL_SPACING_Y;

    // Total width of all children subtrees + gaps
    const totalChildW = node.children.reduce((s, c) => s + c.subtreeW, 0)
        + (node.children.length - 1) * MIN_SIBLING_GAP_X;

    // Start children from left edge, centered under the parent
    let childLeft = centerX - totalChildW / 2;

    for (const child of node.children) {
        const childCenterX = childLeft + child.subtreeW / 2;
        assignPositions(child, childCenterX, childY);
        childLeft += child.subtreeW + MIN_SIBLING_GAP_X;
    }
}

// ═══════════════════════════════════════════════════════════════════════
// STEP 3: Scale to fit content width (only if needed, never below 80%)
// ═══════════════════════════════════════════════════════════════════════

interface TreeBounds {
    minX: number; maxX: number;
    minY: number; maxY: number;
}

function computeBounds(node: LayoutNode): TreeBounds {
    let minX = node.x - node.w / 2;
    let maxX = node.x + node.w / 2;
    let minY = node.y;
    let maxY = node.y + node.h;
    for (const c of node.children) {
        const cb = computeBounds(c);
        minX = Math.min(minX, cb.minX);
        maxX = Math.max(maxX, cb.maxX);
        minY = Math.min(minY, cb.minY);
        maxY = Math.max(maxY, cb.maxY);
    }
    return { minX, maxX, minY, maxY };
}

function flattenNodes(node: LayoutNode, out: LayoutNode[]): void {
    out.push(node);
    for (const c of node.children) flattenNodes(c, out);
}

/**
 * If the tree is wider than CONTENT_W, scale all X positions toward
 * the center so the tree fits. Never scale below 80%.
 * Also shift the tree so it's centered horizontally.
 */
function fitToContentWidth(root: LayoutNode): number {
    const bounds = computeBounds(root);
    const treeW = bounds.maxX - bounds.minX;
    const treeCenterX = (bounds.minX + bounds.maxX) / 2;

    let scale = 1.0;
    if (treeW > CONTENT_W) {
        scale = Math.max(0.80, CONTENT_W / treeW);
    }

    // Desired center of content area
    const contentCenterX = CONTENT_LEFT + CONTENT_W / 2;

    const all: LayoutNode[] = [];
    flattenNodes(root, all);

    for (const n of all) {
        // Scale X relative to tree center, then shift to content center
        n.x = contentCenterX + (n.x - treeCenterX) * scale;
        // Scale widths too
        n.w = n.w * scale;
    }

    return scale;
}

// ═══════════════════════════════════════════════════════════════════════
// STEP 4: Render to PDF
// ═══════════════════════════════════════════════════════════════════════

/** Convert layout Y (y-down, 0=top of content) to PDF Y (y-up, 0=bottom) */
function toPdfY(layoutY: number): number {
    return CONTENT_TOP - layoutY;
}

// ── Draw one node ───────────────────────────────────────────────────────

function drawNode(
    page: PDFPage,
    node: LayoutNode,
    fonts: Fonts,
    examMode: boolean
): void {
    const leftX = node.x - node.w / 2;
    const pdfYTop = toPdfY(node.y);
    const pdfYBot = pdfYTop - node.h;

    // Skip if off page
    if (pdfYBot > CONTENT_TOP + 5 || pdfYTop < CONTENT_BOTTOM - 5) return;
    if (leftX + node.w < CONTENT_LEFT - 5 || leftX > CONTENT_RIGHT + 5) return;

    const accent = catAccent(node.category);

    // ── Drop shadow (offset 2pt down, 2pt right) ─────────────────────
    page.drawRectangle({
        x: leftX + 2, y: pdfYBot - 2,
        width: node.w, height: node.h,
        color: rgb(0.0, 0.0, 0.0),
        opacity: 0.08,
        borderWidth: 0,
    });

    // ── White card background ─────────────────────────────────────────
    page.drawRectangle({
        x: leftX, y: pdfYBot,
        width: node.w, height: node.h,
        color: rgb(1, 1, 1),
        opacity: 1,
        borderColor: rgb(...accent),
        borderWidth: node.depth <= 1 ? 1.5 : 1.0,
        borderOpacity: 0.85,
    });

    // ── Accent stripe (left edge, 3pt wide) ───────────────────────────
    const stripeW = 3.5;
    page.drawRectangle({
        x: leftX, y: pdfYBot,
        width: stripeW, height: node.h,
        color: rgb(...accent),
        opacity: 0.9,
        borderWidth: 0,
    });

    // ── Text rendering ────────────────────────────────────────────────
    const fs = FONT_SIZES[Math.min(node.depth, 4)] ?? MIN_FONT;
    const font = node.depth <= 1 ? fonts.bold : fonts.regular;
    const lineH = Math.ceil(fs * 1.35);
    const textMaxW = node.w - 2 * NODE_H_PAD - stripeW;
    const textLeft = leftX + NODE_H_PAD + stripeW;

    let textY = pdfYTop - NODE_V_PAD - fs;

    // Title
    const titleLines = wrapText(node.label, font, fs, textMaxW);
    for (const line of titleLines) {
        if (textY < pdfYBot + 2) break;
        page.drawText(line, {
            x: textLeft, y: textY,
            size: fs, font,
            color: rgb(0.12, 0.12, 0.18),
        });
        textY -= lineH;
    }

    // Year (smaller, gray, italic-ish via regular font)
    if (node.year) {
        const yearFs = Math.max(MIN_FONT - 1, fs - 2);
        const yearText = `${node.year}`;
        if (textY > pdfYBot + 2) {
            page.drawText(yearText, {
                x: textLeft, y: textY,
                size: yearFs, font: fonts.regular,
                color: rgb(...accent), opacity: 0.8,
            });
            textY -= Math.ceil(yearFs * 1.2);
        }
    }

    // Description (short, only non-exam, depth <= 2)
    if (!examMode && node.description) {
        const descFs = Math.max(MIN_FONT - 1, fs - 2);
        const descLineH = Math.ceil(descFs * 1.3);
        const descLines = node.description.split('\n');
        textY -= 2; // tiny gap
        for (const dline of descLines) {
            if (textY < pdfYBot + 2) break;
            page.drawText(dline, {
                x: textLeft, y: textY,
                size: descFs, font: fonts.regular,
                color: rgb(0.35, 0.35, 0.40),
            });
            textY -= descLineH;
        }
    }
}

// ── Draw edges ──────────────────────────────────────────────────────────

function drawEdges(page: PDFPage, node: LayoutNode): void {
    for (const child of node.children) {
        // Parent bottom-center to child top-center
        const srcX = node.x;
        const srcY = toPdfY(node.y + node.h);     // bottom of parent
        const tgtX = child.x;
        const tgtY = toPdfY(child.y);              // top of child

        // Skip if both endpoints are off page
        if (srcY < CONTENT_BOTTOM - 10 && tgtY < CONTENT_BOTTOM - 10) continue;
        if (srcY > CONTENT_TOP + 10 && tgtY > CONTENT_TOP + 10) continue;

        // Simple straight line (clean, minimal)
        const midY = (srcY + tgtY) / 2;

        // Elbow: vertical down, horizontal across, vertical down
        // This keeps edges tidy and avoids crossing over nodes
        page.drawLine({
            start: { x: srcX, y: srcY },
            end: { x: srcX, y: midY },
            thickness: 1.2, color: rgb(0.72, 0.74, 0.78), opacity: 0.6,
        });
        page.drawLine({
            start: { x: srcX, y: midY },
            end: { x: tgtX, y: midY },
            thickness: 1.2, color: rgb(0.72, 0.74, 0.78), opacity: 0.6,
        });
        page.drawLine({
            start: { x: tgtX, y: midY },
            end: { x: tgtX, y: tgtY },
            thickness: 1.2, color: rgb(0.72, 0.74, 0.78), opacity: 0.6,
        });

        // Small dot at connection point on child
        page.drawCircle({
            x: tgtX, y: tgtY,
            size: 2.2,
            color: rgb(0.72, 0.74, 0.78), opacity: 0.7,
            borderWidth: 0,
        });

        // Recurse: draw edges for child's children
        drawEdges(page, child);
    }
}

// ── Page decorations ────────────────────────────────────────────────────

function drawPageBg(page: PDFPage): void {
    // Soft warm-white background (not stark white, feels premium)
    page.drawRectangle({
        x: 0, y: 0, width: PAGE_W, height: PAGE_H,
        color: rgb(0.965, 0.965, 0.975), opacity: 1,
    });
}

function drawPageTitle(
    page: PDFPage,
    fonts: Fonts,
    title: string,
    subtitle: string
): void {
    // Title centered
    const tfs = 16;
    const tw = fonts.bold.widthOfTextAtSize(title, tfs);
    page.drawText(title, {
        x: (PAGE_W - tw) / 2,
        y: PAGE_H - MARGIN - 10,
        size: tfs, font: fonts.bold,
        color: rgb(0.15, 0.15, 0.25),
    });

    // Subtitle (right-aligned)
    const sfs = 9;
    const sw = fonts.regular.widthOfTextAtSize(subtitle, sfs);
    page.drawText(subtitle, {
        x: PAGE_W - MARGIN - sw,
        y: PAGE_H - MARGIN - 10,
        size: sfs, font: fonts.regular,
        color: rgb(0.50, 0.52, 0.60),
    });

    // Thin separator line
    page.drawLine({
        start: { x: MARGIN, y: CONTENT_TOP + 6 },
        end: { x: PAGE_W - MARGIN, y: CONTENT_TOP + 6 },
        thickness: 0.6,
        color: rgb(0.80, 0.82, 0.86),
    });
}

function drawPageFooter(page: PDFPage, font: PDFFont, pageNum: number, total: number): void {
    const label = `Page ${pageNum} of ${total}`;
    const lw = font.widthOfTextAtSize(label, 8);
    page.drawText(label, {
        x: (PAGE_W - lw) / 2, y: 14,
        size: 8, font, color: rgb(0.55, 0.57, 0.62),
    });

    // ChronoCGL branding bottom-left
    page.drawText('ChronoCGL', {
        x: MARGIN, y: 14,
        size: 7, font, color: rgb(0.70, 0.72, 0.78),
    });
}

// ═══════════════════════════════════════════════════════════════════════
// STEP 5: Determine max renderable depth for a branch
// ═══════════════════════════════════════════════════════════════════════

/**
 * Given content height, calculate how many depth levels fit.
 * Each level takes LEVEL_SPACING_Y + average node height (~60pt).
 * Ensures we don't render nodes that fall off the page.
 */
function maxFittingDepth(branchRootH: number): number {
    const avgNodeH = 55;
    const perLevel = LEVEL_SPACING_Y + avgNodeH;
    const available = CONTENT_H - branchRootH;  // space below root
    const levels = Math.floor(available / perLevel);
    return Math.max(2, Math.min(levels + 1, 5)); // at least 2, cap at 5
}

// ═══════════════════════════════════════════════════════════════════════
// Index Page
// ═══════════════════════════════════════════════════════════════════════

function renderIndexPage(
    doc: PDFDocument,
    fonts: Fonts,
    branches: Array<{ title: string; pageNum: number; nodeCount: number }>,
    exportDate: string
): void {
    const page = doc.addPage([PAGE_W, PAGE_H]);
    drawPageBg(page);

    // Big centered title
    const title = 'ChronoCGL - Mind Map';
    const tw = fonts.bold.widthOfTextAtSize(title, 26);
    page.drawText(title, {
        x: (PAGE_W - tw) / 2,
        y: PAGE_H - MARGIN - 28,
        size: 26, font: fonts.bold,
        color: rgb(0.15, 0.15, 0.25),
    });

    // Subtitle
    const sub = `Visual History Mind Map  |  ${exportDate}`;
    const sw = fonts.regular.widthOfTextAtSize(sub, 11);
    page.drawText(sub, {
        x: (PAGE_W - sw) / 2,
        y: PAGE_H - MARGIN - 52,
        size: 11, font: fonts.regular,
        color: rgb(0.45, 0.47, 0.55),
    });

    // Separator
    page.drawLine({
        start: { x: PAGE_W / 2 - 200, y: PAGE_H - MARGIN - 66 },
        end: { x: PAGE_W / 2 + 200, y: PAGE_H - MARGIN - 66 },
        thickness: 1, color: rgb(0.80, 0.82, 0.88),
    });

    // Branch cards
    const cardW = 320;
    const cardH = 55;
    const cardGap = 16;
    const cols = 3;
    const gridW = cols * cardW + (cols - 1) * cardGap;
    const gridLeft = (PAGE_W - gridW) / 2;
    let startY = PAGE_H - MARGIN - 100;

    for (let i = 0; i < branches.length; i++) {
        const col = i % cols;
        const row = Math.floor(i / cols);
        const cx = gridLeft + col * (cardW + cardGap);
        const cy = startY - row * (cardH + cardGap);
        const b = branches[i];

        // Card shadow
        page.drawRectangle({
            x: cx + 2, y: cy - cardH - 2,
            width: cardW, height: cardH,
            color: rgb(0, 0, 0), opacity: 0.06, borderWidth: 0,
        });

        // Card bg
        page.drawRectangle({
            x: cx, y: cy - cardH,
            width: cardW, height: cardH,
            color: rgb(1, 1, 1), opacity: 1,
            borderColor: rgb(0.82, 0.84, 0.88),
            borderWidth: 0.8,
        });

        // Phase title
        page.drawText(sanitize(b.title), {
            x: cx + 14, y: cy - 20,
            size: 12, font: fonts.bold,
            color: rgb(0.15, 0.15, 0.25),
        });

        // Meta
        const meta = `${b.nodeCount} nodes  |  Page ${b.pageNum}`;
        page.drawText(meta, {
            x: cx + 14, y: cy - 38,
            size: 9, font: fonts.regular,
            color: rgb(0.50, 0.52, 0.60),
        });
    }
}

// ═══════════════════════════════════════════════════════════════════════
// Render one branch as a full mind map page
// ═══════════════════════════════════════════════════════════════════════

function renderBranchPage(
    doc: PDFDocument,
    fonts: Fonts,
    branch: ExportNode,
    pageNum: number,
    totalPages: number,
    examMode: boolean,
    exportDate: string
): void {
    // Determine max depth based on available vertical space
    const maxDepth = maxFittingDepth(60);

    // Build layout tree
    const root = buildLayoutTree(branch, 0, fonts, examMode, maxDepth);

    // Assign positions: root at center of content, y=0 (top of content area)
    const contentCenterX = CONTENT_LEFT + CONTENT_W / 2;
    assignPositions(root, contentCenterX, 0);

    // Scale to fit width if needed
    fitToContentWidth(root);

    // Create page
    const page = doc.addPage([PAGE_W, PAGE_H]);
    drawPageBg(page);

    drawPageTitle(page, fonts,
        sanitize(branch.label),
        `ChronoCGL  |  ${exportDate}`
    );

    // Draw edges first (behind nodes)
    drawEdges(page, root);

    // Draw all nodes
    const allNodes: LayoutNode[] = [];
    flattenNodes(root, allNodes);
    for (const n of allNodes) {
        drawNode(page, n, fonts, examMode);
    }

    drawPageFooter(page, fonts.regular, pageNum, totalPages);
}

// ═══════════════════════════════════════════════════════════════════════
// Main Entry Point
// ═══════════════════════════════════════════════════════════════════════

/**
 * Generates a professional visual mind map PDF.
 *
 *  - Page 1: Index/overview listing all phases
 *  - Pages 2+: Each L1 branch as a full radial mind map page
 *  - A3 Landscape, white cards, drop shadows, elbow edges
 *  - No global scaling, per-branch layout, 10-16pt fonts
 *
 * @returns Uint8Array PDF bytes
 */
export async function generateMindMapPDF(
    options: RadialMindMapOptions
): Promise<Uint8Array> {
    const {
        rootId = 'modern-history-root',
        examMode = false,
        watermark = false,
    } = options;

    const tree = buildExportTree(rootId, {});
    if (!tree) {
        throw new Error(`[ChronoCGL] generateMindMapPDF: no tree for rootId="${rootId}"`);
    }

    const doc = await PDFDocument.create();
    doc.setTitle('ChronoCGL - Mind Map');
    doc.setAuthor('ChronoCGL');
    doc.setCreator('ChronoCGL Visual Mind Map Engine v4.0');

    const fontBold = await doc.embedFont(StandardFonts.HelveticaBold);
    const fontReg = await doc.embedFont(StandardFonts.Helvetica);
    const fonts: Fonts = { bold: fontBold, regular: fontReg };

    const exportDate = new Date().toLocaleDateString('en-IN', {
        day: '2-digit', month: 'long', year: 'numeric',
    });

    const branches = tree.children;
    const totalPages = branches.length + 1; // +1 for index

    // ── Index page ────────────────────────────────────────────────────
    const branchMeta = branches.map((b, i) => {
        let count = 0;
        const stack = [b];
        while (stack.length) { const n = stack.pop()!; count++; stack.push(...n.children); }
        return { title: b.label, pageNum: i + 2, nodeCount: count };
    });

    renderIndexPage(doc, fonts, branchMeta, exportDate);

    // ── Branch pages ──────────────────────────────────────────────────
    for (let i = 0; i < branches.length; i++) {
        renderBranchPage(
            doc, fonts, branches[i],
            i + 2, totalPages,
            examMode, exportDate
        );
    }

    // ── Patch footers with final total ────────────────────────────────
    const pages = doc.getPages();
    for (let i = 0; i < pages.length; i++) {
        // Cover placeholder footer and redraw
        pages[i].drawRectangle({
            x: (PAGE_W / 2) - 55, y: 8, width: 110, height: 14,
            color: rgb(0.965, 0.965, 0.975), opacity: 1,
        });
        drawPageFooter(pages[i], fontReg, i + 1, pages.length);
    }

    return doc.save();
}

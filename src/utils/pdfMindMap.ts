/**
 * pdfMindMap.ts  (v3 — PDF-Optimized Layout Engine)
 *
 * Computes its own horizontal tree layout from the ExportNode data.
 * Does NOT rely on ReactFlow positions.
 *
 * Layout:  Root → col 0,  L1 → col 1,  L2 → col 2,  L3 → col 3 (terminal)
 * Depth 4+ children rendered as bullet text inside col-3 boxes.
 * A3 Landscape, fixed 11pt min font, multi-page vertical pagination.
 */

import { PDFDocument, PDFPage, StandardFonts, rgb, degrees, type PDFFont } from 'pdf-lib';
import { buildExportTree, type ExportNode } from './buildExportTree';

// ─── Public API ─────────────────────────────────────────────────────────────

export interface MindMapPDFOptions {
    rootId?: string;
    examMode?: boolean;
    watermark?: boolean;
    // Legacy fields kept for backward compat with controller — ignored in v3
    nodes?: any[];
    edges?: any[];
    mode?: string;
    mindmapMode?: string;
    selectedNodeId?: string;
}

// ─── Page Setup (A3 Landscape) ──────────────────────────────────────────────

const PAGE_W = 1190.55;
const PAGE_H = 841.89;
const MARGIN = 36;
const HEADER_H = 46;
const FOOTER_H = 22;

const CONTENT_TOP = PAGE_H - MARGIN - HEADER_H;   // ~759
const CONTENT_BOTTOM = MARGIN + FOOTER_H;             // ~58
const CONTENT_H = CONTENT_TOP - CONTENT_BOTTOM;  // ~701

// ─── Column Layout ───────────────────────────────────────────────────────────
//  displayDepth:  0=branch-root   1=major section   2=subtopic   3=terminal box

const COL_X = [MARGIN, MARGIN + 220, MARGIN + 430, MARGIN + 625];
const NODE_W = [190, 185, 155, 138];
const NODE_H_MIN = [60, 52, 46, 40];
const NODE_V_PAD = [14, 12, 10, 9];   // total vertical padding (top+bottom)
const SIBLING_GAP = [24, 18, 12, 9];  // gap between siblings at each depth
const TITLE_FS = [14, 12, 11, 10];  // title font size per depth

const MAX_BOX_DEPTH = 3;   // displayDepth >= MAX_BOX_DEPTH → bullets only
const BULLET_FS = 9;
const BULLET_LINE_H = 13;
const BULLET_TOP_GAP = 6;
const MAX_BULLETS = 7;   // cap per terminal box

// ─── Types ───────────────────────────────────────────────────────────────────

interface Fonts { bold: PDFFont; regular: PDFFont; }

interface LayoutNode {
    exportNode: ExportNode;
    displayDepth: number;
    x: number;          // left edge
    y: number;          // top edge in layout space (y↓)
    w: number;
    h: number;          // visual box height
    subtreeH: number;   // total vertical span including all descendants + gaps
    titleLines: string[];
    bullets: string[];  // pre-wrapped bullet lines for terminal nodes
    children: LayoutNode[];
}

// ─── Text Wrapping ───────────────────────────────────────────────────────────

function wrapText(text: string, font: PDFFont, size: number, maxW: number): string[] {
    const words = text.split(' ');
    const lines: string[] = [];
    let cur = '';
    for (const w of words) {
        const test = cur ? `${cur} ${w}` : w;
        if (font.widthOfTextAtSize(test, size) > maxW && cur) { lines.push(cur); cur = w; }
        else cur = test;
    }
    if (cur) lines.push(cur);
    return lines.length ? lines : [text.slice(0, 30)];
}

// ─── Bullet Collection ───────────────────────────────────────────────────────

/** Recursively collect short label strings from depth-4+ subtree for bullet list. */
function collectBullets(nodes: ExportNode[]): string[] {
    const items: string[] = [];
    const queue = [...nodes];
    while (queue.length > 0 && items.length < 40) {
        const n = queue.shift()!;
        const year = n.yearStart ? `[${n.yearStart}] ` : '';
        items.push(`${year}${n.label}`);
        queue.push(...n.children);
    }
    return items;
}

// ─── Layout Computation ──────────────────────────────────────────────────────

/**
 * Recursively computes the horizontal tree layout.
 * Returns a LayoutNode with subtreeH = total vertical space needed.
 *
 * Algorithm (Reingold-Tilford simplified):
 *   1. Leaves assigned height based on content (title + bullets).
 *   2. Internal nodes centered vertically over their children group.
 *   3. Children packed top-to-bottom with SIBLING_GAP.
 */
function computeLayout(
    node: ExportNode,
    displayDepth: number,
    fonts: Fonts,
    yStart: number
): LayoutNode {
    const d = Math.min(displayDepth, MAX_BOX_DEPTH);
    const isTerminal = displayDepth >= MAX_BOX_DEPTH || node.children.length === 0;
    const font = d <= 1 ? fonts.bold : fonts.regular;
    const fs = TITLE_FS[d];
    const hPad = 10;
    const maxTitleW = NODE_W[d] - 2 * hPad;

    const titleLines = wrapText(node.label, font, fs, maxTitleW);
    const titleBlockH = titleLines.length * Math.ceil(fs * 1.4);

    // Bullet text for terminal nodes that have children
    let bullets: string[] = [];
    if (isTerminal && node.children.length > 0) {
        const raw = collectBullets(node.children);
        const shown = raw.slice(0, MAX_BULLETS);
        const bMaxW = NODE_W[d] - 2 * hPad - 8;
        for (const b of shown) bullets.push(...wrapText(b, fonts.regular, BULLET_FS, bMaxW));
        if (raw.length > shown.length) bullets.push(`+${raw.length - shown.length} more events...`);
    }

    const bulletBlockH = bullets.length > 0 ? BULLET_TOP_GAP + bullets.length * BULLET_LINE_H : 0;
    const nodeH = Math.max(NODE_H_MIN[d], NODE_V_PAD[d] + titleBlockH + bulletBlockH);

    const x = COL_X[d];
    const w = NODE_W[d];

    if (isTerminal) {
        return {
            exportNode: node, displayDepth: d, x, y: yStart,
            w, h: nodeH, subtreeH: nodeH, titleLines, bullets, children: [],
        };
    }

    // Recurse: lay out children sequentially
    const gap = SIBLING_GAP[Math.min(displayDepth, 3)];
    const layoutChildren: LayoutNode[] = [];
    let childY = yStart;
    for (const child of node.children) {
        const lc = computeLayout(child, displayDepth + 1, fonts, childY);
        layoutChildren.push(lc);
        childY += lc.subtreeH + gap;
    }

    const totalChildrenSpan = childY - yStart - gap;  // remove last gap
    const subtreeH = Math.max(nodeH, totalChildrenSpan);

    // Center this node's box over its children group
    const nodeY = yStart + (subtreeH - nodeH) / 2;

    return {
        exportNode: node, displayDepth: d, x, y: nodeY,
        w, h: nodeH, subtreeH, titleLines, bullets, children: layoutChildren,
    };
}

// ─── Flatten ─────────────────────────────────────────────────────────────────

interface EdgePair { parent: LayoutNode; child: LayoutNode; }

function flattenLayout(
    node: LayoutNode,
    allNodes: LayoutNode[],
    allEdges: EdgePair[]
): void {
    allNodes.push(node);
    for (const child of node.children) {
        allEdges.push({ parent: node, child });
        flattenLayout(child, allNodes, allEdges);
    }
}

// ─── Color Palette ───────────────────────────────────────────────────────────

function catFill(cat: string): { bg: [number, number, number]; border: [number, number, number]; text: [number, number, number] } {
    switch (cat) {
        case 'root': return { bg: [0.15, 0.15, 0.35], border: [0.50, 0.55, 0.92], text: [1, 1, 1] };
        case 'phase': return { bg: [0.22, 0.18, 0.06], border: [0.85, 0.70, 0.20], text: [1, 0.95, 0.78] };
        case 'revolt': return { bg: [0.30, 0.08, 0.08], border: [0.88, 0.25, 0.25], text: [1, 0.88, 0.88] };
        case 'war': return { bg: [0.30, 0.12, 0.05], border: [0.90, 0.45, 0.15], text: [1, 0.90, 0.85] };
        case 'congress': return { bg: [0.07, 0.17, 0.32], border: [0.25, 0.55, 0.90], text: [0.88, 0.94, 1] };
        case 'act': return { bg: [0.06, 0.22, 0.27], border: [0.10, 0.72, 0.82], text: [0.85, 0.98, 1] };
        case 'reform': return { bg: [0.20, 0.10, 0.30], border: [0.65, 0.35, 0.85], text: [0.96, 0.88, 1] };
        case 'movement': return { bg: [0.06, 0.22, 0.13], border: [0.20, 0.72, 0.42], text: [0.85, 1, 0.90] };
        default: return { bg: [0.11, 0.14, 0.22], border: [0.35, 0.42, 0.62], text: [0.88, 0.92, 1] };
    }
}

// ─── Decorations ─────────────────────────────────────────────────────────────

function drawBg(page: PDFPage): void {
    page.drawRectangle({
        x: 0, y: 0, width: PAGE_W, height: PAGE_H,
        color: rgb(0.06, 0.08, 0.13), opacity: 1
    });
}

function drawWatermark(page: PDFPage, font: PDFFont): void {
    page.drawText('ChronoCGL', {
        x: 200, y: 250, size: 80, font,
        color: rgb(0.9, 0.9, 0.9), rotate: degrees(35), opacity: 0.04
    });
}

function drawHeader(page: PDFPage, fonts: Fonts, title: string, subtitle: string): void {
    page.drawText(title, {
        x: MARGIN, y: PAGE_H - MARGIN - 18,
        size: 13, font: fonts.bold, color: rgb(0.88, 0.93, 1), opacity: 0.95
    });
    const subW = fonts.regular.widthOfTextAtSize(subtitle, 9);
    page.drawText(subtitle, {
        x: PAGE_W - MARGIN - subW, y: PAGE_H - MARGIN - 18,
        size: 9, font: fonts.regular, color: rgb(0.5, 0.6, 0.75)
    });
    page.drawLine({
        start: { x: MARGIN, y: CONTENT_TOP + 4 },
        end: { x: PAGE_W - MARGIN, y: CONTENT_TOP + 4 },
        thickness: 0.5, color: rgb(0.2, 0.3, 0.5), opacity: 0.5,
    });
}

function drawFooter(page: PDFPage, font: PDFFont, pageNum: number, total: number): void {
    const label = `Page ${pageNum} of ${total}`;
    const lw = font.widthOfTextAtSize(label, 8);
    page.drawText(label, {
        x: (PAGE_W - lw) / 2, y: 14,
        size: 8, font, color: rgb(0.45, 0.5, 0.65)
    });
}

// ─── Node + Edge Renderer ────────────────────────────────────────────────────

/**
 * Maps a layout-space Y (y↓, 0=top) to PDF-space Y (y↑, 0=bottom) for a given page slice.
 * pageSliceTop = layout-space Y where this page's content starts.
 */
function toPdfY(layoutY: number, pageSliceTop: number): number {
    return CONTENT_TOP - (layoutY - pageSliceTop);
}

/** Draw one node box on the given page for the given page slice. */
function drawNodeOnPage(
    page: PDFPage, node: LayoutNode, pageSliceTop: number, fonts: Fonts
): void {
    const cat = node.exportNode.category ?? 'default';
    const cols = catFill(cat);
    const d = node.displayDepth;
    const font = d <= 1 ? fonts.bold : fonts.regular;
    const fs = TITLE_FS[d];
    const hPad = 10;

    // PDF coords (origin bottom-left)
    const pdfX = node.x;
    const pdfYTop = toPdfY(node.y, pageSliceTop);
    const pdfYBot = pdfYTop - node.h;

    // Skip if entirely outside this page's content band
    if (pdfYTop < CONTENT_BOTTOM - 2 || pdfYBot > CONTENT_TOP + 2) return;

    // Rectangle
    page.drawRectangle({
        x: pdfX, y: Math.max(pdfYBot, CONTENT_BOTTOM - 1),
        width: node.w,
        height: Math.min(node.h, pdfYTop - CONTENT_BOTTOM + 1),
        color: rgb(...cols.bg), opacity: 0.92,
        borderColor: rgb(...cols.border), borderWidth: 0.8, borderOpacity: 0.8,
    });

    // Title lines
    const lineH = Math.ceil(fs * 1.4);
    const totalTitleH = node.titleLines.length * lineH;
    let textY = pdfYTop - NODE_V_PAD[d] / 2 - fs;

    // Center title vertically if no bullets
    if (node.bullets.length === 0) {
        textY = pdfYTop - (node.h - totalTitleH) / 2 - fs * 0.85;
    }

    for (const line of node.titleLines) {
        if (textY < CONTENT_BOTTOM) break;
        const lw = font.widthOfTextAtSize(line, fs);
        const lx = node.x + (node.w - lw) / 2; // centered
        page.drawText(line, {
            x: lx, y: textY, size: fs, font,
            color: rgb(...cols.text), opacity: 0.95
        });
        textY -= lineH;
    }

    // Bullet lines (for terminal nodes)
    if (node.bullets.length > 0) {
        textY -= BULLET_TOP_GAP;
        // Thin separator
        if (textY > CONTENT_BOTTOM + 4) {
            page.drawLine({
                start: { x: node.x + 8, y: textY + BULLET_TOP_GAP / 2 },
                end: { x: node.x + node.w - 8, y: textY + BULLET_TOP_GAP / 2 },
                thickness: 0.4, color: rgb(...cols.border), opacity: 0.4,
            });
        }
        for (const bline of node.bullets) {
            if (textY < CONTENT_BOTTOM) break;
            const isMore = bline.startsWith('+');
            page.drawText(isMore ? bline : `- ${bline}`, {
                x: node.x + hPad, y: textY,
                size: BULLET_FS, font: fonts.regular,
                color: rgb(...cols.text), opacity: isMore ? 0.5 : 0.80,
            });
            textY -= BULLET_LINE_H;
        }
    }
}

/** Draw an edge from parent right-center → child left-center, clipped to page slice. */
function drawEdgeOnPage(
    page: PDFPage, parent: LayoutNode, child: LayoutNode, pageSliceTop: number
): void {
    const srcX = parent.x + parent.w;
    const srcY = parent.y + parent.h / 2;
    const tgtX = child.x;
    const tgtY = child.y + child.h / 2;

    const pdfSrcY = toPdfY(srcY, pageSliceTop);
    const pdfTgtY = toPdfY(tgtY, pageSliceTop);

    if (pdfSrcY < CONTENT_BOTTOM || pdfTgtY > CONTENT_TOP) return;
    if (pdfTgtY < CONTENT_BOTTOM || pdfSrcY > CONTENT_TOP) return;

    // Elbow connector: horizontal then vertical then horizontal
    const midX = srcX + (tgtX - srcX) / 2;
    page.drawLine({
        start: { x: srcX, y: pdfSrcY }, end: { x: midX, y: pdfSrcY },
        thickness: 0.6, color: rgb(0.35, 0.45, 0.65), opacity: 0.45,
    });
    page.drawLine({
        start: { x: midX, y: pdfSrcY }, end: { x: midX, y: pdfTgtY },
        thickness: 0.6, color: rgb(0.35, 0.45, 0.65), opacity: 0.45,
    });
    page.drawLine({
        start: { x: midX, y: pdfTgtY }, end: { x: tgtX, y: pdfTgtY },
        thickness: 0.6, color: rgb(0.35, 0.45, 0.65), opacity: 0.45,
    });
}

// ─── Index Page ──────────────────────────────────────────────────────────────

function makeIndexPage(
    doc: PDFDocument, fonts: Fonts, exportDate: string,
    branches: Array<{ title: string; pageStart: number; nodeCount: number }>
): void {
    const page = doc.addPage([PAGE_W, PAGE_H]);
    drawBg(page);

    const title = 'ChronoCGL – Mind Map Export';
    const tw = fonts.bold.widthOfTextAtSize(title, 20);
    page.drawText(title, {
        x: (PAGE_W - tw) / 2, y: PAGE_H - MARGIN - 24,
        size: 20, font: fonts.bold, color: rgb(0.90, 0.94, 1)
    });
    const sub = `Exported: ${exportDate}`;
    const sw = fonts.regular.widthOfTextAtSize(sub, 10);
    page.drawText(sub, {
        x: (PAGE_W - sw) / 2, y: PAGE_H - MARGIN - 44,
        size: 10, font: fonts.regular, color: rgb(0.5, 0.55, 0.72)
    });

    page.drawLine({
        start: { x: MARGIN, y: PAGE_H - MARGIN - 58 },
        end: { x: PAGE_W - MARGIN, y: PAGE_H - MARGIN - 58 },
        thickness: 0.8, color: rgb(0.25, 0.35, 0.6), opacity: 0.5,
    });

    page.drawText('Contents', {
        x: MARGIN, y: PAGE_H - MARGIN - 80,
        size: 11, font: fonts.bold, color: rgb(0.6, 0.7, 0.95)
    });

    let y = PAGE_H - MARGIN - 108;
    for (const b of branches) {
        if (y < MARGIN + 40) break;
        page.drawRectangle({
            x: MARGIN, y: y - 6, width: PAGE_W - 2 * MARGIN, height: 28,
            color: rgb(0.10, 0.12, 0.20), opacity: 0.7, borderWidth: 0
        });
        page.drawText(b.title, {
            x: MARGIN + 12, y: y + 6,
            size: 11, font: fonts.bold, color: rgb(0.88, 0.92, 1)
        });
        const meta = `${b.nodeCount} nodes - starts page ${b.pageStart}`;
        const mw = fonts.regular.widthOfTextAtSize(meta, 9);
        page.drawText(meta, {
            x: PAGE_W - MARGIN - 12 - mw, y: y + 7,
            size: 9, font: fonts.regular, color: rgb(0.5, 0.55, 0.72)
        });
        y -= 36;
    }

    drawFooter(page, fonts.regular, 1, 0); // total patched later
}

// ─── Branch Renderer ─────────────────────────────────────────────────────────

/**
 * Renders one L1 branch across however many pages it needs.
 * Returns how many pages were added.
 */
function renderBranch(
    doc: PDFDocument, fonts: Fonts,
    branchNode: ExportNode, branchTitle: string,
    examMode: boolean, watermark: boolean,
    startPageNum: number, exportDate: string
): number {
    // Compute layout (treat branchNode as depth-0 root of this branch)
    const layout = computeLayout(branchNode, 0, fonts, 0);

    const allNodes: LayoutNode[] = [];
    const allEdges: EdgePair[] = [];
    flattenLayout(layout, allNodes, allEdges);

    const totalLayoutH = layout.subtreeH;
    const numPages = Math.max(1, Math.ceil(totalLayoutH / CONTENT_H));

    for (let p = 0; p < numPages; p++) {
        const sliceTop = p * CONTENT_H;      // layout-space Y where this page starts
        const sliceBot = sliceTop + CONTENT_H;

        const page = doc.addPage([PAGE_W, PAGE_H]);
        drawBg(page);
        if (watermark) drawWatermark(page, fonts.regular);

        const subtitle = numPages > 1
            ? `Section – Part ${p + 1} of ${numPages}`
            : 'Section';

        drawHeader(page, fonts, branchTitle, subtitle);

        // Draw edges first (behind nodes)
        for (const e of allEdges) {
            // Only draw if both endpoints are in this slice
            const pY = e.parent.y + e.parent.h / 2;
            const cY = e.child.y + e.child.h / 2;
            if (pY >= sliceTop && pY <= sliceBot && cY >= sliceTop && cY <= sliceBot) {
                drawEdgeOnPage(page, e.parent, e.child, sliceTop);
            }
        }

        // Draw nodes (those that at least partially overlap this slice)
        for (const n of allNodes) {
            if (n.y + n.h > sliceTop && n.y < sliceBot) {
                drawNodeOnPage(page, n, sliceTop, fonts);
            }
        }

        // Page continuation hint
        if (p < numPages - 1) {
            page.drawText('>> continued on next page', {
                x: PAGE_W - MARGIN - 140, y: CONTENT_BOTTOM - 12,
                size: 7, font: fonts.regular, color: rgb(0.4, 0.45, 0.6),
            });
        }

        drawFooter(page, fonts.regular, startPageNum + p, 0); // total patched later
    }

    return numPages;
}

// ─── Public API ──────────────────────────────────────────────────────────────

/**
 * Generates a readable multi-page mind map PDF using a custom layout engine.
 *
 * Does NOT use ReactFlow positions. Computes its own horizontal tree layout:
 *   - Each L1 branch gets its own section (1+ pages)
 *   - Page 1 is an index listing all branches and page numbers
 *   - Fixed font sizes (never below 9pt)
 *   - A3 landscape, column-based layout
 */
export async function generateMindMapPDF(options: MindMapPDFOptions): Promise<Uint8Array> {
    const { rootId = 'modern-history-root', examMode = false, watermark = false } = options;

    const tree = buildExportTree(rootId, {});
    if (!tree) throw new Error(`[ChronoCGL] generateMindMapPDF: no tree for rootId="${rootId}"`);

    const doc = await PDFDocument.create();
    doc.setTitle('ChronoCGL – Mind Map');
    doc.setAuthor('ChronoCGL');
    doc.setCreator('ChronoCGL PDF Engine v3.0');

    const fontBold = await doc.embedFont(StandardFonts.TimesRomanBold);
    const fontReg = await doc.embedFont(StandardFonts.TimesRoman);
    const fonts: Fonts = { bold: fontBold, regular: fontReg };

    const exportDate = new Date().toLocaleDateString('en-IN', {
        day: '2-digit', month: 'long', year: 'numeric',
    });

    // ── Index page (page 1, placeholder) ───────────────────────────────────
    const branchMeta: Array<{ title: string; pageStart: number; nodeCount: number }> = [];
    makeIndexPage(doc, fonts, exportDate, []); // placeholder content

    // ── Render each L1 branch ───────────────────────────────────────────────
    let currentPage = 2; // page 1 = index

    for (const branch of tree.children) {
        const pagesAdded = renderBranch(
            doc, fonts, branch, branch.label,
            examMode, watermark, currentPage, exportDate
        );

        // Count visible descendant nodes for index
        let nodeCount = 0;
        const stack = [branch];
        while (stack.length) { const n = stack.pop()!; nodeCount++; stack.push(...n.children); }

        branchMeta.push({ title: branch.label, pageStart: currentPage, nodeCount });
        currentPage += pagesAdded;
    }

    const totalPages = doc.getPageCount();

    // ── Patch page 1: redraw index with actual page numbers ─────────────────
    {
        const indexPage = doc.getPages()[0];
        // Overlay: dark rect to cover placeholder, then redraw
        indexPage.drawRectangle({
            x: 0, y: 0, width: PAGE_W, height: PAGE_H,
            color: rgb(0.06, 0.08, 0.13), opacity: 1,
        });
        // Redraw index content on existing page 0
        const title = 'ChronoCGL – Mind Map Export';
        const tw = fontBold.widthOfTextAtSize(title, 20);
        indexPage.drawText(title, {
            x: (PAGE_W - tw) / 2, y: PAGE_H - MARGIN - 24,
            size: 20, font: fontBold, color: rgb(0.90, 0.94, 1)
        });
        const sub = `Exported: ${exportDate} - ${totalPages} pages`;
        const sw = fontReg.widthOfTextAtSize(sub, 10);
        indexPage.drawText(sub, {
            x: (PAGE_W - sw) / 2, y: PAGE_H - MARGIN - 44,
            size: 10, font: fontReg, color: rgb(0.5, 0.55, 0.72)
        });
        indexPage.drawLine({
            start: { x: MARGIN, y: PAGE_H - MARGIN - 58 },
            end: { x: PAGE_W - MARGIN, y: PAGE_H - MARGIN - 58 },
            thickness: 0.8, color: rgb(0.25, 0.35, 0.6), opacity: 0.5,
        });
        indexPage.drawText('Contents', {
            x: MARGIN, y: PAGE_H - MARGIN - 80,
            size: 11, font: fontBold, color: rgb(0.6, 0.7, 0.95)
        });

        let y = PAGE_H - MARGIN - 108;
        for (const b of branchMeta) {
            if (y < MARGIN + 40) break;
            indexPage.drawRectangle({
                x: MARGIN, y: y - 6,
                width: PAGE_W - 2 * MARGIN, height: 28,
                color: rgb(0.10, 0.12, 0.20), opacity: 0.7, borderWidth: 0
            });
            indexPage.drawText(b.title, {
                x: MARGIN + 12, y: y + 6,
                size: 11, font: fontBold, color: rgb(0.88, 0.92, 1)
            });
            const meta = `${b.nodeCount} nodes - starts page ${b.pageStart}`;
            const mw = fontReg.widthOfTextAtSize(meta, 9);
            indexPage.drawText(meta, {
                x: PAGE_W - MARGIN - 12 - mw, y: y + 7,
                size: 9, font: fontReg, color: rgb(0.5, 0.55, 0.72)
            });
            y -= 36;
        }
        const pLabel = `Page 1 of ${totalPages}`;
        const plw = fontReg.widthOfTextAtSize(pLabel, 8);
        indexPage.drawText(pLabel, {
            x: (PAGE_W - plw) / 2, y: 14,
            size: 8, font: fontReg, color: rgb(0.45, 0.5, 0.65)
        });
    }

    // ── Patch footers on all branch pages with correct total ───────────────
    const allPages = doc.getPages();
    for (let i = 1; i < allPages.length; i++) {
        // Cover the "X of 0" footer and replace with correct total
        allPages[i].drawRectangle({
            x: (PAGE_W / 2) - 55, y: 8, width: 110, height: 14,
            color: rgb(0.06, 0.08, 0.13), opacity: 1,
        });
        const label = `Page ${i + 1} of ${totalPages}`;
        const lw = fontReg.widthOfTextAtSize(label, 8);
        allPages[i].drawText(label, {
            x: (PAGE_W - lw) / 2, y: 14,
            size: 8, font: fontReg, color: rgb(0.45, 0.5, 0.65)
        });
    }

    return doc.save();
}

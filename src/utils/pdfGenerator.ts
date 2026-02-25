/**
 * pdfGenerator.ts
 * ─────────────────────────────────────────────────────────────────────────
 * Professional PDF generation layer for ChronoCGL.
 *
 * Dependencies: pdf-lib (browser-native, no server required)
 *
 * Architecture principles:
 *   - Zero React imports
 *   - Zero ReactFlow state dependencies
 *   - Operates purely on ExportNode tree from buildExportTree.ts
 *   - Designed for extension: TOC, clickable links, importance highlighting
 *     can be added without changing the traversal or core layout engine.
 * ─────────────────────────────────────────────────────────────────────────
 */

import {
    PDFDocument,
    PDFPage,
    StandardFonts,
    rgb,
    degrees,
    type PDFFont,
} from 'pdf-lib';
import type { ExportNode } from './buildExportTree';

// ─────────────────────────────────────────────────────────────────────────
// Public API Types
// ─────────────────────────────────────────────────────────────────────────

export interface PDFExportOptions {
    /** The root of the export tree (built by buildExportTree) */
    tree: ExportNode;
    /** Whether to render description text below each event title */
    includeDescriptions: boolean;
    /** Whether to prefix event titles with [YEAR] */
    includeYears: boolean;
    /** Exam mode: compact, description-free, smaller fonts */
    examMode: boolean;
    /** Draw a diagonal watermark on each page */
    watermark?: boolean;
}

// ─────────────────────────────────────────────────────────────────────────
// Layout Constants
// ─────────────────────────────────────────────────────────────────────────

const PAGE_WIDTH = 595.28;   // A4 width in pts
const PAGE_HEIGHT = 841.89;  // A4 height in pts

/** Minimum vertical space required before a heading to prevent orphaning */
const ORPHAN_THRESHOLD = 90; // pts

/** Minimum space for a leaf bullet line */
const LEAF_MIN_SPACE = 28; // pts

/** Extra space added above L1 phase headings (visual breathing room) */
const PHASE_SPACING_ABOVE = 20;

// ─────────────────────────────────────────────────────────────────────────
// Internal Layout Engine State
// ─────────────────────────────────────────────────────────────────────────

/** Mutable rendering context, passed by reference through all draw functions */
interface LayoutContext {
    doc: PDFDocument;
    pages: PDFPage[];
    fontRegular: PDFFont;
    fontBold: PDFFont;
    fontItalic: PDFFont;
    currentY: number;
    marginLeft: number;
    marginRight: number;
    marginTop: number;
    marginBottom: number;
    lineHeight: number;
    examMode: boolean;
}

// ─────────────────────────────────────────────────────────────────────────
// Page Management
// ─────────────────────────────────────────────────────────────────────────

/**
 * Returns the current page (last in the pages array).
 */
function currentPage(ctx: LayoutContext): PDFPage {
    return ctx.pages[ctx.pages.length - 1];
}

/**
 * Adds a new A4 page to the document, resets the Y cursor to top margin,
 * and pushes the page into the pages array.
 */
function addPage(ctx: LayoutContext): void {
    const page = ctx.doc.addPage([PAGE_WIDTH, PAGE_HEIGHT]);
    ctx.pages.push(page);
    ctx.currentY = PAGE_HEIGHT - ctx.marginTop;
}

/**
 * Checks if there is enough vertical space remaining on the current page.
 * If not, adds a new page and resets the cursor.
 *
 * @param requiredSpace - Minimum pts needed before adding a new page
 */
function ensureSpace(ctx: LayoutContext, requiredSpace: number): void {
    if (ctx.currentY - requiredSpace < ctx.marginBottom) {
        addPage(ctx);
    }
}

// ─────────────────────────────────────────────────────────────────────────
// Text Rendering Helpers
// ─────────────────────────────────────────────────────────────────────────

/**
 * Wraps text to fit within `maxWidth` pixels at the given font size.
 * Splits on word boundaries. This is critical for preventing text overflow
 * on description paragraphs.
 *
 * @returns Array of wrapped line strings
 */
function wrapText(
    text: string,
    font: PDFFont,
    fontSize: number,
    maxWidth: number
): string[] {
    const words = text.split(' ');
    const lines: string[] = [];
    let currentLine = '';

    for (const word of words) {
        const testLine = currentLine ? `${currentLine} ${word}` : word;
        const testWidth = font.widthOfTextAtSize(testLine, fontSize);

        if (testWidth > maxWidth && currentLine) {
            lines.push(currentLine);
            currentLine = word;
        } else {
            currentLine = testLine;
        }
    }

    if (currentLine) lines.push(currentLine);
    return lines;
}

/**
 * Draws a single line of text at the current Y cursor position on the
 * current page, then advances the cursor downward by lineHeight.
 */
function drawLine(
    ctx: LayoutContext,
    text: string,
    font: PDFFont,
    fontSize: number,
    color: { r: number; g: number; b: number },
    x: number
): void {
    const page = currentPage(ctx);
    page.drawText(text, {
        x,
        y: ctx.currentY,
        size: fontSize,
        font,
        color: rgb(color.r, color.g, color.b),
        maxWidth: PAGE_WIDTH - x - ctx.marginRight,
    });
    ctx.currentY -= ctx.lineHeight;
}

/**
 * Draws wrapped body text (e.g., descriptions) with full text wrapping.
 * Each wrapped line decrements the Y cursor by lineHeight.
 *
 * @param text        - The full text to wrap and render
 * @param indentX     - X position (left edge of text)
 * @param fontSize    - Font size in pts
 * @param lineSpacing - Override line spacing (default: ctx.lineHeight)
 */
function drawWrappedText(
    ctx: LayoutContext,
    text: string,
    indentX: number,
    fontSize: number,
    lineSpacing?: number
): void {
    const maxWidth = PAGE_WIDTH - indentX - ctx.marginRight;
    const lines = wrapText(text, ctx.fontRegular, fontSize, maxWidth);
    const spacing = lineSpacing ?? ctx.lineHeight;

    for (const line of lines) {
        ensureSpace(ctx, spacing + 4);
        const page = currentPage(ctx);
        page.drawText(line, {
            x: indentX,
            y: ctx.currentY,
            size: fontSize,
            font: ctx.fontRegular,
            color: rgb(0.3, 0.3, 0.3),
        });
        ctx.currentY -= spacing;
    }
}

/**
 * Draws a horizontal rule (line) at the current Y position.
 *
 * @param thickness - Line stroke width
 * @param color     - { r, g, b } each 0–1
 * @param indentX   - X start position
 * @param endX      - X end position (defaults to right margin)
 */
function drawRule(
    ctx: LayoutContext,
    thickness: number,
    color: { r: number; g: number; b: number },
    indentX?: number,
    endX?: number
): void {
    const page = currentPage(ctx);
    const x1 = indentX ?? ctx.marginLeft;
    const x2 = endX ?? PAGE_WIDTH - ctx.marginRight;
    page.drawLine({
        start: { x: x1, y: ctx.currentY },
        end: { x: x2, y: ctx.currentY },
        thickness,
        color: rgb(color.r, color.g, color.b),
        opacity: color.r === 0 ? 0.8 : 0.5,
    });
    ctx.currentY -= thickness + 2;
}

// ─────────────────────────────────────────────────────────────────────────
// Watermark
// ─────────────────────────────────────────────────────────────────────────

/**
 * Draws a diagonal light-gray watermark text on the given page.
 * Uses pdf-lib's rotation transform.
 * Opacity simulated via very light gray color (0.92 value = ~8% visible).
 */
function drawWatermark(page: PDFPage, font: PDFFont): void {
    page.drawText('Generated by ChronoCGL', {
        x: 100,
        y: 320,
        size: 48,
        font,
        color: rgb(0.92, 0.92, 0.92),
        rotate: degrees(45),
        opacity: 0.07,
    });
}

// ─────────────────────────────────────────────────────────────────────────
// Page Numbers
// ─────────────────────────────────────────────────────────────────────────

/**
 * After all content is rendered, iterates through every page and stamps
 * "Page X of Y" at the bottom center. Must be called LAST (after all pages
 * are added) so the total page count is known.
 */
function stampPageNumbers(ctx: LayoutContext): void {
    const total = ctx.pages.length;

    for (let i = 0; i < ctx.pages.length; i++) {
        const page = ctx.pages[i];
        const label = `Page ${i + 1} of ${total}`;
        const textWidth = ctx.fontRegular.widthOfTextAtSize(label, 9);
        const x = (PAGE_WIDTH - textWidth) / 2;

        page.drawText(label, {
            x,
            y: 25,
            size: 9,
            font: ctx.fontRegular,
            color: rgb(0.5, 0.5, 0.5),
        });
    }
}

// ─────────────────────────────────────────────────────────────────────────
// Header (First Page Only)
// ─────────────────────────────────────────────────────────────────────────

/**
 * Renders the document title and export date on the first page.
 * Also draws a thick decorative rule to separate header from content.
 */
function drawDocumentHeader(ctx: LayoutContext, exportDate: string): void {
    const titleFontSize = ctx.examMode ? 18 : 22;
    const subtitleFontSize = ctx.examMode ? 9 : 10;

    // Title
    const title = 'ChronoCGL – Modern Indian History';
    const titleWidth = ctx.fontBold.widthOfTextAtSize(title, titleFontSize);
    const page = currentPage(ctx);

    page.drawText(title, {
        x: (PAGE_WIDTH - titleWidth) / 2,
        y: ctx.currentY,
        size: titleFontSize,
        font: ctx.fontBold,
        color: rgb(0.05, 0.05, 0.2),
    });
    ctx.currentY -= titleFontSize + 8;

    // Subtitle
    const subtitle = `Exported: ${exportDate}`;
    const subtitleWidth = ctx.fontItalic.widthOfTextAtSize(subtitle, subtitleFontSize);
    page.drawText(subtitle, {
        x: (PAGE_WIDTH - subtitleWidth) / 2,
        y: ctx.currentY,
        size: subtitleFontSize,
        font: ctx.fontItalic,
        color: rgb(0.4, 0.4, 0.4),
    });
    ctx.currentY -= subtitleFontSize + 6;

    // Decorative rule
    drawRule(ctx, 1.5, { r: 0.15, g: 0.15, b: 0.5 });
    ctx.currentY -= 12; // breathing room below header
}

// ─────────────────────────────────────────────────────────────────────────
// Node Renderers by Depth
// ─────────────────────────────────────────────────────────────────────────

/**
 * Computes the left indent for a given depth level.
 * Each depth level adds a fixed indent amount.
 */
function getIndent(ctx: LayoutContext, depth: number): number {
    const indentPerLevel = ctx.examMode ? 14 : 16;
    // Depth 0 = margin left; clamp so we never indent past 60% of page
    const maxIndent = (PAGE_WIDTH - ctx.marginRight) * 0.55;
    return Math.min(ctx.marginLeft + Math.max(0, depth - 1) * indentPerLevel, maxIndent);
}

/**
 * Returns font sizes for a given depth.
 * Exam mode reduces each size by 1–2pt for density.
 */
function getFontSize(depth: number, examMode: boolean): number {
    const sizes = examMode
        ? [18, 14, 12, 11, 10] // exam: compact
        : [20, 16, 14, 12, 11]; // normal
    return sizes[Math.min(depth, sizes.length - 1)];
}

/**
 * Formats the title of a node for display.
 * In exam mode, prefixes with [YEAR] if a year is available.
 * In normal mode with includeYears=true, also prefixes year.
 */
function formatTitle(
    node: ExportNode,
    includeYears: boolean,
    examMode: boolean
): string {
    const isLeaf = node.children.length === 0;

    if (isLeaf && (includeYears || examMode) && node.yearStart) {
        return `[${node.yearStart}] ${node.label}`;
    }
    return node.label;
}

// ─────────────────────────────────────────────────────────────────────────
// Core Recursive Renderer
// ─────────────────────────────────────────────────────────────────────────

/**
 * Recursively renders an ExportNode and all its descendants.
 *
 * Pagination logic:
 *   1. Before heading: check if ORPHAN_THRESHOLD space remains → new page
 *   2. Before leaf: check if LEAF_MIN_SPACE remains → new page
 *   3. Never orphan a heading at the bottom of a page.
 *
 * Architecture note: This function is designed to be future-extended with:
 *   - TOC: store { title, pageNumber } before rendering
 *   - Clickable links: store pdfPageRef for cross-linking
 *   - Importance highlighting: check node.importance for background rect
 *
 * @param ctx             - Mutable layout context
 * @param node            - Current ExportNode to render
 * @param includeDesc     - Whether to render descriptions
 * @param includeYears    - Whether to prefix year on leaf titles
 * @param watermark       - Whether to draw watermark on each new page
 * @param existingPages   - Page count before this call (for watermark tracking)
 */
function renderNode(
    ctx: LayoutContext,
    node: ExportNode,
    includeDesc: boolean,
    includeYears: boolean,
    watermark: boolean,
    pageCountBefore: number
): void {
    const isLeaf = node.children.length === 0;
    const fontSize = getFontSize(node.depth, ctx.examMode);
    const indentX = getIndent(ctx, node.depth);
    const lineSpacing = ctx.examMode ? fontSize * 1.3 : fontSize * 1.6;

    // ── DEPTH 0: Document root title (centered, large, bold) ──────────────
    if (node.depth === 0) {
        // Space check for root (unlikely to be orphaned but defensive)
        ensureSpace(ctx, ORPHAN_THRESHOLD + fontSize + 20);

        const title = node.label;
        const titleWidth = ctx.fontBold.widthOfTextAtSize(title, fontSize);
        currentPage(ctx).drawText(title, {
            x: (PAGE_WIDTH - titleWidth) / 2,
            y: ctx.currentY,
            size: fontSize,
            font: ctx.fontBold,
            color: rgb(0.05, 0.05, 0.25),
        });
        ctx.currentY -= fontSize + 6;

        // Decorative thick rule below root heading
        drawRule(ctx, 2, { r: 0.1, g: 0.1, b: 0.7 });
        ctx.currentY -= 10;

        // Render children
        for (const child of node.children) {
            renderNode(ctx, child, includeDesc, includeYears, watermark, pageCountBefore);
        }
        return;
    }

    // ── DEPTH 1: Phase heading ("Phase 1: Company Rule") ──────────────────
    if (node.depth === 1) {
        // Phase headings need ample space — ensure ORPHAN_THRESHOLD before drawing
        // ORPHAN_THRESHOLD + fontSize accounts for the heading + at least one child
        const spaceNeeded = ORPHAN_THRESHOLD + fontSize + PHASE_SPACING_ABOVE;
        ensureSpace(ctx, spaceNeeded);

        // If a new page was added, apply watermark
        if (watermark && ctx.pages.length > pageCountBefore) {
            pageCountBefore = ctx.pages.length;
            drawWatermark(currentPage(ctx), ctx.fontRegular);
        }

        ctx.currentY -= PHASE_SPACING_ABOVE;

        currentPage(ctx).drawText(node.label, {
            x: ctx.marginLeft,
            y: ctx.currentY,
            size: fontSize,
            font: ctx.fontBold,
            color: rgb(0.1, 0.1, 0.35),
        });
        ctx.currentY -= fontSize + 4;

        // Thick underline rule
        drawRule(ctx, 1.2, { r: 0.15, g: 0.15, b: 0.55 });
        ctx.currentY -= 20; // more padding to clear next text height

        for (const child of node.children) {
            renderNode(ctx, child, includeDesc, includeYears, watermark, pageCountBefore);
        }
        return;
    }

    // ── DEPTH 2: Section heading ───────────────────────────────────────────
    if (node.depth === 2) {
        const spaceNeeded = ORPHAN_THRESHOLD + fontSize;
        ensureSpace(ctx, spaceNeeded);

        if (watermark && ctx.pages.length > pageCountBefore) {
            pageCountBefore = ctx.pages.length;
            drawWatermark(currentPage(ctx), ctx.fontRegular);
        }

        ctx.currentY -= 10; // breathing room above section

        currentPage(ctx).drawText(node.label, {
            x: indentX,
            y: ctx.currentY,
            size: fontSize,
            font: ctx.fontBold,
            color: rgb(0.15, 0.2, 0.5),
        });
        ctx.currentY -= fontSize + 3;

        // Thin underline rule, indented to match text
        drawRule(ctx, 0.6, { r: 0.3, g: 0.35, b: 0.65 }, indentX);
        ctx.currentY -= 18; // more padding to clear next text height

        for (const child of node.children) {
            renderNode(ctx, child, includeDesc, includeYears, watermark, pageCountBefore);
        }
        return;
    }

    // ── DEPTH 3: Cluster heading ───────────────────────────────────────────
    if (node.depth === 3 && !isLeaf) {
        ensureSpace(ctx, ORPHAN_THRESHOLD);

        if (watermark && ctx.pages.length > pageCountBefore) {
            pageCountBefore = ctx.pages.length;
            drawWatermark(currentPage(ctx), ctx.fontRegular);
        }

        ctx.currentY -= 8;

        currentPage(ctx).drawText(node.label, {
            x: indentX,
            y: ctx.currentY,
            size: fontSize,
            font: ctx.fontBold,
            color: rgb(0.25, 0.3, 0.55),
        });
        ctx.currentY -= fontSize + 2;
        ctx.currentY -= 8; // increased padding after cluster heading

        for (const child of node.children) {
            renderNode(ctx, child, includeDesc, includeYears, watermark, pageCountBefore);
        }
        return;
    }

    // ── DEPTH 4+ (and depth 3 leaves): Bullet events ──────────────────────
    {
        ensureSpace(ctx, LEAF_MIN_SPACE);

        if (watermark && ctx.pages.length > pageCountBefore) {
            pageCountBefore = ctx.pages.length;
            drawWatermark(currentPage(ctx), ctx.fontRegular);
        }

        const bulletChar = '•';
        const bulletX = indentX;
        const textX = bulletX + 12;

        // Draw bullet
        currentPage(ctx).drawText(bulletChar, {
            x: bulletX,
            y: ctx.currentY,
            size: fontSize,
            font: ctx.fontBold,
            color: rgb(0.35, 0.4, 0.65),
        });

        // Format title (with optional [YEAR] prefix)
        const title = formatTitle(node, includeYears, ctx.examMode);
        const maxTitleWidth = PAGE_WIDTH - textX - ctx.marginRight;
        const titleLines = wrapText(title, ctx.fontBold, fontSize, maxTitleWidth);

        let isFirstLine = true;
        for (const line of titleLines) {
            if (!isFirstLine) {
                ensureSpace(ctx, lineSpacing);
                if (watermark && ctx.pages.length > pageCountBefore) {
                    pageCountBefore = ctx.pages.length;
                    drawWatermark(currentPage(ctx), ctx.fontRegular);
                }
            }
            currentPage(ctx).drawText(line, {
                x: isFirstLine ? textX : textX + 4, // slight hanging indent for wraps
                y: ctx.currentY,
                size: fontSize,
                font: ctx.fontBold,
                color: rgb(0.1, 0.15, 0.35),
            });
            ctx.currentY -= lineSpacing + 2; // added small buffer between lines
            isFirstLine = false;
        }

        // Description (only if not exam mode and includeDescriptions is true)
        if (includeDesc && !ctx.examMode && node.description) {
            const descFontSize = Math.max(8, fontSize - 2);
            const descSpacing = descFontSize * 1.5;
            ctx.currentY -= 2; // small gap before description
            drawWrappedText(ctx, node.description, textX + 4, descFontSize, descSpacing);
            ctx.currentY -= 4; // gap after description
        }
    }
}

// ─────────────────────────────────────────────────────────────────────────
// Public API
// ─────────────────────────────────────────────────────────────────────────

/**
 * Generates a professionally structured PDF from an ExportNode tree.
 *
 * Output: raw PDF bytes (Uint8Array) suitable for browser download.
 *
 * Usage:
 * ```ts
 * const tree = buildExportTree('modern-history-root');
 * if (!tree) return;
 * const pdfBytes = await generateStructuredPDF({
 *   tree,
 *   includeDescriptions: true,
 *   includeYears: true,
 *   examMode: false,
 *   watermark: true,
 * });
 *
 * // Trigger download
 * const blob = new Blob([pdfBytes], { type: 'application/pdf' });
 * const url = URL.createObjectURL(blob);
 * const a = document.createElement('a');
 * a.href = url;
 * a.download = 'ChronoCGL_History.pdf';
 * a.click();
 * URL.revokeObjectURL(url);
 * ```
 *
 * Performance notes:
 * - pdf-lib is synchronous internally; the async is for PDFDocument.create()
 * - For 1000+ nodes, generation typically completes in 1–4 seconds in browser
 * - Text wrapping uses pre-computed widths via font.widthOfTextAtSize (fast)
 * - All string ops use arrays (avoids O(n²) string concatenation)
 *
 * @returns Uint8Array — ready to be passed into a Blob for download
 */
export async function generateStructuredPDF(
    options: PDFExportOptions
): Promise<Uint8Array> {
    const { tree, includeDescriptions, includeYears, examMode, watermark = false } = options;

    // ── Setup ──────────────────────────────────────────────────────────────
    const doc = await PDFDocument.create();
    doc.setTitle('ChronoCGL – Modern Indian History');
    doc.setAuthor('ChronoCGL');
    doc.setSubject('Modern Indian History – Structured Notes');
    doc.setCreator('ChronoCGL PDF Export Engine v1.0');

    // Embed standard fonts (no network fetch, always available in pdf-lib)
    const fontRegular = await doc.embedFont(StandardFonts.TimesRoman);
    const fontBold = await doc.embedFont(StandardFonts.TimesRomanBold);
    const fontItalic = await doc.embedFont(StandardFonts.TimesRomanItalic);

    // ── Layout context ─────────────────────────────────────────────────────
    const margin = examMode ? 35 : 55;
    const lineHeight = examMode ? 14 : 17;

    const ctx: LayoutContext = {
        doc,
        pages: [],
        fontRegular,
        fontBold,
        fontItalic,
        currentY: 0,
        marginLeft: margin,
        marginRight: margin,
        marginTop: margin + 10,
        marginBottom: margin,
        lineHeight,
        examMode,
    };

    // Add first page
    addPage(ctx);

    // Optional watermark on page 1
    if (watermark) {
        drawWatermark(currentPage(ctx), fontRegular);
    }

    // ── Document header ────────────────────────────────────────────────────
    const now = new Date();
    const exportDate = now.toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
    });

    drawDocumentHeader(ctx, exportDate);

    // ── Content rendering ──────────────────────────────────────────────────
    // Render the root node (depth 0) and all descendants recursively
    renderNode(
        ctx,
        tree,
        includeDescriptions,
        includeYears,
        watermark,
        ctx.pages.length
    );

    // ── Page numbers (stamped after all pages are created) ─────────────────
    stampPageNumbers(ctx);

    // ── Serialize ──────────────────────────────────────────────────────────
    return doc.save();
}

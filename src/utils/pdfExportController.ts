/**
 * pdfExportController.ts
 * ─────────────────────────────────────────────────────────────────────────
 * Orchestrator for ChronoCGL's PDF export system.
 *
 * Routes export requests to the appropriate generator:
 *   - 'structured' → generateStructuredPDF (text-based, paginated)
 *   - 'mindmap'    → generateRadialMindMapPDF (360° radial mind map)
 * ─────────────────────────────────────────────────────────────────────────
 */

import { buildExportTree, type ExportFilters } from './buildExportTree';
import { generateStructuredPDF } from './pdfGenerator';
import { generateOrganicRadialMindMapPDF } from './generateOrganicRadialMindMapPDF';

// ─────────────────────────────────────────────────────────────────────────
// Public Types
// ─────────────────────────────────────────────────────────────────────────

export type ExportMode = 'structured' | 'mindmap';

export interface StructuredExportInput {
    mode: 'structured';
    rootId?: string;
    filters?: ExportFilters;
    watermark?: boolean;
}

export interface MindMapExportInput {
    mode: 'mindmap';
    rootId?: string;
    watermark?: boolean;
}

export type PDFExportInput = StructuredExportInput | MindMapExportInput;

// ─────────────────────────────────────────────────────────────────────────
// Download Helper
// ─────────────────────────────────────────────────────────────────────────

export function downloadPDF(pdfBytes: Uint8Array, filename: string): void {
    const safe = new Uint8Array(pdfBytes);
    const blob = new Blob([safe], { type: 'application/pdf' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = filename;
    anchor.click();
    URL.revokeObjectURL(url);
}

// ─────────────────────────────────────────────────────────────────────────
// Main Export Controller
// ─────────────────────────────────────────────────────────────────────────

export async function generatePDF(
    input: PDFExportInput
): Promise<{ pdfBytes: Uint8Array; filename: string }> {

    // ── Structured Notes PDF ────────────────────────────────────────
    if (input.mode === 'structured') {
        const rootId = input.rootId ?? 'modern-history-root';
        const filters = input.filters ?? {};

        const tree = buildExportTree(rootId, filters);
        if (!tree) {
            throw new Error(
                `[ChronoCGL] generatePDF: buildExportTree returned null for rootId="${rootId}".`
            );
        }

        const pdfBytes = await generateStructuredPDF({
            tree,
            includeDescriptions: true,
            includeYears: true,
            examMode: false,
            watermark: input.watermark ?? true,
        });

        const filename = `ChronoCGL_Notes_${rootId}.pdf`;
        return { pdfBytes, filename };
    }

    // ── Radial Mind Map PDF (360° layout) ───────────────────────────
    if (input.mode === 'mindmap') {
        const pdfBytes = await generateOrganicRadialMindMapPDF({
            rootId: input.rootId ?? 'modern-history-root',
            examMode: false,
        });

        const filename = `ChronoCGL_Organic_MindMap.pdf`;
        return { pdfBytes, filename };
    }

    throw new Error('[ChronoCGL] generatePDF: unknown export mode');
}

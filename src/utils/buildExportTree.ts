/**
 * buildExportTree.ts
 * ─────────────────────────────────────────────────────────────────────────
 * Pure traversal utility — NO React, NO ReactFlow, NO Zustand imports.
 *
 * Derives parent→child hierarchy dynamically from the flat node list
 * using the `parentChildMap` exported from historyData.ts.
 *
 * The tree is built using an iterative BFS approach to handle 1000+ nodes
 * without risking call-stack overflow.
 * ─────────────────────────────────────────────────────────────────────────
 */

import { initialNodes, initialEdges, parentChildMap } from '@/data/historyData';

// ─────────────────────────────────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────────────────────────────────

/**
 * The normalized node structure used during traversal.
 * Wraps ReactFlow's Node with a typed `data` shape for safety.
 */
export interface NormalizedNode {
    id: string;
    data: {
        label: string;
        description?: string;
        meta?: {
            category?: string;
            yearStart?: number;
            yearEnd?: number;
            importance?: number;
        };
        hasChildren?: boolean;
    };
}

/**
 * A single node in the export tree. Depth-aware, nested.
 * Designed to be extended in the future with:
 *   - pdfPageRef (for clickable TOC links)
 *   - highlightColor (importance-based)
 *   - sectionIndex (for TOC numbering)
 */
export interface ExportNode {
    id: string;
    label: string;
    description?: string;
    yearStart?: number;
    yearEnd?: number;
    category?: string;
    importance?: number;
    depth: number;
    children: ExportNode[];
}

/**
 * Filters applied during tree traversal.
 * Future-ready: `importance` filter can be added without changing traversal.
 */
export interface ExportFilters {
    /** Only include nodes whose category matches one of these values */
    filterCategory?: string[];
    /** Only include nodes whose yearStart falls within this range [start, end] */
    yearRange?: [number, number];
    /** Minimum importance level (1–3 scale). Lower = more important. */
    minImportance?: number;
}

// ─────────────────────────────────────────────────────────────────────────
// Internal Helpers
// ─────────────────────────────────────────────────────────────────────────

/** Build a fast O(1) lookup map from node ID → NormalizedNode */
function buildNodeIndex(nodes: any[]): Map<string, NormalizedNode> {
    const index = new Map<string, NormalizedNode>();
    for (const n of nodes) {
        index.set(n.id, n as unknown as NormalizedNode);
    }
    return index;
}

/**
 * Returns true if the leaf node passes all active filters.
 * Heading/cluster nodes are always passed to allow pruning to work correctly —
 * pruning of empty branches happens in the recursion layer.
 */
function passesFilters(node: NormalizedNode, filters: ExportFilters): boolean {
    const meta = node.data?.meta;

    // Category filter
    if (filters.filterCategory && filters.filterCategory.length > 0) {
        const nodeCategory = meta?.category ?? '';
        if (!filters.filterCategory.includes(nodeCategory)) {
            return false;
        }
    }

    // Year range filter
    if (filters.yearRange) {
        const year = meta?.yearStart;
        if (year !== undefined) {
            const [start, end] = filters.yearRange;
            if (year < start || year > end) {
                return false;
            }
        }
    }

    // Importance filter (lower number = more important in this dataset)
    if (filters.minImportance !== undefined) {
        const importance = meta?.importance;
        if (importance !== undefined && importance > filters.minImportance) {
            return false;
        }
    }

    return true;
}

// ─────────────────────────────────────────────────────────────────────────
// Core Traversal — Iterative BFS with depth tracking
// ─────────────────────────────────────────────────────────────────────────

/**
 * Iteratively traverses the graph from `rootId` using `parentChildMap`,
 * then rebuilds the result tree bottom-up to apply branch pruning.
 *
 * Why iterative? Prevents call-stack overflow for deeply nested 1000+ node graphs.
 *
 * @param rootId   - The node to start traversal from
 * @param nodeIndex - Pre-built lookup map for O(1) node access
 * @param filters   - Active export filters
 * @returns         ExportNode tree rooted at `rootId`, or null if pruned
 */
function traverseIterative(
    rootId: string,
    nodeIndex: Map<string, NormalizedNode>,
    filters: ExportFilters
): ExportNode | null {
    // Phase 1: BFS to record all nodes with their depths
    // We track parent→child relationships from parentChildMap
    const depthMap = new Map<string, number>();
    const queue: Array<{ id: string; depth: number }> = [{ id: rootId, depth: 0 }];
    const visitOrder: string[] = []; // BFS order (parents before children)

    while (queue.length > 0) {
        const { id, depth } = queue.shift()!;
        if (depthMap.has(id)) continue; // already visited (avoid cycles)

        depthMap.set(id, depth);
        visitOrder.push(id);

        const childIds = parentChildMap[id] ?? [];
        for (const childId of childIds) {
            if (!depthMap.has(childId)) {
                queue.push({ id: childId, depth: depth + 1 });
            }
        }
    }

    // Phase 2: Build ExportNode map (bottom-up = reverse BFS order)
    // This ensures children are built before their parents (for pruning).
    const exportNodeMap = new Map<string, ExportNode>();

    for (let i = visitOrder.length - 1; i >= 0; i--) {
        const id = visitOrder[i];
        const raw = nodeIndex.get(id);
        if (!raw) continue;

        const depth = depthMap.get(id) ?? 0;
        const childIds = parentChildMap[id] ?? [];
        const isLeaf = childIds.length === 0;

        // For leaf nodes: apply filters directly
        if (isLeaf) {
            if (!passesFilters(raw, filters)) continue;
        }

        // Collect children that survived filtering/pruning
        const builtChildren: ExportNode[] = [];
        for (const childId of childIds) {
            const childExport = exportNodeMap.get(childId);
            if (childExport) {
                builtChildren.push(childExport);
            }
        }

        // Prune: if this heading has no surviving children AND there are no leaf nodes
        // directly under it, skip it (don't render empty sections)
        if (!isLeaf && builtChildren.length === 0) {
            // Check if ANY direct child is a leaf that survived — handled above via builtChildren
            continue;
        }

        // Sort children by yearStart for chronological reading
        builtChildren.sort((a, b) => (a.yearStart ?? 0) - (b.yearStart ?? 0));

        const meta = raw.data?.meta;

        const exportNode: ExportNode = {
            id,
            label: raw.data.label,
            description: raw.data.description,
            yearStart: meta?.yearStart,
            yearEnd: meta?.yearEnd,
            category: meta?.category,
            importance: meta?.importance,
            depth,
            children: builtChildren,
        };

        exportNodeMap.set(id, exportNode);
    }

    return exportNodeMap.get(rootId) ?? null;
}

// ─────────────────────────────────────────────────────────────────────────
// Public API
// ─────────────────────────────────────────────────────────────────────────

/**
 * Builds a typed, nested ExportNode tree from the flat `initialNodes` list.
 *
 * @param rootId  - Starting node ID. Defaults to 'modern-history-root'.
 * @param filters - Optional filters for category, year range, importance.
 * @returns        A nested ExportNode tree ready for PDF rendering.
 *
 * @example
 * // Full export
 * const tree = buildExportTree();
 *
 * // Focused branch with filters
 * const tree = buildExportTree('phase-independence', {
 *   yearRange: [1915, 1947],
 *   filterCategory: ['movement', 'revolt'],
 * });
 */
export function buildExportTree(
    rootId: string = 'modern-history-root',
    filters: ExportFilters = {}
): ExportNode | null {
    const nodeIndex = buildNodeIndex(initialNodes);
    return traverseIterative(rootId, nodeIndex, filters);
}

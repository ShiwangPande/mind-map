import { create } from 'zustand';
import { Node, Edge, applyNodeChanges, applyEdgeChanges, NodeChange, EdgeChange } from 'reactflow';
import dagre from 'dagre';
import { initialNodes, initialEdges, parentChildMap } from '../data/historyData';

interface MindMapState {
    nodes: Node[];
    edges: Edge[];
    selectedNode: Node | null;
    breadcrumbPath: { id: string; label: string }[];
    searchQuery: string;
    isAdvancedView: boolean;
    isExamMode: boolean;
    appMode: 'canvas' | 'timeline';
    layoutMode: 'radial' | 'chronological';
    onNodesChange: (changes: NodeChange[]) => void;
    onEdgesChange: (changes: EdgeChange[]) => void;
    setSelectedNode: (node: Node | null) => void;
    setSearchQuery: (query: string) => void;
    toggleViewMode: () => void;
    toggleExamMode: () => void;
    setAppMode: (mode: 'canvas' | 'timeline') => void;
    toggleLayoutMode: () => void;
    toggleNodeExpansion: (nodeId: string) => void;
    expandAll: () => void;
    collapseAll: () => void;
}

// Helper function to recursively get all descendant IDs
const getDescendants = (nodeId: string): string[] => {
    const children = parentChildMap[nodeId] || [];
    let descendants = [...children];
    for (const child of children) {
        descendants = [...descendants, ...getDescendants(child)];
    }
    return descendants;
};

// --- Depth Computation ---
const computeDepths = () => {
    const depths: Record<string, number> = {};
    const calculateDepth = (id: string, currentDepth: number) => {
        depths[id] = currentDepth;
        const children = parentChildMap[id] || [];
        children.forEach(childId => calculateDepth(childId, currentDepth + 1));
    };
    calculateDepth('modern-history-root', 0);
    return depths;
};
export const nodeDepths = computeDepths();

// Inject depth into initial data
initialNodes.forEach(node => {
    node.data = { ...node.data, depth: nodeDepths[node.id] || 0 };
});

// Helper to get path from root to node
const getPathToNode = (nodeId: string): Set<string> => {
    const path = new Set<string>();
    const childToParent: Record<string, string> = {};
    Object.entries(parentChildMap).forEach(([parent, children]) => {
        children.forEach(c => childToParent[c] = parent);
    });

    let current = nodeId;
    while (current) {
        path.add(current);
        current = childToParent[current];
    }
    return path;
};

// Helper to get parent node id
const getParentNode = (nodeId: string): string | null => {
    for (const [parent, children] of Object.entries(parentChildMap)) {
        if (children.includes(nodeId)) return parent;
    }
    return null;
};

// Helper to get ordered path from root to node (for breadcrumbs)
const getBreadcrumbPath = (nodeId: string): { id: string; label: string }[] => {
    const pathIds = [];
    const childToParent: Record<string, string> = {};
    Object.entries(parentChildMap).forEach(([parent, children]) => {
        children.forEach(c => childToParent[c] = parent);
    });

    let current = nodeId;
    while (current) {
        pathIds.unshift(current);
        current = childToParent[current];
    }

    return pathIds.map(id => {
        const node = initialNodes.find(n => n.id === id);
        return { id, label: node?.data?.label || id };
    });
};

// Edge styler
const getStyledEdges = (edges: Edge[], path: Set<string> | null = null) => {
    return edges.map(edge => {
        const targetDepth = nodeDepths[edge.target] || 1;
        const isPrimaryEdge = targetDepth <= 1; // root to phase
        const isPath = path ? path.has(edge.target) && path.has(edge.source) : false;

        // Base styles on depth
        let strokeDasharray = isPrimaryEdge ? 'none' : '4 4';

        // Depth-based fading for tree map
        let baseOpacity = Math.max(0.05, 0.4 - (targetDepth * 0.1));
        let baseWidth = Math.max(1, 2.5 - (targetDepth * 0.5));

        let strokeOpacity = isPrimaryEdge ? 0.4 : baseOpacity;
        let animated = false;
        let strokeWidth = isPrimaryEdge ? 2 : baseWidth;

        if (path) {
            if (isPath) {
                strokeDasharray = 'none';
                strokeOpacity = 1.0;
                animated = true;
                strokeWidth = 3;
            } else {
                strokeOpacity = 0.03; // highly dimmed if focus is active on another path
                strokeWidth = 1;
            }
        }

        return {
            ...edge,
            animated,
            style: {
                ...edge.style,
                strokeDasharray,
                strokeOpacity,
                strokeWidth
            }
        };
    });
};

// Dagre Layout function
const getLayoutedElements = (nodes: Node[], edges: Edge[], layoutMode: 'radial' | 'chronological' = 'radial') => {
    const rootId = 'modern-history-root';

    if (layoutMode === 'chronological') {
        const dagreGraph = new dagre.graphlib.Graph();
        dagreGraph.setDefaultEdgeLabel(() => ({}));

        // LR layout places children sequentially top-to-bottom on the right of the root
        dagreGraph.setGraph({ rankdir: 'LR', ranker: 'network-simplex', ranksep: 140, nodesep: 40 });

        nodes.forEach((node) => {
            dagreGraph.setNode(node.id, { width: 240, height: 80 });
        });

        edges.forEach((edge) => {
            dagreGraph.setEdge(edge.source, edge.target);
        });

        dagre.layout(dagreGraph);

        // Calculate offset to center the root node at (0, 0)
        let offsetX = 0;
        let offsetY = 0;
        if (dagreGraph.hasNode(rootId)) {
            const rootDagreNode = dagreGraph.node(rootId);
            offsetX = rootDagreNode.x;
            offsetY = rootDagreNode.y;
        }

        const layoutedNodes = nodes.map((node) => {
            const nodeWithPosition = dagreGraph.node(node.id);
            if (!nodeWithPosition) return node;

            return {
                ...node,
                position: {
                    x: nodeWithPosition.x - offsetX + 400, // root is at 400
                    y: nodeWithPosition.y - offsetY + 250, // root is at 250
                },
            };
        });

        return { layoutedNodes, layoutedEdges: edges };
    }

    // --- Radial Layout Logic ---
    const directChildrenIds = parentChildMap[rootId] || [];

    // Split children to left and right
    const leftChildrenIds = directChildrenIds.filter((_, i) => i % 2 === 0);
    const rightChildrenIds = directChildrenIds.filter((_, i) => i % 2 !== 0);

    const getDescendantsSubset = (nodesIds: string[]): string[] => {
        let result: string[] = [];
        nodesIds.forEach(id => {
            result.push(id);
            result.push(...getDescendants(id));
        });
        return result;
    };

    const leftSideIds = getDescendantsSubset(leftChildrenIds);
    const rightSideIds = getDescendantsSubset(rightChildrenIds);

    // The graph needs contiguous paths from root. So root node MUST be in the subgraph as the anchor.
    const leftNodes = nodes.filter(n => leftSideIds.includes(n.id) || n.id === rootId);
    const rightNodes = nodes.filter(n => rightSideIds.includes(n.id) || n.id === rootId);

    // In a tree, every edge points to a target. We can partition by target.
    // ALSO include edges leaving the root, directed to the left/right sides
    const leftEdges = edges.filter(e => leftSideIds.includes(e.target) || (e.source === rootId && leftSideIds.includes(e.target)));
    const rightEdges = edges.filter(e => rightSideIds.includes(e.target) || (e.source === rootId && rightSideIds.includes(e.target)));

    const layoutSubGraph = (subNodes: Node[], subEdges: Edge[], direction: string) => {
        if (subNodes.length === 0) return [];
        const dagreGraph = new dagre.graphlib.Graph();
        dagreGraph.setDefaultEdgeLabel(() => ({}));

        // Adjust spacing
        dagreGraph.setGraph({ rankdir: direction, ranker: 'network-simplex', ranksep: 140, nodesep: 40 });

        subNodes.forEach((node) => {
            dagreGraph.setNode(node.id, { width: 240, height: 80 });
        });

        subEdges.forEach((edge) => {
            dagreGraph.setEdge(edge.source, edge.target);
        });

        dagre.layout(dagreGraph);

        // Calculate offset relative to root node
        let offsetX = 0;
        let offsetY = 0;
        if (dagreGraph.hasNode(rootId)) {
            const rootDagreNode = dagreGraph.node(rootId);
            offsetX = rootDagreNode.x;
            offsetY = rootDagreNode.y;
        }

        return subNodes.map((node) => {
            const nodeWithPosition = dagreGraph.node(node.id);
            if (!nodeWithPosition) return node;

            return {
                ...node,
                position: {
                    x: nodeWithPosition.x - offsetX + 400, // Anchor the center
                    y: nodeWithPosition.y - offsetY + 300,
                },
            };
        });
    };

    const layoutedLeft = layoutSubGraph(leftNodes, leftEdges, 'RL');
    const layoutedRight = layoutSubGraph(rightNodes, rightEdges, 'LR');

    const layoutedNodesSet = new Map<string, Node>();
    layoutedLeft.forEach(n => layoutedNodesSet.set(n.id, n));
    layoutedRight.forEach(n => layoutedNodesSet.set(n.id, n));

    return { layoutedNodes: Array.from(layoutedNodesSet.values()), layoutedEdges: edges };
};

// Initial setup: start with all nodes
const { layoutedNodes: initNodes } = getLayoutedElements(
    initialNodes.map(node => {
        if (node.data && node.data.hasChildren !== undefined) {
            return { ...node, data: { ...node.data, isExpanded: true } };
        }
        return node;
    }),
    initialEdges
);

export const useMindMapStore = create<MindMapState>((set, get) => ({
    nodes: initNodes, // Initially only show 'root' and its direct children, layouted
    edges: getStyledEdges(initialEdges),
    selectedNode: null,
    breadcrumbPath: [],
    searchQuery: '',
    isAdvancedView: true,
    isExamMode: false,
    appMode: 'canvas',
    layoutMode: 'radial',

    expandAll: () => {
        // Set all nodes to expanded
        const expandedNodes = initialNodes.map(node => {
            if (node.data.hasChildren) {
                return { ...node, data: { ...node.data, isExpanded: true } };
            }
            return node;
        });

        // Apply auto-layout
        const { layoutedNodes } = getLayoutedElements(expandedNodes, initialEdges, get().layoutMode);
        const path = get().selectedNode ? getPathToNode(get().selectedNode!.id) : null;
        set({ nodes: layoutedNodes, edges: getStyledEdges(initialEdges, path) });
    },

    collapseAll: () => {
        // Set all nodes to collapsed (except maybe the root state logic)
        const collapsedNodes = initialNodes.map(node => {
            if (node.data.hasChildren) {
                return { ...node, data: { ...node.data, isExpanded: false } };
            }
            return node;
        });

        // Filter down to just root and direct children
        const rootAndChildren = collapsedNodes.filter(n =>
            n.id === 'modern-history-root' ||
            (parentChildMap['modern-history-root'] && parentChildMap['modern-history-root'].includes(n.id))
        );

        // ensure root is expanded
        const finalNodes = rootAndChildren.map(n => n.id === 'modern-history-root' ? { ...n, data: { ...n.data, isExpanded: true } } : n);

        const { layoutedNodes } = getLayoutedElements(finalNodes, initialEdges, get().layoutMode);
        const path = get().selectedNode ? getPathToNode(get().selectedNode!.id) : null;
        set({ nodes: layoutedNodes, edges: getStyledEdges(initialEdges, path) });
    },

    onNodesChange: (changes) => {
        set({
            nodes: applyNodeChanges(changes, get().nodes),
        });
    },

    onEdgesChange: (changes) => {
        set({
            edges: applyEdgeChanges(changes, get().edges),
        });
    },

    setSelectedNode: (node) => set({
        selectedNode: node,
        edges: getStyledEdges(initialEdges, node ? getPathToNode(node.id) : null),
        breadcrumbPath: node ? getBreadcrumbPath(node.id) : []
    }),

    setSearchQuery: (query) => set({ searchQuery: query }),

    toggleViewMode: () => set((state) => ({ isAdvancedView: !state.isAdvancedView })),

    setAppMode: (mode) => set({ appMode: mode }),

    toggleExamMode: () => set((state) => ({ isExamMode: !state.isExamMode })),

    toggleLayoutMode: () => set((state) => {
        const newMode = state.layoutMode === 'radial' ? 'chronological' : 'radial';
        const { layoutedNodes } = getLayoutedElements(state.nodes, state.edges, newMode);
        return { layoutMode: newMode, nodes: layoutedNodes };
    }),

    toggleNodeExpansion: (nodeId) => {
        const state = get();
        const childrenIds = parentChildMap[nodeId];
        if (!childrenIds || childrenIds.length === 0) return;

        const nodeIndex = state.nodes.findIndex(n => n.id === nodeId);
        if (nodeIndex === -1) return;

        const node = state.nodes[nodeIndex];
        const isExpanded = node.data.isExpanded;

        let nextNodes = [...state.nodes];

        // Smart Collapse: Auto-collapse siblings if we are expanding
        if (!isExpanded) {
            const parentId = getParentNode(nodeId);
            if (parentId) {
                const siblings = parentChildMap[parentId] || [];
                siblings.forEach(siblingId => {
                    if (siblingId === nodeId) return; // skip self
                    const siblingIdx = nextNodes.findIndex(n => n.id === siblingId);
                    if (siblingIdx !== -1 && nextNodes[siblingIdx].data.isExpanded) {
                        // Collapse sibling
                        nextNodes[siblingIdx] = {
                            ...nextNodes[siblingIdx],
                            data: { ...nextNodes[siblingIdx].data, isExpanded: false }
                        };
                        const siblingDescendants = getDescendants(siblingId);
                        nextNodes = nextNodes.filter(n => !siblingDescendants.includes(n.id));
                    }
                });
            }
        }

        // Apply updated expand state to target node
        const targetNodeIndex = nextNodes.findIndex(n => n.id === nodeId);
        if (targetNodeIndex !== -1) {
            nextNodes[targetNodeIndex] = {
                ...nextNodes[targetNodeIndex],
                data: { ...nextNodes[targetNodeIndex].data, isExpanded: !isExpanded }
            };
        }

        if (isExpanded) {
            // Collapse: remove all descendants
            const allDescendants = getDescendants(nodeId);
            nextNodes = nextNodes.filter(n => !allDescendants.includes(n.id));
        } else {
            // Expand: Add direct children
            const childrenNodes = initialNodes.filter(n => childrenIds.includes(n.id));
            nextNodes = [...nextNodes.filter(n => !childrenIds.includes(n.id)), ...childrenNodes]; // prevent duplicates
        }

        const { layoutedNodes } = getLayoutedElements(nextNodes, state.edges, state.layoutMode);
        const path = state.selectedNode ? getPathToNode(state.selectedNode.id) : null;
        set({ nodes: layoutedNodes, edges: getStyledEdges(initialEdges, path) });
    }
}));

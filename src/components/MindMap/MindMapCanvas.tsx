import { useMemo, useCallback, useEffect } from 'react';
import ReactFlow, { Background, Controls, ConnectionMode, NodeMouseHandler, ReactFlowProvider, useReactFlow } from 'reactflow';
import { ChevronRight } from 'lucide-react';
import 'reactflow/dist/style.css';
import { useMindMapStore } from '@/store/useMindMapStore';
import CustomNode from './CustomNode';
import DetailsSidebar from './DetailsSidebar';
import TopControls from './TopControls';
import TimelineView from './TimelineView';

function Breadcrumbs() {
    const { breadcrumbPath, setSelectedNode } = useMindMapStore();
    const { setCenter, getNode } = useReactFlow();

    if (breadcrumbPath.length === 0) return null;

    return (
        <div
            className="absolute top-[80px] md:top-[88px] left-1/2 -translate-x-1/2 z-40 hidden md:flex items-center gap-1.5 bg-slate-900/80 backdrop-blur-md px-5 py-2.5 rounded-full border border-white/10 shadow-lg whitespace-nowrap overflow-x-auto max-w-[90vw] [&::-webkit-scrollbar]:hidden"
            style={{ msOverflowStyle: 'none', scrollbarWidth: 'none' }}
        >
            {breadcrumbPath.map((item, index) => (
                <div key={item.id} className="flex items-center text-sm font-semibold">
                    <span
                        className={`cursor-pointer transition-colors ${index === breadcrumbPath.length - 1 ? 'text-accent-cyan' : 'text-slate-400 hover:text-white'}`}
                        onClick={() => {
                            const node = getNode(item.id);
                            if (node) {
                                setSelectedNode(node); // Sync sidebar state
                                const x = node.position.x + (node.width || 250) / 2;
                                const y = node.position.y + (node.height || 100) / 2;
                                setCenter(x, y, { zoom: 1.4, duration: 800 });
                            }
                        }}
                    >
                        {item.label}
                    </span>
                    {index < breadcrumbPath.length - 1 && <ChevronRight className="w-4 h-4 text-slate-600 mx-1.5" />}
                </div>
            ))}
        </div>
    );
}

function MindMapContent() {
    const {
        nodes,
        edges,
        onNodesChange,
        onEdgesChange,
        setSelectedNode,
        searchQuery,
        appMode,
        isAdvancedView,
        layoutMode
    } = useMindMapStore();

    const { fitView } = useReactFlow();

    // Smooth camera re-centering on Layout/AppMode change
    useEffect(() => {
        if (appMode === 'canvas') {
            // Small timeout allows nodes to physically relocate before the camera sweeps
            setTimeout(() => {
                fitView({ duration: 1000, padding: 0.2 });
            }, 50);
        }
    }, [layoutMode, appMode, fitView]);

    const nodeTypes = useMemo(() => ({ custom: CustomNode }), []);

    const handleNodeClick: NodeMouseHandler = useCallback((_, node) => {
        setSelectedNode(node);
    }, [setSelectedNode]);

    const handlePaneClick = useCallback(() => {
        setSelectedNode(null);
    }, [setSelectedNode]);

    // Filter nodes based on search and view mode
    const filteredNodes = useMemo(() => {
        if (!searchQuery) return nodes;
        return nodes.filter(node => node.data.label.toLowerCase().includes(searchQuery.toLowerCase()));
    }, [nodes, searchQuery, isAdvancedView]);

    return (
        <div className="w-full h-screen relative bg-background">
            <TopControls />
            {appMode === 'canvas' && <Breadcrumbs />}

            {appMode === 'timeline' ? (
                <TimelineView />
            ) : (
                <ReactFlow
                    nodes={filteredNodes}
                    edges={edges}
                    onNodesChange={onNodesChange}
                    onEdgesChange={onEdgesChange}
                    nodeTypes={nodeTypes}
                    onNodeClick={handleNodeClick}
                    onPaneClick={handlePaneClick}
                    connectionMode={ConnectionMode.Loose}
                    fitView
                    fitViewOptions={{ padding: 0.15, minZoom: 0.4, maxZoom: 1.2 }}
                    className="dark"
                    minZoom={0.2}
                    maxZoom={2}
                    onlyRenderVisibleElements={true}
                >
                    <Background color="rgba(255, 255, 255, 0.015)" gap={24} size={2} />
                    <Controls
                        className="bg-slate-800 border-none fill-white hidden md:flex"
                        showInteractive={false}
                    />
                </ReactFlow>
            )}

            <DetailsSidebar />
        </div>
    );
}

export default function MindMapCanvas() {
    return (
        <ReactFlowProvider>
            <MindMapContent />
        </ReactFlowProvider>
    );
}

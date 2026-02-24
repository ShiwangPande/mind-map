import { memo, useState } from 'react';
import { Handle, Position, NodeProps, useReactFlow, useStore } from 'reactflow';
import { motion } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import { useMindMapStore } from '@/store/useMindMapStore';

function CustomNode({ id, data, selected }: NodeProps) {
    const { toggleNodeExpansion, isExamMode, isAdvancedView, selectedNode, breadcrumbPath } = useMindMapStore();
    const { label, hasChildren, isExpanded, category = 'default', description } = data;
    const [isHovered, setIsHovered] = useState(false);

    // React Flow hooks for LOD and auto-focus
    const zoom = useStore((s) => s.transform[2]);
    const { getNode, setCenter } = useReactFlow();

    const handleNodeClick = () => {
        const node = getNode(id);
        if (node) {
            // Calculate center of the node
            const x = node.position.x + (node.width || 250) / 2;
            const y = node.position.y + (node.height || 100) / 2;
            setCenter(x, y, { zoom: 1.4, duration: 800 });
        }
    };

    // Dim node if Focus mode is active, another node is selected, and this node is not selected or in its path
    const isDimmed = isAdvancedView && selectedNode && selectedNode.id !== id && !breadcrumbPath.some(p => p.id === id);

    const getCategoryStyles = (cat: string) => {
        switch (cat) {
            case 'revolt': return { icon: '🔥', glow: 'shadow-[0_0_20px_rgba(239,68,68,0.25)] hover:shadow-[0_0_35px_rgba(239,68,68,0.45)]', border: 'border-red-500/30' };
            case 'reform': return { icon: '🧠', glow: 'shadow-[0_0_20px_rgba(168,85,247,0.25)] hover:shadow-[0_0_35px_rgba(168,85,247,0.45)]', border: 'border-purple-500/30' };
            case 'congress': return { icon: '🏛️', glow: 'shadow-[0_0_20px_rgba(59,130,246,0.25)] hover:shadow-[0_0_35px_rgba(59,130,246,0.45)]', border: 'border-blue-500/30' };
            case 'gandhi': return { icon: '🕊️', glow: 'shadow-[0_0_20px_rgba(34,197,94,0.25)] hover:shadow-[0_0_35px_rgba(34,197,94,0.45)]', border: 'border-green-500/30' };
            case 'war': return { icon: '⚔️', glow: 'shadow-[0_0_20px_rgba(249,115,22,0.25)] hover:shadow-[0_0_35px_rgba(249,115,22,0.45)]', border: 'border-orange-500/30' };
            case 'act': return { icon: '📜', glow: 'shadow-[0_0_20px_rgba(6,182,212,0.25)] hover:shadow-[0_0_35px_rgba(6,182,212,0.45)]', border: 'border-cyan-500/30' };
            case 'phase': return { icon: '⏳', glow: 'shadow-[0_0_30px_rgba(234,179,8,0.35)] hover:shadow-[0_0_45px_rgba(234,179,8,0.55)]', border: 'border-yellow-500/40', extra: 'ring-1 ring-yellow-500/30 rounded-full px-10' };
            case 'root': return { icon: '🎯', glow: 'shadow-[0_0_40px_rgba(255,255,255,0.35)] hover:shadow-[0_0_55px_rgba(255,255,255,0.55)]', border: 'border-white/40' };
            default: return { icon: '📌', glow: 'shadow-[0_0_15px_rgba(0,0,0,0.5)] hover:shadow-[0_0_25px_rgba(99,102,241,0.35)]', border: 'border-white/20 hover:border-white/40' };
        }
    };

    const style = getCategoryStyles(category);
    const examFact = description ? description.split('.')[0] + '.' : '';

    const renderExamFact = (text: string) => {
        if (!text) return null;
        const firstLine = text.split('.')[0] + '.';
        const bolded = firstLine.replace(/\b([A-Z][a-z]{3,})\b/g, '<strong class="text-white font-bold">$1</strong>');
        return <span dangerouslySetInnerHTML={{ __html: bolded }} />;
    };

    const isFar = zoom <= 1.0;

    let displayTitle = label;
    let displayYear = '';
    const yearMatch = label.match(/^(.*?)\s*\((.*?)\)$/);
    if (yearMatch) {
        displayTitle = yearMatch[1];
        displayYear = yearMatch[2];
    }

    const depth = (data.depth as number) || 0;
    const isRoot = category === 'root';
    const isPhase = category === 'phase';

    // Dynamic sizing based on hierarchy deeper into the map
    let sizeClasses = 'px-5 py-4 min-w-[220px] max-w-[320px] text-[15px]';
    if (isRoot) sizeClasses = 'px-10 py-7 min-w-[320px] max-w-[400px] border-2 ring-4 ring-white/5';
    else if (isPhase) sizeClasses = 'px-6 py-5 min-w-[260px] max-w-[320px]';
    else if (depth === 2) sizeClasses = 'px-5 py-4 min-w-[220px] max-w-[300px] text-[15px]';
    else if (depth >= 3) sizeClasses = 'px-4 py-3.5 min-w-[180px] max-w-[260px] text-[14px] opacity-90 border-white/5';
    else if (!hasChildren) sizeClasses = 'px-4 py-3 min-w-[180px] max-w-[280px] text-[14px]';

    return (
        <motion.div
            onClick={handleNodeClick}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className={`glassmorphism-dark ${sizeClasses} rounded-2xl relative transition-all duration-500 border backdrop-blur-xl group cursor-pointer overflow-hidden
        ${selected ? `border-accent-cyan shadow-[0_0_40px_rgba(6,182,212,0.6)] scale-105 z-10` : `${style.border} ${style.glow}`}
        ${isDimmed ? 'opacity-20 blur-[2px] saturate-0 delay-100 ease-in-out' : 'opacity-100'}
        hover:-translate-y-1 ${style.extra || ''}
      `}
        >
            {/* Inner Highlight & Subtle Gradient */}
            <div className={`absolute inset-0 rounded-2xl border-t border-white/10 pointer-events-none transition-opacity ${selected ? 'opacity-100' : 'opacity-50'}`} />
            <div className={`absolute inset-0 bg-gradient-to-b from-white/5 to-transparent pointer-events-none rounded-2xl transition-opacity ${selected ? 'opacity-100' : 'opacity-30'}`} />

            {/* Absolute background gradient for active state */}
            {selected && (
                <div className="absolute inset-0 bg-gradient-to-br from-accent-cyan/15 to-accent-indigo/15 rounded-2xl -z-10 pointer-events-none" />
            )}

            {/* Target handle for incoming edges */}
            {id !== 'root' && (
                <Handle
                    type="target"
                    position={Position.Top}
                    className="w-4 h-4 bg-accent-indigo border-2 border-slate-900 shadow-[0_0_10px_rgba(99,102,241,0.5)] transition-all group-hover:scale-125"
                />
            )}

            <div className="flex flex-col gap-1.5 relative z-10">
                <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-2.5">
                        <span className={`${isRoot ? 'text-3xl' : isPhase ? 'text-2xl' : 'text-xl'} opacity-90 mt-0.5`}>
                            {style.icon}
                        </span>
                        <div className="flex flex-col gap-1.5 pt-0.5">
                            <span className={`font-semibold text-white tracking-[0.3px] leading-[1.3] drop-shadow-md
                                ${isRoot ? 'text-[22px] md:text-[24px] font-bold' : isPhase ? 'text-[18px] md:text-[19px]' : depth >= 3 ? 'text-[14px] md:text-[15px]' : 'text-[15px] md:text-[16px]'}
                            `}>
                                {displayTitle}
                            </span>
                            {displayYear && (
                                <span className={`font-normal mt-0.5 ${isExamMode ? 'text-[13px] md:text-[14px] text-rose-300 font-bold' : 'text-[12px] md:text-[13px] text-accent-cyan/80'}`}>
                                    {displayYear}
                                </span>
                            )}
                        </div>
                    </div>

                    {hasChildren && (
                        <div className="relative group/btn flex items-center">
                            {/* Pulse animation ring if not expanded */}
                            {!isExpanded && !selected && (
                                <span className="absolute inset-0 m-auto w-8 h-8 rounded-full bg-accent-cyan opacity-40 animate-ping pointer-events-none" />
                            )}
                            {/* Hidden Items Badge */}
                            {!isExpanded && (
                                <div className="absolute top-[-25px] right-[-10px] bg-slate-800 text-xs text-slate-300 px-2 py-0.5 rounded-full border border-slate-600 shadow-md opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap">
                                    Click to expand
                                </div>
                            )}

                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    toggleNodeExpansion(id);
                                    // Use a slight delay to let the store update the layout before centering
                                    setTimeout(() => {
                                        const node = getNode(id);
                                        if (node) {
                                            const x = node.position.x + (node.width || 250) / 2;
                                            const y = node.position.y + (node.height || 100) / 2;
                                            setCenter(x, y, { zoom: 1.1, duration: 1000 });
                                        }
                                    }, 100);
                                }}
                                className={`relative flex items-center justify-center p-1.5 md:p-2 rounded-full transition-all duration-300 shadow-inner z-10 border
                                    ${isExpanded
                                        ? 'bg-slate-800 border-white/10 text-slate-400 hover:text-white hover:bg-slate-700'
                                        : 'bg-gradient-to-tr from-accent-cyan to-accent-indigo border-transparent text-white shadow-[0_0_15px_rgba(6,182,212,0.4)] hover:shadow-[0_0_20px_rgba(6,182,212,0.6)] hover:scale-110'
                                    }
                                `}
                                aria-label={isExpanded ? "Collapse" : "Expand"}
                            >
                                {isExpanded ? <Minus className="w-3.5 h-3.5 md:w-4 md:h-4" /> : <Plus className="w-3.5 h-3.5 md:w-4 md:h-4" />}
                            </button>
                        </div>
                    )}
                </div>

                {/* Level-of-Detail / Exam Mode 1-line fact string. Hidden if zoomed too far out out unless in Exam Mode. */}
                {(!isFar || isExamMode) && examFact && (
                    <div className={`mt-2.5 text-[11px] md:text-[12px] p-3 rounded-xl border font-normal leading-[1.6] transition-all relative
                        ${isExamMode ? 'bg-rose-950/40 border-rose-500/30 shadow-inner text-rose-200 backdrop-blur-md' : 'bg-black/20 border-white/5 text-slate-300'}
                    `}>
                        {isExamMode && (
                            <div className="absolute -top-2.5 -right-2 bg-gradient-to-r from-rose-500 to-red-600 text-white text-[9px] font-black uppercase px-2 py-0.5 rounded-full shadow-lg border border-red-400 flex items-center gap-1 z-20 shadow-[0_0_15px_rgba(225,29,72,0.4)]">
                                ⭐ Frequently Asked
                            </div>
                        )}
                        <span className={isExamMode ? "text-rose-400 font-bold mr-1.5" : "text-accent-cyan font-bold mr-1.5"}>→</span>
                        {isExamMode ? renderExamFact(description) : examFact}
                    </div>
                )}
            </div>

            {/* Hover Preview Card */}
            {isHovered && !selected && !isExamMode && description && id !== 'modern-history-root' && (
                <div className="absolute top-[110%] left-1/2 -translate-x-1/2 w-72 bg-slate-900/95 border border-slate-700 p-5 rounded-2xl shadow-[0_10px_40px_rgba(0,0,0,0.8)] z-[100] backdrop-blur-xl pointer-events-none transition-all duration-300">
                    <h4 className="text-white font-bold mb-2 text-lg text-center tracking-wide">{label}</h4>
                    <div className="h-px w-full bg-gradient-to-r from-transparent via-slate-600 to-transparent mb-3" />
                    <p className="text-slate-300 text-sm leading-relaxed text-center">
                        {description}
                    </p>
                </div>
            )}

            {/* Source handles for outgoing edges */}
            {hasChildren && (
                <Handle
                    type="source"
                    position={Position.Bottom}
                    className="w-4 h-4 bg-accent-cyan border-2 border-slate-900 shadow-[0_0_10px_rgba(6,182,212,0.5)] transition-all group-hover:scale-125"
                />
            )}
        </motion.div>
    );
}

export default memo(CustomNode);

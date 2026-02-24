import { motion, AnimatePresence } from 'framer-motion';
import { useMindMapStore } from '@/store/useMindMapStore';
import { X, BookOpen, ChevronRight, Info, CalendarDays, Target, ZoomIn } from 'lucide-react';
import { useReactFlow } from 'reactflow';

export default function DetailsSidebar() {
    const { selectedNode, setSelectedNode, appMode, setAppMode, isExamMode } = useMindMapStore();
    const { setCenter, getNode } = useReactFlow();

    // Parse title & year
    let displayTitle = selectedNode?.data.label || '';
    let displayYear = '';
    if (selectedNode) {
        const yearMatch = selectedNode.data.label.match(/^(.*?)\s*\((.*?)\)$/);
        if (yearMatch) {
            displayTitle = yearMatch[1];
            displayYear = yearMatch[2];
        }
    }

    // Parse description into Overview & Facts
    const allLines = selectedNode?.data.description?.split('\n').filter(Boolean) || [];
    const overviewLines = allLines.filter((l: string) => !l.trim().startsWith('•') && !l.trim().startsWith('-'));
    const bulletLines = allLines.filter((l: string) => l.trim().startsWith('•') || l.trim().startsWith('-'));

    const renderFormattedText = (text: string) => {
        const match = text.match(/^(.+?):\s(.*)$/);
        if (match) {
            return (
                <span>
                    <strong className="text-accent-cyan font-bold tracking-wide">{match[1]}:</strong> <span className="text-slate-200">{match[2]}</span>
                </span>
            );
        }
        return text;
    };

    const handleFocus = () => {
        if (!selectedNode) return;

        // Ensure we are in canvas mode first
        if (appMode === 'timeline') {
            setAppMode('canvas');
        }

        // Allow ReactFlow to mount/render before zooming
        setTimeout(() => {
            const node = getNode(selectedNode.id);
            if (node) {
                const x = node.position.x + (node.width || 250) / 2;
                const y = node.position.y + (node.height || 100) / 2;
                setCenter(x, y, { zoom: 1.7, duration: 800 });
            }
        }, 100);
    };

    return (
        <AnimatePresence>
            {selectedNode && (
                <motion.div
                    initial={{ x: '100%', opacity: 0, filter: 'blur(10px)' }}
                    animate={{ x: 0, opacity: 1, filter: 'blur(0px)' }}
                    exit={{ x: '100%', opacity: 0, filter: 'blur(10px)' }}
                    transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                    className="absolute top-0 right-0 h-full w-full sm:w-96 md:w-[480px] bg-slate-900/95 backdrop-blur-3xl border-l border-white/5 z-50 flex flex-col p-8 shadow-[-20px_0_50px_rgba(0,0,0,0.7)]"
                >
                    {/* Header Controls */}
                    <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/10">
                        <div className="flex items-center gap-3 text-accent-cyan">
                            <div className="p-2 bg-accent-cyan/10 rounded-lg">
                                <BookOpen className="w-5 h-5" />
                            </div>
                            <span className="font-bold tracking-widest text-xs uppercase text-slate-300">Knowledge Base</span>
                        </div>
                        <button
                            onClick={() => setSelectedNode(null)}
                            className="p-2 rounded-full hover:bg-white/10 text-slate-400 hover:text-white transition-all hover:rotate-90 bg-slate-800 border border-white/5"
                        >
                            <X className="w-5 h-5" />
                        </button>
                    </div>

                    <div className="flex-1 overflow-y-auto pr-4 custom-scrollbar">
                        {/* Title & Fact Box */}
                        <motion.div
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.1 }}
                            className="mb-8"
                        >
                            <h2 className="text-[28px] md:text-[32px] font-extrabold text-white leading-[1.3] tracking-[0.3px] mb-6">
                                {displayTitle}
                            </h2>

                            {/* Quick Facts Strip */}
                            <div className="flex items-center gap-4 bg-black/30 border border-white/5 rounded-2xl p-4 shadow-inner">
                                {displayYear && (
                                    <div className="flex items-center gap-2.5">
                                        <div className="p-2 bg-indigo-500/20 rounded-lg text-indigo-400">
                                            <CalendarDays className="w-4 h-4" />
                                        </div>
                                        <div>
                                            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Timeline</p>
                                            <p className="text-sm text-slate-200 font-bold">{displayYear}</p>
                                        </div>
                                    </div>
                                )}

                                <div className="h-8 w-px bg-white/10 mx-2" />

                                <button
                                    onClick={handleFocus}
                                    className="flex items-center justify-center gap-2 flex-1 bg-accent-cyan/10 hover:bg-accent-cyan/20 text-accent-cyan transition-all border border-accent-cyan/20 hover:border-accent-cyan/40 rounded-xl py-2 px-3 group"
                                >
                                    <ZoomIn className="w-4 h-4 group-hover:scale-110 transition-transform" />
                                    <span className="text-sm font-bold tracking-wide">Focus in Canvas</span>
                                </button>
                            </div>
                        </motion.div>

                        {/* Content Sections */}
                        <motion.div
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.2 }}
                            className="flex flex-col gap-8"
                        >
                            {isExamMode ? (
                                <div className="bg-rose-950/40 border-l-4 border-rose-500 p-6 rounded-2xl shadow-inner relative flex flex-col gap-3">
                                    <div className="absolute -top-3 -right-3 bg-gradient-to-r from-rose-500 to-red-600 text-white text-[10px] font-black uppercase px-3 py-1 rounded-full shadow-[0_4px_20px_rgba(225,29,72,0.6)] border border-red-400 flex items-center gap-1 z-10 transition-transform hover:scale-105 cursor-default tracking-wide">
                                        ⭐ Frequently Asked
                                    </div>
                                    <h3 className="text-rose-400 font-bold uppercase tracking-widest text-xs flex items-center gap-2">
                                        <Target className="w-4 h-4" /> Quick Fact
                                    </h3>
                                    <p className="text-rose-100 text-[16px] md:text-[17px] leading-[1.6]">
                                        <span dangerouslySetInnerHTML={{ __html: (selectedNode.data.description?.split('.')[0] + '.').replace(/\b([A-Z][a-z]{3,})\b/g, '<strong class="text-white font-bold tracking-wide">$1</strong>') }} />
                                    </p>
                                </div>
                            ) : (
                                <>
                                    {/* Overview */}
                                    {overviewLines.length > 0 ? (
                                        <div>
                                            <h3 className="text-xs font-bold text-accent-indigo uppercase tracking-widest mb-4 flex items-center gap-2">
                                                <Info className="w-4 h-4" /> Overview
                                            </h3>
                                            {overviewLines.map((paragraph: string, idx: number) => (
                                                <div key={idx} className="text-slate-300/90 leading-[1.7] text-[15px] md:text-[16px] mb-4 font-light tracking-[0.2px]">
                                                    {renderFormattedText(paragraph)}
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <div className="flex items-center gap-3 text-slate-400 p-4 bg-white/5 rounded-xl border border-white/5">
                                            <Info className="w-5 h-5 text-accent-indigo" />
                                            <p className="italic m-0 text-sm">No overview available for this concept yet.</p>
                                        </div>
                                    )}

                                    {overviewLines.length > 0 && bulletLines.length > 0 && (
                                        <div className="w-full h-px bg-white/5 rounded-full" />
                                    )}

                                    {/* Key Facts / Bullets */}
                                    {bulletLines.length > 0 && (
                                        <div>
                                            <h3 className="text-xs font-bold text-emerald-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                                                <Target className="w-4 h-4" /> Key Facts
                                            </h3>
                                            <ul className="space-y-4">
                                                {bulletLines.map((line: string, idx: number) => (
                                                    <li key={idx} className="flex gap-3 text-slate-300 leading-[1.6] text-[15px] bg-white/5 p-4 rounded-xl border border-white/5">
                                                        <span className="text-accent-cyan shrink-0 mt-0.5">•</span>
                                                        <span>{renderFormattedText(line.replace(/^[-•]\s*/, ''))}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}
                                </>
                            )}
                        </motion.div>

                        {/* Bottom Hint */}
                        {selectedNode.data.hasChildren && (
                            <motion.div
                                initial={{ y: 20, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ delay: 0.3 }}
                                className="mt-10 bg-gradient-to-br from-indigo-500/10 to-purple-500/5 p-5 rounded-2xl border border-indigo-500/20 shadow-inner"
                            >
                                <div className="flex items-start gap-3 text-sm text-slate-300">
                                    <ChevronRight className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
                                    <span className="leading-relaxed">Close this panel and click the <strong className="text-white">+</strong> icon on the <strong className="text-indigo-300">Canvas</strong> node to reveal chronological sub-events.</span>
                                </div>
                            </motion.div>
                        )}
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}

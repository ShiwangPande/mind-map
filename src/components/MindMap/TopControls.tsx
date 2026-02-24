import { Search, SlidersHorizontal, Expand, Shrink, Network, ListTree, BookOpen, Clock, X } from 'lucide-react';
import { useMindMapStore } from '@/store/useMindMapStore';
import { motion, AnimatePresence } from 'framer-motion';
import { useReactFlow } from 'reactflow';
import { initialNodes } from '@/data/historyData';
import { useState } from 'react';

export default function TopControls() {
    const {
        searchQuery, setSearchQuery, isAdvancedView, layoutMode, isExamMode,
        appMode, toggleViewMode, toggleLayoutMode, toggleExamMode,
        setAppMode, expandAll, collapseAll, setSelectedNode
    } = useMindMapStore();
    const { setCenter, getNode } = useReactFlow();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const handleSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter' && searchQuery) {
            expandAll();
            setTimeout(() => {
                const match = initialNodes.find(n => n.data.label.toLowerCase().includes(searchQuery.toLowerCase()));
                if (match) {
                    setSelectedNode(match);
                    const flowNode = getNode(match.id);
                    if (flowNode) {
                        const x = flowNode.position.x + (flowNode.width || 250) / 2;
                        const y = flowNode.position.y + (flowNode.height || 100) / 2;
                        setCenter(x, y, { zoom: 1.5, duration: 800 });
                    }
                }
            }, 100);
        }
    };

    // Active mode label for mobile
    const activeModeLabel =
        appMode === 'timeline' ? 'Timeline' :
            layoutMode === 'radial' ? 'Radial' : 'Tree Map';
    const activeModeIcon = appMode === 'timeline' ? <Clock className="w-3.5 h-3.5" /> :
        layoutMode === 'radial' ? <Network className="w-3.5 h-3.5" /> : <ListTree className="w-3.5 h-3.5" />;

    return (
        <>
            {/* ────────────── DESKTOP (md+) ────────────── */}
            <motion.div
                initial={{ y: -50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, type: 'spring', bounce: 0.4 }}
                className="absolute top-6 left-1/2 -translate-x-1/2 z-50 hidden md:flex flex-row items-center gap-4"
            >
                <div className="relative w-96 flex items-center glassmorphism-dark rounded-full px-5 py-3 border border-white/10 shadow-lg focus-within:border-accent-cyan/50 focus-within:shadow-[0_0_20px_rgba(6,182,212,0.2)] transition-all">
                    <Search className="w-5 h-5 text-accent-cyan mr-3 flex-shrink-0" />
                    <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} onKeyDown={handleSearchKeyDown}
                        placeholder="Search historical concepts..."
                        className="bg-transparent border-none outline-none text-white w-full placeholder:text-slate-500 font-medium" />
                </div>
                <div className="flex gap-3">
                    <div className="flex bg-slate-900/50 p-1 rounded-full border border-white/5 shadow-sm">
                        <button onClick={expandAll} title="Expand All" className="p-2 rounded-full hover:bg-white/10 text-slate-400 hover:text-white transition-all active:scale-90"><Expand className="w-4 h-4" /></button>
                        <button onClick={collapseAll} title="Collapse All" className="p-2 rounded-full hover:bg-white/10 text-slate-400 hover:text-white transition-all active:scale-90"><Shrink className="w-4 h-4" /></button>
                    </div>
                    <div className="flex items-center bg-slate-900/50 p-1 rounded-full border border-white/5 shadow-sm">
                        <button onClick={() => setAppMode('timeline')} className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-300 text-xs font-bold tracking-wider uppercase active:scale-95 ${appMode === 'timeline' ? 'bg-gradient-to-r from-purple-500 to-fuchsia-600 text-white shadow-[0_4px_25px_rgba(168,85,247,0.5)]' : 'text-slate-400/70 hover:text-slate-200 hover:bg-white/5'}`}><Clock className="w-3.5 h-3.5" /><span>Timeline</span></button>
                        <button onClick={() => { setAppMode('canvas'); if (layoutMode !== 'radial') toggleLayoutMode(); }} className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-300 text-xs font-bold tracking-wider uppercase active:scale-95 ${appMode === 'canvas' && layoutMode === 'radial' ? 'bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-[0_4px_25px_rgba(59,130,246,0.5)]' : 'text-slate-400/70 hover:text-slate-200 hover:bg-white/5'}`}><Network className="w-3.5 h-3.5" /><span>Radial</span></button>
                        <button onClick={() => { setAppMode('canvas'); if (layoutMode !== 'chronological') toggleLayoutMode(); }} className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-300 text-xs font-bold tracking-wider uppercase active:scale-95 whitespace-nowrap ${appMode === 'canvas' && layoutMode === 'chronological' ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-[0_4px_25px_rgba(16,185,129,0.5)]' : 'text-slate-400/70 hover:text-slate-200 hover:bg-white/5'}`}><ListTree className="w-3.5 h-3.5" /><span>Tree Map</span></button>
                    </div>
                    <div className="flex items-center bg-slate-900/50 p-1 rounded-full border border-white/5 shadow-sm">
                        <button onClick={toggleViewMode} className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-300 text-xs font-bold tracking-wider uppercase active:scale-95 ${isAdvancedView ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-[0_4px_25px_rgba(6,182,212,0.5)]' : 'text-slate-400/70 hover:text-slate-200 hover:bg-white/5'}`}><SlidersHorizontal className="w-3.5 h-3.5" /><span>Focus</span></button>
                        <button onClick={toggleExamMode} className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-300 text-xs font-bold tracking-wider uppercase active:scale-95 ${isExamMode ? 'bg-gradient-to-r from-rose-500 to-red-600 text-white shadow-[0_4px_25px_rgba(225,29,72,0.5)]' : 'text-slate-400/70 hover:text-slate-200 hover:bg-white/5'}`}><BookOpen className="w-3.5 h-3.5" /><span>Exam Mode</span></button>
                    </div>
                </div>
            </motion.div>

            {/* ────────────── MOBILE (below md) ────────────── */}

            {/* Top search bar */}
            <motion.div
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.4, type: 'spring', bounce: 0.2 }}
                className="absolute top-3 left-3 right-3 z-50 md:hidden flex items-center gap-2"
            >
                <div className="flex-1 flex items-center bg-slate-900/90 backdrop-blur-xl rounded-2xl px-4 py-3 border border-white/15 shadow-2xl gap-3">
                    <Search className="w-5 h-5 text-cyan-400 flex-shrink-0" />
                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        onKeyDown={handleSearchKeyDown}
                        placeholder="Search concepts..."
                        className="bg-transparent border-none outline-none text-white flex-1 placeholder:text-slate-500 text-sm font-medium min-w-0"
                    />
                    {searchQuery && (
                        <button onClick={() => setSearchQuery('')} className="text-slate-500 hover:text-white transition-colors flex-shrink-0">
                            <X className="w-4 h-4" />
                        </button>
                    )}
                </div>

                {/* Settings / active mode badge */}
                <button
                    onClick={() => setMobileMenuOpen(o => !o)}
                    className={`flex-shrink-0 flex items-center gap-1.5 bg-slate-900/90 backdrop-blur-xl border border-white/15 rounded-2xl px-3 py-3 shadow-2xl active:scale-95 transition-all ${mobileMenuOpen ? 'border-cyan-500/50 text-cyan-400' : 'text-slate-300'}`}
                >
                    <SlidersHorizontal className="w-5 h-5" />
                </button>
            </motion.div>

            {/* Active mode chip */}
            <div className="absolute top-[70px] left-1/2 -translate-x-1/2 z-40 md:hidden flex items-center gap-2 bg-slate-900/80 backdrop-blur-md border border-white/10 rounded-full px-3 py-1.5 shadow-lg">
                <span className="text-slate-400">{activeModeIcon}</span>
                <span className="text-white text-xs font-bold tracking-wider uppercase">{activeModeLabel}</span>
                {isAdvancedView && <span className="text-cyan-400 text-[10px] font-bold uppercase tracking-widest bg-cyan-500/10 px-2 py-0.5 rounded-full border border-cyan-500/20">Focus</span>}
                {isExamMode && <span className="text-rose-400 text-[10px] font-bold uppercase tracking-widest bg-rose-500/10 px-2 py-0.5 rounded-full border border-rose-500/20">Exam</span>}
            </div>

            {/* Bottom toolbar — chunky, labeled, highly visible */}
            <motion.div
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, type: 'spring', bounce: 0.3, delay: 0.1 }}
                className="absolute bottom-5 left-3 right-3 z-50 md:hidden"
            >
                <div className="bg-slate-900/95 backdrop-blur-2xl border border-white/15 rounded-3xl px-3 py-3 shadow-[0_20px_60px_rgba(0,0,0,0.8)] flex items-center justify-between gap-1">
                    {/* View modes */}
                    <button
                        onClick={() => setAppMode('timeline')}
                        className={`flex-1 flex flex-col items-center gap-1.5 py-2 px-1 rounded-2xl transition-all active:scale-90 ${appMode === 'timeline' ? 'bg-purple-600/25 text-purple-300 border border-purple-500/30' : 'text-slate-500 hover:text-slate-200'}`}
                    >
                        <Clock className="w-5 h-5" />
                        <span className="text-[10px] font-bold uppercase tracking-wider leading-none">Timeline</span>
                    </button>

                    <button
                        onClick={() => { setAppMode('canvas'); if (layoutMode !== 'radial') toggleLayoutMode(); }}
                        className={`flex-1 flex flex-col items-center gap-1.5 py-2 px-1 rounded-2xl transition-all active:scale-90 ${appMode === 'canvas' && layoutMode === 'radial' ? 'bg-blue-600/25 text-blue-300 border border-blue-500/30' : 'text-slate-500 hover:text-slate-200'}`}
                    >
                        <Network className="w-5 h-5" />
                        <span className="text-[10px] font-bold uppercase tracking-wider leading-none">Radial</span>
                    </button>

                    <button
                        onClick={() => { setAppMode('canvas'); if (layoutMode !== 'chronological') toggleLayoutMode(); }}
                        className={`flex-1 flex flex-col items-center gap-1.5 py-2 px-1 rounded-2xl transition-all active:scale-90 ${appMode === 'canvas' && layoutMode === 'chronological' ? 'bg-emerald-600/25 text-emerald-300 border border-emerald-500/30' : 'text-slate-500 hover:text-slate-200'}`}
                    >
                        <ListTree className="w-5 h-5" />
                        <span className="text-[10px] font-bold uppercase tracking-wider leading-none">Tree</span>
                    </button>

                    {/* Divider */}
                    <div className="w-px h-8 bg-white/10 mx-0.5 rounded-full" />

                    <button
                        onClick={expandAll}
                        className="flex-1 flex flex-col items-center gap-1.5 py-2 px-1 rounded-2xl transition-all active:scale-90 text-slate-500 hover:text-slate-200"
                    >
                        <Expand className="w-5 h-5" />
                        <span className="text-[10px] font-bold uppercase tracking-wider leading-none">Expand</span>
                    </button>

                    <button
                        onClick={collapseAll}
                        className="flex-1 flex flex-col items-center gap-1.5 py-2 px-1 rounded-2xl transition-all active:scale-90 text-slate-500 hover:text-slate-200"
                    >
                        <Shrink className="w-5 h-5" />
                        <span className="text-[10px] font-bold uppercase tracking-wider leading-none">Collapse</span>
                    </button>

                    {/* Divider */}
                    <div className="w-px h-8 bg-white/10 mx-0.5 rounded-full" />

                    <button
                        onClick={toggleViewMode}
                        className={`flex-1 flex flex-col items-center gap-1.5 py-2 px-1 rounded-2xl transition-all active:scale-90 ${isAdvancedView ? 'bg-cyan-600/25 text-cyan-300 border border-cyan-500/30' : 'text-slate-500 hover:text-slate-200'}`}
                    >
                        <SlidersHorizontal className="w-5 h-5" />
                        <span className="text-[10px] font-bold uppercase tracking-wider leading-none">Focus</span>
                    </button>

                    <button
                        onClick={toggleExamMode}
                        className={`flex-1 flex flex-col items-center gap-1.5 py-2 px-1 rounded-2xl transition-all active:scale-90 ${isExamMode ? 'bg-rose-600/25 text-rose-300 border border-rose-500/30' : 'text-slate-500 hover:text-slate-200'}`}
                    >
                        <BookOpen className="w-5 h-5" />
                        <span className="text-[10px] font-bold uppercase tracking-wider leading-none">Exam</span>
                    </button>
                </div>
            </motion.div>

            {/* Slide-down settings panel */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        key="mobile-settings"
                        initial={{ opacity: 0, scale: 0.95, y: -8 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: -8 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-[68px] right-3 z-50 md:hidden bg-slate-900/95 backdrop-blur-2xl border border-white/15 rounded-2xl p-4 shadow-2xl w-52"
                    >
                        <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest mb-3">Study Modes</p>
                        <button
                            onClick={() => { toggleViewMode(); setMobileMenuOpen(false); }}
                            className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-semibold transition-all mb-2 ${isAdvancedView ? 'bg-cyan-600/20 text-cyan-300 border border-cyan-500/25' : 'text-slate-400 bg-white/5 hover:bg-white/10'}`}
                        >
                            <SlidersHorizontal className="w-4 h-4" />
                            <span>Focus Mode</span>
                            {isAdvancedView && <span className="ml-auto text-cyan-400 text-xs">ON</span>}
                        </button>
                        <button
                            onClick={() => { toggleExamMode(); setMobileMenuOpen(false); }}
                            className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-semibold transition-all ${isExamMode ? 'bg-rose-600/20 text-rose-300 border border-rose-500/25' : 'text-slate-400 bg-white/5 hover:bg-white/10'}`}
                        >
                            <BookOpen className="w-4 h-4" />
                            <span>Exam Mode</span>
                            {isExamMode && <span className="ml-auto text-rose-400 text-xs">ON</span>}
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}

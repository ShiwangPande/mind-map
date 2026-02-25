import { Search, SlidersHorizontal, BookOpen, X, FileDown, Loader2, FileText, Map, ChevronDown, LayoutPanelLeft, Clock, Maximize2, Minimize2 } from 'lucide-react';
import { useMindMapStore } from '@/store/useMindMapStore';
import { motion, AnimatePresence } from 'framer-motion';
import { initialNodes } from '@/data/historyData';
import { useState, useRef, useEffect } from 'react';
import { generatePDF, downloadPDF, type ExportMode } from '@/utils/pdfExportController';

export default function TopControls() {
    const {
        searchQuery, setSearchQuery,
        appMode,
        isFullscreen, setIsFullscreen,
        setAppMode, setSelectedNode, selectedNode
    } = useMindMapStore();
    const [isPdfExporting, setIsPdfExporting] = useState(false);
    const [exportDropdownOpen, setExportDropdownOpen] = useState(false);
    const exportDropdownRef = useRef<HTMLDivElement>(null);
    // Track browser fullscreen state to sync with store
    useEffect(() => {
        const handler = () => setIsFullscreen(!!document.fullscreenElement);
        document.addEventListener('fullscreenchange', handler);
        return () => document.removeEventListener('fullscreenchange', handler);
    }, [setIsFullscreen]);

    const toggleFullscreen = () => {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen().catch(() => { });
        } else {
            document.exitFullscreen();
        }
    };

    // Close the export dropdown when user clicks outside it
    useEffect(() => {
        const handler = (e: MouseEvent) => {
            if (exportDropdownRef.current && !exportDropdownRef.current.contains(e.target as Node)) {
                setExportDropdownOpen(false);
            }
        };
        if (exportDropdownOpen) document.addEventListener('mousedown', handler);
        return () => document.removeEventListener('mousedown', handler);
    }, [exportDropdownOpen]);

    /**
     * Unified PDF export handler — routes to the correct generator.
     * For 'structured': uses buildExportTree (no React state).
     * For 'mindmap':   uses live ReactFlow node positions from Zustand.
     */
    const handleExportPDF = async (mode: ExportMode) => {
        if (isPdfExporting) return;
        setIsPdfExporting(true);
        setExportDropdownOpen(false);
        try {
            let result;
            if (mode === 'structured') {
                const rootId = selectedNode?.id ?? 'modern-history-root';
                result = await generatePDF({
                    mode: 'structured',
                    rootId,
                    watermark: true,
                });
            } else {
                // Radial mind map: layout computed from tree data
                result = await generatePDF({
                    mode: 'mindmap',
                    rootId: selectedNode?.id ?? 'modern-history-root',
                    watermark: true,
                });
            }
            downloadPDF(result.pdfBytes, result.filename);
        } catch (err) {
            console.error('[ChronoCGL PDF] Export failed:', err);
        } finally {
            setIsPdfExporting(false);
        }
    };

    const handleSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter' && searchQuery) {
            setTimeout(() => {
                const match = initialNodes.find(n => n.data.label.toLowerCase().includes(searchQuery.toLowerCase()));
                if (match) {
                    setSelectedNode(match as any);
                }
            }, 100);
        }
    };

    // Active mode label for mobile
    const activeModeLabel = appMode === 'timeline' ? 'Timeline' : 'Topic Map';
    const activeModeIcon = appMode === 'timeline' ? <Clock className="w-3.5 h-3.5" /> : <LayoutPanelLeft className="w-3.5 h-3.5" />;

    return (
        <AnimatePresence>
            {!isFullscreen && (
                <>
                    {/* ────────────── DESKTOP (md+) ────────────── */}
                    <motion.div
                        initial={{ y: -50, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.6, type: 'spring', bounce: 0.4 }}
                        className="relative z-50 hidden md:grid grid-cols-3 w-full items-center px-8 py-4 bg-[#0D1828]/60 backdrop-blur-2xl border-b border-white/5 shadow-2xl"
                    >
                        {/* 1. Left: Logo / Branding */}
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/20">
                                <Map className="w-6 h-6 text-white" />
                            </div>
                            <div className="hidden lg:block">
                                <h1 className="text-lg font-black tracking-tight text-white leading-none">ChronoCGL</h1>
                                <p className="text-[10px] font-bold text-cyan-400 uppercase tracking-widest mt-1">Visual History</p>
                            </div>
                        </div>

                        {/* 2. Middle: Search */}
                        <div className="flex justify-center">
                            <div className="relative w-full max-w-[420px] flex items-center bg-white/5 rounded-full px-5 py-2.5 border border-white/10 focus-within:border-cyan-500/50 focus-within:bg-white/10 transition-all shadow-inner">
                                <Search className="w-4 h-4 text-cyan-400 mr-3 shrink-0" />
                                <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} onKeyDown={handleSearchKeyDown}
                                    placeholder="Search historical topics..."
                                    className="bg-transparent border-none outline-none text-white w-full placeholder:text-slate-500 text-sm font-semibold tracking-wide" />
                            </div>
                        </div>

                        {/* 3. Right: Actions & Modes */}
                        <div className="flex items-center justify-end gap-3">
                            <div className="flex items-center bg-slate-900/50 p-1 rounded-full border border-white/5 shadow-sm">
                                <button onClick={() => setAppMode('topic')} className={`flex items-center gap-2 px-3.5 py-1.5 rounded-full transition-all duration-300 text-[10px] font-black tracking-widest uppercase active:scale-95 whitespace-nowrap ${appMode === 'topic' ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-[0_4px_15px_rgba(249,115,22,0.4)]' : 'text-slate-500 hover:text-slate-200 hover:bg-white/5'}`}><LayoutPanelLeft className="w-3 h-3" /><span>Topic</span></button>
                                <button onClick={() => setAppMode('timeline')} className={`flex items-center gap-2 px-3.5 py-1.5 rounded-full transition-all duration-300 text-[10px] font-black tracking-widest uppercase active:scale-95 ${appMode === 'timeline' ? 'bg-gradient-to-r from-purple-500 to-fuchsia-600 text-white shadow-[0_4px_15px_rgba(168,85,247,0.4)]' : 'text-slate-500 hover:text-slate-200 hover:bg-white/5'}`}><Clock className="w-3 h-3" /><span>Timeline</span></button>
                            </div>
                            {/* ── Export Split Dropdown ──────────────────────── */}
                            <div ref={exportDropdownRef} className="relative">
                                {/* Main trigger button */}
                                <button
                                    onClick={() => setExportDropdownOpen(o => !o)}
                                    disabled={isPdfExporting}
                                    title="Export PDF"
                                    className={`flex items-center gap-2.5 px-5 py-2.5 rounded-xl transition-all duration-300 text-[11px] font-black tracking-widest uppercase active:scale-95 border ${isPdfExporting
                                        ? 'border-violet-500/40 bg-violet-900/20 text-violet-400 cursor-not-allowed'
                                        : exportDropdownOpen
                                            ? 'border-violet-400/70 bg-violet-500/20 text-white shadow-[0_0_25px_rgba(139,92,246,0.3)]'
                                            : 'border-white/10 bg-white/5 text-slate-300 hover:bg-violet-600/20 hover:text-white hover:border-violet-500/40 shadow-sm'
                                        }`}
                                >
                                    {isPdfExporting
                                        ? <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                        : <FileDown className="w-3.5 h-3.5 text-violet-400" />}
                                    <span>{isPdfExporting ? 'Exporting…' : 'Export'}</span>
                                    {!isPdfExporting && <ChevronDown className={`w-3 h-3 transition-transform duration-300 ${exportDropdownOpen ? 'rotate-180' : ''}`} />}
                                </button>

                                {/* Dropdown panel */}
                                <AnimatePresence>
                                    {exportDropdownOpen && !isPdfExporting && (
                                        <motion.div
                                            key="export-dropdown"
                                            initial={{ opacity: 0, y: -6, scale: 0.96 }}
                                            animate={{ opacity: 1, y: 0, scale: 1 }}
                                            exit={{ opacity: 0, y: -6, scale: 0.96 }}
                                            transition={{ duration: 0.15 }}
                                            className="absolute top-full right-0 mt-2 w-52 bg-slate-900/98 backdrop-blur-2xl border border-violet-500/25 rounded-2xl shadow-[0_16px_48px_rgba(0,0,0,0.8)] overflow-hidden z-[200]"
                                        >
                                            <p className="text-slate-500 text-[9px] font-bold uppercase tracking-widest px-4 pt-3 pb-1">Export Format</p>

                                            <button
                                                onClick={() => handleExportPDF('structured')}
                                                className="w-full flex items-start gap-3 px-4 py-3 hover:bg-violet-600/15 text-left transition-all group border-t border-white/5"
                                            >
                                                <FileText className="w-4 h-4 text-violet-400 flex-shrink-0 mt-0.5 group-hover:text-violet-200" />
                                                <div>
                                                    <p className="text-white text-xs font-semibold group-hover:text-violet-100">Notes PDF</p>
                                                    <p className="text-slate-500 text-[10px] leading-tight mt-0.5">Structured text · paginated</p>
                                                </div>
                                            </button>

                                            <button
                                                onClick={() => handleExportPDF('mindmap')}
                                                className="w-full flex items-start gap-3 px-4 py-3 hover:bg-violet-600/15 text-left transition-all group border-t border-white/5"
                                            >
                                                <Map className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-0.5 group-hover:text-cyan-200" />
                                                <div>
                                                    <p className="text-white text-xs font-semibold group-hover:text-cyan-100">Mind Map PDF</p>
                                                    <p className="text-slate-500 text-[10px] leading-tight mt-0.5">Visual layout · A4 landscape</p>
                                                </div>
                                            </button>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </div>
                    </motion.div>

                    {/* ────────────── MOBILE (below md) ────────────── */}
                    <div className="md:hidden relative z-50 w-full h-[54px] pointer-events-none">
                        <motion.div
                            initial={{ y: -20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ duration: 0.4, type: 'spring', bounce: 0.2 }}
                            className="absolute inset-x-2 top-2 flex items-center gap-2 pointer-events-auto"
                        >
                            <div className="flex-1 flex items-center bg-[#131C31]/95 backdrop-blur-xl rounded-xl px-3 py-1.5 border border-white/10 shadow-2xl gap-2.5">
                                <Search className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0" />
                                <input
                                    type="text"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    onKeyDown={handleSearchKeyDown}
                                    placeholder="Search concepts..."
                                    className="bg-transparent border-none outline-none text-white flex-1 placeholder:text-slate-500 text-sm font-semibold min-w-0"
                                />
                                {searchQuery && (
                                    <button onClick={() => setSearchQuery('')} className="text-slate-500 hover:text-white transition-colors flex-shrink-0">
                                        <X className="w-3.5 h-3.5" />
                                    </button>
                                )}
                            </div>

                            <button
                                onClick={toggleFullscreen}
                                className="flex-shrink-0 flex items-center bg-[#131C31]/95 backdrop-blur-xl border border-white/10 rounded-xl p-2 shadow-2xl active:scale-95 text-cyan-400"
                            >
                                <Maximize2 className="w-4 h-4" />
                            </button>
                        </motion.div>
                    </div>

                    {/* Bottom toolbar — chunky, labeled, highly visible */}
                    <motion.div
                        initial={{ y: 30, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.5, type: 'spring', bounce: 0.3, delay: 0.1 }}
                        className="absolute bottom-5 left-3 right-3 z-50 md:hidden"
                    >
                        <div className="bg-slate-900/95 backdrop-blur-2xl border border-white/15 rounded-xl px-1.5 py-1.5 shadow-[0_20px_60px_rgba(0,0,0,0.8)] flex items-center justify-between gap-0.5">
                            {/* View modes */}
                            <button
                                onClick={() => setAppMode('topic')}
                                className={`flex-1 flex flex-col items-center gap-0.5 py-1 px-0.5 rounded-lg transition-all active:scale-90 ${appMode === 'topic' ? 'bg-orange-600/25 text-orange-300' : 'text-slate-500'}`}
                            >
                                <LayoutPanelLeft className="w-3.5 h-3.5" />
                                <span className="text-[8.5px] font-bold uppercase tracking-wider leading-none">Topic</span>
                            </button>

                            <button
                                onClick={() => setAppMode('timeline')}
                                className={`flex-1 flex flex-col items-center gap-0.5 py-1 px-0.5 rounded-lg transition-all active:scale-90 ${appMode === 'timeline' ? 'bg-purple-600/25 text-purple-300' : 'text-slate-500'}`}
                            >
                                <Clock className="w-3.5 h-3.5" />
                                <span className="text-[8.5px] font-bold uppercase tracking-wider leading-none">Timeline</span>
                            </button>

                            {/* Divider */}
                            <div className="w-px h-8 bg-white/10 mx-0.5 rounded-full" />

                            {/* ── Export (mobile) — two compact buttons ── */}
                            <button
                                onClick={() => handleExportPDF('structured')}
                                disabled={isPdfExporting}
                                title="Download Notes"
                                className={`flex-1 flex flex-col items-center gap-0.5 py-1 px-0.5 rounded-lg transition-all active:scale-90 ${isPdfExporting ? 'text-amber-400 bg-amber-600/10' : 'text-slate-400 hover:text-white'
                                    }`}
                            >
                                <div className="relative">
                                    {isPdfExporting ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <div className="p-0.5 bg-amber-500/10 rounded-md border border-amber-500/20"><FileText className="w-3.5 h-3.5 text-amber-400" /></div>}
                                    {!isPdfExporting && <div className="absolute -bottom-1 -right-1 bg-amber-500 rounded-full p-0.5 border border-[#0D1828]"><FileDown className="w-2 h-2 text-white" /></div>}
                                </div>
                                <span className="text-[8.5px] font-bold uppercase tracking-wider leading-none">Notes</span>
                            </button>
                            <button
                                onClick={() => handleExportPDF('mindmap')}
                                disabled={isPdfExporting}
                                title="Download Map"
                                className={`flex-1 flex flex-col items-center gap-0.5 py-1 px-0.5 rounded-lg transition-all active:scale-90 ${isPdfExporting ? 'text-cyan-400 bg-cyan-600/10' : 'text-slate-400 hover:text-white'
                                    }`}
                            >
                                <div className="relative">
                                    {isPdfExporting ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <div className="p-0.5 bg-cyan-500/10 rounded-md border border-cyan-500/20"><Map className="w-3.5 h-3.5 text-cyan-400" /></div>}
                                    {!isPdfExporting && <div className="absolute -bottom-1 -right-1 bg-cyan-500 rounded-full p-0.5 border border-[#0D1828]"><FileDown className="w-2 h-2 text-white" /></div>}
                                </div>
                                <span className="text-[8.5px] font-bold uppercase tracking-wider leading-none">Map</span>
                            </button>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}

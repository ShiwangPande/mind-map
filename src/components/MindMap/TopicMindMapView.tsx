'use client';

/**
 * TopicMindMapView.tsx  –  v4  (All 28 Topics)
 *
 * Features:
 *  • 28 topic tabs (horizontally scrollable chip bar)
 *  • SVG bezier connectors coloured per branch
 *  • Click branch header  → collapse / expand its leaves
 *  • Click any node       → slide-in detail card
 *  • Hover               → glow / ring highlight
 *  • Pan (drag) + Zoom (wheel / pinch)
 *  • Reset + +/- zoom buttons
 */

import { useState, useRef, useCallback, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Maximize2, Minimize2, LayoutGrid } from 'lucide-react';
import { ALL_PAGES_1_TO_28, type TopicPage, type RawNode } from '@/utils/mindMapData';
import { useMindMapStore } from '@/store/useMindMapStore';

// ─── Tab names (short, chip-friendly) ─────────────────────────
const PAGE_NAMES = [
    'Stone Age',
    'Indus Valley',
    'Vedic Age',
    'Jainism',
    'Buddhism',
    'Mahajanpadas',
    'Maurya',
    'Post-Maurya',
    'Sangam Age',
    'Gupta',
    'Post-Gupta',
    'Chola',
    'Delhi Sultan. I',
    'Delhi Sultan. II',
    'Vijayanagara',
    'Bahmanis',
    'Mughals I',
    'Mughals II',
    'Europeans',
    'Marathas',
    'Socio-Religious',
    'Revolt 1857',
    'INC 1885',
    'Bengal Partition',
    'Gandhi Era',
    'Civil Disob.',
    'Quit India',
    'Bhakti & Sufi',
];

const BRANCH_COLORS = [
    '#F78D1A', '#8C3FCC', '#2EB896', '#EB5789',
    '#38A0E0', '#8DC826', '#F7C10A', '#CD4D38', '#48C05A', '#5A99EB', '#B2E84D',
];

// ─── Layout constants ────────────────────────────────────────────
const ROOT_W = 180, ROOT_H = 100;
const COL_GAP = 55, ROW_GAP = 14, BRANCH_GAP = 28;
const LEAF_MAX_W = 450, BRANCH_MAX_W = 350;
const FONT_BRANCH = 18, FONT_LEAF = 16;

interface LayoutNode {
    id: string; label: string; lines: string[];
    depth: number; side: 'left' | 'right' | 'center';
    color: string; isLeaf: boolean;
    children: LayoutNode[]; parentId: string | null;
    x: number; y: number; w: number; h: number;
    branchId: string;
}

function wrapText(text: string, maxW: number, fs: number): string[] {
    const cw = fs * 0.56;
    const words = text.split(' ');
    const lines: string[] = []; let cur = '';
    for (const w of words) {
        const test = cur ? `${cur} ${w}` : w;
        if (test.length * cw > maxW - 10 && cur) { lines.push(cur); cur = w; } else cur = test;
    }
    if (cur) lines.push(cur);
    return lines;
}

function measureW(text: string, fs: number, bold: boolean): number {
    return Math.min(text.length * (bold ? fs * 0.62 : fs * 0.55) + 18, bold ? BRANCH_MAX_W : LEAF_MAX_W);
}

let _seq = 0;
function buildNode(raw: RawNode, depth: number, side: 'left' | 'right', color: string, parentId: string | null, branchId: string): LayoutNode {
    const id = `n${++_seq}`;
    const isLeaf = !raw.children?.length;
    const bold = depth === 1;
    const fs = bold ? FONT_BRANCH : FONT_LEAF;
    const maxW = bold ? BRANCH_MAX_W : LEAF_MAX_W;
    const lines = wrapText(raw.label, maxW, fs);
    const w = measureW(raw.label, fs, bold) + 4;
    const lh = fs * 1.4;
    const h = bold ? 34 : Math.max(28, lines.length * lh + 8);
    const bid = depth === 1 ? id : branchId;
    const children: LayoutNode[] = isLeaf ? [] : raw.children!.map(c => buildNode(c, depth + 1, side, color, id, bid));
    return { id, label: raw.label, lines, depth, side, color, isLeaf, children, parentId, x: 0, y: 0, w, h, branchId: bid };
}

function subtreeH(n: LayoutNode, hidden: Set<string>): number {
    if (n.children.length === 0) return n.h + 8;
    if (hidden.has(n.id)) return n.h + 8;
    const ch = n.children.reduce((s, c) => s + subtreeH(c, hidden), 0) + (n.children.length - 1) * ROW_GAP;
    return Math.max(n.h + 8, ch);
}

function placeRight(n: LayoutNode, lx: number, ty: number, bh: number, hidden: Set<string>): void {
    n.x = lx + n.w / 2; n.y = ty + bh / 2;
    if (!n.children.length || hidden.has(n.id)) return;
    const nx = lx + n.w + COL_GAP;
    const tot = n.children.reduce((s, c) => s + subtreeH(c, hidden), 0) + (n.children.length - 1) * ROW_GAP;
    let cy = n.y - tot / 2;
    for (const c of n.children) { const ch = subtreeH(c, hidden); placeRight(c, nx, cy, ch, hidden); cy += ch + ROW_GAP; }
}

function placeLeft(n: LayoutNode, rx: number, ty: number, bh: number, hidden: Set<string>): void {
    n.x = rx - n.w / 2; n.y = ty + bh / 2;
    if (!n.children.length || hidden.has(n.id)) return;
    const nx = rx - n.w - COL_GAP;
    const tot = n.children.reduce((s, c) => s + subtreeH(c, hidden), 0) + (n.children.length - 1) * ROW_GAP;
    let cy = n.y - tot / 2;
    for (const c of n.children) { const ch = subtreeH(c, hidden); placeLeft(c, nx, cy, ch, hidden); cy += ch + ROW_GAP; }
}

function layoutTopic(topic: TopicPage, collapsed: Set<string>) {
    _seq = 0;
    const root: LayoutNode = {
        id: 'root', label: topic.centerLabel, lines: [topic.centerLabel],
        depth: 0, side: 'center', color: '#F78D1A', isLeaf: false,
        children: [], parentId: null, x: 0, y: 0, w: ROOT_W, h: ROOT_H, branchId: 'root',
    };
    const right = topic.right.map((r, i) => { const n = buildNode(r, 1, 'right', BRANCH_COLORS[i % BRANCH_COLORS.length], 'root', ''); root.children.push(n); return n; });
    const left = topic.left.map((r, i) => { const n = buildNode(r, 1, 'left', BRANCH_COLORS[(i + topic.right.length) % BRANCH_COLORS.length], 'root', ''); root.children.push(n); return n; });

    if (right.length) {
        const tot = right.reduce((s, b) => s + subtreeH(b, collapsed), 0) + (right.length - 1) * BRANCH_GAP;
        let cy = -tot / 2;
        for (const b of right) { const bh = subtreeH(b, collapsed); placeRight(b, ROOT_W / 2 + COL_GAP, cy, bh, collapsed); cy += bh + BRANCH_GAP; }
    }
    if (left.length) {
        const tot = left.reduce((s, b) => s + subtreeH(b, collapsed), 0) + (left.length - 1) * BRANCH_GAP;
        let cy = -tot / 2;
        for (const b of left) { const bh = subtreeH(b, collapsed); placeLeft(b, -ROOT_W / 2 - COL_GAP, cy, bh, collapsed); cy += bh + BRANCH_GAP; }
    }

    const all: LayoutNode[] = [];
    const collect = (n: LayoutNode) => {
        all.push(n);
        if (!collapsed.has(n.id)) for (const c of n.children) collect(c);
    };
    collect(root);

    let mnX = Infinity, mxX = -Infinity, mnY = Infinity, mxY = -Infinity;
    for (const n of all) {
        mnX = Math.min(mnX, n.x - n.w / 2 - 16); mxX = Math.max(mxX, n.x + n.w / 2 + 16);
        mnY = Math.min(mnY, n.y - n.h / 2 - 16); mxY = Math.max(mxY, n.y + n.h / 2 + 16);
    }
    return { root, all, svgW: mxX - mnX, svgH: mxY - mnY, offX: -mnX, offY: -mnY };
}

// ─── SVG renderers ─────────────────────────────────────────────
function Connector({ parent, child, offX, offY }: { parent: LayoutNode; child: LayoutNode; offX: number; offY: number }) {
    const px = parent.x + offX + (child.side === 'right' ? parent.w / 2 : -parent.w / 2);
    const py = parent.y + offY;
    const ex = child.x + offX + (child.side === 'right' ? -child.w / 2 : child.w / 2);
    const ey = child.y + offY;
    const mx = (px + ex) / 2;
    return (
        <path d={`M${px} ${py} C${mx} ${py},${mx} ${ey},${ex} ${ey}`}
            fill="none" stroke={child.color}
            strokeWidth={child.depth <= 1 ? 2.8 : 1.8}
            strokeOpacity={child.depth <= 1 ? 1 : 0.8}
            strokeLinecap="round" />
    );
}

interface NodeBoxProps {
    n: LayoutNode; offX: number; offY: number; centerSub: string;
    hovered: string | null; selected: string | null;
    onHover: (id: string | null) => void;
    onClick: (n: LayoutNode) => void;
}

function NodeBox({ n, offX, offY, centerSub, hovered, selected, onHover, onClick }: NodeBoxProps) {
    const nx = n.x + offX, ny = n.y + offY;
    const lx = nx - n.w / 2, ty = ny - n.h / 2;
    const fs = n.depth === 1 ? FONT_BRANCH : FONT_LEAF;
    const lh = fs * 1.35;
    const isHov = hovered === n.id, isSel = selected === n.id;
    const glow = isHov || isSel;

    const handlers = {
        onMouseEnter: () => onHover(n.id),
        onMouseLeave: () => onHover(null),
        onClick: (e: React.MouseEvent) => { e.stopPropagation(); onClick(n); },
        style: { cursor: 'pointer' } as React.CSSProperties,
    };

    // ROOT
    if (n.depth === 0) return (
        <g {...handlers}>
            <rect x={lx + 4} y={ty + 4} width={n.w} height={n.h} rx={12} fill="rgba(0,0,0,0.5)" />
            <rect x={lx - 3} y={ty - 3} width={n.w + 6} height={n.h + 6} rx={14}
                fill={glow ? '#FFA040' : '#F78D1A'} style={{ filter: glow ? 'drop-shadow(0 0 10px #F78D1A)' : undefined }} />
            <rect x={lx} y={ty} width={n.w} height={n.h} rx={11} fill="#0E1C36" />
            {/* Main white border for root */}
            <rect x={lx - 0.5} y={ty - 0.5} width={n.w + 1} height={n.h + 1} rx={11} fill="none" stroke="white" strokeWidth={1.5} />
            <rect x={lx + 2} y={ty + 2} width={n.w - 4} height={n.h - 4} rx={9} fill="none" stroke="#3C5CA0" strokeWidth={1} strokeOpacity={0.7} />
            <text x={nx} y={ny - n.h * 0.1} textAnchor="middle" dominantBaseline="middle"
                fontSize={n.label.length <= 8 ? 26 : n.label.length <= 15 ? 20 : 16}
                fontWeight="bold" fontFamily="Inter, system-ui, sans-serif" fill="white">{n.label}</text>
            <line x1={lx + 15} y1={ny + n.h * 0.22} x2={lx + n.w - 15} y2={ny + n.h * 0.22} stroke="#3C5CA0" strokeWidth={1} strokeOpacity={0.7} />
            <text x={nx} y={ny + n.h * 0.38} textAnchor="middle" dominantBaseline="middle"
                fontSize={9} fontWeight="600" fontFamily="Inter, system-ui, sans-serif" fill="#73CFFA">{centerSub}</text>
        </g>
    );

    // BRANCH HEADER
    if (!n.isLeaf) return (
        <g {...handlers}>
            <rect x={lx + 2} y={ty + 2} width={n.w} height={n.h} rx={8} fill="rgba(0,0,0,0.25)" />
            <rect x={lx} y={ty} width={n.w} height={n.h} rx={8} fill={n.color}
                style={{ filter: glow ? `drop-shadow(0 0 8px ${n.color})` : undefined, opacity: glow ? 1 : 0.95 }} />
            {/* Persistent white border for depth-1 sub-centers */}
            {n.depth === 1 && <rect x={lx} y={ty} width={n.w} height={n.h} rx={8} fill="none" stroke="white" strokeWidth={2} strokeOpacity={0.8} />}
            {isSel && <rect x={lx - 2} y={ty - 2} width={n.w + 4} height={n.h + 4} rx={10} fill="none" stroke="white" strokeWidth={2} strokeOpacity={0.9} />}
            {n.lines.map((line, i) => (
                <text key={i} x={nx} y={ty + n.h / 2 - (n.lines.length - 1) * lh / 2 + i * lh}
                    textAnchor="middle" dominantBaseline="middle"
                    fontSize={fs} fontWeight="bold" fontFamily="system-ui, sans-serif" fill="white">{line}</text>
            ))}
            <text x={lx + n.w - 8} y={ty + n.h / 2} textAnchor="middle" dominantBaseline="middle"
                fontSize={8} fill="rgba(255,255,255,0.6)">{n.children.length > 0 ? '▾' : ''}</text>
        </g>
    );

    // LEAF
    return (
        <g {...handlers}>
            <rect x={lx + 1.5} y={ty + 1.5} width={n.w} height={n.h} rx={5} fill="rgba(0,0,0,0.18)" />
            <rect x={lx} y={ty} width={n.w} height={n.h} rx={5} fill={isSel ? '#1A2D4A' : '#0D1E38'}
                style={{ filter: glow ? `drop-shadow(0 0 6px ${n.color}88)` : undefined }} />
            <rect x={lx} y={ty} width={n.w} height={n.h} rx={5} fill="none"
                stroke={n.color} strokeWidth={glow ? 1.8 : 1.1} strokeDasharray="4 2.5" strokeOpacity={glow ? 1 : 0.9} />
            {n.lines.map((line, i) => (
                <text key={i} x={n.side === 'left' ? lx + n.w - 7 : lx + 7} y={ty + n.h / 2 - (n.lines.length - 1) * lh / 2 + i * lh}
                    textAnchor={n.side === 'left' ? "end" : "start"} dominantBaseline="middle"
                    fontSize={fs} fontFamily="system-ui, sans-serif" fill={isSel ? '#FFFFFF' : '#E8EEFA'}>{line}</text>
            ))}
        </g>
    );
}

// ─── Scrollable Tab Bar ────────────────────────────────────────
function TabBar({ topicIdx, setTopicIdx, isFullscreen, toggleFullscreen, onShowGrid }: {
    topicIdx: number;
    setTopicIdx: (i: number) => void;
    isFullscreen: boolean;
    toggleFullscreen: () => void;
    onShowGrid: () => void;
}) {
    const scrollRef = useRef<HTMLDivElement>(null);

    // Scroll active tab into view on change
    useEffect(() => {
        const el = scrollRef.current?.querySelector(`[data-tab="${topicIdx}"]`) as HTMLElement | null;
        el?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }, [topicIdx]);

    const scroll = (dir: 'left' | 'right') => {
        if (scrollRef.current) scrollRef.current.scrollBy({ left: dir === 'left' ? -200 : 200, behavior: 'smooth' });
    };

    return (
        <div className="flex-shrink-0 flex items-center bg-[#0A1220]/40 border-b border-white/5 px-3 h-10 z-20">
            {/* Grid Icon (Mobile only) */}
            <button onClick={onShowGrid} className="md:hidden flex-shrink-0 mr-1.5 p-1.5 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 active:scale-90">
                <LayoutGrid className="w-4 h-4" />
            </button>

            {/* Left arrow */}
            <button onClick={() => scroll('left')} className="flex-shrink-0 px-2 h-full flex items-center text-slate-500 hover:text-white transition-colors">
                <ChevronLeft className="w-4 h-4" />
            </button>

            {/* Chips */}
            <div ref={scrollRef} className="flex items-center gap-1 px-1 py-1.5 overflow-x-auto [&::-webkit-scrollbar]:hidden flex-1" style={{ scrollbarWidth: 'none' }}>
                {PAGE_NAMES.map((name, i) => (
                    <motion.button
                        key={name}
                        data-tab={i}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setTopicIdx(i)}
                        className={`flex-shrink-0 flex items-center gap-1.5 pl-1.5 pr-3 py-1 rounded-lg text-[10px] font-black tracking-widest transition-all duration-300 border uppercase group ${topicIdx === i ? 'text-white border-transparent' : 'text-slate-500 border-white/5 bg-white/2 hover:text-slate-200 hover:border-white/10 hover:bg-white/5'}`}
                        style={topicIdx === i ? {
                            background: `linear-gradient(135deg, ${BRANCH_COLORS[i % BRANCH_COLORS.length]}, ${BRANCH_COLORS[i % BRANCH_COLORS.length]}dd)`,
                            boxShadow: `0 8px 20px ${BRANCH_COLORS[i % BRANCH_COLORS.length]}44`,
                        } : {}}
                    >
                        <span className={`w-5 h-5 flex items-center justify-center rounded-lg text-[10px] transition-colors duration-300 ${topicIdx === i ? 'bg-white/20 text-white' : 'bg-slate-800 text-slate-500 group-hover:bg-slate-700 group-hover:text-slate-300'}`}>{i + 1}</span>
                        {name}
                    </motion.button>
                ))}
            </div>

            {/* Right arrow */}
            <button onClick={() => scroll('right')} className="flex-shrink-0 px-2 h-full flex items-center text-slate-500 hover:text-white transition-colors">
                <ChevronRight className="w-4 h-4" />
            </button>

            {/* Controls */}
            <div className="flex-shrink-0 flex items-center gap-1.5 pr-3 pl-1">
                <div className="w-px h-5 bg-white/10" />
                <span className="text-[10px] text-slate-500 font-mono">{topicIdx + 1}/28</span>
                <div className="w-px h-5 bg-white/10" />
                <button
                    onClick={toggleFullscreen}
                    title={isFullscreen ? 'Exit fullscreen' : 'Fullscreen'}
                    className="hidden md:flex items-center justify-center w-7 h-7 rounded-full text-slate-400 hover:text-white border border-white/10 hover:border-white/25 transition-all">
                    {isFullscreen
                        ? <Minimize2 className="w-3.5 h-3.5" />
                        : <Maximize2 className="w-3.5 h-3.5" />}
                </button>
            </div>
        </div>
    );
}

// ─── Main Component ────────────────────────────────────────────
export default function TopicMindMapView() {
    const { isFullscreen, setIsFullscreen } = useMindMapStore();
    const [topicIdx, setTopicIdx] = useState(0);
    const [collapsed, setCollapsed] = useState<Set<string>>(new Set());
    const [hovered, setHovered] = useState<string | null>(null);
    const [selected, setSelected] = useState<LayoutNode | null>(null);
    const [transform, setTransform] = useState({ x: 0, y: 0, scale: 1 });
    const [showGrid, setShowGrid] = useState(false);
    const dragRef = useRef<{ sx: number; sy: number; tx: number; ty: number } | null>(null);
    const touchRef = useRef<{ x: number; y: number; tx: number; ty: number } | null>(null);
    const canvasRef = useRef<HTMLDivElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const topic = ALL_PAGES_1_TO_28[topicIdx];

    const { root, all, svgW, svgH, offX, offY } = useMemo(
        () => layoutTopic(topic, collapsed), [topic, collapsed]
    );
    const nodeMap = useMemo(() => new Map(all.map(n => [n.id, n])), [all]);

    // Auto-fit: scale + center the SVG inside the canvas
    const fitView = useCallback(() => {
        const el = canvasRef.current;
        if (!el || svgW === 0 || svgH === 0) return;
        const cW = el.clientWidth;
        const cH = el.clientHeight;
        const scale = Math.max(0.65, (cW < 768)
            ? Math.min(cW / svgW, cH / svgH) * 1.3
            : Math.min(cW / svgW, cH / svgH) * 1.12
        );
        // Perfect centering: align root's SVG position with canvas center
        // Root center in SVG space is (root.x + offX, root.y + offY)
        const rootSVGX = (ROOT_W / 2) + offX;
        const rootSVGY = offY; // root.y is 0
        const x = cW / 2 - rootSVGX * scale;
        const y = cH / 2 - rootSVGY * scale;
        setTransform({ x, y, scale });
    }, [svgW, svgH, offX, offY]);

    // Fit on topic change (reset collapsed + selection too)
    useEffect(() => {
        setCollapsed(new Set());
        setSelected(null);
        // small delay to let the SVG re-render its new dimensions
        const id = setTimeout(fitView, 50);
        return () => clearTimeout(id);
    }, [topicIdx]); // eslint-disable-line react-hooks/exhaustive-deps

    // Fit on initial mount or whenever layout changes
    useEffect(() => { fitView(); }, [fitView]);

    // Keyboard nav (left/right arrow, Escape for fullscreen)
    useEffect(() => {
        const handler = (e: KeyboardEvent) => {
            if (e.key === 'ArrowRight') setTopicIdx(i => Math.min(27, i + 1));
            if (e.key === 'ArrowLeft') setTopicIdx(i => Math.max(0, i - 1));
            if (e.key === 'Escape' && isFullscreen) document.exitFullscreen?.();
        };
        window.addEventListener('keydown', handler);
        return () => window.removeEventListener('keydown', handler);
    }, [isFullscreen]);

    // Track browser fullscreen state to sync with store
    useEffect(() => {
        const handler = () => setIsFullscreen(!!document.fullscreenElement);
        document.addEventListener('fullscreenchange', handler);
        return () => document.removeEventListener('fullscreenchange', handler);
    }, [setIsFullscreen]);

    // Fullscreen toggle logic (browser-native)
    const toggleFullscreen = useCallback(() => {
        if (!document.fullscreenElement) {
            containerRef.current?.requestFullscreen().catch(() => { });
        } else {
            document.exitFullscreen();
        }
    }, []);

    const handleNodeClick = useCallback((n: LayoutNode) => {
        if (n.depth === 0) { setSelected(null); return; }
        if (!n.isLeaf) {
            setCollapsed(prev => {
                const next = new Set(prev);
                if (next.has(n.id)) next.delete(n.id); else next.add(n.id);
                return next;
            });
        }
        setSelected(prev => prev?.id === n.id ? null : n);
    }, []);

    // Pan
    const onMouseDown = useCallback((e: React.MouseEvent) => {
        if ((e.target as Element).closest('button, [data-panel]')) return;
        dragRef.current = { sx: e.clientX, sy: e.clientY, tx: transform.x, ty: transform.y };
    }, [transform]);
    const onMouseMove = useCallback((e: React.MouseEvent) => {
        const drag = dragRef.current; // capture before any async boundary
        if (!drag) return;
        setTransform(t => ({ ...t, x: drag.tx + e.clientX - drag.sx, y: drag.ty + e.clientY - drag.sy }));
    }, []);
    const onMouseUp = useCallback(() => { dragRef.current = null; }, []);

    // Zoom — attach as non-passive native listener so preventDefault() works
    useEffect(() => {
        const el = canvasRef.current;
        if (!el) return;
        const handler = (e: WheelEvent) => {
            e.preventDefault();
            setTransform(t => ({ ...t, scale: Math.min(3, Math.max(0.2, t.scale * (e.deltaY > 0 ? 0.9 : 1.1))) }));
        };
        el.addEventListener('wheel', handler, { passive: false });
        return () => el.removeEventListener('wheel', handler);
    }, []);

    // Touch
    const onTouchStart = (e: React.TouchEvent) => {
        const t = e.touches[0];
        touchRef.current = { x: t.clientX, y: t.clientY, tx: transform.x, ty: transform.y };
    };
    const onTouchMove = (e: React.TouchEvent) => {
        const touch = touchRef.current;
        if (!touch) return;
        const t = e.touches[0];
        setTransform(tr => ({ ...tr, x: touch.tx + t.clientX - touch.x, y: touch.ty + t.clientY - touch.y }));
    };
    const onTouchEnd = () => { touchRef.current = null; };

    const resetView = () => fitView();

    const branchName = selected && selected.branchId !== 'root'
        ? all.find(n => n.id === selected.branchId)?.label ?? ''
        : '';

    return (
        <div ref={containerRef} className="w-full h-full flex flex-col bg-[#0D1828] overflow-hidden select-none">

            {/* ── Tab bar ───────────────────────────────────── */}
            <AnimatePresence>
                {!isFullscreen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="w-full flex-shrink-0 z-20"
                    >
                        <TabBar
                            topicIdx={topicIdx}
                            setTopicIdx={setTopicIdx}
                            isFullscreen={isFullscreen}
                            toggleFullscreen={toggleFullscreen}
                            onShowGrid={() => setShowGrid(true)}
                        />
                    </motion.div>
                )}
            </AnimatePresence>

            {/* ── Topic Selection Grid (Mobile) ────────────── */}
            <AnimatePresence>
                {showGrid && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 20 }}
                        className="fixed inset-0 z-[100] bg-[#0A1220] flex flex-col p-4 md:hidden"
                    >
                        <div className="flex items-center justify-between mb-6">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-cyan-500/10 rounded-xl">
                                    <LayoutGrid className="w-5 h-5 text-cyan-400" />
                                </div>
                                <div>
                                    <h2 className="text-white font-bold text-base">Select Topic</h2>
                                    <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">28 Eras of Indian History</p>
                                </div>
                            </div>
                            <button
                                onClick={() => setShowGrid(false)}
                                className="w-10 h-10 flex items-center justify-center rounded-full bg-slate-800/50 text-slate-400 border border-white/5"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <div className="flex-1 overflow-y-auto grid grid-cols-2 gap-2 pb-8 pr-1 custom-scrollbar">
                            {PAGE_NAMES.map((name, i) => (
                                <button
                                    key={name}
                                    onClick={() => {
                                        setTopicIdx(i);
                                        setShowGrid(false);
                                    }}
                                    className={`relative flex flex-col items-start p-3 rounded-xl border transition-all active:scale-95 text-left ${topicIdx === i
                                        ? 'bg-cyan-500/20 border-cyan-500/50 text-white'
                                        : 'bg-white/2 border-white/5 text-slate-400 hover:border-white/20'
                                        }`}
                                >
                                    <span className={`text-[9px] font-black mb-1 px-1.5 py-0.5 rounded ${topicIdx === i ? 'bg-cyan-500 text-white' : 'bg-slate-800 text-slate-500'}`}>
                                        {String(i + 1).padStart(2, '0')}
                                    </span>
                                    <span className="text-[11px] font-bold leading-tight">{name}</span>
                                    {topicIdx === i && (
                                        <div className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]" />
                                    )}
                                </button>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* ── Canvas ────────────────────────────────────── */}
            <div ref={canvasRef} className="flex-1 overflow-hidden relative cursor-grab active:cursor-grabbing"
                onMouseDown={onMouseDown} onMouseMove={onMouseMove} onMouseUp={onMouseUp} onMouseLeave={onMouseUp}
                onTouchStart={onTouchStart} onTouchMove={onTouchMove} onTouchEnd={onTouchEnd}
                onClick={() => setSelected(null)}>

                <AnimatePresence mode="wait">
                    <motion.div key={topicIdx}
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        transition={{ duration: 0.18 }}
                        style={{
                            position: 'absolute', top: 0, left: 0,
                            transform: `translate(${transform.x}px,${transform.y}px) scale(${transform.scale})`,
                            transformOrigin: 'top left',
                            transition: dragRef.current ? 'none' : 'transform 0.08s ease-out',
                            willChange: 'transform',
                        }}>
                        <svg width={svgW} height={svgH} viewBox={`0 0 ${svgW} ${svgH}`} style={{ overflow: 'visible', display: 'block' }}>
                            {all.map(n => {
                                if (!n.parentId) return null;
                                const par = nodeMap.get(n.parentId);
                                if (!par) return null;
                                return <Connector key={`e-${n.id}`} parent={par} child={n} offX={offX} offY={offY} />;
                            })}
                            {[...all].sort((a, b) => b.depth - a.depth).map(n => (
                                <NodeBox key={n.id} n={n} offX={offX} offY={offY}
                                    centerSub={topic.centerSub}
                                    hovered={hovered} selected={selected?.id ?? null}
                                    onHover={setHovered} onClick={handleNodeClick} />
                            ))}
                        </svg>
                    </motion.div>
                </AnimatePresence>

                {/* ── Floating controls ────────────────────── */}
                <AnimatePresence>
                    {!isFullscreen && (
                        <motion.div
                            exit={{ opacity: 0, scale: 0.9 }}
                            className="absolute bottom-20 md:bottom-12 right-4 flex items-center gap-1 z-40"
                        >
                            <button onClick={resetView} title="Reset view"
                                className="h-8 px-3 rounded-full text-[10px] font-bold text-slate-400 border border-white/10 bg-slate-900/80 hover:text-white hover:border-white/25 transition-all backdrop-blur-md active:scale-95">
                                RESET
                            </button>
                            <button onClick={() => setTransform(t => ({ ...t, scale: Math.min(3, t.scale * 1.25) }))}
                                className="w-8 h-8 rounded-full flex items-center justify-center text-slate-400 border border-white/10 bg-slate-900/80 hover:text-white transition-all font-bold text-lg backdrop-blur-md active:scale-95">+</button>
                            <button onClick={() => setTransform(t => ({ ...t, scale: Math.max(0.2, t.scale * 0.8) }))}
                                className="w-8 h-8 rounded-full flex items-center justify-center text-slate-400 border border-white/10 bg-slate-900/80 hover:text-white transition-all font-bold text-lg backdrop-blur-md active:scale-95">−</button>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* ── Prev / Next topic buttons ────────────── */}
                <AnimatePresence>
                    {!isFullscreen && (
                        <>
                            <motion.button
                                initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
                                onClick={() => setTopicIdx(i => Math.max(0, i - 1))}
                                disabled={topicIdx === 0}
                                className="absolute left-2 top-1/2 -translate-y-1/2 z-40 w-8 h-8 rounded-full flex items-center justify-center text-slate-400 border border-white/10 bg-slate-900/80 hover:text-white transition-all backdrop-blur-md disabled:opacity-20">
                                <ChevronLeft className="w-4 h-4" />
                            </motion.button>
                            <motion.button
                                initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}
                                onClick={() => setTopicIdx(i => Math.min(27, i + 1))}
                                disabled={topicIdx === 27}
                                className="absolute right-2 top-1/2 -translate-y-1/2 z-40 w-8 h-8 rounded-full flex items-center justify-center text-slate-400 border border-white/10 bg-slate-900/80 hover:text-white transition-all backdrop-blur-md disabled:opacity-20">
                                <ChevronRight className="w-4 h-4" />
                            </motion.button>
                        </>
                    )}
                </AnimatePresence>

                {/* ── Exit Fullscreen Button (Only when in Fullscreen) ── */}
                <AnimatePresence>
                    {isFullscreen && (
                        <motion.button
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.8 }}
                            onClick={toggleFullscreen}
                            className="absolute top-4 right-4 z-[100] w-10 h-10 rounded-full bg-slate-900/90 border border-white/20 flex items-center justify-center text-cyan-400 shadow-2xl backdrop-blur-xl active:scale-90"
                        >
                            <Minimize2 className="w-5 h-5" />
                        </motion.button>
                    )}
                </AnimatePresence>

                {/* ── Detail panel ─────────────────────────── */}
                <AnimatePresence>
                    {selected && selected.depth > 0 && !isFullscreen ? (
                        <motion.div data-panel="true"
                            key={selected?.id}
                            initial={{ y: 80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 80, opacity: 0 }}
                            transition={{ duration: 0.25, type: 'spring', damping: 20 }}
                            className="absolute left-4 right-4 bottom-16 md:left-auto md:right-6 md:bottom-16 md:w-72 bg-[#131C31]/98 backdrop-blur-2xl border border-white/15 rounded-2xl shadow-[0_20px_60px_-15px_rgba(0,0,0,0.7)] overflow-hidden z-50"
                            style={{ borderColor: selected?.color + '44' }}
                            onClick={e => e.stopPropagation()}>
                            <div className="h-1.5 w-full" style={{ background: selected?.color }} />
                            <div className="px-4 pt-3 pb-4">
                                <div className="flex items-start justify-between gap-2 mb-2">
                                    <div>
                                        {branchName && (
                                            <p className="text-[10px] font-bold uppercase tracking-widest mb-1"
                                                style={{ color: selected?.color }}>{branchName}</p>
                                        )}
                                        <p className="text-white font-semibold text-sm leading-snug">{selected?.label}</p>
                                    </div>
                                    <button onClick={() => setSelected(null)} className="text-slate-500 hover:text-white transition-colors flex-shrink-0 mt-0.5">
                                        <X className="w-4 h-4" />
                                    </button>
                                </div>
                                <div className="flex items-center gap-2 mt-3">
                                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold border"
                                        style={{ borderColor: selected?.color + '66', color: selected?.color, background: selected?.color + '15' }}>
                                        {selected?.depth === 1 ? 'Branch' : 'Leaf'}
                                    </span>
                                    <span className="text-slate-500 text-[10px]">{topic.centerLabel} → {branchName || selected?.label}</span>
                                </div>
                                {selected && !selected.isLeaf && (
                                    <p className="text-slate-500 text-[10px] mt-2">Click branch again to {collapsed.has(selected.id) ? 'expand' : 'collapse'} leaves</p>
                                )}
                            </div>
                        </motion.div>
                    ) : null}
                </AnimatePresence>
            </div>

            {/* ── Footer / Controls HUD ── */}
            <AnimatePresence>
                {!isFullscreen && (
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 30 }}
                        className="w-full flex-shrink-0"
                    >
                        {/* ── Footer (only md+) ────────────────────────── */}
                        <div className="hidden md:flex flex-shrink-0 items-center justify-center gap-4 py-2 text-slate-500 text-[10px] font-semibold border-t border-white/5 bg-[#0D1828]/80 backdrop-blur-md">
                            <span className="flex items-center gap-1"><Maximize2 className="w-3 h-3" /> arrow keys to switch</span><span>•</span>
                            <span>Drag to pan</span><span>•</span>
                            <span>Scroll to zoom</span><span>•</span>
                            <span>Click branch to expand/collapse</span>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

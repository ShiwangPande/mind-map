import { useMindMapStore } from '@/store/useMindMapStore';
import { initialNodes } from '@/data/historyData';
import { motion } from 'framer-motion';
import { Calendar, ChevronRight } from 'lucide-react';

export default function TimelineView() {
    const { setSelectedNode, selectedNode, searchQuery } = useMindMapStore();

    const getCategoryColor = (cat: string) => {
        switch (cat) {
            case 'phase': return 'bg-yellow-500';
            case 'revolt': return 'bg-red-500';
            case 'reform': return 'bg-purple-500';
            case 'congress': return 'bg-blue-500';
            case 'gandhi': return 'bg-green-500';
            case 'war': return 'bg-orange-500';
            case 'act': return 'bg-cyan-500';
            default: return 'bg-indigo-500';
        }
    };

    // Parse and sort nodes
    const timelineEvents = initialNodes
        .filter(node => node.id !== 'modern-history-root' && node.data.category !== 'phase')
        .map(node => {
            let year = 9999;
            let displayYear = '';
            let displayTitle = node.data.label;

            const yearMatch = node.data.label.match(/^(.*?)\s*\((.*?)\)$/);
            if (yearMatch) {
                displayTitle = yearMatch[1].trim();
                displayYear = yearMatch[2].trim();
                // Extract first 4 digits as sortable year
                const foundYear = displayYear.match(/\d{4}/);
                if (foundYear) {
                    year = parseInt(foundYear[0], 10);
                }
            }

            return { ...node, displayTitle, displayYear, sortYear: year };
        })
        .filter(event => {
            // Apply search filter if active
            if (!searchQuery) return true;
            return event.displayTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
                event.displayYear.includes(searchQuery);
        })
        .sort((a, b) => a.sortYear - b.sortYear);

    return (
        <div className="w-full h-full overflow-y-auto bg-[#0f172a] pt-4 md:pt-32 pb-24 px-4 md:px-12 custom-scrollbar flex justify-center">
            <div className="max-w-4xl w-full relative">
                {/* Vertical Line */}
                <div className="absolute left-8 top-0 bottom-0 w-px bg-slate-700/50 hidden md:block" />

                <div className="flex flex-col gap-6 relative z-10 w-full">
                    {timelineEvents.map((event, index) => {
                        const isSelected = selectedNode?.id === event.id;

                        return (
                            <motion.div
                                key={event.id}
                                initial={{ opacity: 0, scale: 0.95, y: 40 }}
                                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                                viewport={{ once: true, margin: "-40px" }}
                                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                                onClick={() => setSelectedNode(event as any)}
                                className={`flex flex-col md:flex-row gap-6 md:gap-16 items-start group cursor-pointer w-full
                                    ${isSelected ? 'opacity-100' : 'opacity-80 hover:opacity-100'}
                                `}
                            >
                                {/* Timeline Node/Year Container */}
                                <div className="flex items-center gap-6 shrink-0 md:w-56 pt-2">
                                    <div className={`hidden md:flex items-center justify-center w-5 h-5 rounded-full border-2 z-10 transition-all duration-500 relative -left-[1px]
                                        ${isSelected ? 'bg-accent-cyan border-accent-cyan shadow-[0_0_20px_rgba(6,182,212,0.8)] scale-150' : 'bg-slate-800 border-white/20 group-hover:border-accent-cyan/50 group-hover:scale-125'}
                                    `} />
                                    <div className="flex flex-col items-start pl-2">
                                        <span className={`font-black text-3xl md:text-4xl tracking-wider transition-colors duration-300
                                            ${isSelected ? 'text-accent-cyan drop-shadow-[0_0_10px_rgba(6,182,212,0.5)]' : 'text-slate-300 group-hover:text-white'}
                                        `}>
                                            {event.displayYear || 'Unknown'}
                                        </span>
                                    </div>
                                </div>

                                {/* Event Card */}
                                <div className={`flex-1 glassmorphism-dark p-6 md:p-8 rounded-2xl border transition-all duration-500 w-full relative overflow-hidden
                                    ${isSelected
                                        ? 'border-accent-cyan bg-slate-800/80 shadow-[0_10px_40px_rgba(6,182,212,0.2)] scale-[1.02] -translate-y-1'
                                        : 'border-white/5 hover:border-white/20 hover:bg-slate-800/50 hover:-translate-y-1.5 hover:shadow-[0_10px_30px_rgba(0,0,0,0.5)]'}
                                `}>
                                    {/* Category Color Bar */}
                                    <div className={`absolute left-0 top-0 bottom-0 w-1.5 ${getCategoryColor(event.data.category)} opacity-80`} />

                                    <div className="flex justify-between items-start gap-4 mb-3">
                                        <h3 className={`text-xl md:text-2xl font-bold leading-snug tracking-wide
                                            ${isSelected ? 'text-white' : 'text-slate-200'}
                                        `}>
                                            {event.displayTitle}
                                        </h3>
                                        <div className={`p-2 rounded-full transition-transform duration-300
                                            ${isSelected ? 'bg-accent-cyan text-slate-900 rotate-90 scale-110' : 'bg-white/5 text-slate-400 group-hover:bg-white/10 group-hover:text-white'}
                                        `}>
                                            <ChevronRight className="w-5 h-5" />
                                        </div>
                                    </div>

                                    {/* Excerpt */}
                                    {event.data.description && (
                                        <p className="text-slate-400 line-clamp-2 leading-relaxed text-[15px]">
                                            {event.data.description.split('\n')[0].replace(/^[-•]\s*/, '')}
                                        </p>
                                    )}
                                </div>
                            </motion.div>
                        );
                    })}

                    {timelineEvents.length === 0 && (
                        <div className="text-center text-slate-400 py-20">
                            No events found matching your search.
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

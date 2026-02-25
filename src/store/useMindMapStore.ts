import { create } from 'zustand';
import { initialNodes } from '../data/historyData';

export interface HistoryNode {
    id: string;
    data: {
        label: string;
        category?: string;
        description?: string;
        depth?: number;
    };
}

interface MindMapState {
    nodes: HistoryNode[];
    selectedNode: HistoryNode | null;
    searchQuery: string;
    appMode: 'topic' | 'timeline';
    isFullscreen: boolean;
    setSelectedNode: (node: HistoryNode | null) => void;
    setSearchQuery: (query: string) => void;
    setAppMode: (mode: 'topic' | 'timeline') => void;
    setIsFullscreen: (val: boolean) => void;
}

export const useMindMapStore = create<MindMapState>((set) => ({
    nodes: initialNodes,
    selectedNode: null,
    searchQuery: '',
    appMode: 'topic',
    isFullscreen: false,

    setSelectedNode: (node) => set({ selectedNode: node }),
    setSearchQuery: (query) => set({ searchQuery: query }),
    setAppMode: (mode) => set({ appMode: mode }),
    setIsFullscreen: (val) => set({ isFullscreen: val }),
}));

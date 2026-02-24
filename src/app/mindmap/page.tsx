"use client";

import dynamic from 'next/dynamic';
import { Suspense } from 'react';
import { Loader2 } from 'lucide-react';

// Dynamically import the canvas to avoid SSR hydration issues with React Flow
const MindMapCanvas = dynamic(
    () => import('@/components/MindMap/MindMapCanvas'),
    {
        ssr: false,
        loading: () => (
            <div className="w-full h-screen flex flex-col items-center justify-center bg-background text-accent-cyan">
                <Loader2 className="w-10 h-10 animate-spin mb-4" />
                <p className="text-slate-400 font-medium">Loading History Engine...</p>
            </div>
        )
    }
);

export default function MindMapPage() {
    return (
        <main className="w-full h-screen overflow-hidden">
            <Suspense fallback={
                <div className="w-full h-screen flex items-center justify-center bg-background">
                    <Loader2 className="w-8 h-8 animate-spin text-accent-cyan" />
                </div>
            }>
                <MindMapCanvas />
            </Suspense>
        </main>
    );
}

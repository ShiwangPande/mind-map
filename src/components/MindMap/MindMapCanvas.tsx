import { useState } from 'react';
import { useMindMapStore } from '@/store/useMindMapStore';
import TopControls from './TopControls';
import TimelineView from './TimelineView';
import dynamic from 'next/dynamic';

const TopicMindMapView = dynamic(() => import('./TopicMindMapView'), { ssr: false });

export default function MindMapCanvas() {
    const { appMode } = useMindMapStore();

    return (
        <div className="w-full h-screen flex flex-col bg-background">
            <TopControls />

            <div className="flex-1 relative overflow-hidden">
                {appMode === 'topic' ? (
                    <TopicMindMapView />
                ) : (
                    <TimelineView />
                )}
            </div>
        </div>
    );
}

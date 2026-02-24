"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, BrainCircuit } from "lucide-react";

export default function HomePage() {
  return (
    <main className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-background">
      {/* Background decorative elements with animation */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
          x: [0, 50, 0],
          y: [0, -30, 0]
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-accent-indigo/30 rounded-full blur-[120px] -z-10 mix-blend-screen"
      />
      <motion.div
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.2, 0.4, 0.2],
          x: [0, -40, 0],
          y: [0, 40, 0]
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-accent-cyan/20 rounded-full blur-[150px] -z-10 mix-blend-screen"
      />

      <div className="absolute inset-0 bg-[url('/noise.png')] opacity-[0.03] mix-blend-overlay pointer-events-none -z-10"></div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="z-10 text-center px-4 max-w-5xl"
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.7, type: "spring" }}
          className="inline-flex items-center justify-center mb-8 p-5 rounded-2xl glassmorphism border border-white/10 shadow-[0_0_40px_rgba(6,182,212,0.15)]"
        >
          <BrainCircuit className="w-14 h-14 text-accent-cyan drop-shadow-[0_0_15px_rgba(6,182,212,0.5)]" />
        </motion.div>

        <h1 className="text-6xl md:text-8xl font-extrabold tracking-tight mb-8 leading-tight">
          <span className="bg-clip-text text-transparent bg-gradient-to-br from-white via-slate-200 to-slate-500">
            Visual History Engine
          </span>
          <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-cyan via-blue-500 to-accent-indigo">
            for SSC CGL
          </span>
        </h1>

        <p className="text-xl md:text-2xl text-slate-300/90 font-light mb-12 max-w-3xl mx-auto leading-relaxed">
          Master Modern India history through interactive, zoomable mind maps. Discover connections, understand causes and effects, and retain complex information with our intuitive visual learning platform.
        </p>

        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="inline-block relative group"
        >
          <div className="absolute -inset-1 bg-gradient-to-r from-accent-cyan to-accent-indigo rounded-full blur opacity-40 group-hover:opacity-75 transition duration-500"></div>
          <Link
            href="/mindmap"
            className="relative flex items-center gap-3 px-10 py-5 bg-white text-slate-900 font-bold text-lg rounded-full hover:bg-slate-50 transition-all duration-300"
          >
            Explore Mind Maps
            <ArrowRight className="w-6 h-6" />
          </Link>
        </motion.div>
      </motion.div>
    </main>
  );
}

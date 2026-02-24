"use client";

import { useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { AlertCircle, RotateCcw } from "lucide-react";

export default function Error({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        // Log the error to an error reporting service
        console.error(error);
    }, [error]);

    return (
        <main className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-background">
            {/* Background decorative elements */}
            <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-red-500/10 rounded-full blur-[120px] -z-10 mix-blend-screen" />
            <div className="absolute inset-0 bg-[url('/noise.png')] opacity-[0.03] mix-blend-overlay pointer-events-none -z-10"></div>

            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="z-10 text-center px-4 max-w-md"
            >
                <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.2, duration: 0.5, type: "spring" }}
                    className="inline-flex items-center justify-center mb-6 p-4 rounded-2xl glassmorphism border border-red-500/20 shadow-[0_0_30px_rgba(239,68,68,0.15)] bg-red-500/5"
                >
                    <AlertCircle className="w-12 h-12 text-red-500 drop-shadow-[0_0_10px_rgba(239,68,68,0.5)]" />
                </motion.div>

                <h1 className="text-4xl font-bold tracking-tight mb-4 text-white">
                    Something went wrong!
                </h1>

                <p className="text-lg text-slate-400 font-light mb-8 leading-relaxed">
                    An unexpected error has occurred. We apologize for the inconvenience.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => reset()}
                        className="flex items-center gap-2 px-8 py-3 bg-white text-slate-900 font-medium rounded-full hover:bg-slate-100 transition-colors w-full sm:w-auto justify-center"
                    >
                        <RotateCcw className="w-5 h-5" />
                        Try again
                    </motion.button>

                    <motion.div
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="w-full sm:w-auto"
                    >
                        <Link
                            href="/"
                            className="flex items-center gap-2 px-8 py-3 bg-transparent border border-slate-700 text-white font-medium rounded-full hover:bg-slate-800 transition-colors w-full justify-center"
                        >
                            Go to Homepage
                        </Link>
                    </motion.div>
                </div>
            </motion.div>
        </main>
    );
}

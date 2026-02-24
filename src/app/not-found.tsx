import Link from "next/link";
import { SearchX, Home } from "lucide-react";

export default function NotFound() {
    return (
        <main className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-background">
            {/* Background decorative elements */}
            <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-accent-indigo/20 rounded-full blur-[120px] -z-10 mix-blend-screen" />
            <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-accent-cyan/10 rounded-full blur-[120px] -z-10 mix-blend-screen" />
            <div className="absolute inset-0 bg-[url('/noise.png')] opacity-[0.03] mix-blend-overlay pointer-events-none -z-10"></div>

            <div className="z-10 text-center px-4 max-w-md animate-in fade-in slide-in-from-bottom-8 duration-700 ease-out">
                <div className="inline-flex items-center justify-center mb-6 p-4 rounded-2xl glassmorphism border border-white/5 shadow-[0_0_30px_rgba(6,182,212,0.1)]">
                    <SearchX className="w-12 h-12 text-slate-400" />
                </div>

                <h1 className="text-7xl font-extrabold tracking-tight mb-2 text-transparent bg-clip-text bg-gradient-to-br from-white to-slate-500">
                    404
                </h1>
                <h2 className="text-2xl font-semibold text-white mb-4">Page Not Found</h2>

                <p className="text-lg text-slate-400 font-light mb-8 leading-relaxed">
                    The historical era you are looking for does not exist in our archives or has been moved.
                </p>

                <div className="inline-block relative group">
                    <div className="absolute -inset-1 bg-gradient-to-r from-accent-cyan to-accent-indigo rounded-full blur/75 opacity-20 group-hover:opacity-50 transition duration-500"></div>
                    <Link
                        href="/"
                        className="relative flex items-center gap-2 px-8 py-4 glassmorphism border-white/10 text-white font-medium rounded-full hover:bg-white/10 transition-colors"
                    >
                        <Home className="w-5 h-5" />
                        Back to Homepage
                    </Link>
                </div>
            </div>
        </main>
    );
}

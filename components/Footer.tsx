import React from 'react';

export default function Footer() {
    return (
        <footer className="relative z-10 mt-auto border-t border-slate-200/60 bg-white/30 backdrop-blur-sm">
            {/* Added mt-auto and z-10 to prevent disappearing */}
            <div className="max-w-6xl mx-auto px-6 py-12">
                <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
                    <div className="text-center md:text-left">
                        <p className="text-sm font-semibold text-slate-900">
                            Daniel Mathebula
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                            Full‑stack Engineer • Building for the future.
                        </p>
                    </div>

                    <div className="flex gap-4 text-xs font-medium text-slate-500">
                        <span>Next.js</span>
                        <span className="text-slate-300">•</span>
                        <span>Tailwind v4</span>
                        <span className="text-slate-300">•</span>
                        <span>Cloudflare</span>
                    </div>

                    <p className="text-xs text-slate-400">
                        &copy; {new Date().getFullYear()} All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}

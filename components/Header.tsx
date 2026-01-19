import Link from 'next/link';
import React from 'react';

export default function Header() {
    return (
        <header className="sticky top-0 z-50 w-full border-b border-slate-200/60 bg-white/70 backdrop-blur-md">
            {/* Changed container to match page width */}
            <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
                <Link href="/" className="group flex items-center gap-2 text-xl font-bold tracking-tight text-slate-900">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900 text-white transition-all group-hover:bg-indigo-600">
                        D
                    </span>
                    <span className="hidden sm:inline">Daniel Mathebula</span>
                </Link>

                <nav className="flex items-center gap-6 text-sm font-medium">
                    <Link href="/projects" className="text-slate-600 transition-colors hover:text-indigo-600">
                        Projects
                    </Link>
                    <a 
                        href="mailto:itwizz26@gmail.com?subject=CloudFlare: Your Portfolio Inquiry&body=[Please write your message here]" 
                        className="rounded-full bg-slate-900 px-4 py-2 text-white transition-all hover:bg-indigo-600 hover:shadow-lg hover:shadow-indigo-200"
                    >
                        Hire Me
                    </a>
                </nav>
            </div>
        </header>
    );
}

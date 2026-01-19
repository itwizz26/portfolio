import React, { useState, useMemo } from 'react';
import Head from 'next/head';
import { motion, AnimatePresence } from 'framer-motion';
import projects from '../../data/projects';
import ProjectCard from '../../components/ProjectCard';

export default function ProjectsPage() {
    const [isFilterOpen, setIsFilterOpen] = useState(false);
    const [search, setSearch] = useState('');
    const [activeTech, setActiveTech] = useState('All');
    const [activeYear, setActiveYear] = useState('All');

    // --- Data Processing ---
    const allTech = useMemo(() => {
        const techs = new Set(['All']);
        projects.forEach(p => p.tech.forEach(t => techs.add(t)));
        return Array.from(techs).sort();
    }, []);

    const allYears = useMemo(() => {
        const years = new Set(['All']);
        projects.forEach(p => { if (p.year) years.add(p.year) });
        return Array.from(years).sort((a, b) => b.localeCompare(a));
    }, []);

    const filteredProjects = useMemo(() => {
        return projects.filter(p => {
            const matchesSearch = p.title.toLowerCase().includes(search.toLowerCase()) || 
                                 p.tech.some(t => t.toLowerCase().includes(search.toLowerCase())) ||
                                 p.excerpt.toLowerCase().includes(search.toLowerCase());
            const matchesTech = activeTech === 'All' || p.tech.includes(activeTech);
            const matchesYear = activeYear === 'All' || p.year === activeYear;
            return matchesSearch && matchesTech && matchesYear;
        });
    }, [search, activeTech, activeYear]);

    return (
        <div className="max-w-6xl mx-auto py-8">
            <Head>
                <title>Projects | Daniel Mathebula</title>
                <meta name="description" content="A detailed archive of my engineering projects and case studies." />
            </Head>

            {/* --- Header & Toggle --- */}
            <section className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                    <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight mb-2">
                        Project Archive
                    </h1>
                    <p className="text-slate-500 font-medium">
                        Showing {filteredProjects.length} of {projects.length} curated works
                    </p>
                </div>

                <button 
                    onClick={() => setIsFilterOpen(!isFilterOpen)}
                    className={`flex items-center gap-2 px-6 py-3 rounded-full font-bold text-sm transition-all shadow-sm border ${
                        isFilterOpen 
                        ? 'bg-slate-900 text-white border-slate-900' 
                        : 'bg-white text-slate-700 border-slate-200 hover:border-indigo-600 hover:text-indigo-600'
                    }`}
                >
                    {isFilterOpen ? (
                        <><span>✕</span> Hide Filters</>
                    ) : (
                        <><span>🔍</span> Search & Filter</>
                    )}
                </button>
            </section>

            {/* --- Collapsible Filter Panel --- */}
            <AnimatePresence>
                {isFilterOpen && (
                    <motion.div 
                        initial={{ height: 0, opacity: 0, marginBottom: 0 }}
                        animate={{ height: 'auto', opacity: 1, marginBottom: 48 }}
                        exit={{ height: 0, opacity: 0, marginBottom: 0 }}
                        className="overflow-hidden"
                    >
                        <div className="bg-white/60 backdrop-blur-md p-8 rounded-3xl border border-slate-200 shadow-xl shadow-slate-200/50 space-y-8">
                            
                            {/* Large Search Bar */}
                            <div className="relative">
                                <input 
                                    type="text"
                                    placeholder="Search projects, technologies, or keywords..."
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    className="w-full pl-14 pr-6 py-5 rounded-2xl border-2 border-slate-100 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all text-xl bg-slate-50/50 placeholder:text-slate-400"
                                />
                                <span className="absolute left-6 top-5 text-2xl">🔍</span>
                            </div>

                            <div className="grid grid-cols-1 gap-8">
                                {/* Year Filters */}
                                <div>
                                    <label className="block text-[10px] uppercase tracking-widest font-black text-slate-400 mb-4">
                                        Release Year
                                    </label>
                                    <div className="flex flex-wrap gap-2">
                                        {allYears.map(year => (
                                            <button
                                                key={year}
                                                onClick={() => setActiveYear(year)}
                                                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                                                    activeYear === year 
                                                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200' 
                                                    : 'bg-white text-slate-600 border border-slate-200 hover:border-indigo-400'
                                                }`}
                                            >
                                                {year}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Tech Filters */}
                                <div>
                                    <label className="block text-[10px] uppercase tracking-widest font-black text-slate-400 mb-4">
                                        Technologies Used
                                    </label>
                                    <div className="flex flex-wrap gap-2">
                                        {allTech.map(tech => (
                                            <button
                                                key={tech}
                                                onClick={() => setActiveTech(tech)}
                                                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                                                    activeTech === tech 
                                                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200' 
                                                    : 'bg-white text-slate-600 border border-slate-200 hover:border-indigo-400'
                                                }`}
                                            >
                                                {tech}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* --- Results Grid --- */}
            <motion.div layout className="grid gap-8 grid-cols-1 md:grid-cols-2">
                <AnimatePresence mode="popLayout">
                    {filteredProjects.map(p => (
                        <motion.div
                            key={p.slug}
                            layout
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            transition={{ duration: 0.3 }}
                        >
                            <ProjectCard {...p} />
                        </motion.div>
                    ))}
                </AnimatePresence>
            </motion.div>

            {/* --- Empty State --- */}
            {filteredProjects.length === 0 && (
                <div className="py-32 text-center bg-white/30 rounded-3xl border border-dashed border-slate-300">
                    <p className="text-4xl mb-4">🕵️‍♂️</p>
                    <h3 className="text-xl font-bold text-slate-900">No matching projects found</h3>
                    <p className="text-slate-500 mb-8">Try clearing your filters or searching for something else.</p>
                    <button 
                        onClick={() => {setSearch(''); setActiveTech('All'); setActiveYear('All');}}
                        className="px-8 py-3 bg-indigo-600 text-white rounded-full font-bold shadow-lg hover:bg-indigo-700 transition-all"
                    >
                        Reset All Filters
                    </button>
                </div>
            )}
        </div>
    );
}

import type { GetStaticProps } from 'next';
import Link from 'next/link';
import projects from '../data/projects';
import ProjectCard from '../components/ProjectCard';
import { motion } from 'framer-motion';
import Image from 'next/image';

export default function Home() {
    const top = projects.slice(0, 4);

    // Grouping skills makes you look more organized/specialized
    const skillGroups = [
        { category: "Backend", items: ["Java", "Spring Boot", "Python", "PHP", "Node.js"] },
        { category: "Frontend", items: ["React", "Next.js", "Tailwind CSS", "TypeScript"] },
        { category: "Data & AI", items: ["PostgreSQL", "MongoDB", "OpenAI API", "Vector DBs"] },
        { category: "DevOps", items: ["Docker", "AWS", "Cloudflare", "CI/CD"] }
    ];

    return (
        <div className="py-12">
            {/* Hero Section */}
            <section className="mb-20">
                <motion.span 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-indigo-600 font-bold tracking-widest text-xs uppercase"
                >
                    Available for select projects
                </motion.span>
                <h1 className="mt-4 text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900">
                    Hi — I'm <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">Daniel Mathebula</span>
                </h1>
                <p className="mt-6 text-xl text-slate-600 max-w-2xl leading-relaxed">
                    Full-stack engineer specializing in building <span className="text-slate-900 font-medium">resilient APIs</span>, AI integrations, and pragmatic UIs.
                </p>
                <div className="mt-10 flex items-center gap-4">
                    <Link href="/projects" className="px-6 py-3 bg-slate-900 text-white font-semibold rounded-full hover:bg-indigo-600 transition-all shadow-lg shadow-indigo-200">
                        Explore Work
                    </Link>
                    {/* LinkedIn Bio Link / Social */}
                    <a href="https://www.linkedin.com/in/daniel-mathebula" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-6 py-3 text-slate-600 font-semibold hover:text-indigo-600 transition-colors">
                        LinkedIn ↗
                    </a>
                </div>
            </section>

            {/* Bio & Skills Section */}
            <section className="mb-20 grid grid-cols-1 md:grid-cols-12 gap-12 items-start border-y border-slate-200/60 py-16">
                
                {/* Profile Image Column */}
                <div className="md:col-span-4 lg:col-span-3">
                    <div className="relative group">
                        {/* Decorative background element */}
                        <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-violet-500 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
                        
                        <div className="relative aspect-square overflow-hidden rounded-2xl border-4 border-white shadow-2xl">
                            <img 
                                src="/profile.jpg" 
                                alt="Daniel Mathebula" 
                                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                            />
                        </div>
                    </div>
                </div>

                {/* Bio & Skills Cloud Column */}
                <div className="md:col-span-8 lg:col-span-9 space-y-10">
                    <div>
                        <h2 className="text-sm uppercase tracking-[0.2em] font-black text-slate-400 mb-6">About Me</h2>
                        <div className="space-y-4 text-lg text-slate-700 leading-relaxed">
                            <p>
                                I am a passionate Full‑stack Engineer with a deep interest in distributed systems and AI. My journey has been driven by a desire to solve complex problems through clean, maintainable code.
                            </p>
                            <p>
                                Currently, I'm focused on bridge-building between legacy enterprise systems and modern AI architectures.
                            </p>
                        </div>
                    </div>

                    {/* Skills Cloud */}
                    <div>
                        <h3 className="text-sm uppercase tracking-[0.2em] font-black text-slate-400 mb-6">Technical Toolset</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            {skillGroups.map((group) => (
                                <div key={group.category} className="space-y-3">
                                    <h4 className="text-xs font-bold text-slate-900 uppercase">{group.category}</h4>
                                    <div className="flex flex-wrap gap-2">
                                        {group.items.map((skill) => (
                                            <span 
                                                key={skill} 
                                                className="px-3 py-1 bg-white border border-slate-200 rounded-md text-xs font-medium text-slate-600 shadow-sm hover:border-indigo-300 hover:text-indigo-600 transition-colors"
                                            >
                                                {skill}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Projects Section */}
            <section>
                <div className="flex items-center justify-between mb-8">
                    <h2 className="text-2xl font-bold text-slate-800">Featured Projects</h2>
                    <Link href="/projects" className="text-sm font-medium text-indigo-600 hover:text-indigo-500">
                        View all projects →
                    </Link>
                </div>
                <div className="grid gap-6 grid-cols-1 md:grid-cols-2">
                    {top.map(p => (
                        <ProjectCard key={p.slug} {...p} />
                    ))}
                </div>
            </section>
        </div>
    );
}

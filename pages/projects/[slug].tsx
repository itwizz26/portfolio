import { GetStaticPaths, GetStaticProps } from 'next';
import projects, { Project } from '../../data/projects';
import Link from 'next/link';
import { motion } from 'framer-motion';
import Head from 'next/head';

type Props = {
    project: Project | null;
};

export default function ProjectPage({ project }: Props) {
    if (!project) return (
        <div className="flex h-96 items-center justify-center text-slate-500">
            Project not found
        </div>
    );

    return (
        <div className="max-w-6xl mx-auto py-8">
            <Head>
                <title>{project.title} | Daniel Mathebula</title>
            </Head>

            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
            >
                {/* Navigation Breadcrumb */}
                <Link href="/projects" className="group mb-8 inline-flex items-center text-sm font-medium text-slate-500 hover:text-indigo-600 transition-colors">
                    <span className="mr-2 transition-transform group-hover:-translate-x-1">←</span>
                    Back to all projects
                </Link>

                {/* Header Section */}
                <header className="mb-12">
                    <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
                        {project.title}
                    </h1>
                    <div className="flex flex-wrap gap-3 text-sm font-medium">
                        <span className="px-3 py-1 bg-indigo-50 text-indigo-700 rounded-full border border-indigo-100">
                            {project.role}
                        </span>
                        <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full">
                            {project.company}
                        </span>
                        <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full">
                            {project.year}
                        </span>
                    </div>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    {/* Main Content Area */}
                    <div className="lg:col-span-2 space-y-10">
                        <section>
                            <h3 className="text-xl font-bold text-slate-900 mb-3">The Summary</h3>
                            <p className="text-slate-600 leading-relaxed italic border-l-4 border-indigo-500 pl-4 bg-indigo-50/30 py-2">
                                {project.excerpt}
                            </p>
                        </section>

                        <section>
                            <h3 className="text-xl font-bold text-slate-900 mb-3">The Impact</h3>
                            <p className="text-slate-600 leading-relaxed">
                                {project.impact}
                            </p>
                        </section>
                    </div>

                    {/* Sidebar Area */}
                    <aside className="space-y-8">
                        <div>
                            <h4 className="text-xs uppercase tracking-widest font-bold text-slate-400 mb-4">
                                Technologies
                            </h4>
                            <div className="flex flex-wrap gap-2">
                                {project.tech.map((t) => (
                                    <span key={t} className="px-2 py-1 bg-white border border-slate-200 text-slate-700 text-xs font-semibold rounded shadow-sm">
                                        {t}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <div>
                            <h4 className="text-xs uppercase tracking-widest font-bold text-slate-400 mb-4">
                                Proof of Work
                            </h4>
                            <ul className="space-y-3">
                                {project.proofLinks.map((l) => (
                                    <li key={l.url}>
                                        <a 
                                            href={l.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="group flex items-center text-sm font-semibold text-indigo-600 hover:text-indigo-800 transition-colors"
                                        >
                                            <span className="truncate">{l.title}</span>
                                            <span className="ml-2 opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-1">↗</span>
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </aside>
                </div>

                {/* Bottom CTA */}
                <div className="mt-16 pt-8 border-t border-slate-200 text-center">
                    <p className="text-slate-500 text-sm mb-4">Interested in how I built this?</p>
                    <a href="mailto:itwizz26@gmail.com?subject=CloudFlare: Your Portfolio Inquiry&body=[Please write your message here]" className="inline-flex items-center font-bold text-indigo-600 hover:underline">
                        Discuss this project <span className="ml-2">→</span>
                    </a>
                </div>
            </motion.div>
        </div>
    );
}

export const getStaticPaths: GetStaticPaths = async () => {
    const paths = projects.map(p => ({ params: { slug: p.slug } }));
    return { paths, fallback: false };
};

export const getStaticProps: GetStaticProps = async ({ params }) => {
    const slug = params?.slug as string;
    const project = projects.find(p => p.slug === slug) || null;
    return { props: { project } };
};

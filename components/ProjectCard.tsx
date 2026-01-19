import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

type Props = {
  slug: string;
  title: string;
  year?: string;
  tech: string[];
  excerpt: string;
};

export default function ProjectCard({ slug, title, year, tech, excerpt }: Props) {
    return (
        <motion.article 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="group relative border border-slate-200 rounded-xl p-6 bg-white/70 backdrop-blur-md shadow-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-1 hover:border-indigo-200"
        >
            <div className="flex justify-between items-start mb-2">
                <h3 className="text-xl font-bold text-slate-800 group-hover:text-indigo-600 transition-colors">
                    <Link href={`/projects/${slug}`}>
                        {title}
                    </Link>
                </h3>
                <span className="text-xs font-medium text-slate-400 bg-slate-100 px-2 py-1 rounded">
                    {year}
                </span>
            </div>
            
            <div className="flex flex-wrap gap-2 mb-4">
                {tech.map(t => (
                    <span key={t} className="text-[10px] uppercase tracking-wider font-bold text-indigo-500 bg-indigo-50 px-2 py-0.5 rounded">
                        {t}
                    </span>
                ))}
            </div>

            <p className="text-slate-600 leading-relaxed text-sm mb-6">
                {excerpt}
            </p>
            
            <Link href={`/projects/${slug}`} className="inline-flex items-center text-sm font-semibold text-indigo-600">
                View Case Study 
                <span className="ml-1 transition-transform group-hover:translate-x-1">→</span>
            </Link>
        </motion.article>
    );
}

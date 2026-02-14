import { ExternalLink } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface Project {
    title: string;
    description: string;
    category: string;
    logo: string;
    url: string;
    bgGradient: string;
}

export default function OurWork() {
    const { ref, isVisible } = useScrollReveal<HTMLElement>();

    const projects: Project[] = [
        {
            title: 'Unique Brothers',
            description: 'A comprehensive digital service centre & LED design studio website for Unique Brothers, Nagapattinam — featuring service showcases, customer engagement, and modern responsive design.',
            category: 'Website Development',
            logo: 'https://uniquebrothers.site/logo.png',
            url: 'https://uniquebrothers.site',
            bgGradient: 'from-violet-600/20 via-purple-600/10 to-indigo-600/20',
        },
    ];

    return (
        <section ref={ref} id="our-work" className={`py-24 bg-surface-light dark:bg-[#0B1120] relative transition-colors duration-300 reveal reveal-up ${isVisible ? 'reveal-visible' : ''}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-text-main-light dark:text-white mb-4">
                        Our Work
                    </h2>
                    <p className="text-lg text-text-muted-light dark:text-slate-400">
                        Real projects, real results. Here's what we've built for our clients.
                    </p>
                </div>

                {/* Projects Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <a
                            key={index}
                            href={project.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group block rounded-2xl overflow-hidden bg-white dark:bg-surface-dark border border-gray-100 dark:border-slate-800 shadow-md hover:shadow-2xl dark:shadow-black/20 dark:hover:shadow-primary/20 transition-all duration-500 hover:-translate-y-2 hover:border-primary/30"
                        >
                            {/* Project Preview */}
                            <div className={`relative h-52 bg-gradient-to-br ${project.bgGradient} dark:from-slate-800 dark:via-slate-900 dark:to-slate-800 flex items-center justify-center overflow-hidden`}>
                                {/* Decorative elements */}
                                <div className="absolute top-4 right-4 w-20 h-20 rounded-full bg-primary/10 blur-2xl group-hover:bg-primary/20 transition-colors duration-500"></div>
                                <div className="absolute bottom-4 left-4 w-16 h-16 rounded-full bg-violet-500/10 blur-2xl group-hover:bg-violet-500/20 transition-colors duration-500"></div>

                                {/* Logo */}
                                <div className="relative z-10 w-28 h-28 rounded-2xl bg-white dark:bg-slate-800 shadow-xl p-3 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                                    <img
                                        src={project.logo}
                                        alt={`${project.title} logo`}
                                        className="w-full h-full object-contain"
                                    />
                                </div>

                                {/* External link indicator */}
                                <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/80 dark:bg-slate-700/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                                    <ExternalLink size={14} className="text-primary" />
                                </div>
                            </div>

                            {/* Project Info */}
                            <div className="p-6">
                                <span className="inline-block px-3 py-1 text-xs font-semibold text-primary bg-primary/10 rounded-full mb-3">
                                    {project.category}
                                </span>
                                <h3 className="text-xl font-bold text-text-main-light dark:text-white mb-2 group-hover:text-primary transition-colors">
                                    {project.title}
                                </h3>
                                <p className="text-sm text-text-muted-light dark:text-slate-400 leading-relaxed">
                                    {project.description}
                                </p>

                                <div className="mt-4 flex items-center gap-2 text-primary font-medium text-sm opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                                    Visit Website <ExternalLink size={14} />
                                </div>
                            </div>
                        </a>
                    ))}
                </div>
            </div>
        </section>
    );
}

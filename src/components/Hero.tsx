import { ArrowRight } from 'lucide-react';

export default function Hero() {
    return (
        <section id="home" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
            {/* Background Elements */}
            <div className="absolute inset-0 bg-grid-pattern opacity-[0.4] pointer-events-none"></div>
            <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-gradient-to-br from-primary/20 to-transparent rounded-full blur-[100px] -translate-y-1/2 translate-x-1/4 pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-gradient-to-tr from-purple-500/20 to-transparent rounded-full blur-[100px] translate-y-1/4 -translate-x-1/4 pointer-events-none"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                {/* Badge */}
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface-light dark:bg-surface-dark border border-gray-200 dark:border-slate-700/50 text-primary text-sm font-medium mb-8 animate-fade-in shadow-lg shadow-black/5 dark:shadow-black/20">
                    <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                    </span>
                    Available for new projects
                </div>

                {/* Headline */}
                <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-[1.1] text-text-main-light dark:text-white">
                    Elevating Brands <br className="hidden md:block" />
                    <span className="text-gradient">Digitally</span>
                </h1>

                {/* Subheadline */}
                <p className="mt-4 max-w-2xl mx-auto text-xl text-text-muted-light dark:text-slate-400 mb-10 leading-relaxed">
                    We craft high-converting web designs and social growth strategies tailored for ambitious startups looking to scale.
                </p>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                    <a
                        href="#contact"
                        className="group relative px-8 py-4 bg-gradient-to-r from-primary to-violet-500 text-white rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 overflow-hidden"
                    >
                        <span className="relative z-10 flex items-center gap-2">
                            Start Project
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </span>
                        <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                    </a>

                    <a
                        href="#our-work"
                        className="px-8 py-4 bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm text-text-main-light dark:text-white border border-gray-200 dark:border-slate-700 rounded-xl font-semibold text-lg hover:bg-gray-100 dark:hover:bg-slate-800 hover:border-primary/50 hover:text-primary transition-all duration-300"
                    >
                        View Our Work
                    </a>
                </div>
            </div>
        </section>
    );
}

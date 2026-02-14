import { Laptop, Megaphone, Video, TrendingUp } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function Services() {
    const { ref, isVisible } = useScrollReveal<HTMLElement>();

    const services = [
        {
            icon: <Laptop size={32} />,
            title: 'Web Design',
            description: 'Modern, responsive websites built with clean code and focused on user experience and conversion.',
            color: 'text-blue-500',
            bgColor: 'bg-blue-500/10',
            borderColor: 'border-blue-500/20'
        },
        {
            icon: <Megaphone size={32} />,
            title: 'Social Media Handling',
            description: 'End-to-end social media management — from content strategy and scheduling to community engagement and growth.',
            color: 'text-purple-500',
            bgColor: 'bg-purple-500/10',
            borderColor: 'border-purple-500/20'
        },
        {
            icon: <Video size={32} />,
            title: 'Video Editing',
            description: 'High-quality video production for reels, shorts, and promotional content that grabs attention.',
            color: 'text-pink-500',
            bgColor: 'bg-pink-500/10',
            borderColor: 'border-pink-500/20'
        },
        {
            icon: <TrendingUp size={32} />,
            title: 'Digital Marketing',
            description: 'Data-driven campaigns across PPC and SEO to drive qualified traffic and maximize ROI.',
            color: 'text-orange-500',
            bgColor: 'bg-orange-500/10',
            borderColor: 'border-orange-500/20'
        }
    ];

    return (
        <section ref={ref} id="services" className={`py-24 bg-surface-light dark:bg-[#0B1120] relative transition-colors duration-300 reveal reveal-up ${isVisible ? 'reveal-visible' : ''}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-text-main-light dark:text-white mb-4">Crafted for Growth</h2>
                    <p className="text-lg text-text-muted-light dark:text-slate-400">Comprehensive digital solutions designed to take your brand to the next level.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {services.map((service, index) => (
                        <div
                            key={index}
                            className="group p-8 rounded-2xl bg-white dark:bg-surface-dark shadow-md hover:shadow-xl dark:shadow-black/20 dark:hover:shadow-primary/20 transition-all duration-300 hover:-translate-y-2 border border-gray-100 dark:border-slate-800 hover:border-primary/30"
                        >
                            <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 border ${service.bgColor} ${service.color} ${service.borderColor}`}>
                                {service.icon}
                            </div>
                            <h3 className="text-xl font-bold text-text-main-light dark:text-white mb-3">{service.title}</h3>
                            <p className="text-text-muted-light dark:text-slate-400 leading-relaxed text-sm">
                                {service.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

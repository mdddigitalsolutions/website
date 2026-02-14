import { useScrollReveal } from '../hooks/useScrollReveal';

export default function Stats() {
    const { ref, isVisible } = useScrollReveal<HTMLDivElement>();

    const stats = [
        { label: 'Projects Completed', value: '10+' },
        { label: 'Client Satisfaction', value: '98%' },
        { label: 'Average Rating', value: '4.9/5' },
        { label: 'Years Experience', value: '1+' },
    ];

    return (
        <div ref={ref} className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 reveal reveal-up ${isVisible ? 'reveal-visible' : ''}`}>
            <div className="pt-10 border-t border-gray-200 dark:border-slate-800/60 grid grid-cols-2 md:grid-cols-4 gap-8">
                {stats.map((stat, index) => (
                    <div key={index} className="text-center md:text-left">
                        <div className="text-3xl font-bold text-text-main-light dark:text-white mb-1">{stat.value}</div>
                        <div className="text-sm text-text-muted-light dark:text-slate-500 font-medium">{stat.label}</div>
                    </div>
                ))}
            </div>
        </div>
    );
}

import { useScrollReveal } from '../hooks/useScrollReveal';

export default function Contact() {
    const { ref, isVisible } = useScrollReveal<HTMLElement>();

    // TODO: Replace with actual WhatsApp number and Instagram profile
    const WHATSAPP_NUMBER = 'YOUR_WHATSAPP_NUMBER'; // e.g. '919876543210'
    const INSTAGRAM_ID = 'YOUR_INSTAGRAM_ID';       // e.g. 'mdddigitalsolution'

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=Hi%20MDD%20Digital%20Solution%2C%20I%27m%20interested%20in%20your%20services!`;
    const instagramUrl = `https://instagram.com/${INSTAGRAM_ID}`;

    return (
        <section ref={ref} id="contact" className={`py-24 relative overflow-hidden reveal reveal-up ${isVisible ? 'reveal-visible' : ''}`}>
            <div className="absolute inset-0 bg-gradient-to-r from-slate-900 to-slate-800 -skew-y-3 scale-110 origin-bottom-right z-0 border-t border-slate-800 hidden dark:block"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-violet-500/5 -skew-y-3 scale-110 origin-bottom-right z-0 border-t border-gray-100 dark:hidden"></div>
            <div className="absolute inset-0 bg-grid-pattern opacity-[0.2] pointer-events-none z-0"></div>

            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                <h2 className="text-4xl md:text-5xl font-bold text-text-main-light dark:text-white mb-6">Ready to amplify your digital presence?</h2>
                <p className="text-xl text-text-muted-light dark:text-slate-300 mb-10 max-w-2xl mx-auto">
                    Let's collaborate to build something extraordinary. Our team is ready to turn your vision into reality.
                </p>

                {/* WhatsApp & Instagram Buttons */}
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
                    <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center gap-3 px-8 py-4 bg-[#25D366] hover:bg-[#1ebe57] text-white font-semibold rounded-xl shadow-lg hover:shadow-xl hover:shadow-[#25D366]/25 transition-all duration-300 hover:-translate-y-1 w-full sm:w-auto justify-center"
                    >
                        <svg className="w-6 h-6 group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                        </svg>
                        Chat on WhatsApp
                    </a>

                    <a
                        href={instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-[#833AB4] via-[#FD1D1D] to-[#F77737] hover:opacity-90 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl hover:shadow-pink-500/25 transition-all duration-300 hover:-translate-y-1 w-full sm:w-auto justify-center"
                    >
                        <svg className="w-6 h-6 group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                        </svg>
                        Follow on Instagram
                    </a>
                </div>

                <div className="flex items-center gap-4 max-w-md mx-auto mb-8">
                    <div className="flex-1 h-px bg-gray-300 dark:bg-slate-700"></div>
                    <span className="text-sm text-text-muted-light dark:text-slate-500 font-medium">or drop your email</span>
                    <div className="flex-1 h-px bg-gray-300 dark:bg-slate-700"></div>
                </div>

                <form className="max-w-md mx-auto bg-white dark:bg-surface-dark p-2 rounded-xl shadow-2xl dark:shadow-black/50 border border-gray-200 dark:border-slate-700 flex flex-col sm:flex-row gap-2" onSubmit={(e) => e.preventDefault()}>
                    <input
                        type="email"
                        placeholder="Enter your email address"
                        className="flex-1 bg-transparent border-none focus:ring-0 text-text-main-light dark:text-white placeholder-text-muted-light dark:placeholder-slate-500 px-4 py-3 outline-none"
                        required
                    />
                    <button
                        type="submit"
                        className="px-6 py-3 bg-gradient-to-r from-primary to-violet-500 hover:shadow-lg text-white font-semibold rounded-lg transition-all whitespace-nowrap"
                    >
                        Let's Talk
                    </button>
                </form>

                <p className="text-xs text-text-muted-light dark:text-slate-500 mt-4">No spam, just results. We respect your privacy.</p>
            </div>
        </section>
    );
}

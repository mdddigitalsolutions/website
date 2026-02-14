import { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon, Home, Briefcase, FolderOpen } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const { theme, toggleTheme } = useTheme();

    const navLinks = [
        { name: 'Home', href: '#home', icon: <Home size={16} /> },
        { name: 'Services', href: '#services', icon: <Briefcase size={16} /> },
        { name: 'Our Work', href: '#our-work', icon: <FolderOpen size={16} /> },
    ];

    // Lock body scroll when mobile menu is open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => {
            document.body.style.overflow = '';
        };
    }, [isOpen]);

    return (
        <>
            <nav className="fixed top-0 w-full z-50 glass-nav transition-all duration-300">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-20">
                        {/* Logo */}
                        <div className="flex-shrink-0 flex items-center">
                            <a href="#" className="flex items-center gap-2 group">
                                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors border border-primary/10">
                                    <span className="text-primary font-bold text-xl">M</span>
                                </div>
                                <span className="font-bold text-base tracking-tight text-text-main-light dark:text-text-main-dark">
                                    MDD Digital Solution<span className="text-primary">.</span>
                                </span>
                            </a>
                        </div>

                        {/* Desktop Nav */}
                        <div className="hidden md:flex items-center space-x-8">
                            {navLinks.map((link) => (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    className="flex items-center gap-1.5 text-sm font-medium text-text-muted-light dark:text-text-muted-dark hover:text-primary dark:hover:text-primary transition-colors"
                                >
                                    {link.icon}
                                    {link.name}
                                </a>
                            ))}

                            <a
                                href="#contact"
                                className="px-5 py-2.5 rounded-full bg-primary text-white text-sm font-medium hover:bg-primary-dark transition-all duration-300 shadow-md hover:shadow-lg"
                            >
                                Let's Talk
                            </a>

                            <button
                                onClick={toggleTheme}
                                className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors text-text-muted-light dark:text-text-muted-dark"
                                aria-label="Toggle Theme"
                            >
                                {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
                            </button>
                        </div>

                        {/* Mobile Menu Button */}
                        <div className="md:hidden flex items-center gap-4">
                            <button
                                onClick={toggleTheme}
                                className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors text-text-muted-light dark:text-text-muted-dark"
                            >
                                {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
                            </button>
                            <button
                                onClick={() => setIsOpen(true)}
                                className="text-text-main-light dark:text-text-main-dark focus:outline-none"
                            >
                                <Menu size={24} />
                            </button>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Mobile Drawer Overlay */}
            <div
                className={`fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm transition-opacity duration-300 md:hidden ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
                    }`}
                onClick={() => setIsOpen(false)}
            />

            {/* Mobile Drawer (slides from right) */}
            <div
                className={`fixed top-0 right-0 h-full w-[75%] max-w-sm z-[70] bg-white dark:bg-surface-dark shadow-2xl transform transition-transform duration-300 ease-in-out md:hidden ${isOpen ? 'translate-x-0' : 'translate-x-full'
                    }`}
            >
                {/* Drawer Header */}
                <div className="flex items-center justify-between p-6 border-b border-gray-100 dark:border-slate-800">
                    <span className="font-bold text-base text-text-main-light dark:text-white">
                        MDD Digital Solution<span className="text-primary">.</span>
                    </span>
                    <button
                        onClick={() => setIsOpen(false)}
                        className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors text-text-main-light dark:text-text-main-dark"
                    >
                        <X size={22} />
                    </button>
                </div>

                {/* Drawer Links */}
                <div className="flex flex-col px-6 py-8 space-y-2">
                    {navLinks.map((link, index) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="flex items-center gap-3 px-4 py-3 rounded-xl text-lg font-medium text-text-main-light dark:text-text-main-dark hover:text-primary dark:hover:text-primary hover:bg-gray-50 dark:hover:bg-slate-800/50 transition-all duration-200"
                            style={{
                                transitionDelay: isOpen ? `${index * 75}ms` : '0ms',
                                opacity: isOpen ? 1 : 0,
                                transform: isOpen ? 'translateX(0)' : 'translateX(20px)',
                                transition: 'opacity 0.3s ease, transform 0.3s ease, color 0.2s, background-color 0.2s',
                            }}
                            onClick={() => setIsOpen(false)}
                        >
                            {link.icon}
                            {link.name}
                        </a>
                    ))}
                </div>

                {/* Drawer CTA */}
                <div className="px-6 mt-auto">
                    <a
                        href="#contact"
                        className="block w-full px-5 py-3.5 text-center rounded-xl bg-primary text-white font-semibold hover:bg-primary-dark transition-all shadow-lg"
                        style={{
                            transitionDelay: isOpen ? `${navLinks.length * 75}ms` : '0ms',
                            opacity: isOpen ? 1 : 0,
                            transform: isOpen ? 'translateX(0)' : 'translateX(20px)',
                            transition: 'opacity 0.3s ease, transform 0.3s ease, background-color 0.2s',
                        }}
                        onClick={() => setIsOpen(false)}
                    >
                        Let's Talk
                    </a>
                </div>
            </div>
        </>
    );
}


import { Instagram, Linkedin, Twitter } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="bg-surface-light dark:bg-[#0B1120] border-t border-gray-200 dark:border-slate-800 pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    {/* Brand */}
                    <div className="col-span-1 md:col-span-1">
                        <a href="#" className="flex items-center gap-2 mb-4">
                            <div className="w-8 h-8 rounded bg-primary flex items-center justify-center text-white font-bold">
                                M
                            </div>
                            <span className="font-bold text-lg text-text-main-light dark:text-text-main-dark">MDD Digital Solution</span>
                        </a>
                        <p className="text-text-muted-light dark:text-slate-400 text-sm leading-relaxed">
                            Helping startups and brands navigate the digital landscape with premium design and strategy.
                        </p>
                    </div>

                    {/* Services */}
                    <div>
                        <h4 className="font-bold text-text-main-light dark:text-white mb-4">Services</h4>
                        <ul className="space-y-2 text-sm text-text-muted-light dark:text-slate-400">
                            <li><a href="#" className="hover:text-primary transition-colors">Web Design</a></li>
                            <li><a href="#" className="hover:text-primary transition-colors">Social Media Handling</a></li>
                            <li><a href="#" className="hover:text-primary transition-colors">Video Editing</a></li>
                            <li><a href="#" className="hover:text-primary transition-colors">Digital Marketing</a></li>
                        </ul>
                    </div>

                    {/* Company */}
                    <div>
                        <h4 className="font-bold text-text-main-light dark:text-white mb-4">Company</h4>
                        <ul className="space-y-2 text-sm text-text-muted-light dark:text-slate-400">
                            <li><a href="#" className="hover:text-primary transition-colors">About Us</a></li>
                            <li><a href="#" className="hover:text-primary transition-colors">Careers</a></li>
                            <li><a href="#" className="hover:text-primary transition-colors">Blog</a></li>
                            <li><a href="#" className="hover:text-primary transition-colors">Contact</a></li>
                        </ul>
                    </div>

                    {/* Socials */}
                    <div>
                        <h4 className="font-bold text-text-main-light dark:text-white mb-4">Connect</h4>
                        <div className="flex space-x-4">
                            <a href="#" className="w-10 h-10 rounded-full bg-gray-100 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 flex items-center justify-center text-text-muted-light dark:text-slate-400 hover:bg-primary hover:border-primary hover:text-white transition-all">
                                <Linkedin size={18} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-gray-100 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 flex items-center justify-center text-text-muted-light dark:text-slate-400 hover:bg-primary hover:border-primary hover:text-white transition-all">
                                <Twitter size={18} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-gray-100 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 flex items-center justify-center text-text-muted-light dark:text-slate-400 hover:bg-primary hover:border-primary hover:text-white transition-all">
                                <Instagram size={18} />
                            </a>
                        </div>
                    </div>
                </div>

                <div className="border-t border-gray-200 dark:border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-sm text-text-muted-light dark:text-slate-500">© 2026 MDD Digital Solution. All rights reserved.</p>
                    <div className="flex gap-6 text-sm text-text-muted-light dark:text-slate-500">
                        <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}

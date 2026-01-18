import Link from 'next/link';
import { Home, Instagram, Twitter, Linkedin } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="bg-jet-black border-t border-primary-900 text-bone pt-20 pb-10">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                    {/* Brand */}
                    <div className="col-span-1 md:col-span-1">
                        <Link href="/" className="flex items-center gap-2 mb-6">
                            <Home className="w-6 h-6 text-accent-500" />
                            <span className="font-serif text-2xl tracking-tight text-bone">Estately</span>
                        </Link>
                        <p className="text-bone/60 text-sm leading-relaxed font-sans">
                            Redefining luxury real estate with curated properties and exceptional service for the modern connoisseur.
                        </p>
                    </div>

                    {/* Navigation */}
                    <div>
                        <h4 className="font-serif text-lg mb-6 text-accent-500">Explore</h4>
                        <ul className="space-y-4 text-sm text-bone/70 font-sans">
                            <li><Link href="/properties" className="hover:text-white transition-colors">Properties</Link></li>
                            <li><Link href="/agents" className="hover:text-white transition-colors">Agents</Link></li>
                            <li><Link href="/journal" className="hover:text-white transition-colors">Journal</Link></li>
                        </ul>
                    </div>

                    {/* Legal */}
                    <div>
                        <h4 className="font-serif text-lg mb-6 text-accent-500">Legal</h4>
                        <ul className="space-y-4 text-sm text-bone/70 font-sans">
                            <li><Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
                            <li><Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link></li>
                            <li><Link href="/cookies" className="hover:text-white transition-colors">Cookie Policy</Link></li>
                        </ul>
                    </div>

                    {/* Social */}
                    <div>
                        <h4 className="font-serif text-lg mb-6 text-accent-500">Connect</h4>
                        <div className="flex gap-4">
                            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors">
                                <Instagram className="w-5 h-5" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors">
                                <Twitter className="w-5 h-5" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors">
                                <Linkedin className="w-5 h-5" />
                            </a>
                        </div>
                    </div>
                </div>

                <div className="border-t border-primary-900 pt-8 flex flex-col md:flex-row items-center text-sm text-bone/40 font-sans">
                    <p>&copy; {new Date().getFullYear()} Estately Inc. All rights reserved.</p>

                </div>
            </div>
        </footer>
    );
}

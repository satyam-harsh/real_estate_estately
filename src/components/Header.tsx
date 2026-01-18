'use client';

import Link from 'next/link';
import { Home } from 'lucide-react';

export default function Header() {
    return (
        <header className="sticky top-0 z-50 w-full bg-jet-black/95 backdrop-blur-md border-b border-primary-900">
            <div className="container mx-auto px-6 h-20 flex items-center justify-between">
                <Link href="/" className="flex items-center gap-2 group">
                    <div className="w-10 h-10 bg-accent-500 text-black flex items-center justify-center rounded-sm">
                        <Home className="w-5 h-5 font-serif" />
                    </div>
                    <span className="font-serif text-2xl tracking-tight text-bone group-hover:opacity-80 transition-opacity">
                        Estately
                    </span>
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-8 font-sans text-sm font-medium tracking-wide text-bone/80">
                    <button
                        onClick={() => window.dispatchEvent(new CustomEvent('toggle-contact-sidebar'))}
                        className="hover:text-accent-500 transition-colors uppercase text-xs tracking-widest"
                    >
                        Contact
                    </button>
                </nav>

                {/* Mobile Menu Button (Placeholder) */}
                <button className="md:hidden p-2 text-bone">
                    <span className="sr-only">Menu</span>
                    <div className="space-y-1.5">
                        <span className="block w-6 h-0.5 bg-current"></span>
                        <span className="block w-6 h-0.5 bg-current"></span>
                    </div>
                </button>
            </div>
        </header>
    );
}

'use client';

import { Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function HeroSearch() {
    const [query, setQuery] = useState("");
    const router = useRouter();

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (query.trim()) {
            router.push(`/properties?q=${encodeURIComponent(query.trim())}`);
        } else {
            router.push('/properties');
        }
    };

    return (
        <form
            onSubmit={handleSearch}
            className="max-w-3xl mx-auto bg-primary-900/50 backdrop-blur-sm rounded-2xl shadow-2xl border border-primary-900 p-2 flex flex-col md:flex-row gap-2"
        >
            <div className="flex-1 flex items-center px-4 h-12 md:h-14">
                <Search className="w-5 h-5 text-accent-500 mr-3" />
                <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="City, Neighborhood, or specific address..."
                    className="flex-1 bg-transparent outline-none text-bone placeholder:text-bone/40"
                />
            </div>
            <div className="h-px md:h-auto md:w-px bg-primary-900 mx-2"></div>
            <button
                type="submit"
                className="h-12 md:h-14 px-8 bg-accent-500 hover:bg-accent-600 text-black font-bold rounded-xl transition-all shadow-lg shadow-accent-500/20 hover:shadow-accent-500/40"
            >
                Search
            </button>
        </form>
    );
}

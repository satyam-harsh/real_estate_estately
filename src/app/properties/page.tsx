import { createClient } from '@/lib/supabase/server';
import PropertyCard from '@/components/PropertyCard';
import SearchInput from '@/components/SearchInput';
import { SlidersHorizontal, Search } from 'lucide-react';
import { Database } from '@/types/supabase';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'All Properties - Estately',
    description: 'Browse our exclusive collection of homes and apartments.',
};

type Property = Database['public']['Tables']['properties']['Row'];

export const revalidate = 0;

interface PropertiesPageProps {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function PropertiesPage({ searchParams }: PropertiesPageProps) {
    const params = await searchParams;
    const query = typeof params.q === 'string' ? params.q : undefined;

    const supabase = await createClient();

    let properties: Property[] | null = null;
    let errorMessage: string | null = null;

    if (!supabase) {
        errorMessage = "Supabase environment variables are missing. Please check your .env.local file.";
    } else {
        try {
            let dbQuery = supabase
                .from('properties')
                .select('*');

            if (query) {
                dbQuery = dbQuery.or(`title.ilike.%${query}%,location.ilike.%${query}%,address.ilike.%${query}%`);
            }

            const { data, error } = await dbQuery.order('created_at', { ascending: false });

            if (error) {
                console.error('Error fetching properties:', error);
                errorMessage = "Failed to fetch properties. Please try again later.";
            } else {
                properties = data;
            }
        } catch (e) {
            console.error('Query error:', e);
            errorMessage = "An unexpected error occurred.";
        }
    }

    return (
        <div className="min-h-screen bg-background text-bone pb-20">
            {/* Header */}
            <div className="bg-primary-900/20 border-b border-primary-900 py-12">
                <div className="container mx-auto px-4 text-bone">
                    <h1 className="text-3xl font-bold mb-6 font-serif">Find Your Dream Home</h1>

                    {/* Search & Filter Bar */}
                    <div className="flex flex-col md:flex-row gap-4 max-w-4xl text-bone">
                        <SearchInput placeholder="Search by city, neighborhood, or address..." />
                        <button className="h-12 px-6 flex items-center justify-center gap-2 bg-primary-900 border border-primary-900 rounded-xl hover:bg-primary-800 transition-colors font-medium">
                            <SlidersHorizontal className="w-5 h-5" />
                            <span>Filters</span>
                        </button>
                    </div>
                </div>
            </div>

            {/* Results */}
            <div className="container mx-auto px-4 py-12">
                {errorMessage ? (
                    <div className="text-center py-20 bg-red-50 dark:bg-red-900/10 rounded-2xl border border-red-100 dark:border-red-900/20">
                        <div className="mb-4">
                            <Search className="w-12 h-12 text-red-300 mx-auto" />
                        </div>
                        <h3 className="text-xl font-semibold mb-2 text-red-600 dark:text-red-400">Error</h3>
                        <p className="text-red-500 dark:text-red-400 max-w-md mx-auto">
                            {errorMessage}
                        </p>
                    </div>
                ) : properties && properties.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {properties.map((property) => (
                            <PropertyCard key={property.id} property={property} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-20">
                        <div className="mb-4">
                            <Search className="w-12 h-12 text-slate-300 mx-auto" />
                        </div>
                        <h3 className="text-xl font-semibold mb-2">No properties found</h3>
                        <p className="text-slate-500 dark:text-slate-400 max-w-md mx-auto">
                            We couldn't find any listings matching your search. Try adjusting your filters or check back later.
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}

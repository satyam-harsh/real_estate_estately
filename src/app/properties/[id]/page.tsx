import { createClient } from '@/lib/supabase/server';
import { notFound } from 'next/navigation';
import { MapPin, Bed, Bath, Layout, User } from 'lucide-react';
import { Metadata } from 'next';
import InquireButton from '@/components/InquireButton';

export const revalidate = 0;

interface PropertyPageProps {
    params: Promise<{
        id: string;
    }>;
}

export async function generateMetadata({ params }: PropertyPageProps): Promise<Metadata> {
    const { id } = await params;
    const supabase = await createClient();

    if (!supabase) {
        return {
            title: 'Error - Estately',
            description: 'System configuration error.',
        };
    }

    const { data: property } = await supabase.from('properties').select('title, description').eq('id', id).single();

    return {
        title: property?.title ? `${property.title} - Estately` : 'Property Details',
        description: property?.description || 'View details for this amazing property.',
    };
}

export default async function PropertyPage({ params }: PropertyPageProps) {
    const { id } = await params;
    const supabase = await createClient();

    if (!supabase) {
        return <div className="p-20 text-center">System error: Supabase not configured.</div>;
    }

    // Fetch Property
    const { data: property, error } = await supabase
        .from('properties')
        .select('*')
        .eq('id', id)
        .single();

    if (error || !property) {
        notFound();
    }

    const formatter = new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        maximumFractionDigits: 0,
    });

    return (
        <div className="bg-background min-h-screen text-bone pb-20">
            {/* Scrollable Gallery */}
            <div className="h-[50vh] md:h-[60vh] bg-primary-900 relative overflow-hidden">
                {property.images && property.images.length > 0 ? (
                    <img
                        src={property.images[0]}
                        alt={property.title}
                        className="w-full h-full object-cover"
                    />
                ) : (
                    <div className="w-full h-full flex items-center justify-center text-slate-400">
                        No Images Available
                    </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-4 md:p-8 text-white w-full container mx-auto">
                    <h1 className="text-3xl md:text-5xl font-bold mb-2 shadow-sm">{property.title}</h1>
                    <div className="flex items-center text-lg md:text-xl font-medium text-slate-200">
                        <MapPin className="w-5 h-5 mr-2" />
                        {property.location}
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-4 -mt-8 relative z-10 grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Content */}
                <div className="lg:col-span-2 space-y-8">
                    <div className="bg-primary-900/20 rounded-2xl p-6 md:p-8 shadow-sm border border-primary-900">
                        <div className="flex flex-wrap gap-6 md:gap-12 mb-8 pb-8 border-b border-slate-100 dark:border-slate-800">
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 rounded-full bg-primary-900 flex items-center justify-center text-accent-500">
                                    <Bed className="w-6 h-6" />
                                </div>
                                <div>
                                    <div className="font-bold text-lg">{property.bedrooms}</div>
                                    <div className="text-sm text-slate-500">Bedrooms</div>
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 rounded-full bg-primary-900 flex items-center justify-center text-accent-500">
                                    <Bath className="w-6 h-6" />
                                </div>
                                <div>
                                    <div className="font-bold text-lg">{property.bathrooms}</div>
                                    <div className="text-sm text-slate-500">Bathrooms</div>
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 rounded-full bg-accent-100 dark:bg-primary-900/20 flex items-center justify-center text-primary-900 dark:text-accent-500">
                                    <Layout className="w-6 h-6" />
                                </div>
                                <div>
                                    <div className="font-bold text-lg">{property.sqft?.toLocaleString()}</div>
                                    <div className="text-sm text-slate-500">Square Feet</div>
                                </div>
                            </div>
                        </div>

                        <div className="prose dark:prose-invert max-w-none">
                            <h3 className="text-xl font-bold mb-4">About this home</h3>
                            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                                {property.description}
                            </p>
                        </div>

                        {property.features && property.features.length > 0 && (
                            <div className="mt-8 pt-8 border-t border-slate-100 dark:border-slate-800">
                                <h3 className="text-xl font-bold mb-4">Amenities</h3>
                                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                    {property.features.map((feature: string, idx: number) => (
                                        <div key={idx} className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                                            <div className="w-2 h-2 rounded-full bg-primary-900"></div>
                                            {feature}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* Sidebar */}
                <div className="lg:col-span-1">
                    <div className="bg-primary-900/40 rounded-2xl p-6 shadow-2xl border border-primary-900 sticky top-24">
                        <div className="mb-6">
                            <span className="text-sm text-slate-500 dark:text-slate-400 uppercase tracking-wider font-semibold">Price</span>
                            <div className="text-4xl font-bold text-primary-900 dark:text-accent-500 mt-1">
                                {formatter.format(property.price)}
                            </div>
                        </div>

                        <InquireButton propertyTitle={property.title} />

                        <button className="w-full py-4 bg-primary-800 border border-primary-900 text-bone font-bold rounded-xl hover:bg-primary-900 transition-all">
                            Contact Host
                        </button>

                        <div className="mt-6 pt-6 border-t border-slate-100 dark:border-slate-800">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center">
                                    <User className="w-5 h-5 text-slate-500" />
                                </div>
                                <div>
                                    <p className="text-sm font-medium">Listed by Property Owner</p>
                                    <p className="text-xs text-slate-500">Verified Host</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

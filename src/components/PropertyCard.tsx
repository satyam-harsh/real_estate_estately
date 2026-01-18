import Link from 'next/link';
import { MapPin, Bed, Bath, Layout } from 'lucide-react';
import { Database } from '@/types/supabase';

type Property = Database['public']['Tables']['properties']['Row'];

interface PropertyCardProps {
    property: Property;
}

export default function PropertyCard({ property }: PropertyCardProps) {
    const formatter = new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        maximumFractionDigits: 0,
    });

    return (
        <Link href={`/properties/${property.id}`} className="group block">
            <div className="bg-primary-900/20 border border-primary-900 rounded-2xl overflow-hidden hover:shadow-2xl hover:shadow-accent-500/5 transition-all duration-300">
                <div className="aspect-[4/3] bg-slate-200 dark:bg-slate-800 relative overflow-hidden">
                    {property.images && property.images[0] ? (
                        <img
                            src={property.images[0]}
                            alt={property.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center text-slate-400 bg-slate-100 dark:bg-slate-800">
                            No Image
                        </div>
                    )}
                    <div className="absolute top-3 right-3 bg-accent-deep/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-bone shadow-sm">
                        {property.status}
                    </div>
                </div>

                <div className="p-5">
                    <div className="flex justify-between items-start mb-2 gap-2">
                        <h3 className="font-semibold text-lg line-clamp-1 hover:text-accent-500 transition-colors text-bone">
                            {property.title}
                        </h3>
                        <span className="font-bold text-accent-500 whitespace-nowrap">
                            {formatter.format(property.price)}
                        </span>
                    </div>

                    <div className="flex items-center text-bone/50 text-sm mb-4">
                        <MapPin className="w-4 h-4 mr-1 flex-shrink-0" />
                        <span className="truncate">{property.location}</span>
                    </div>

                    <div className="flex items-center justify-between border-t border-primary-900 pt-4 mt-4 text-bone/70">
                        <div className="flex items-center gap-1.5 text-sm">
                            <Bed className="w-4 h-4 text-slate-400" />
                            <span>{property.bedrooms} Bed</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-sm text-slate-600 dark:text-slate-300">
                            <Bath className="w-4 h-4 text-slate-400" />
                            <span>{property.bathrooms} Bath</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-sm text-slate-600 dark:text-slate-300">
                            <Layout className="w-4 h-4 text-slate-400" />
                            <span>{property.sqft?.toLocaleString()} sqft</span>
                        </div>
                    </div>
                </div>
            </div>
        </Link>
    );
}

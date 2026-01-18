'use client';

import { createBrowserClient } from '@supabase/ssr';
import { createProperty } from './actions';
import { useState } from 'react';
import { Upload, X, Loader2 } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function ListPropertyPage() {
    const [uploading, setUploading] = useState(false);
    const [imageUrls, setImageUrls] = useState<string[]>([]);
    const router = useRouter();

    const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        if (!e.target.files || e.target.files.length === 0) {
            return;
        }

        setUploading(true);
        const files = Array.from(e.target.files);
        const supabase = createBrowserClient(
            process.env.NEXT_PUBLIC_SUPABASE_URL!,
            process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
        );

        const newUrls: string[] = [];

        for (const file of files) {
            const fileExt = file.name.split('.').pop();
            const fileName = `${Math.random().toString(36).substring(2)}.${fileExt}`;
            const filePath = `${fileName}`;

            const { error: uploadError } = await supabase.storage
                .from('properties')
                .upload(filePath, file);

            if (uploadError) {
                console.error('Error uploading image:', uploadError);
                continue;
            }

            const { data: { publicUrl } } = supabase.storage
                .from('properties')
                .getPublicUrl(filePath);

            newUrls.push(publicUrl);
        }

        setImageUrls((prev) => [...prev, ...newUrls]);
        setUploading(false);
    };

    const removeImage = (index: number) => {
        setImageUrls(prev => prev.filter((_, i) => i !== index));
    }

    return (
        <div className="min-h-screen bg-background p-8 pb-24 text-bone">
            <div className="max-w-3xl mx-auto bg-primary-900/20 rounded-2xl shadow-2xl border border-primary-900 p-8">
                <h1 className="text-2xl font-bold mb-6 font-serif text-accent-500">List Your Property</h1>

                <form action={createProperty} className="space-y-6">
                    <input type="hidden" name="image_urls" value={imageUrls.join(',')} />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="col-span-full">
                            <label className="block text-sm font-medium mb-1">Property Title</label>
                            <input name="title" required className="w-full px-4 py-2 rounded-xl border border-primary-900 bg-primary-900/40 text-bone focus:outline-none focus:ring-2 focus:ring-accent-500" placeholder="e.g. Modern Sunset Condo" />
                        </div>

                        <div className="col-span-full">
                            <label className="block text-sm font-medium mb-1">Description</label>
                            <textarea name="description" required rows={4} className="w-full px-4 py-2 rounded-xl border border-primary-900 bg-primary-900/40 text-bone focus:outline-none focus:ring-2 focus:ring-accent-500" placeholder="Describe the key features..." />
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-1">Price ($)</label>
                            <input name="price" type="number" required className="w-full px-4 py-2 rounded-xl border border-primary-900 bg-primary-900/40 text-bone focus:outline-none focus:ring-2 focus:ring-accent-500" placeholder="500000" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Location (City)</label>
                            <input name="location" required className="w-full px-4 py-2 rounded-xl border border-primary-900 bg-primary-900/40 text-bone focus:outline-none focus:ring-2 focus:ring-accent-500" placeholder="New York, NY" />
                        </div>

                        <div className="col-span-full">
                            <label className="block text-sm font-medium mb-1">Full Address</label>
                            <input name="address" required className="w-full px-4 py-2 rounded-xl border border-primary-900 bg-primary-900/40 text-bone focus:outline-none focus:ring-2 focus:ring-accent-500" placeholder="123 Main St..." />
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-1">Bedrooms</label>
                            <input name="bedrooms" type="number" required className="w-full px-4 py-2 rounded-xl border border-primary-900 bg-primary-900/40 text-bone focus:outline-none focus:ring-2 focus:ring-accent-500" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Bathrooms</label>
                            <input name="bathrooms" type="number" required className="w-full px-4 py-2 rounded-xl border border-primary-900 bg-primary-900/40 text-bone focus:outline-none focus:ring-2 focus:ring-accent-500" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Square Ft</label>
                            <input name="sqft" type="number" required className="w-full px-4 py-2 rounded-xl border border-primary-900 bg-primary-900/40 text-bone focus:outline-none focus:ring-2 focus:ring-accent-500" />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-3">Amenities</label>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                            {['Wifi', 'Pool', 'Gym', 'Parking', 'Air Conditioning', 'Heating', 'Washer', 'Dryer', 'Kitchen'].map(f => (
                                <label key={f} className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
                                    <input type="checkbox" name="features" value={f} className="rounded border-slate-300 text-primary-900 focus:ring-primary-900" />
                                    {f}
                                </label>
                            ))}
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-3">Photos</label>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                            {imageUrls.map((url, idx) => (
                                <div key={idx} className="relative aspect-square rounded-lg overflow-hidden border border-slate-200 dark:border-slate-700 group">
                                    <img src={url} alt="Uploaded" className="w-full h-full object-cover" />
                                    <button
                                        type="button"
                                        onClick={() => removeImage(idx)}
                                        className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                                    >
                                        <X className="w-3 h-3" />
                                    </button>
                                </div>
                            ))}
                            <label className="flex flex-col items-center justify-center aspect-square rounded-lg border-2 border-dashed border-slate-300 dark:border-slate-700 hover:border-primary-900 hover:bg-primary-900/5 dark:hover:bg-primary-900/10 cursor-pointer transition-all">
                                {uploading ? <Loader2 className="w-6 h-6 animate-spin text-primary-900" /> : <Upload className="w-6 h-6 text-slate-400" />}
                                <span className="text-xs text-slate-400 mt-2">Upload</span>
                                <input type="file" multiple accept="image/*" onChange={handleImageUpload} className="hidden" />
                            </label>
                        </div>
                        <p className="text-xs text-slate-500">Supported formats: JPG, PNG, WEBP</p>
                    </div>

                    <div className="pt-6 border-t border-primary-900">
                        <button className="w-full bg-accent-500 hover:bg-accent-600 text-black font-bold py-3 rounded-xl transition-all shadow-lg shadow-accent-500/10">
                            Publish Listing
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

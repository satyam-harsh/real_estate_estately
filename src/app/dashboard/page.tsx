import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import { Plus } from 'lucide-react';
import Link from 'next/link';

export default async function DashboardPage() {
    const supabase = await createClient();

    if (!supabase) {
        return <div className="p-8">System error: Supabase not configured.</div>;
    }

    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        redirect('/');
    }

    // Fetch Profile
    const { data: profile } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single();

    // Fetch Inquiries
    const { data: inquiries } = await supabase
        .from('inquiries')
        .select(`
            *,
            properties (
                title,
                images
            )
        `)
        .order('created_at', { ascending: false });

    return (
        <div className="min-h-screen bg-background p-8 text-bone">
            <div className="container mx-auto">
                <div className="flex justify-between items-center mb-12">
                    <div>
                        <h1 className="text-3xl font-bold mb-2 font-serif text-accent-500">Dashboard</h1>
                        <p className="text-bone/60 font-sans">Welcome back, {profile?.full_name}</p>
                    </div>
                    {profile?.role === 'owner' && (
                        <Link href="/dashboard/list-property" className="flex items-center gap-2 bg-accent-500 hover:bg-accent-600 text-black px-6 py-3 rounded-xl font-bold shadow-lg shadow-accent-500/10 transition-all font-sans">
                            <Plus className="w-5 h-5" />
                            <span>List New Property</span>
                        </Link>
                    )}
                </div>

                <div className="grid grid-cols-1 gap-8">
                    <div className="bg-primary-900/20 p-8 rounded-2xl border border-primary-900">
                        <h3 className="font-bold text-2xl mb-6 font-serif text-accent-500">Inquiries</h3>
                        {inquiries && inquiries.length > 0 ? (
                            <div className="space-y-4">
                                {inquiries.map((inquiry: any) => (
                                    <div key={inquiry.id} className="p-4 border border-primary-900 rounded-xl hover:bg-primary-900/40 transition-colors">
                                        <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
                                            <div>
                                                <div className="font-bold text-lg text-bone mb-1">
                                                    {inquiry.properties?.title || 'General Inquiry'}
                                                </div>
                                                <div className="text-sm text-slate-500 mb-2">
                                                    From: <span className="font-medium text-slate-700 dark:text-slate-300">{inquiry.name}</span> • {new Date(inquiry.created_at).toLocaleDateString()}
                                                </div>
                                                <p className="text-slate-600 dark:text-slate-400 text-sm italic">"{inquiry.message}"</p>
                                            </div>
                                            <div className="flex items-center gap-3">
                                                <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${inquiry.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                                                    inquiry.status === 'replied' ? 'bg-accent-500/20 text-accent-500' :
                                                        'bg-green-100/20 text-green-500'
                                                    }`}>
                                                    {inquiry.status}
                                                </span>
                                                <button className="text-sm font-medium text-primary-900 dark:text-white hover:underline">
                                                    View Details
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-12 text-slate-500">
                                <p>No inquiries found.</p>
                            </div>
                        )}
                    </div>

                    {profile?.role === 'owner' && (
                        <div className="bg-primary-900/20 p-8 rounded-2xl border border-primary-900">
                            <h3 className="font-bold text-2xl mb-6 font-serif text-accent-500">My Listings</h3>
                            <div className="space-y-4">
                                <p className="text-slate-500 text-sm">No listings yet.</p>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

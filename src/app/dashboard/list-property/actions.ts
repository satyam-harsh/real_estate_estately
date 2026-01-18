'use server'

import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';

export async function createProperty(formData: FormData) {
    const supabase = await createClient();

    if (!supabase) {
        redirect('/dashboard/list-property?error=System error');
    }

    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        redirect('/');
    }

    const title = formData.get('title') as string;
    const description = formData.get('description') as string;
    const price = parseFloat(formData.get('price') as string);
    const location = formData.get('location') as string;
    const address = formData.get('address') as string;
    const bedrooms = parseInt(formData.get('bedrooms') as string);
    const bathrooms = parseInt(formData.get('bathrooms') as string);
    const sqft = parseInt(formData.get('sqft') as string);

    // Handling features (checkboxes)
    const features = formData.getAll('features') as string[];

    // Handling images - This is complex in Server Actions with multi-part forms and Supabase Storage
    // Usually, we stick to Client Side upload for files -> Get URL -> Send URL to Server Action
    // But since we are using formData here, let's assume we handled image upload on client and passed hidden input urls, 
    // OR we can handle file upload here if we want to pipe stream to Supabase.
    // For simplicity and best practice with Next.js App Router + Supabase, 
    // it is often easier to upload from client to storage, then just send the paths/urls here.

    // Let's assume the client sends comma-separated URLs in a hidden field 'image_urls'
    const imageUrlsString = formData.get('image_urls') as string;
    const images = imageUrlsString ? imageUrlsString.split(',').filter(Boolean) : [];

    const { error } = await supabase.from('properties').insert({
        owner_id: user.id,
        title,
        description,
        price,
        location,
        address,
        bedrooms,
        bathrooms,
        sqft,
        features,
        images
    });

    if (error) {
        console.error(error);
        // In a real app, handle error properly (return state)
        redirect('/dashboard/list-property?error=Failed to create listing');
    }

    redirect('/dashboard');
}

'use server';

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

interface InquiryData {
    name: string;
    phone: string;
    message: string; // Area of interest or message
    email?: string; // Optional for now as form didn't enforce it, but good to handle
}

export async function submitInquiry(formData: FormData) {
    const supabase = await createClient();

    // Clean up env vars check (already handled in createClient but good to be safe)
    if (!supabase) {
        return { success: false, message: "System configuration error. Please contact support." };
    }

    const name = formData.get('name') as string;
    const email = formData.get('email') as string;
    const phone = formData.get('phone') as string;
    const message = formData.get('message') as string;
    const helpType = formData.get('helpType') as string;
    const timeline = formData.get('timeline') as string;
    const budget = formData.get('budget') as string;

    // Basic validation
    if (!name || !email || !phone || !helpType || !timeline || !budget) {
        return { success: false, message: "Please fill in all required fields." };
    }

    // Validate name (only letters and spaces)
    if (!/^[A-Za-z\s]+$/.test(name)) {
        return { success: false, message: "Name can only contain letters and spaces." };
    }

    // Validate email format
    if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email)) {
        return { success: false, message: "Please enter a valid email address." };
    }

    // Validate phone (only digits)
    if (!/^[0-9]+$/.test(phone)) {
        return { success: false, message: "Phone number can only contain digits." };
    }

    // Validate helpType
    if (!['buy', 'sell', 'invest'].includes(helpType)) {
        return { success: false, message: "Invalid help type selected." };
    }

    // Validate timeline
    if (!['30_days', '1_3_months', '3_6_months'].includes(timeline)) {
        return { success: false, message: "Invalid timeline selected." };
    }

    // Validate budget
    if (!['under_1m', '1_10m', 'over_10m'].includes(budget)) {
        return { success: false, message: "Invalid budget range selected." };
    }

    try {
        const { error } = await supabase
            .from('inquiries')
            .insert({
                name,
                email,
                phone,
                message,
                help_type: helpType,
                timeline,
                budget,
                status: 'pending'
            });

        if (error) {
            console.error("Inquiry submission error:", error);
            return { success: false, message: "Failed to submit inquiry. Please try again." };
        }

        revalidatePath('/dashboard'); // If admin views inquiries there
        return { success: true, message: "Inquiry sent! We will contact you shortly." };

    } catch (e) {
        console.error("Unexpected error:", e);
        return { success: false, message: "An unexpected error occurred." };
    }
}

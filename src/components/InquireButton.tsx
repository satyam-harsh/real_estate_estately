'use client';

export default function InquireButton({ propertyTitle }: { propertyTitle: string }) {
    return (
        <button
            onClick={() => {
                window.dispatchEvent(new CustomEvent('toggle-contact-sidebar', {
                    detail: { message: `Inquiry for ${propertyTitle}` }
                }));
            }}
            className="w-full py-4 bg-accent-500 hover:bg-accent-600 text-black font-bold rounded-xl shadow-lg shadow-accent-500/20 transition-all mb-4 cursor-pointer"
        >
            Inquire Now
        </button>
    );
}

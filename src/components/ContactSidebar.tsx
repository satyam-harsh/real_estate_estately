'use client';

import { submitInquiry } from "@/app/actions";
import { X, ArrowRight } from "lucide-react";
import { useEffect, useState, useRef } from "react";
import { toast } from "sonner";

export default function ContactSidebar() {
    const [isOpen, setIsOpen] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [errors, setErrors] = useState({
        name: "",
        email: "",
        phone: "",
        message: "",
        helpType: "",
        timeline: "",
        budget: ""
    });
    const [touched, setTouched] = useState({
        name: false,
        email: false,
        phone: false,
        message: false,
        helpType: false,
        timeline: false,
        budget: false
    });
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        message: "",
        helpType: "",
        timeline: "",
        budget: ""
    });
    const formRef = useRef<HTMLFormElement>(null);

    useEffect(() => {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const handleToggle = (e: any) => {
            setIsOpen((prev) => !prev);
        };
        window.addEventListener('toggle-contact-sidebar', handleToggle);
        return () => window.removeEventListener('toggle-contact-sidebar', handleToggle);
    }, []);

    const validateName = (value: string) => {
        if (!value) {
            return "Full name is required";
        }
        if (!/^[A-Za-z\s]+$/.test(value)) {
            return "Name can only contain letters and spaces";
        }
        return "";
    };

    const validateEmail = (value: string) => {
        if (!value) {
            return "Email address is required";
        }
        if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(value)) {
            return "Please enter a valid email address";
        }
        return "";
    };

    const validatePhone = (value: string) => {
        if (!value) {
            return "Phone number is required";
        }
        if (!/^[0-9]+$/.test(value)) {
            return "Phone number can only contain digits";
        }
        return "";
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        // Validate all fields
        const nameError = validateName(formData.name);
        const emailError = validateEmail(formData.email);
        const phoneError = validatePhone(formData.phone);
        const helpTypeError = !formData.helpType ? "Please select an option" : "";
        const timelineError = !formData.timeline ? "Please select a timeline" : "";
        const budgetError = !formData.budget ? "Please select a budget range" : "";

        if (nameError || emailError || phoneError || helpTypeError || timelineError || budgetError) {
            // Mark all fields as touched so errors show
            setTouched({
                name: true,
                email: true,
                phone: true,
                message: true,
                helpType: true,
                timeline: true,
                budget: true
            });

            setErrors({
                name: nameError,
                email: emailError,
                phone: phoneError,
                message: "", // Message is optional
                helpType: helpTypeError,
                timeline: timelineError,
                budget: budgetError
            });

            // Show first error as toast
            if (nameError) toast.error(nameError);
            else if (emailError) toast.error(emailError);
            else if (phoneError) toast.error(phoneError);
            else if (helpTypeError) toast.error(helpTypeError);
            else if (timelineError) toast.error(timelineError);
            else if (budgetError) toast.error(budgetError);

            return;
        }

        setIsSubmitting(true);

        const submitData = new FormData();
        submitData.append('name', formData.name);
        submitData.append('email', formData.email);
        submitData.append('phone', formData.phone);
        submitData.append('message', formData.message);
        submitData.append('helpType', formData.helpType);
        submitData.append('timeline', formData.timeline);
        submitData.append('budget', formData.budget);

        const result = await submitInquiry(submitData);

        if (result.success) {
            toast.success(result.message);
            setIsOpen(false);
            formRef.current?.reset();
            setFormData({ name: "", email: "", phone: "", message: "", helpType: "", timeline: "", budget: "" });
            setErrors({ name: "", email: "", phone: "", message: "", helpType: "", timeline: "", budget: "" });
            setTouched({ name: false, email: false, phone: false, message: false, helpType: false, timeline: false, budget: false });
        } else {
            toast.error(result.message);
        }

        setIsSubmitting(false);
    };

    // Progressive disclosure logic
    const showHelpType = formData.name && formData.email && formData.phone &&
        !errors.name && !errors.email && !errors.phone;
    const showTimeline = showHelpType && formData.helpType;
    const showBudget = showTimeline && formData.timeline;

    return (
        <>
            {/* Backdrop */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[60] transition-opacity"
                    onClick={() => setIsOpen(false)}
                />
            )}

            {/* Sidebar */}
            <div className={`fixed top-0 right-0 h-full w-full md:w-[450px] bg-jet-black z-[70] shadow-2xl transform transition-transform duration-300 ease-in-out border-l border-primary-900 ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
                <div className="h-full flex flex-col p-8 overflow-y-auto">
                    <div className="flex items-center justify-between mb-10">
                        <h2 className="font-serif text-3xl text-accent-500">Inquire</h2>
                        <button
                            onClick={() => setIsOpen(false)}
                            className="p-2 hover:bg-primary-900 rounded-full transition-colors"
                        >
                            <X className="w-6 h-6 text-bone" />
                        </button>
                    </div>

                    <p className="text-bone/70 mb-8 font-sans leading-relaxed">
                        Interested in learning more about our exclusive properties? Fill out the form below and one of our dedicated agents will reach out to you personally.
                    </p>

                    <form ref={formRef} onSubmit={handleSubmit} className="space-y-6 font-sans">
                        {/* Name Field */}
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-bone/80 mb-2">
                                Full Name <span className="text-accent-500">*</span>
                            </label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                value={formData.name}
                                className={`w-full px-4 py-3 rounded-lg border ${touched.name && errors.name ? 'border-accent-500' : 'border-primary-900'} bg-primary-900/40 text-bone focus:outline-none focus:border-accent-500 transition-colors placeholder:text-bone/30`}
                                placeholder="John Doe"
                                onChange={(e) => {
                                    const value = e.target.value;
                                    setFormData(prev => ({ ...prev, name: value }));
                                    const error = validateName(value);
                                    setErrors(prev => ({ ...prev, name: error }));
                                }}
                                onBlur={() => setTouched(prev => ({ ...prev, name: true }))}
                            />
                            {touched.name && errors.name && <p className="text-white text-xs mt-1 font-medium bg-red-500/10 px-2 py-1 rounded inline-block border border-red-500/20 text-red-100">{errors.name}</p>}
                        </div>

                        {/* Email Field */}
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-bone/80 mb-2">
                                Email Address <span className="text-accent-500">*</span>
                            </label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                value={formData.email}
                                className={`w-full px-4 py-3 rounded-lg border ${touched.email && errors.email ? 'border-accent-500' : 'border-primary-900'} bg-primary-900/40 text-bone focus:outline-none focus:border-accent-500 transition-colors placeholder:text-bone/30`}
                                placeholder="john.doe@example.com"
                                onChange={(e) => {
                                    const value = e.target.value;
                                    setFormData(prev => ({ ...prev, email: value }));
                                    const error = validateEmail(value);
                                    setErrors(prev => ({ ...prev, email: error }));
                                }}
                                onBlur={() => setTouched(prev => ({ ...prev, email: true }))}
                            />
                            {touched.email && errors.email && <p className="text-white text-xs mt-1 font-medium bg-red-500/10 px-2 py-1 rounded inline-block border border-red-500/20 text-red-100">{errors.email}</p>}
                        </div>

                        {/* Phone Field */}
                        <div>
                            <label htmlFor="phone" className="block text-sm font-medium text-bone/80 mb-2">
                                Phone Number <span className="text-accent-500">*</span>
                            </label>
                            <input
                                type="tel"
                                id="phone"
                                name="phone"
                                value={formData.phone}
                                className={`w-full px-4 py-3 rounded-lg border ${touched.phone && errors.phone ? 'border-accent-500' : 'border-primary-900'} bg-primary-900/40 text-bone focus:outline-none focus:border-accent-500 transition-colors placeholder:text-bone/30`}
                                placeholder="1234567890"
                                onChange={(e) => {
                                    const value = e.target.value;
                                    setFormData(prev => ({ ...prev, phone: value }));
                                    const error = validatePhone(value);
                                    setErrors(prev => ({ ...prev, phone: error }));
                                }}
                                onBlur={() => setTouched(prev => ({ ...prev, phone: true }))}
                            />
                            {touched.phone && errors.phone && <p className="text-white text-xs mt-1 font-medium bg-red-500/10 px-2 py-1 rounded inline-block border border-red-500/20 text-red-100">{errors.phone}</p>}
                        </div>

                        {/* Message Field (Optional) with animation same as progressive questions */}
                        {showHelpType && (
                            <div className="animate-fadeIn">
                                <label htmlFor="message" className="block text-sm font-medium text-bone/80 mb-2">
                                    Message <span className="text-bone/50 text-xs font-normal ml-1">(Optional)</span>
                                </label>
                                <textarea
                                    id="message"
                                    name="message"
                                    rows={3}
                                    value={formData.message}
                                    className="w-full px-4 py-3 rounded-lg border border-primary-900 bg-primary-900/40 text-bone focus:outline-none focus:border-accent-500 transition-colors placeholder:text-bone/30 resize-none"
                                    placeholder="Tell us a bit more about what you're looking for..."
                                    onChange={(e) => {
                                        setFormData(prev => ({ ...prev, message: e.target.value }));
                                    }}
                                />
                            </div>
                        )}

                        {/* Progressive Question 1: How can we help you? */}
                        {showHelpType && (
                            <div className="animate-fadeIn">
                                <label className="block text-sm font-medium text-bone/80 mb-3">
                                    How can we help you today? <span className="text-accent-500">*</span>
                                </label>
                                <div className="space-y-2">
                                    {[
                                        { value: 'buy', label: 'Buy a property' },
                                        { value: 'sell', label: 'Sell a property' },
                                        { value: 'invest', label: 'Invest in real estate' }
                                    ].map((option) => (
                                        <label
                                            key={option.value}
                                            className={`flex items-center p-3 rounded-lg border cursor-pointer transition-all ${formData.helpType === option.value
                                                    ? 'border-accent-500 bg-accent-500/10'
                                                    : 'border-primary-900 bg-primary-900/40 hover:border-accent-500/50'
                                                }`}
                                        >
                                            <input
                                                type="radio"
                                                name="helpType"
                                                value={option.value}
                                                checked={formData.helpType === option.value}
                                                onChange={(e) => {
                                                    setFormData(prev => ({ ...prev, helpType: e.target.value }));
                                                    setErrors(prev => ({ ...prev, helpType: "" }));
                                                }}
                                                className="w-4 h-4 text-accent-500 border-primary-900 focus:ring-accent-500"
                                            />
                                            <span className="ml-3 text-bone">{option.label}</span>
                                        </label>
                                    ))}
                                </div>
                                {touched.helpType && errors.helpType && <p className="text-white text-xs mt-1 font-medium bg-red-500/10 px-2 py-1 rounded inline-block border border-red-500/20 text-red-100">{errors.helpType}</p>}
                            </div>
                        )}

                        {/* Progressive Question 2: Timeline */}
                        {showTimeline && (
                            <div className="animate-fadeIn">
                                <label className="block text-sm font-medium text-bone/80 mb-3">
                                    When do you expect to make a decision? <span className="text-accent-500">*</span>
                                </label>
                                <div className="space-y-2">
                                    {[
                                        { value: '30_days', label: 'Within the next 30 days' },
                                        { value: '1_3_months', label: 'In 1–3 months' },
                                        { value: '3_6_months', label: 'In 3–6 months' }
                                    ].map((option) => (
                                        <label
                                            key={option.value}
                                            className={`flex items-center p-3 rounded-lg border cursor-pointer transition-all ${formData.timeline === option.value
                                                    ? 'border-accent-500 bg-accent-500/10'
                                                    : 'border-primary-900 bg-primary-900/40 hover:border-accent-500/50'
                                                }`}
                                        >
                                            <input
                                                type="radio"
                                                name="timeline"
                                                value={option.value}
                                                checked={formData.timeline === option.value}
                                                onChange={(e) => {
                                                    setFormData(prev => ({ ...prev, timeline: e.target.value }));
                                                    setErrors(prev => ({ ...prev, timeline: "" }));
                                                }}
                                                className="w-4 h-4 text-accent-500 border-primary-900 focus:ring-accent-500"
                                            />
                                            <span className="ml-3 text-bone">{option.label}</span>
                                        </label>
                                    ))}
                                </div>
                                {touched.timeline && errors.timeline && <p className="text-white text-xs mt-1 font-medium bg-red-500/10 px-2 py-1 rounded inline-block border border-red-500/20 text-red-100">{errors.timeline}</p>}
                            </div>
                        )}

                        {/* Progressive Question 3: Budget */}
                        {showBudget && (
                            <div className="animate-fadeIn">
                                <label className="block text-sm font-medium text-bone/80 mb-3">
                                    Do you have a budget range in mind? <span className="text-accent-500">*</span>
                                </label>
                                <div className="space-y-2">
                                    {[
                                        { value: 'under_1m', label: '< $1M' },
                                        { value: '1_10m', label: '$1M - $10M' },
                                        { value: 'over_10m', label: '$10M+' }
                                    ].map((option) => (
                                        <label
                                            key={option.value}
                                            className={`flex items-center p-3 rounded-lg border cursor-pointer transition-all ${formData.budget === option.value
                                                    ? 'border-accent-500 bg-accent-500/10'
                                                    : 'border-primary-900 bg-primary-900/40 hover:border-accent-500/50'
                                                }`}
                                        >
                                            <input
                                                type="radio"
                                                name="budget"
                                                value={option.value}
                                                checked={formData.budget === option.value}
                                                onChange={(e) => {
                                                    setFormData(prev => ({ ...prev, budget: e.target.value }));
                                                    setErrors(prev => ({ ...prev, budget: "" }));
                                                }}
                                                className="w-4 h-4 text-accent-500 border-primary-900 focus:ring-accent-500"
                                            />
                                            <span className="ml-3 text-bone">{option.label}</span>
                                        </label>
                                    ))}
                                </div>
                                {touched.budget && errors.budget && <p className="text-white text-xs mt-1 font-medium bg-red-500/10 px-2 py-1 rounded inline-block border border-red-500/20 text-red-100">{errors.budget}</p>}
                            </div>
                        )}

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full h-14 bg-accent-500 text-black font-bold rounded-lg hover:bg-accent-600 transition-colors flex items-center justify-center gap-2 group disabled:opacity-70 disabled:cursor-not-allowed"
                        >
                            {isSubmitting ? 'Sending...' : 'Send Inquiry'}
                            {!isSubmitting && <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />}
                        </button>
                    </form>

                    <div className="mt-auto pt-10 text-center text-xs text-bone/40 font-sans uppercase tracking-widest">
                        Estately Luxury Real Estate
                    </div>
                </div>
            </div>
        </>
    );
}

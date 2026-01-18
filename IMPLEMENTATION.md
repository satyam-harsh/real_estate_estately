# Estately - Luxury Real Estate Project Documentation

## Project Overview
Estately is a premium luxury real estate platform designed with a sophisticated **Jet Black & Gold** aesthetic. Unlike traditional real estate apps focused on self-service, Estately is built as a high-end lead generation tool where customers browse exclusive properties and connect with dedicated agents via a seamless inquiry system.

---

## Tech Stack
- **Framework**: Next.js 15+ (App Router)
- **Styling**: Tailwind CSS 4.0 (using the new `@theme` inline configuration)
- **Database & Auth**: Supabase
- **Icons**: Lucide React
- **Animations**: Framer Motion & CSS Transitions
- **Deployment**: Vercel ready

---

## Design System

### Color Palette
| Color | Hex Code | Description |
| :--- | :--- | :--- |
| **Primary Jet Black** | `#0B0B0B` | Main background and depth surfaces. |
| **Soft Graphite** | `#2E2E2E` | Borders, dividers, and secondary component backgrounds. |
| **Bone White** | `#EDEBE6` | Primary text and icons for a high-end, soft-contrast feel. |
| **Gold** | `#C9A24D` | Key CTA buttons, icons, and branding accents. |
| **Deep Burgundy** | `#5A1E2D` | Status badges and subtle decorative elements. |

### Typography
- **Headings**: `Playfair Display` (Serif) - Used for titles to convey elegance and authority.
- **Body**: `Lato` (Sans-serif) - Used for descriptions and UI elements for readability.

---

## Technical Implementation

### 1. Database Schema (Supabase)
The database is structured to handle lead generation and property management:

- **`profiles`**: Links to Supabase Auth. Stores user roles (`user`, `owner`, `admin`).
- **`properties`**: Stores listing details (Price, Location, Features, Image Arrays).
- **`inquiries`**: Replaces the booking system. Captures Customer Name, Phone, and the specific property of interest.

### 2. Inquiry System (Lead Gen)
- **Trigger**: "Inquire Now" buttons on property cards or the "Contact" button in the header.
- **Mechanism**: Opens a persistent **`ContactSidebar`** component.
- **Backend**: Utilizes **Next.js Server Actions** (`submitInquiry`) to validate and insert data into Supabase directly, bypassing the need for an API route.

### 3. State Management & Sidebar
The contact sidebar is decoupled and can be triggered from anywhere in the app using a custom DOM event:
```javascript
window.dispatchEvent(new CustomEvent('toggle-contact-sidebar', {
    detail: { message: "Inquiry for [Property Name]" }
}));
```

### 4. Image Handling
Properties support multiple images stored as an array of URLs. The platform uses **Supabase Storage** (bucket: `properties`) and the Next.js `<img />` tag with optimized Unsplash fallback for mockups.

---

## Project Structure
```text
src/
├── app/
│   ├── dashboard/       # Property management (Authenticated)
│   ├── properties/      # Listing search and detail pages
│   ├── actions.ts       # Server Actions for inquiries
│   ├── globals.css      # Core theme & Tailwind config
│   └── layout.tsx       # Root layout with Sidebar and Header
├── components/          # Reusable UI (Header, PropertyCard, Sidebar)
├── lib/                 # Supabase client configurations
└── types/               # TypeScript interfaces for Supabase
```

---

## Installation & Setup

1. **Install Packages**:
   ```bash
   npm install
   ```

2. **Environment Configuration**:
   Create a `.env.local` to connect to your Supabase project:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_project_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_public_key
   ```

3. **Database Setup**:
   Run the SQL found in `supabase/schema.sql` inside the **Supabase SQL Editor** to create tables and set up Row Level Security (RLS).

4. **Start Development**:
   ```bash
   npm run dev
   ```

---

## Performance Considerations
- **Server Components**: All property data fetching is done in React Server Components for SEO and fast initial page loads.
- **Backdrop Blur**: Utilizes `backdrop-blur-md` for a premium glassmorphism effect on the Header and Sidebar.
- **RLS**: Database security is strictly enforced via Supabase policies, ensuring only valid users can modify properties, while inquiries remain secure.

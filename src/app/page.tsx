import Link from "next/link";
import { Search, MapPin, Home, ArrowRight } from "lucide-react";
import HeroSearch from "@/components/HeroSearch";

export default function LandingPage() {
  return (
    <div className="bg-jet-black text-bone">


      {/* Hero Section */}
      <main className="flex-1">
        <section className="relative py-32 md:py-40 overflow-hidden">
          <div className="absolute inset-0 z-0 bg-jet-black">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
          </div>

          <div className="container relative z-10 mx-auto px-4 text-center">
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 text-bone font-serif leading-tight">
              Find Your Perfect Home
              <br />
              <span className="text-accent-500">Without the Hassle</span>
            </h1>
            <p className="text-lg md:text-xl text-bone/70 max-w-2xl mx-auto mb-12 font-sans">
              Discover thousands of premium listings nearby with our AI-powered search engine.
              The new standard for real estate is here.
            </p>

            {/* Search Bar */}
            <HeroSearch />
          </div>
        </section>

        {/* Featured Listings Placeholder */}
        <section className="py-24 bg-jet-black text-bone">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between mb-12">
              <div>
                <h2 className="text-4xl font-bold mb-2 font-serif">Featured Listings</h2>
                <p className="text-bone/60 font-sans">Hand-picked properties just for you.</p>
              </div>
              <Link href="/properties" className="flex items-center text-primary-900 dark:text-accent-500 font-medium hover:underline">
                View All <ArrowRight className="w-4 h-4 ml-1" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  id: 1,
                  title: "The Glass Pavilion",
                  price: "$12,500,000",
                  location: "Beverly Hills, CA",
                  image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80"
                },
                {
                  id: 2,
                  title: "Modern Oasis",
                  price: "$8,900,000",
                  location: "Miami Beach, FL",
                  image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80"
                },
                {
                  id: 3,
                  title: "Skyline Penthouse",
                  price: "$15,200,000",
                  location: "New York, NY",
                  image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80"
                }
              ].map((property) => (
                <div key={property.id} className="group rounded-2xl border border-primary-900 bg-primary-900/30 overflow-hidden hover:shadow-2xl hover:shadow-accent-500/10 transition-all duration-300">
                  <div className="aspect-[4/3] bg-slate-800 relative">
                    <img
                      src={property.image}
                      alt={property.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-5">
                    <div className="flex justify-between items-start mb-2 gap-2">
                      <h3 className="font-semibold text-lg text-bone hover:text-accent-500 transition-colors">
                        {property.title}
                      </h3>
                      <span className="font-bold text-accent-500">{property.price}</span>
                    </div>
                    <div className="flex items-center text-bone/50 text-sm mb-4">
                      <MapPin className="w-4 h-4 mr-1" />
                      {property.location}
                    </div>
                    <div className="flex items-center justify-between border-t border-primary-900 pt-4 mt-4 text-bone/70 text-xs">
                      <span>3 Beds</span>
                      <span>•</span>
                      <span>4 Baths</span>
                      <span>•</span>
                      <span>3,500 sqft</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>


    </div>
  );
}

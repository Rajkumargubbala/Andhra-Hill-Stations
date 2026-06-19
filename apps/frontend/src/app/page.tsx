"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { MapPin, Calendar, Compass, ArrowRight } from "lucide-react";

export default function Home() {
  const [searchLocation, setSearchLocation] = useState("");
  const [searchDates, setSearchDates] = useState("");
  const router = useRouter();

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (searchLocation) params.append('location', searchLocation);
    if (searchDates) params.append('dates', searchDates);
    router.push(`/search?${params.toString()}`);
  };
  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden">

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/hero.png"
            alt="Andhra Pradesh Landscape"
            fill
            className="object-cover object-center"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-background"></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center mt-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter text-white mb-6 drop-shadow-lg">
              Discover the Soul of <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-orange-400">
                Andhra Pradesh
              </span>
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          >
            <p className="text-lg md:text-2xl text-white/80 max-w-3xl mx-auto mb-12 font-light leading-relaxed">
              Embark on an unforgettable journey through ancient temples, pristine beaches, and lush valleys. Experience the magic where history meets nature.
            </p>
          </motion.div>

          {/* Search/Filter Bar */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            className="bg-white/10 backdrop-blur-xl border border-white/20 p-2 rounded-full max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-2 shadow-2xl"
          >
            <div className="flex-1 flex items-center gap-3 px-6 py-4 w-full text-white">
              <MapPin className="w-5 h-5 text-primary" />
              <div className="flex flex-col text-left">
                <span className="text-xs uppercase tracking-wider font-semibold text-white/60">Location</span>
                <input 
                  type="text" 
                  placeholder="Where to?" 
                  value={searchLocation}
                  onChange={(e) => setSearchLocation(e.target.value)}
                  className="bg-transparent border-none outline-none text-white placeholder:text-white/40 focus:ring-0 w-full" 
                />
              </div>
            </div>
            <div className="hidden md:block w-px h-12 bg-white/20"></div>
            <div className="flex-1 flex items-center gap-3 px-6 py-4 w-full text-white">
              <Calendar className="w-5 h-5 text-primary" />
              <div className="flex flex-col text-left">
                <span className="text-xs uppercase tracking-wider font-semibold text-white/60">Dates</span>
                <input 
                  type="text" 
                  placeholder="Add dates" 
                  value={searchDates}
                  onChange={(e) => setSearchDates(e.target.value)}
                  className="bg-transparent border-none outline-none text-white placeholder:text-white/40 focus:ring-0 w-full" 
                />
              </div>
            </div>
            <button 
              onClick={handleSearch}
              className="bg-primary text-primary-foreground rounded-full w-full md:w-auto px-8 py-5 font-semibold flex items-center justify-center gap-2 hover:bg-primary/90 transition-all shadow-[0_0_30px_rgba(200,100,0,0.4)] m-1"
            >
              Explore Now <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>
        </div>
      </section>

      {/* Featured Destinations Preview */}
      <section className="py-24 px-6 bg-background relative z-20" id="destinations">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight">Popular Destinations</h2>
              <p className="text-muted-foreground text-lg max-w-2xl">Discover the most visited and highly rated locations across the state, handpicked for your next adventure.</p>
            </div>
            <button className="hidden md:flex items-center gap-2 text-primary font-medium hover:underline underline-offset-4">
              View all <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Araku Valley", desc: "Lush green valleys and coffee plantations", img: "https://images.unsplash.com/photo-1596422846543-75c6fc197f07?q=80&w=2000&auto=format&fit=crop" },
              { title: "Tirupati", desc: "Spiritual capital and ancient architecture", img: "https://images.unsplash.com/photo-1600010996884-2a6c8e3703c3?q=80&w=2000&auto=format&fit=crop" },
              { title: "Vizag Beaches", desc: "Pristine coastlines and deep blue waters", img: "https://images.unsplash.com/photo-1562919932-bb9dfb84175b?q=80&w=2000&auto=format&fit=crop" }
            ].map((dest, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                className="group cursor-pointer rounded-3xl overflow-hidden relative h-[400px]"
              >
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-500 z-10" />
                <Image src={dest.img} alt={dest.title} fill className="object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute bottom-0 left-0 p-8 z-20 w-full bg-gradient-to-t from-black/90 to-transparent">
                  <h3 className="text-2xl font-bold text-white mb-2">{dest.title}</h3>
                  <p className="text-white/80">{dest.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

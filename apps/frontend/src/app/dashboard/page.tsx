'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

import { useAuthStore } from '@/store/authStore';

export default function TouristDashboard() {
  const router = useRouter();
  const [city, setCity] = useState('');
  const { user } = useAuthStore();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (city.trim()) {
      router.push(`/search?location=${encodeURIComponent(city)}`);
    } else {
      router.push('/search');
    }
  };

  return (
    <main className="min-h-screen pt-28 pb-12 px-6 bg-background">
      <div className="max-w-7xl mx-auto space-y-8">
        <header className="mb-8">
          <h1 className="text-4xl font-bold text-foreground tracking-tight">
            Welcome back, {user?.firstName || 'Explorer'}!
          </h1>
          <p className="text-muted-foreground mt-2 text-lg">Your journey begins here. Explore tailored itineraries and luxury stays.</p>
        </header>

        {/* Hero Search Section */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="w-full bg-gradient-to-r from-primary to-[#1A365D] rounded-3xl p-10 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-12 opacity-10">
              <svg width="200" height="200" viewBox="0 0 24 24" fill="white"><path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/></svg>
            </div>
            <div className="relative z-10 max-w-2xl">
              <h2 className="text-3xl font-bold text-white mb-6">Find your perfect stay</h2>
              <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3 bg-white/10 p-2 rounded-2xl backdrop-blur-md border border-white/20">
                <Input 
                  placeholder="Where to? (e.g. Vizag, Tirupati)" 
                  className="bg-white/90 text-black placeholder:text-gray-500 text-lg h-14 rounded-xl flex-1 border-0 focus-visible:ring-2 focus-visible:ring-primary"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                />
                <Button type="submit" className="h-14 px-8 bg-primary hover:bg-primary/90 text-primary-foreground text-lg rounded-xl shadow-lg transition-transform hover:scale-105 active:scale-95">
                  Search
                </Button>
              </form>
            </div>
          </div>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 pt-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <Card className="shadow-lg hover:shadow-xl transition-all duration-300 border-t-4 border-t-primary rounded-2xl overflow-hidden hover:-translate-y-1">
              <CardHeader className="pb-2 bg-muted/30">
                <CardTitle className="text-lg font-semibold">Active Bookings</CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="text-4xl font-bold text-primary">0</div>
                <p className="text-sm text-muted-foreground mt-2">Manage your upcoming trips</p>
              </CardContent>
            </Card>
          </motion.div>
          
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <Card className="shadow-lg hover:shadow-xl transition-all duration-300 border-t-4 border-t-secondary rounded-2xl overflow-hidden hover:-translate-y-1">
              <CardHeader className="pb-2 bg-muted/30">
                <CardTitle className="text-lg font-semibold">E-Wallet Balance</CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="text-4xl font-bold text-secondary">₹ 0</div>
                <p className="text-sm text-muted-foreground mt-2">Available for instant booking</p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <Card className="shadow-lg hover:shadow-xl transition-all duration-300 border-t-4 border-t-accent rounded-2xl overflow-hidden hover:-translate-y-1 h-full flex flex-col justify-between">
              <CardHeader className="pb-2 bg-muted/30">
                <CardTitle className="text-lg font-semibold">Smart Planner</CardTitle>
              </CardHeader>
              <CardContent className="pt-6 flex flex-col justify-center h-full">
                <Button variant="outline" className="w-full border-accent text-accent hover:bg-accent hover:text-white rounded-xl h-12">Generate Itinerary</Button>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </main>
  );
}

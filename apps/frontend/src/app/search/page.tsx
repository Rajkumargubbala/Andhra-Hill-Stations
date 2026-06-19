'use client';

import { useEffect, useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useAuthStore } from '@/store/authStore';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Building, TreePine } from 'lucide-react';

function SearchResultsContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { token, user } = useAuthStore();
  const cityQuery = searchParams.get('city') || searchParams.get('location') || '';
  
  const [searchType, setSearchType] = useState<'hotels' | 'destinations'>('destinations');
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [reserving, setReserving] = useState<string | null>(null);

  useEffect(() => {
    const fetchResults = async () => {
      setLoading(true);
      setResults([]);
      try {
        const endpoint = searchType === 'hotels' ? 'hotels' : 'destinations';
        const url = cityQuery 
          ? `http://localhost:3001/api/${endpoint}?${searchType === 'hotels' ? 'city' : 'search'}=${encodeURIComponent(cityQuery)}` 
          : `http://localhost:3001/api/${endpoint}`;
          
        const res = await fetch(url);
        const data = await res.json();
        setResults(data);
      } catch (error) {
        console.error(`Failed to fetch ${searchType}`, error);
      } finally {
        setLoading(false);
      }
    };

    fetchResults();
  }, [cityQuery, searchType]);

  const handleAction = async (item: any) => {
    if (searchType === 'destinations') {
      // Just view details for destinations for now
      alert(`Viewing details for ${item.name}`);
      return;
    }

    // Hotel reservation logic
    if (!token || !user) {
      router.push('/login');
      return;
    }

    setReserving(item._id);
    try {
      const res = await fetch('http://localhost:3001/api/bookings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({
          userId: user.id,
          totalAmount: item.starRating * 2500, 
        }),
      });

      if (!res.ok) throw new Error('Failed to create booking');
      const booking = await res.json();
      router.push(`/checkout/${booking._id}`);
    } catch (error) {
      console.error('Reservation failed', error);
      setReserving(null);
    }
  };

  return (
    <main className="min-h-screen pt-28 pb-12 px-6 bg-background">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header & Toggle */}
        <div className="flex flex-col md:flex-row justify-between items-center border-b border-border pb-6 gap-4">
          <div>
            <h1 className="text-4xl font-bold text-foreground tracking-tight">
              {cityQuery ? `Results for "${cityQuery}"` : 'Explore Andhra Pradesh'}
            </h1>
            <p className="text-muted-foreground mt-2 text-lg">{results.length} {searchType === 'hotels' ? 'stays' : 'places'} found</p>
          </div>

          <div className="flex bg-muted/50 p-1 rounded-full border border-border">
            <button
              onClick={() => setSearchType('destinations')}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold transition-all ${searchType === 'destinations' ? 'bg-primary text-primary-foreground shadow-md' : 'text-muted-foreground hover:text-foreground'}`}
            >
              <TreePine className="w-4 h-4" /> Tourist Spots
            </button>
            <button
              onClick={() => setSearchType('hotels')}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold transition-all ${searchType === 'hotels' ? 'bg-primary text-primary-foreground shadow-md' : 'text-muted-foreground hover:text-foreground'}`}
            >
              <Building className="w-4 h-4" /> Stays & Hotels
            </button>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <div className="w-full lg:w-1/4 space-y-6">
            <Card className="glass-panel border-border shadow-2xl rounded-2xl">
              <CardContent className="p-6">
                <h3 className="font-semibold text-lg mb-4">Filters</h3>
                {searchType === 'hotels' ? (
                  <div className="space-y-4">
                    <div>
                      <h4 className="text-sm font-medium text-muted-foreground mb-2">Star Rating</h4>
                      <div className="space-y-2">
                        {[5, 4, 3].map(rating => (
                          <label key={rating} className="flex items-center space-x-2">
                            <input type="checkbox" className="rounded border-gray-300 text-primary focus:ring-primary" />
                            <span className="text-sm">{rating} Stars & Up</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div>
                      <h4 className="text-sm font-medium text-muted-foreground mb-2">Categories</h4>
                      <div className="space-y-2">
                        {['Hill Station', 'Beach', 'Temple', 'Nature'].map(cat => (
                          <label key={cat} className="flex items-center space-x-2">
                            <input type="checkbox" className="rounded border-gray-300 text-primary focus:ring-primary" />
                            <span className="text-sm">{cat}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Results Grid */}
          <div className="w-full lg:w-3/4">
            {loading ? (
              <div className="flex justify-center py-20 text-muted-foreground">Loading {searchType}...</div>
            ) : results.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20 text-center glass-panel rounded-3xl border-dashed">
                <div className="text-6xl mb-4">{searchType === 'hotels' ? '🏨' : '⛰️'}</div>
                <h3 className="text-2xl font-semibold mb-2">No {searchType} found</h3>
                <p className="text-muted-foreground">Try adjusting your search criteria or location.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <AnimatePresence mode="popLayout">
                  {results.map((item, index) => (
                    <motion.div 
                      key={item._id} 
                      layout
                      initial={{ opacity: 0, scale: 0.9, y: 30 }} 
                      animate={{ opacity: 1, scale: 1, y: 0 }} 
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ delay: index * 0.05 }}
                      whileHover={{ y: -5 }}
                    >
                      <Card className="overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-primary/20 transition-all group border border-white/10 glass-panel rounded-3xl flex flex-col h-full">
                        <div className="aspect-[4/3] bg-muted relative overflow-hidden rounded-t-3xl">
                          {item.images && item.images[0] ? (
                            <img 
                              src={item.images[0].startsWith('http') ? item.images[0] : `http://localhost:3001${item.images[0]}`} 
                              alt={item.name}
                              className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-muted-foreground bg-secondary/10">
                              No Image
                            </div>
                          )}
                          <div className="absolute top-4 right-4 bg-background/90 backdrop-blur-md px-3 py-1.5 rounded-full text-xs font-bold text-primary shadow-lg border border-white/20">
                            {searchType === 'hotels' ? `⭐ ${item.starRating} Star` : 'Must Visit'}
                          </div>
                        </div>
                        
                        <CardContent className="p-6 flex flex-col flex-1">
                          <div className="mb-4">
                            <h3 className="text-2xl font-bold line-clamp-1 group-hover:text-primary transition-colors">{item.name}</h3>
                            <p className="text-sm font-medium text-muted-foreground flex items-center gap-1 mt-1.5">
                              <MapPin className="w-4 h-4 text-primary" /> {item.city || item.district}
                            </p>
                          </div>
                          
                          <p className="text-sm text-foreground/80 line-clamp-2 mb-6 flex-1">
                            {item.description}
                          </p>
                          
                          <div className="flex items-center justify-between pt-4 border-t border-border/50">
                            <div>
                              {searchType === 'hotels' ? (
                                <>
                                  <span className="text-xs text-muted-foreground">Starts from</span>
                                  <p className="text-lg font-bold text-primary">₹{(item.starRating * 2500).toLocaleString()}<span className="text-xs font-normal text-muted-foreground">/night</span></p>
                                </>
                              ) : (
                                <p className="text-sm font-semibold text-primary">Free Entry</p>
                              )}
                            </div>
                            <Button 
                              onClick={() => handleAction(item)}
                              disabled={reserving === item._id}
                              className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-6 py-2 rounded-xl transition-transform hover:scale-105 active:scale-95 shadow-md hover:shadow-primary/30"
                            >
                              {reserving === item._id ? 'Processing...' : (searchType === 'hotels' ? 'Reserve Now' : 'View Details')}
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center mt-28">Loading explorer...</div>}>
      <SearchResultsContent />
    </Suspense>
  );
}

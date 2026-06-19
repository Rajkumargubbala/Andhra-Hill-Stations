'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/authStore';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function TestCheckoutPage() {
  const router = useRouter();
  const { user, token } = useAuthStore();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleCreateMockBooking = async () => {
    setLoading(true);
    setError('');

    try {
      // 1. Create a dummy global booking in the backend
      const res = await fetch('http://localhost:3001/api/bookings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({
          userId: user?.id,
          totalAmount: 15000, // INR 15,000 for test
        }),
      });

      if (!res.ok) throw new Error('Failed to create mock booking');
      
      const booking = await res.json();
      
      // 2. Redirect to actual checkout flow
      router.push(`/checkout/${booking._id}`);
      
    } catch (err: any) {
      setError(err.message);
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-muted/20 py-12 px-4 flex justify-center items-center">
      <Card className="w-full max-w-md shadow-lg border-primary/20">
        <CardHeader>
          <CardTitle className="text-2xl text-primary">Test Booking Engine</CardTitle>
          <CardDescription>Simulate a cart checkout process</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="p-4 bg-primary/5 rounded-lg border border-primary/10">
            <h3 className="font-semibold text-lg mb-2">Cart Summary</h3>
            <div className="flex justify-between text-sm mb-1">
              <span className="text-muted-foreground">3 Nights at Novotel Vizag</span>
              <span className="font-medium">₹ 12,000</span>
            </div>
            <div className="flex justify-between text-sm mb-1">
              <span className="text-muted-foreground">Airport Transfer (SUV)</span>
              <span className="font-medium">₹ 3,000</span>
            </div>
            <div className="border-t border-border mt-3 pt-3 flex justify-between font-bold text-lg">
              <span>Total Package</span>
              <span className="text-primary">₹ 15,000</span>
            </div>
          </div>

          {error && <p className="text-sm text-destructive font-medium">{error}</p>}

          <Button 
            className="w-full h-12 text-lg" 
            onClick={handleCreateMockBooking}
            disabled={loading}
          >
            {loading ? 'Processing...' : 'Proceed to Checkout'}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

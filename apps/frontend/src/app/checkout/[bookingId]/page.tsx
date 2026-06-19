'use client';

import { useEffect, useState, use } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/authStore';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function CheckoutPage({ params }: { params: Promise<{ bookingId: string }> }) {
  const resolvedParams = use(params);
  const router = useRouter();
  const { user, token } = useAuthStore();
  const [booking, setBooking] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [paying, setPaying] = useState(false);
  const [error, setError] = useState('');

  // 1. Load the Razorpay Script dynamically
  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  // 2. Fetch Booking Details
  useEffect(() => {
    const fetchBooking = async () => {
      try {
        const res = await fetch(`http://localhost:3001/api/bookings/${resolvedParams.bookingId}`, {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        if (!res.ok) throw new Error('Booking not found');
        const data = await res.json();
        setBooking(data);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    if (token) fetchBooking();
  }, [resolvedParams.bookingId, token]);

  const handlePayment = async () => {
    setPaying(true);
    setError('');

    try {
      // 1. Create Payment Intent on Backend
      const intentRes = await fetch('http://localhost:3001/api/payments/intent', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({
          userId: user?.id,
          amount: booking.totalAmount,
          currency: 'INR',
          bookingId: booking._id,
        }),
      });

      if (!intentRes.ok) throw new Error('Failed to initialize payment');
      const { orderId, amount, currency, keyId } = await intentRes.json();

      // 2. Open Razorpay Checkout Modal
      const options = {
        key: keyId,
        amount: amount.toString(),
        currency: currency,
        name: 'AP Tourism Enterprise',
        description: `Booking Ref: ${booking.bookingReference}`,
        order_id: orderId,
        handler: async function (response: any) {
          try {
            // 3. Verify Payment Signature on Backend
            const verifyRes = await fetch('http://localhost:3001/api/payments/verify', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`,
              },
              body: JSON.stringify({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
              }),
            });

            if (!verifyRes.ok) throw new Error('Payment Verification Failed');

            // Success! Redirect to dashboard or success page
            alert('Payment Successful! Your booking is confirmed.');
            router.push('/dashboard');
          } catch (err) {
            setError('Payment verification failed. Please contact support.');
            setPaying(false);
          }
        },
        prefill: {
          name: `${user?.firstName} ${user?.lastName}`,
          email: user?.email,
        },
        theme: {
          color: '#0A2540', // AP Tourism Primary Color
        },
      };

      const rzp = new (window as any).Razorpay(options);
      rzp.on('payment.failed', function (response: any) {
        setError(`Payment Failed: ${response.error.description}`);
        setPaying(false);
      });
      rzp.open();

    } catch (err: any) {
      setError(err.message);
      setPaying(false);
    }
  };

  if (loading) return <div className="p-12 text-center text-lg">Loading secure checkout...</div>;

  return (
    <div className="min-h-screen bg-muted/20 py-12 px-4 flex justify-center items-start">
      <Card className="w-full max-w-lg shadow-xl border-primary/20">
        <CardHeader className="bg-primary text-primary-foreground rounded-t-xl">
          <CardTitle className="text-2xl">Secure Checkout</CardTitle>
          <CardDescription className="text-primary-foreground/80">Complete your payment to confirm your booking.</CardDescription>
        </CardHeader>
        <CardContent className="p-6 space-y-6">
          {error && (
            <div className="p-4 bg-destructive/10 border border-destructive/20 rounded-md text-destructive font-medium text-sm">
              {error}
            </div>
          )}

          {booking && (
            <div className="space-y-4">
              <div>
                <p className="text-sm text-muted-foreground">Booking Reference</p>
                <p className="font-mono text-lg font-semibold">{booking.bookingReference}</p>
              </div>
              
              <div className="p-4 bg-secondary/10 rounded-lg border border-secondary/20">
                <div className="flex justify-between items-center text-xl font-bold">
                  <span>Total Amount Payable:</span>
                  <span className="text-primary">₹ {booking.totalAmount.toLocaleString('en-IN')}</span>
                </div>
              </div>

              <div className="pt-4 text-sm text-muted-foreground">
                <p>✓ 100% Secure Encrypted Payment</p>
                <p>✓ Instant Confirmation via Email</p>
                <p>✓ Protected by AP Tourism Guarantee</p>
              </div>

              <Button 
                className="w-full h-14 text-lg bg-[#0A2540] hover:bg-[#0A2540]/90 text-white mt-6 shadow-md transition-all hover:shadow-lg"
                onClick={handlePayment}
                disabled={paying}
              >
                {paying ? 'Securely processing...' : `Pay ₹ ${booking.totalAmount.toLocaleString('en-IN')}`}
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

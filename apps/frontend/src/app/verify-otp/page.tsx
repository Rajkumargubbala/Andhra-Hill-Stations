'use client';

import { useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAuthStore } from '@/store/authStore';

function VerifyOtpContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const email = searchParams.get('email');
  const setAuth = useAuthStore((state) => state.setAuth);

  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await fetch('http://localhost:3001/api/auth/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, otp }),
      });
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || 'Verification failed');
      }

      // Success
      setAuth(data.user, data.access_token);

      // Redirect based on role
      if (data.user.role === 'SUPER_ADMIN' || data.user.role === 'GOVT_OFFICIAL') {
        router.push('/admin');
      } else if (data.user.role === 'VENDOR') {
        router.push('/vendor');
      } else {
        router.push('/dashboard');
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    setError('');
    setMessage('');
    setResendLoading(true);

    try {
      const res = await fetch('http://localhost:3001/api/auth/resend-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || 'Failed to resend OTP');
      }

      setMessage('A new OTP has been sent to your email.');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setResendLoading(false);
    }
  };

  if (!email) {
    return (
      <div className="flex justify-center items-center h-full">
        <p className="text-destructive">Invalid Request. Missing email.</p>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="w-full max-w-md p-8 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl"
    >
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Verify Your Email</h1>
        <p className="text-slate-400">
          We sent a 6-digit verification code to <br/>
          <span className="font-semibold text-white">{email}</span>
        </p>
      </div>

      <form onSubmit={handleVerify} className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="otp" className="text-slate-300">Verification Code</Label>
          <Input
            id="otp"
            type="text"
            placeholder="123456"
            className="bg-white/5 border-white/10 text-white placeholder:text-slate-500 text-center text-2xl tracking-widest"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            maxLength={6}
            required
          />
        </div>

        {error && <p className="text-sm text-destructive font-medium">{error}</p>}
        {message && <p className="text-sm text-green-400 font-medium">{message}</p>}

        <Button type="submit" className="w-full bg-secondary hover:bg-secondary/90 text-secondary-foreground" disabled={loading || otp.length !== 6}>
          {loading ? 'Verifying...' : 'Verify OTP'}
        </Button>
      </form>

      <div className="mt-6 text-center">
        <p className="text-sm text-slate-400">
          Didn't receive the code?{' '}
          <button
            onClick={handleResend}
            disabled={resendLoading}
            className="text-secondary hover:underline font-medium focus:outline-none"
          >
            {resendLoading ? 'Sending...' : 'Resend OTP'}
          </button>
        </p>
      </div>
    </motion.div>
  );
}

export default function VerifyOtpPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-primary">
      <Suspense fallback={<div className="text-white">Loading...</div>}>
        <VerifyOtpContent />
      </Suspense>
    </div>
  );
}

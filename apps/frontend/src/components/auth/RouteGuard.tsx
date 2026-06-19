'use client';

import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useAuthStore } from '@/store/authStore';

const publicRoutes = ['/', '/login', '/register', '/verify-otp'];

interface RouteGuardProps {
  children: React.ReactNode;
}

export function RouteGuard({ children }: RouteGuardProps) {
  const { isAuthenticated, user, isLoading } = useAuthStore();
  const router = useRouter();
  const pathname = usePathname();
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    // Wait for zustand to rehydrate from localStorage
    if (isLoading) return;

    const authCheck = () => {
      // If unauthenticated and trying to access a protected route
      if (!isAuthenticated && !publicRoutes.includes(pathname)) {
        setAuthorized(false);
        router.push('/login');
        return;
      }

      // Role-based routing
      if (isAuthenticated && user) {
        if (pathname.startsWith('/admin') && user.role !== 'SUPER_ADMIN' && user.role !== 'GOVT_OFFICIAL') {
          setAuthorized(false);
          router.push('/dashboard');
          return;
        }

        if (pathname.startsWith('/vendor') && user.role !== 'VENDOR') {
          setAuthorized(false);
          router.push('/dashboard');
          return;
        }
      }

      setAuthorized(true);
    };

    authCheck();
  }, [isAuthenticated, user, pathname, router, isLoading]);

  if (isLoading || !authorized) {
    // Prevent hydration mismatch or flash of unauthorized content
    return null;
  }

  return <>{children}</>;
}

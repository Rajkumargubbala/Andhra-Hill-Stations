'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Compass, User, LogOut, LayoutDashboard, Bookmark, CreditCard } from 'lucide-react';
import { useAuthStore } from '@/store/authStore';
import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export function Navbar() {
  const { isAuthenticated, user, logout } = useAuthStore();
  const router = useRouter();
  const pathname = usePathname();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    setDropdownOpen(false);
    router.push('/');
  };

  const navClass = scrolled
    ? 'bg-background/80 backdrop-blur-xl border-b border-white/10 shadow-lg'
    : 'bg-transparent';

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${navClass}`}>
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between bg-background/20 backdrop-blur-md border border-white/10 rounded-full px-6 py-3 shadow-lg">
          <Link href="/" className="flex items-center gap-2">
            <Compass className="w-8 h-8 text-primary" />
            <span className="text-xl font-bold tracking-tight text-white drop-shadow-md">
              AP Tourism
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-white/90">
            <Link href="/#destinations" className="hover:text-primary transition-colors drop-shadow-md">
              Destinations
            </Link>
            <Link href="/#experiences" className="hover:text-primary transition-colors drop-shadow-md">
              Experiences
            </Link>
            {isAuthenticated && (
              <Link href="/dashboard" className="hover:text-primary transition-colors drop-shadow-md">
                Dashboard
              </Link>
            )}
          </div>

          <div className="flex items-center gap-4">
            {!isAuthenticated ? (
              <>
                <Link href="/login">
                  <button className="text-sm font-medium text-white hover:text-primary transition-colors px-4 py-2 drop-shadow-md">
                    Log in
                  </button>
                </Link>
                <Link href="/register">
                  <button className="text-sm font-medium bg-primary text-primary-foreground px-6 py-2 rounded-full hover:bg-primary/90 transition-all hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(var(--primary),0.3)]">
                    Sign up
                  </button>
                </Link>
              </>
            ) : (
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="flex items-center justify-center w-10 h-10 rounded-full bg-primary text-primary-foreground font-bold hover:scale-105 transition-transform shadow-[0_0_15px_rgba(var(--primary),0.4)]"
                >
                  {user?.firstName?.charAt(0) || user?.email?.charAt(0) || 'U'}
                </button>

                <AnimatePresence>
                  {dropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      className="absolute right-0 mt-4 w-56 bg-background border border-border rounded-2xl shadow-2xl overflow-hidden"
                    >
                      <div className="px-4 py-3 border-b border-border bg-muted/30">
                        <p className="text-sm font-medium text-foreground truncate">
                          {user?.firstName} {user?.lastName}
                        </p>
                        <p className="text-xs text-muted-foreground truncate">{user?.email}</p>
                      </div>
                      <div className="p-2 space-y-1">
                        <Link
                          href="/dashboard"
                          onClick={() => setDropdownOpen(false)}
                          className="flex items-center gap-2 px-3 py-2 text-sm text-foreground rounded-xl hover:bg-muted transition-colors"
                        >
                          <LayoutDashboard className="w-4 h-4 text-muted-foreground" />
                          Overview
                        </Link>
                        <Link
                          href="/dashboard/bookings"
                          onClick={() => setDropdownOpen(false)}
                          className="flex items-center gap-2 px-3 py-2 text-sm text-foreground rounded-xl hover:bg-muted transition-colors"
                        >
                          <Bookmark className="w-4 h-4 text-muted-foreground" />
                          My Bookings
                        </Link>
                        <Link
                          href="/dashboard/wallet"
                          onClick={() => setDropdownOpen(false)}
                          className="flex items-center gap-2 px-3 py-2 text-sm text-foreground rounded-xl hover:bg-muted transition-colors"
                        >
                          <CreditCard className="w-4 h-4 text-muted-foreground" />
                          Wallet
                        </Link>
                        <Link
                          href="/dashboard/profile"
                          onClick={() => setDropdownOpen(false)}
                          className="flex items-center gap-2 px-3 py-2 text-sm text-foreground rounded-xl hover:bg-muted transition-colors"
                        >
                          <User className="w-4 h-4 text-muted-foreground" />
                          Profile Settings
                        </Link>
                      </div>
                      <div className="p-2 border-t border-border">
                        <button
                          onClick={handleLogout}
                          className="flex w-full items-center gap-2 px-3 py-2 text-sm text-destructive rounded-xl hover:bg-destructive/10 transition-colors"
                        >
                          <LogOut className="w-4 h-4" />
                          Log out
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

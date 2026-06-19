import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Vendor Dashboard | AP Tourism',
  description: 'Manage your hotel, vehicles, or guide services.',
};

export default function VendorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-background">
      <aside className="w-64 bg-card border-r border-border hidden md:block">
        <div className="p-6">
          <h2 className="text-xl font-bold text-secondary">Vendor Portal</h2>
        </div>
        <nav className="px-4 py-2 space-y-2">
          <a href="/vendor" className="block px-4 py-2 rounded-md bg-secondary text-secondary-foreground">
            Overview
          </a>
          <a href="/vendor/hotels" className="block px-4 py-2 rounded-md hover:bg-muted text-foreground">
            My Hotels
          </a>
          <a href="/vendor/bookings" className="block px-4 py-2 rounded-md hover:bg-muted text-foreground">
            Bookings
          </a>
          <a href="/vendor/wallet" className="block px-4 py-2 rounded-md hover:bg-muted text-foreground">
            Wallet & Payouts
          </a>
        </nav>
      </aside>

      <main className="flex-1 p-8">
        <header className="mb-8 flex justify-between items-center">
          <h1 className="text-3xl font-bold text-foreground">Vendor Dashboard</h1>
        </header>
        {children}
      </main>
    </div>
  );
}

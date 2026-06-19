import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Admin Dashboard | AP Tourism',
  description: 'Manage users, vendors, and the entire AP Tourism platform.',
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-background">
      <aside className="w-64 bg-primary text-primary-foreground border-r border-border hidden md:block">
        <div className="p-6">
          <h2 className="text-2xl font-bold">AP Admin</h2>
        </div>
        <nav className="px-4 py-2 space-y-2">
          <Link href="/admin" className="block px-4 py-2 rounded-md hover:bg-white/10">
            Dashboard
          </Link>
          <Link href="/admin/users" className="block px-4 py-2 rounded-md hover:bg-white/10">
            User Management
          </Link>
          <Link href="/admin/vendors" className="block px-4 py-2 rounded-md hover:bg-white/10">
            Vendor Approvals
          </Link>
          <Link href="/admin/destinations" className="block px-4 py-2 rounded-md hover:bg-white/10">
            Destinations
          </Link>
          <Link href="/admin/finance" className="block px-4 py-2 rounded-md hover:bg-white/10">
            Financials & Payouts
          </Link>
          <Link href="/admin/reports" className="block px-4 py-2 rounded-md hover:bg-white/10">
            Audit & Reports
          </Link>
        </nav>
      </aside>

      <main className="flex-1 p-8 bg-muted/20">
        <header className="mb-8 flex justify-between items-center">
          <h1 className="text-3xl font-bold text-foreground">Global Overview</h1>
          <div className="flex space-x-4 items-center">
            <span className="text-sm text-muted-foreground font-medium">Logged in as Super Admin</span>
          </div>
        </header>
        {children}
      </main>
    </div>
  );
}

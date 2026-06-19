'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { motion } from 'framer-motion';

export default function AdminUserManagement() {
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchUsers = async () => {
    try {
      const res = await fetch('http://localhost:3001/api/users');
      const data = await res.json();
      setUsers(data);
    } catch (error) {
      console.error('Failed to fetch users', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleUpdateVendorStatus = async (userId: string, status: string) => {
    try {
      const res = await fetch(`http://localhost:3001/api/users/${userId}/vendor-status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });
      if (res.ok) {
        fetchUsers(); // Refresh data
      }
    } catch (error) {
      console.error('Failed to update status', error);
    }
  };

  return (
    <div className="space-y-6">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">User Management</h1>
        <p className="text-muted-foreground">Manage tourists, vendors, and government officials</p>
      </header>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle>Platform Users</CardTitle>
            <CardDescription>All registered users</CardDescription>
          </CardHeader>
          <CardContent>
            {loading ? (
              <p>Loading users...</p>
            ) : (
              <div className="rounded-md border border-border">
                <table className="w-full text-sm text-left">
                  <thead className="bg-muted text-muted-foreground">
                    <tr>
                      <th className="px-4 py-3 font-medium">Name</th>
                      <th className="px-4 py-3 font-medium">Email</th>
                      <th className="px-4 py-3 font-medium">Role</th>
                      <th className="px-4 py-3 font-medium">Verified</th>
                      <th className="px-4 py-3 font-medium">Vendor Status</th>
                      <th className="px-4 py-3 font-medium text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((u) => (
                      <tr key={u._id} className="border-b border-border hover:bg-muted/50 transition-colors">
                        <td className="px-4 py-3 font-medium">{u.firstName} {u.lastName}</td>
                        <td className="px-4 py-3 text-muted-foreground">{u.email}</td>
                        <td className="px-4 py-3">
                          <span className={`px-2 py-1 rounded-full text-xs font-semibold ${u.role === 'SUPER_ADMIN' ? 'bg-primary/10 text-primary' : u.role === 'VENDOR' ? 'bg-secondary/10 text-secondary' : 'bg-accent/10 text-accent'}`}>
                            {u.role}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          {u.isVerified ? (
                            <span className="px-2 py-1 bg-green-500/10 text-green-600 rounded-full text-xs font-semibold">Yes</span>
                          ) : (
                            <span className="px-2 py-1 bg-red-500/10 text-red-600 rounded-full text-xs font-semibold">No</span>
                          )}
                        </td>
                        <td className="px-4 py-3">
                          {u.role === 'VENDOR' ? (
                            <span className={`px-2 py-1 rounded-full text-xs font-semibold ${u.vendorStatus === 'APPROVED' ? 'bg-green-500/10 text-green-600' : u.vendorStatus === 'REJECTED' ? 'bg-red-500/10 text-red-600' : 'bg-yellow-500/10 text-yellow-600'}`}>
                              {u.vendorStatus || 'PENDING'}
                            </span>
                          ) : (
                            <span className="text-muted-foreground">-</span>
                          )}
                        </td>
                        <td className="px-4 py-3 text-right">
                          {u.role === 'VENDOR' && (!u.vendorStatus || u.vendorStatus === 'PENDING') && (
                            <>
                              <button onClick={() => handleUpdateVendorStatus(u._id, 'APPROVED')} className="text-accent hover:underline text-xs font-medium mr-2">Approve</button>
                              <button onClick={() => handleUpdateVendorStatus(u._id, 'REJECTED')} className="text-destructive hover:underline text-xs font-medium">Reject</button>
                            </>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}

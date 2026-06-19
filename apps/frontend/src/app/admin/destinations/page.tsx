'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuthStore } from '@/store/authStore';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Plus, X, Upload, MapPin } from 'lucide-react';

export default function AdminDestinationsPage() {
  const { token } = useAuthStore();
  const [destinations, setDestinations] = useState<any[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // Form State
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    district: '',
    bestTimeToVisit: '',
    timings: '',
    entryFee: '',
    activitiesStr: '',
  });
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchDestinations = async () => {
    try {
      const res = await fetch('http://localhost:3001/api/destinations');
      const data = await res.json();
      setDestinations(data);
    } catch (err) {
      console.error('Failed to fetch destinations', err);
    }
  };

  useEffect(() => {
    fetchDestinations();
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      let imageUrl = '';

      // 1. Upload Image if exists
      if (selectedFile) {
        const fileData = new FormData();
        fileData.append('file', selectedFile);

        const uploadRes = await fetch('http://localhost:3001/api/uploads', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${token}`
          },
          body: fileData
        });

        if (!uploadRes.ok) throw new Error('Image upload failed');
        const uploadData = await uploadRes.json();
        imageUrl = uploadData.url;
      }

      // 2. Prepare payload
      const activities = formData.activitiesStr.split(',').map(a => a.trim()).filter(a => a);
      const payload = {
        name: formData.name,
        description: formData.description,
        district: formData.district,
        bestTimeToVisit: formData.bestTimeToVisit,
        timings: formData.timings,
        entryFee: formData.entryFee,
        activities: activities,
        images: imageUrl ? [imageUrl] : []
      };

      // 3. Create Destination
      const res = await fetch('http://localhost:3001/api/destinations', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(payload)
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.message || 'Failed to create destination');
      }

      // Success
      setIsModalOpen(false);
      setFormData({
        name: '', description: '', district: '', bestTimeToVisit: '', timings: '', entryFee: '', activitiesStr: ''
      });
      setSelectedFile(null);
      fetchDestinations();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 relative">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Destinations Management</h1>
          <p className="text-muted-foreground mt-1">Add, edit, and manage tourist spots across Andhra Pradesh.</p>
        </div>
        <Button onClick={() => setIsModalOpen(true)} className="gap-2 bg-primary hover:bg-primary/90 text-white shadow-lg">
          <Plus className="w-4 h-4" /> Add Destination
        </Button>
      </div>

      {/* Destinations Table/Grid */}
      <Card className="glass-panel border-border shadow-xl">
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-muted/50 text-muted-foreground text-sm uppercase tracking-wider border-b border-border">
                  <th className="p-4 font-semibold">Location</th>
                  <th className="p-4 font-semibold">District</th>
                  <th className="p-4 font-semibold">Highlights</th>
                  <th className="p-4 font-semibold">Entry Fee</th>
                  <th className="p-4 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {destinations.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="p-8 text-center text-muted-foreground">
                      No destinations found. Create one to get started!
                    </td>
                  </tr>
                ) : (
                  destinations.map((dest) => (
                    <tr key={dest._id} className="hover:bg-muted/20 transition-colors">
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 rounded-lg bg-muted overflow-hidden flex-shrink-0">
                            {dest.images && dest.images[0] ? (
                              <img src={dest.images[0].startsWith('http') ? dest.images[0] : `http://localhost:3001${dest.images[0]}`} alt={dest.name} className="w-full h-full object-cover" />
                            ) : (
                              <MapPin className="w-6 h-6 m-3 text-muted-foreground" />
                            )}
                          </div>
                          <div>
                            <p className="font-bold text-foreground">{dest.name}</p>
                            <p className="text-xs text-muted-foreground line-clamp-1 w-48">{dest.description}</p>
                          </div>
                        </div>
                      </td>
                      <td className="p-4 font-medium">{dest.district}</td>
                      <td className="p-4">
                        <div className="flex flex-wrap gap-1">
                          {dest.activities?.slice(0, 2).map((act: string, i: number) => (
                            <span key={i} className="bg-secondary/20 text-secondary-foreground text-[10px] px-2 py-1 rounded-full font-semibold">
                              {act}
                            </span>
                          ))}
                          {dest.activities?.length > 2 && <span className="text-xs text-muted-foreground">+{dest.activities.length - 2} more</span>}
                        </div>
                      </td>
                      <td className="p-4 text-sm">{dest.entryFee || 'Free'}</td>
                      <td className="p-4 text-right">
                        <Button variant="ghost" size="sm" className="text-primary hover:text-primary/80">Edit</Button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Custom Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-background w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden border border-border flex flex-col max-h-[90vh]"
            >
              <div className="p-6 border-b border-border flex justify-between items-center bg-muted/20">
                <h2 className="text-2xl font-bold">Add New Location</h2>
                <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-muted rounded-full transition-colors">
                  <X className="w-5 h-5 text-muted-foreground" />
                </button>
              </div>
              
              <div className="p-6 overflow-y-auto">
                <form id="destinationForm" onSubmit={handleSubmit} className="space-y-6">
                  {error && (
                    <div className="bg-destructive/10 text-destructive p-3 rounded-lg border border-destructive/20 text-sm">
                      {error}
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="name">Location Name *</Label>
                      <Input id="name" required value={formData.name} onChange={handleInputChange} placeholder="e.g. Borra Caves" className="bg-muted/50" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="district">District *</Label>
                      <Input id="district" required value={formData.district} onChange={handleInputChange} placeholder="e.g. Alluri Sitharama Raju" className="bg-muted/50" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="description">Description *</Label>
                    <textarea 
                      id="description" 
                      required 
                      value={formData.description} 
                      onChange={handleInputChange} 
                      className="w-full flex min-h-[100px] rounded-md border border-input bg-muted/50 px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                      placeholder="Write a captivating description..."
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="bestTimeToVisit">Best Time to Visit</Label>
                      <Input id="bestTimeToVisit" value={formData.bestTimeToVisit} onChange={handleInputChange} placeholder="e.g. Oct to Mar" className="bg-muted/50" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="timings">Timings</Label>
                      <Input id="timings" value={formData.timings} onChange={handleInputChange} placeholder="e.g. 10 AM - 5 PM" className="bg-muted/50" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="entryFee">Entry Fee</Label>
                      <Input id="entryFee" value={formData.entryFee} onChange={handleInputChange} placeholder="e.g. ₹50 / Free" className="bg-muted/50" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="activitiesStr">Highlights & Activities</Label>
                    <Input 
                      id="activitiesStr" 
                      value={formData.activitiesStr} 
                      onChange={handleInputChange} 
                      placeholder="Comma separated (e.g. Trekking, Photography, Cave Exploration)" 
                      className="bg-muted/50" 
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Cover Image</Label>
                    <div className="border-2 border-dashed border-border rounded-xl p-6 flex flex-col items-center justify-center bg-muted/20 hover:bg-muted/40 transition-colors">
                      <Upload className="w-8 h-8 text-muted-foreground mb-2" />
                      <p className="text-sm font-medium mb-1">Click to upload or drag and drop</p>
                      <p className="text-xs text-muted-foreground mb-4">SVG, PNG, JPG or GIF (max. 5MB)</p>
                      <input 
                        type="file" 
                        accept="image/*" 
                        onChange={handleFileChange}
                        className="text-sm text-muted-foreground file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary/10 file:text-primary hover:file:bg-primary/20 cursor-pointer"
                      />
                    </div>
                  </div>
                </form>
              </div>

              <div className="p-6 border-t border-border bg-muted/10 flex justify-end gap-3">
                <Button variant="outline" onClick={() => setIsModalOpen(false)} className="rounded-xl">Cancel</Button>
                <Button type="submit" form="destinationForm" disabled={loading} className="rounded-xl bg-primary text-white hover:bg-primary/90 min-w-[120px]">
                  {loading ? 'Saving...' : 'Save Location'}
                </Button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { useAuthStore } from '@/store/authStore';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function NewHotelPage() {
  const router = useRouter();
  const { user, token } = useAuthStore();
  
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    address: '',
    city: '',
    starRating: 3,
  });
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setImageFile(e.target.files[0]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      let imageUrls: string[] = [];

      // 1. Upload image if provided
      if (imageFile) {
        const uploadData = new FormData();
        uploadData.append('file', imageFile);

        const uploadRes = await fetch('http://localhost:3001/api/uploads', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${token}`
          },
          body: uploadData,
        });
        
        if (!uploadRes.ok) throw new Error('Image upload failed');
        const uploadResult = await uploadRes.json();
        imageUrls.push(uploadResult.url);
      }

      // 2. Create Hotel
      const hotelRes = await fetch('http://localhost:3001/api/hotels', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({
          vendorId: user?.id,
          ...formData,
          starRating: Number(formData.starRating),
          images: imageUrls,
        }),
      });

      if (!hotelRes.ok) {
        const errData = await hotelRes.json();
        throw new Error(errData.message || 'Failed to create hotel');
      }

      // 3. Success, redirect back
      router.push('/vendor');
      
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <header className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Add New Hotel</h1>
          <p className="text-muted-foreground">List your property on AP Tourism</p>
        </div>
        <Button variant="outline" onClick={() => router.back()}>Cancel</Button>
      </header>

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle>Hotel Details</CardTitle>
            <CardDescription>Provide accurate details for tourists.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Property Name</Label>
                <Input id="name" required value={formData.name} onChange={handleInputChange} placeholder="e.g., Novotel Vizag" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <textarea
                  id="description"
                  required
                  rows={4}
                  className="w-full flex rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                  value={formData.description}
                  onChange={handleInputChange}
                  placeholder="Describe your property..."
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="city">City/District</Label>
                  <Input id="city" required value={formData.city} onChange={handleInputChange} placeholder="Visakhapatnam" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="starRating">Star Rating</Label>
                  <Input id="starRating" type="number" min={1} max={5} required value={formData.starRating} onChange={handleInputChange} />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="address">Full Address</Label>
                <Input id="address" required value={formData.address} onChange={handleInputChange} placeholder="Beach Road..." />
              </div>

              <div className="space-y-2 pt-2">
                <Label htmlFor="image">Main Image</Label>
                <Input id="image" type="file" accept="image/*" onChange={handleFileChange} className="cursor-pointer" />
                <p className="text-xs text-muted-foreground">Upload a high-quality property photo (Max 5MB).</p>
              </div>

              {error && <p className="text-sm text-destructive font-medium mt-2">{error}</p>}

              <Button type="submit" disabled={loading} className="w-full mt-6">
                {loading ? 'Creating...' : 'Create Hotel Listing'}
              </Button>
            </form>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}

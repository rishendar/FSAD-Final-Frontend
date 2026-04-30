import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { mockArtworks, mockSales } from '../data/artworks';
import { Upload, Image, TrendingUp, DollarSign, Plus } from 'lucide-react';

export function ArtistDashboard() {
  const [isUploadOpen, setIsUploadOpen] = useState(false);

  // Filter artworks for current artist (mock - would use actual user ID)
  const artistArtworks = mockArtworks.filter(a => a.artistId === 'artist1');
  const artistSales = mockSales.filter(s => 
    artistArtworks.some(a => a.id === s.artworkId)
  );

  const stats = {
    totalArtworks: artistArtworks.length,
    availableArtworks: artistArtworks.filter(a => a.status === 'available').length,
    totalSales: artistSales.length,
    revenue: artistSales.reduce((sum, sale) => sum + sale.amount, 0)
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl text-gray-900 mb-2">Artist Dashboard</h1>
          <p className="text-gray-600">Manage your artworks and track sales</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500 mb-1">Total Artworks</p>
                  <p className="text-3xl font-semibold text-gray-900">{stats.totalArtworks}</p>
                </div>
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Image className="w-6 h-6 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500 mb-1">Available</p>
                  <p className="text-3xl font-semibold text-gray-900">{stats.availableArtworks}</p>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Upload className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500 mb-1">Total Sales</p>
                  <p className="text-3xl font-semibold text-gray-900">{stats.totalSales}</p>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500 mb-1">Revenue</p>
                  <p className="text-3xl font-semibold text-gray-900">${stats.revenue.toLocaleString()}</p>
                </div>
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                  <DollarSign className="w-6 h-6 text-orange-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="artworks">
          <TabsList className="mb-6">
            <TabsTrigger value="artworks">My Artworks</TabsTrigger>
            <TabsTrigger value="sales">Sales History</TabsTrigger>
            <TabsTrigger value="profile">Profile</TabsTrigger>
          </TabsList>

          {/* My Artworks */}
          <TabsContent value="artworks">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>My Artworks</CardTitle>
                    <CardDescription>Manage your artwork listings</CardDescription>
                  </div>
                  <Dialog open={isUploadOpen} onOpenChange={setIsUploadOpen}>
                    <DialogTrigger asChild>
                      <Button>
                        <Plus className="w-4 h-4 mr-2" />
                        Upload Artwork
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl">
                      <DialogHeader>
                        <DialogTitle>Upload New Artwork</DialogTitle>
                        <DialogDescription>Add a new artwork to your collection</DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <Label htmlFor="title">Title</Label>
                          <Input id="title" placeholder="Artwork title" />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="year">Year</Label>
                            <Input id="year" type="number" placeholder="2024" />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="price">Price ($)</Label>
                            <Input id="price" type="number" placeholder="10000" />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="medium">Medium</Label>
                          <Input id="medium" placeholder="Oil on Canvas" />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="dimensions">Dimensions</Label>
                          <Input id="dimensions" placeholder='48" x 36"' />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="category">Category</Label>
                          <Select>
                            <SelectTrigger id="category">
                              <SelectValue placeholder="Select category" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="abstract">Abstract</SelectItem>
                              <SelectItem value="contemporary">Contemporary</SelectItem>
                              <SelectItem value="landscape">Landscape</SelectItem>
                              <SelectItem value="portrait">Portrait</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="description">Description</Label>
                          <Textarea id="description" placeholder="Describe your artwork..." rows={3} />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="cultural-history">Cultural History</Label>
                          <Textarea id="cultural-history" placeholder="Explain the cultural significance..." rows={3} />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="image">Upload Image</Label>
                          <Input id="image" type="file" accept="image/*" />
                        </div>
                        <div className="flex gap-3 justify-end">
                          <Button variant="outline" onClick={() => setIsUploadOpen(false)}>Cancel</Button>
                          <Button onClick={() => setIsUploadOpen(false)}>Upload Artwork</Button>
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Title</TableHead>
                      <TableHead>Year</TableHead>
                      <TableHead>Price</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {artistArtworks.map(artwork => (
                      <TableRow key={artwork.id}>
                        <TableCell className="font-medium">{artwork.title}</TableCell>
                        <TableCell>{artwork.year}</TableCell>
                        <TableCell>${artwork.price.toLocaleString()}</TableCell>
                        <TableCell>
                          <Badge variant={artwork.status === 'available' ? 'default' : artwork.status === 'sold' ? 'secondary' : 'outline'}>
                            {artwork.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <Button variant="ghost" size="sm">Edit</Button>
                          <Button variant="ghost" size="sm">Delete</Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Sales History */}
          <TabsContent value="sales">
            <Card>
              <CardHeader>
                <CardTitle>Sales History</CardTitle>
                <CardDescription>Track your artwork sales and earnings</CardDescription>
              </CardHeader>
              <CardContent>
                {artistSales.length > 0 ? (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Artwork</TableHead>
                        <TableHead>Buyer</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead>Amount</TableHead>
                        <TableHead>Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {artistSales.map(sale => {
                        const artwork = mockArtworks.find(a => a.id === sale.artworkId);
                        return (
                          <TableRow key={sale.id}>
                            <TableCell className="font-medium">{artwork?.title}</TableCell>
                            <TableCell>{sale.buyerName}</TableCell>
                            <TableCell>{new Date(sale.date).toLocaleDateString()}</TableCell>
                            <TableCell>${sale.amount.toLocaleString()}</TableCell>
                            <TableCell>
                              <Badge variant={sale.status === 'completed' ? 'default' : 'outline'}>
                                {sale.status}
                              </Badge>
                            </TableCell>
                          </TableRow>
                        );
                      })}
                    </TableBody>
                  </Table>
                ) : (
                  <div className="text-center py-12 text-gray-500">
                    <p>No sales yet. Keep creating amazing art!</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Profile */}
          <TabsContent value="profile">
            <Card>
              <CardHeader>
                <CardTitle>Artist Profile</CardTitle>
                <CardDescription>Update your public profile information</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="artist-name">Artist Name</Label>
                  <Input id="artist-name" defaultValue="Elena Rodriguez" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="bio">Biography</Label>
                  <Textarea id="bio" rows={4} placeholder="Tell us about yourself and your artistic journey..." />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="website">Website</Label>
                  <Input id="website" type="url" placeholder="https://" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="instagram">Instagram</Label>
                  <Input id="instagram" placeholder="@username" />
                </div>
                <Button>Save Profile</Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

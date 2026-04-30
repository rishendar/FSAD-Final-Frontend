import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Checkbox } from './ui/checkbox';
import { mockExhibitions, mockArtworks } from '../data/artworks';
import { artworksApi } from '../utils/api';
import { useAuth } from '../context/auth-context';
import { Palette, Calendar, Image, Plus, Lightbulb } from 'lucide-react';

const initialArtists = [
  {
    id: 'artist1',
    name: 'Elena Rodriguez',
    country: 'Spain',
    bio: 'Elena is a contemporary painter working with bold color and fluid forms.',
    imageUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=500',
  },
  {
    id: 'artist2',
    name: 'Marcus Chen',
    country: 'USA',
    bio: 'Marcus explores urban landscapes through mixed media and layered textures.',
    imageUrl: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=500',
  },
  {
    id: 'artist3',
    name: 'Amara Okoye',
    country: 'Nigeria',
    bio: 'Amara combines traditional motifs with contemporary acrylic techniques.',
    imageUrl: 'https://images.unsplash.com/photo-1544723795-3fb6469f5b39?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=500',
  },
];

export function CuratorDashboard() {
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isAddItemOpen, setIsAddItemOpen] = useState(false);
  const [isArtistOpen, setIsArtistOpen] = useState(false);
  const [selectedArtworks, setSelectedArtworks] = useState<string[]>([]);
  const [availableArtworks, setAvailableArtworks] = useState(mockArtworks);
  const [artists, setArtists] = useState(initialArtists);
  const [exhibitions, setExhibitions] = useState(() => mockExhibitions.filter(e => e.curatorId === 'curator1'));
  const [newExhibition, setNewExhibition] = useState({
    title: '',
    description: '',
    startDate: new Date().toISOString().slice(0, 10),
    endDate: new Date(new Date().setFullYear(new Date().getFullYear() + 1)).toISOString().slice(0, 10),
    artworkIds: [] as string[],
  });
  const [newArtist, setNewArtist] = useState({
    name: '',
    country: '',
    bio: '',
    imageUrl: '',
  });
  const [newArtwork, setNewArtwork] = useState({
    title: '',
    artist: '',
    year: '2025',
    medium: '',
    dimensions: '',
    price: '0',
    frameType: 'Classic Oak',
    category: 'Contemporary',
    status: 'available',
    description: '',
  });
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const { token } = useAuth();

  const curatorExhibitions = exhibitions;

  const stats = {
    totalExhibitions: curatorExhibitions.length,
    activeExhibitions: curatorExhibitions.filter(e => new Date(e.endDate) > new Date()).length,
    totalArtworks: curatorExhibitions.reduce((sum, ex) => sum + ex.artworkIds.length, 0),
    availableArtworks: availableArtworks.filter(a => a.status === 'available').length
  };

  const toggleArtwork = (id: string) => {
    setSelectedArtworks(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  const handleCreateExhibition = () => {
    if (!newExhibition.title) {
      return;
    }

    const exhibitionToAdd = {
      id: String(Date.now()),
      title: newExhibition.title,
      description: newExhibition.description,
      startDate: newExhibition.startDate,
      endDate: newExhibition.endDate,
      artworkIds: selectedArtworks,
      curatorId: 'curator1',
      curatorName: 'Dr. Catherine Williams',
    };

    setExhibitions(prev => [exhibitionToAdd, ...prev]);
    setSelectedArtworks([]);
    setNewExhibition({
      title: '',
      description: '',
      startDate: new Date().toISOString().slice(0, 10),
      endDate: new Date(new Date().setFullYear(new Date().getFullYear() + 1)).toISOString().slice(0, 10),
      artworkIds: [] as string[],
    });
    setIsCreateOpen(false);
  };

  const handleAddArtist = () => {
    if (!newArtist.name) {
      return;
    }

    const artistToAdd = {
      id: String(Date.now()),
      name: newArtist.name,
      country: newArtist.country || 'Unknown',
      bio: newArtist.bio || 'Artist profile added by curator.',
      imageUrl: newArtist.imageUrl || 'https://images.unsplash.com/photo-1502685104226-ee32379fefbe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=500',
    };

    setArtists(prev => [artistToAdd, ...prev]);
    setNewArtist({ name: '', country: '', bio: '', imageUrl: '' });
    setIsArtistOpen(false);
  };

  const handleAddArtwork = async () => {
    if (!newArtwork.title || !newArtwork.artist) {
      return;
    }

    let artistId = 'artist-' + Date.now();
    let artistExists = artists.find(a => a.name.toLowerCase() === newArtwork.artist.trim().toLowerCase());
    if (artistExists) {
      artistId = artistExists.id;
    } else {
      const createdArtist = {
        id: artistId,
        name: newArtwork.artist.trim(),
        country: 'Unknown',
        bio: 'Added by curator through artwork creation.',
        imageUrl: imagePreview || 'https://images.unsplash.com/photo-1502685104226-ee32379fefbe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=500',
      };
      setArtists(prev => [createdArtist, ...prev]);
    }

    const artworkToAdd = {
      id: String(Date.now()),
      title: newArtwork.title,
      artist: newArtwork.artist,
      year: Number(newArtwork.year),
      medium: newArtwork.medium || 'Mixed Media',
      dimensions: newArtwork.dimensions || '30" x 40"',
      price: Number(newArtwork.price),
      imageUrl: imagePreview || 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      culturalHistory: 'Newly added artwork item by the curator.',
      description: newArtwork.description || 'Curator-added artwork item for exhibitions.',
      category: newArtwork.category,
      frameType: newArtwork.frameType,
      status: newArtwork.status as 'available' | 'sold' | 'reserved',
      artistId,
    };

    if (token && imageFile) {
      try {
        await artworksApi.create({
          title: newArtwork.title,
          description: newArtwork.description || artworkToAdd.description,
          price: Number(newArtwork.price),
          category: newArtwork.category,
          frameType: newArtwork.frameType,
          medium: newArtwork.medium,
          dimensions: newArtwork.dimensions,
          image: imageFile,
        }, token);
      } catch (error) {
        console.error('Failed to upload artwork:', error);
      }
    }

    setAvailableArtworks(prev => [artworkToAdd, ...prev]);
    setNewArtwork({
      title: '',
      artist: '',
      year: '2025',
      medium: '',
      dimensions: '',
      price: '0',
      frameType: 'Classic Oak',
      category: 'Contemporary',
      status: 'available',
      description: '',
    });
    setImageFile(null);
    setImagePreview(null);
    setIsAddItemOpen(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl text-gray-900 mb-2">Curator Dashboard</h1>
          <p className="text-gray-600">Organize exhibitions and provide insights on artworks</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500 mb-1">Total Exhibitions</p>
                  <p className="text-3xl font-semibold text-gray-900">{stats.totalExhibitions}</p>
                </div>
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Palette className="w-6 h-6 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500 mb-1">Active Exhibitions</p>
                  <p className="text-3xl font-semibold text-gray-900">{stats.activeExhibitions}</p>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500 mb-1">Curated Artworks</p>
                  <p className="text-3xl font-semibold text-gray-900">{stats.totalArtworks}</p>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <Image className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500 mb-1">Available Artworks</p>
                  <p className="text-3xl font-semibold text-gray-900">{stats.availableArtworks}</p>
                </div>
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                  <Lightbulb className="w-6 h-6 text-orange-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="exhibitions">
          <TabsList className="mb-6">
              <TabsTrigger value="exhibitions">My Exhibitions</TabsTrigger>
            <TabsTrigger value="artworks">Available Artworks</TabsTrigger>
            <TabsTrigger value="artists">Artist Directory</TabsTrigger>
            <TabsTrigger value="insights">Curator Insights</TabsTrigger>
          </TabsList>

          {/* My Exhibitions */}
          <TabsContent value="exhibitions">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>My Exhibitions</CardTitle>
                    <CardDescription>Manage your curated exhibitions</CardDescription>
                  </div>
                  <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
                    <DialogTrigger asChild>
                      <Button>
                        <Plus className="w-4 h-4 mr-2" />
                        Create Exhibition
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
                      <DialogHeader>
                        <DialogTitle>Create New Exhibition</DialogTitle>
                        <DialogDescription>Curate a new exhibition from available artworks</DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <Label htmlFor="ex-title">Exhibition Title</Label>
                          <Input id="ex-title" placeholder="Enter exhibition title" />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="ex-description">Description</Label>
                          <Textarea id="ex-description" rows={3} placeholder="Describe the exhibition theme and concept..." />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="start-date">Start Date</Label>
                            <Input id="start-date" type="date" />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="end-date">End Date</Label>
                            <Input id="end-date" type="date" />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <Label>Select Artworks ({selectedArtworks.length} selected)</Label>
                          <div className="border rounded-lg max-h-64 overflow-y-auto">
                            {availableArtworks.filter(a => a.status === 'available').map(artwork => (
                              <div key={artwork.id} className="flex items-center gap-3 p-3 hover:bg-gray-50 border-b last:border-b-0">
                                <Checkbox
                                  checked={selectedArtworks.includes(artwork.id)}
                                  onCheckedChange={() => toggleArtwork(artwork.id)}
                                />
                                <div className="flex-1">
                                  <p className="font-medium text-sm text-gray-900">{artwork.title}</p>
                                  <p className="text-xs text-gray-600">{artwork.artist} • {artwork.year}</p>
                                </div>
                                <Badge variant="outline">{artwork.category}</Badge>
                              </div>
                            ))}
                          </div>
                        </div>
                        <div className="flex gap-3 justify-end">
                          <Button variant="outline" onClick={() => setIsCreateOpen(false)}>Cancel</Button>
                          <Button onClick={handleCreateExhibition}>Create Exhibition</Button>
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {curatorExhibitions.map(exhibition => (
                    <Card key={exhibition.id}>
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <h3 className="font-semibold text-gray-900 mb-1">{exhibition.title}</h3>
                            <p className="text-sm text-gray-600">{exhibition.description}</p>
                          </div>
                          <Badge variant={new Date(exhibition.endDate) > new Date() ? 'default' : 'secondary'}>
                            {new Date(exhibition.endDate) > new Date() ? 'Active' : 'Ended'}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-6 text-sm text-gray-600">
                          <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4" />
                            <span>{new Date(exhibition.startDate).toLocaleDateString()} - {new Date(exhibition.endDate).toLocaleDateString()}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Image className="w-4 h-4" />
                            <span>{exhibition.artworkIds.length} artworks</span>
                          </div>
                        </div>
                        <div className="flex gap-2 mt-4">
                          <Button variant="outline" size="sm">Edit</Button>
                          <Button variant="outline" size="sm">View Details</Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Available Artworks */}
          <TabsContent value="artworks">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between w-full gap-4">
                  <div>
                    <CardTitle>Available Artworks</CardTitle>
                    <CardDescription>Browse artworks available for curation</CardDescription>
                  </div>
                  <Dialog open={isAddItemOpen} onOpenChange={setIsAddItemOpen}>
                    <DialogTrigger asChild>
                      <Button>
                        <Plus className="w-4 h-4 mr-2" />
                        Add New Item
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
                      <DialogHeader>
                        <DialogTitle>Add New Artwork Item</DialogTitle>
                        <DialogDescription>Provide details for a new artwork item with cost and frame info.</DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="new-title">Title</Label>
                            <Input
                              id="new-title"
                              value={newArtwork.title}
                              onChange={(e) => setNewArtwork(prev => ({ ...prev, title: e.target.value }))}
                              placeholder="Artwork title"
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="new-artist">Artist</Label>
                            <Input
                              id="new-artist"
                              value={newArtwork.artist}
                              onChange={(e) => setNewArtwork(prev => ({ ...prev, artist: e.target.value }))}
                              placeholder="Artist name"
                            />
                          </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="new-category">Category</Label>
                            <Input
                              id="new-category"
                              value={newArtwork.category}
                              onChange={(e) => setNewArtwork(prev => ({ ...prev, category: e.target.value }))}
                              placeholder="Contemporary, Abstract, Sculpture..."
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="new-price">Cost</Label>
                            <Input
                              id="new-price"
                              type="number"
                              value={newArtwork.price}
                              onChange={(e) => setNewArtwork(prev => ({ ...prev, price: e.target.value }))}
                              placeholder="Enter cost"
                            />
                          </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="new-frame">Frame Type</Label>
                            <Input
                              id="new-frame"
                              value={newArtwork.frameType}
                              onChange={(e) => setNewArtwork(prev => ({ ...prev, frameType: e.target.value }))}
                              placeholder="Classic Oak, Modern Black..."
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="new-year">Year</Label>
                            <Input
                              id="new-year"
                              type="number"
                              value={newArtwork.year}
                              onChange={(e) => setNewArtwork(prev => ({ ...prev, year: e.target.value }))}
                              placeholder="2025"
                            />
                          </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="new-medium">Medium</Label>
                            <Input
                              id="new-medium"
                              value={newArtwork.medium}
                              onChange={(e) => setNewArtwork(prev => ({ ...prev, medium: e.target.value }))}
                              placeholder="Oil, Acrylic, Mixed Media..."
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="new-dimensions">Dimensions</Label>
                            <Input
                              id="new-dimensions"
                              value={newArtwork.dimensions}
                              onChange={(e) => setNewArtwork(prev => ({ ...prev, dimensions: e.target.value }))}
                              placeholder='30" x 40"'
                            />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="new-description">Description</Label>
                          <Textarea
                            id="new-description"
                            rows={4}
                            value={newArtwork.description}
                            onChange={(e) => setNewArtwork(prev => ({ ...prev, description: e.target.value }))}
                            placeholder="Add optional details about the artwork..."
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="new-image">Artwork Image</Label>
                          <Input
                            id="new-image"
                            type="file"
                            accept="image/*"
                            onChange={(e) => {
                              const file = e.target.files?.[0] ?? null;
                              setImageFile(file);
                              if (file) {
                                const previewUrl = URL.createObjectURL(file);
                                setImagePreview(previewUrl);
                              } else {
                                setImagePreview(null);
                              }
                            }}
                          />
                          {imagePreview ? (
                            <img src={imagePreview} alt="Artwork preview" className="mt-3 max-h-48 rounded-md border" />
                          ) : null}
                        </div>
                        <div className="flex gap-3 justify-end">
                          <Button variant="outline" onClick={() => setIsAddItemOpen(false)}>Cancel</Button>
                          <Button onClick={handleAddArtwork}>Add Item</Button>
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
                      <TableHead>Artist</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead>Price</TableHead>
                      <TableHead>Frame</TableHead>
                      <TableHead>Year</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {availableArtworks.filter(a => a.status === 'available').map(artwork => (
                      <TableRow key={artwork.id}>
                        <TableCell className="font-medium">{artwork.title}</TableCell>
                        <TableCell>{artwork.artist}</TableCell>
                        <TableCell><Badge variant="outline">{artwork.category}</Badge></TableCell>
                        <TableCell>${artwork.price.toLocaleString()}</TableCell>
                        <TableCell>{artwork.frameType || 'N/A'}</TableCell>
                        <TableCell>{artwork.year}</TableCell>
                        <TableCell className="text-right">
                          <Button variant="ghost" size="sm" onClick={() => toggleArtwork(artwork.id)}>
                            {selectedArtworks.includes(artwork.id) ? 'Remove' : 'Add to Exhibition'}
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Artist Directory */}
          <TabsContent value="artists">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Artist Directory</CardTitle>
                    <CardDescription>Manage artist profiles and details.</CardDescription>
                  </div>
                  <Dialog open={isArtistOpen} onOpenChange={setIsArtistOpen}>
                    <DialogTrigger asChild>
                      <Button>
                        <Plus className="w-4 h-4 mr-2" />
                        Add Artist
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
                      <DialogHeader>
                        <DialogTitle>Add New Artist</DialogTitle>
                        <DialogDescription>Add artist details for your gallery collection.</DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <Label htmlFor="artist-name">Name</Label>
                          <Input
                            id="artist-name"
                            value={newArtist.name}
                            onChange={(e) => setNewArtist(prev => ({ ...prev, name: e.target.value }))}
                            placeholder="Artist name"
                          />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="artist-country">Country</Label>
                            <Input
                              id="artist-country"
                              value={newArtist.country}
                              onChange={(e) => setNewArtist(prev => ({ ...prev, country: e.target.value }))}
                              placeholder="Country"
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="artist-image">Profile Image URL</Label>
                            <Input
                              id="artist-image"
                              value={newArtist.imageUrl}
                              onChange={(e) => setNewArtist(prev => ({ ...prev, imageUrl: e.target.value }))}
                              placeholder="https://..."
                            />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="artist-bio">Biography</Label>
                          <Textarea
                            id="artist-bio"
                            rows={4}
                            value={newArtist.bio}
                            onChange={(e) => setNewArtist(prev => ({ ...prev, bio: e.target.value }))}
                            placeholder="Short biography for the artist"
                          />
                        </div>
                        <div className="flex gap-3 justify-end">
                          <Button variant="outline" onClick={() => setIsArtistOpen(false)}>Cancel</Button>
                          <Button onClick={handleAddArtist}>Save Artist</Button>
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {artists.map(artist => (
                    <Card key={artist.id} className="overflow-hidden">
                      <div className="flex flex-col sm:flex-row gap-4 p-4">
                        <img
                          src={artist.imageUrl}
                          alt={artist.name}
                          className="w-full sm:w-28 h-28 object-cover rounded-lg"
                        />
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold text-gray-900">{artist.name}</h3>
                          <p className="text-sm text-gray-500 mb-2">{artist.country}</p>
                          <p className="text-sm text-gray-700">{artist.bio}</p>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Curator Insights */}
          <TabsContent value="insights">
            <Card>
              <CardHeader>
                <CardTitle>Curator Insights</CardTitle>
                <CardDescription>Add educational content and context to artworks</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="artwork-select">Select Artwork</Label>
                  <Input id="artwork-select" placeholder="Search artworks..." />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="insight-title">Insight Title</Label>
                  <Input id="insight-title" placeholder="E.g., Historical Context" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="insight-content">Insight Content</Label>
                  <Textarea 
                    id="insight-content" 
                    rows={6} 
                    placeholder="Provide educational context, historical background, or artistic analysis..."
                  />
                </div>
                <Button>
                  <Lightbulb className="w-4 h-4 mr-2" />
                  Publish Insight
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

import { useState, useEffect } from 'react';
import { Link } from 'react-router';
import { mockArtworks } from '../data/artworks';
import { artworksApi } from '../utils/api';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Search, SlidersHorizontal } from 'lucide-react';
import { motion } from 'motion/react';

export function GalleryPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [sortBy, setSortBy] = useState('title');
  const [artworks, setArtworks] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchArtworks = async () => {
      try {
        const backendArtworks = await artworksApi.getAll();
        // Map backend artworks to frontend format
        const mappedArtworks = backendArtworks.map((artwork: any) => ({
          id: artwork.id.toString(),
          title: artwork.title,
          artist: artwork.artist?.name || 'Unknown Artist',
          year: 2025, // Default year since backend doesn't have it
          medium: artwork.medium || 'Mixed Media',
          dimensions: artwork.dimensions || '30" x 40"',
          price: parseFloat(artwork.price) || 0,
          imageUrl: artwork.image ? `http://localhost:1234/artworks/${artwork.id}/image` : 'https://images.unsplash.com/photo-1700405084579-d093cb3adb80?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGxhbmRzY2FwZSUyMHBhaW50aW5nfGVufDF8fHx8MTc3MTk0MTkwMnww&ixlib=rb-4.1.0&q=80&w=1080',
          culturalHistory: 'Artwork from our collection',
          description: artwork.description || 'Beautiful artwork',
          category: artwork.category || 'Contemporary',
          frameType: artwork.frameType || 'Classic',
          status: artwork.status || 'available',
          artistId: artwork.artist?.id?.toString() || '1'
        }));
        setArtworks(mappedArtworks);
      } catch (error) {
        console.error('Failed to fetch artworks:', error);
        // Fallback to mock data if backend fails
        setArtworks(mockArtworks);
      } finally {
        setLoading(false);
      }
    };

    fetchArtworks();
  }, []);

  const categories = ['all', ...new Set(artworks.map(a => a.category))];

  const fallbackArtworkImages: Record<string, string> = {
    'abstract-landscape-painting': 'https://images.unsplash.com/photo-1700405084579-d093cb3adb80?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    'urban-cityscape-art': 'https://images.unsplash.com/photo-1693068111691-9386bbd397f7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    'african-cultural-art': 'https://images.unsplash.com/photo-1631607608345-598c70e0410b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    'abstract-geometric-art': 'https://images.unsplash.com/photo-1688241319063-f4d2632b707f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    'mediterranean-coastal-scene': 'https://images.unsplash.com/photo-1766802981859-2d21c8c83a40?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    'minimalist-zen-art': 'https://images.unsplash.com/photo-1761328762319-e6da55cb18a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    'industrial-metal-sculpture': 'https://images.unsplash.com/photo-1743965127369-6e28d86e2460?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    'botanical-floral-painting': 'https://images.unsplash.com/photo-1579783901837-c78c2310be05?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
  };

  const resolveArtworkImageUrl = (artwork: any) => {
    const url = artwork.imageUrl;
    if (!url) {
      return 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080';
    }
    if (typeof url === 'string' && (url.startsWith('http://') || url.startsWith('https://') || url.startsWith('data:'))) {
      return url;
    }
    return fallbackArtworkImages[url] ?? 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080';
  };

  const filteredArtworks = artworks
    .filter(artwork => {
      const matchesSearch = artwork.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          artwork.artist.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = categoryFilter === 'all' || artwork.category === categoryFilter;
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      if (sortBy === 'title') return a.title.localeCompare(b.title);
      if (sortBy === 'artist') return a.artist.localeCompare(b.artist);
      if (sortBy === 'year') return b.year - a.year;
      if (sortBy === 'price') return a.price - b.price;
      return 0;
    });

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-8 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <p className="text-gray-600">Loading artworks...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl text-gray-900 mb-2">Art Gallery</h1>
          <p className="text-gray-600">Explore our curated collection of artworks from around the world</p>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow-sm p-4 mb-8">
          <div className="flex items-center gap-2 mb-4">
            <SlidersHorizontal className="w-5 h-5 text-gray-500" />
            <span className="font-medium text-gray-900">Filters</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Search artworks or artists..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map(cat => (
                  <SelectItem key={cat} value={cat}>
                    {cat === 'all' ? 'All Categories' : cat}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger>
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="title">Title</SelectItem>
                <SelectItem value="artist">Artist</SelectItem>
                <SelectItem value="year">Year (Newest)</SelectItem>
                <SelectItem value="price">Price (Low to High)</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-sm text-gray-600">
            Showing {filteredArtworks.length} {filteredArtworks.length === 1 ? 'artwork' : 'artworks'}
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredArtworks.map((artwork, index) => (
            <motion.div
              key={artwork.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
            >
              <Link to={`/artwork/${artwork.id}`}>
                <Card className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer h-full">
                  <div className="aspect-[4/3] overflow-hidden bg-gray-100">
                    <ImageWithFallback
                      src={resolveArtworkImageUrl(artwork)}
                      alt={artwork.title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 mb-1">{artwork.title}</h3>
                        <p className="text-sm text-gray-600">{artwork.artist}</p>
                      </div>
                      <Badge variant={artwork.status === 'available' ? 'default' : artwork.status === 'sold' ? 'secondary' : 'outline'}>
                        {artwork.status}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between text-sm text-gray-500 mb-3">
                      <span>{artwork.year}</span>
                      <span>{artwork.medium}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <Badge variant="outline">{artwork.category}</Badge>
                      <span className="font-semibold text-gray-900">
                        ${artwork.price.toLocaleString()}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>

        {filteredArtworks.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">No artworks found matching your criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
}

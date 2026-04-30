import { useState } from 'react';
import { mockExhibitions, mockArtworks } from '../data/artworks';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Play, Calendar, User, Image as ImageIcon, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router';

export function VirtualTourPage() {
  const [activeExhibition, setActiveExhibition] = useState(mockExhibitions[0].id);

  const currentExhibition = mockExhibitions.find(ex => ex.id === activeExhibition);
  const exhibitionArtworks = currentExhibition 
    ? mockArtworks.filter(art => currentExhibition.artworkIds.includes(art.id))
    : [];

  const imageUrls = [
    'https://images.unsplash.com/photo-1700405084579-d093cb3adb80?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGxhbmRzY2FwZSUyMHBhaW50aW5nfGVufDF8fHx8MTc3MTk0MTkwMnww&ixlib=rb-4.1.0&q=80&w=1080',
    'https://images.unsplash.com/photo-1693068111691-9386bbd397f7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1cmJhbiUyMGNpdHlzY2FwZSUyMGFydHxlbnwxfHx8fDE3NzE5NDE5MDN8MA&ixlib=rb-4.1.0&q=80&w=1080',
    'https://images.unsplash.com/photo-1688241319063-f4d2632b707f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwY3VsdHVyYWwlMjBhcnR8ZW58MXx8fHwxNzcxOTQxOTAzfDA&ixlib=rb-4.1.0&q=80&w=1080',
    'https://images.unsplash.com/photo-1743965127369-6e28d86e2460?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGdlb21ldHJpYyUyMGFydHxlbnwxfHx8fDE3NzE5MTAzMjl8MA&ixlib=rb-4.1.0&q=80&w=1080',
    'https://images.unsplash.com/photo-1766802981859-2d21c8c83a40?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwemVuJTIwYXJ0fGVufDF8fHx8MTc3MTk0MTkwNHww&ixlib=rb-4.1.0&q=80&w=1080',
    'https://images.unsplash.com/photo-1761328762319-e6da55cb18a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmR1c3RyaWFsJTIwbWV0YWwlMjBzY3VscHR1cmV8ZW58MXx8fHwxNzcxOTQxOTA1fDA&ixlib=rb-4.1.0&q=80&w=1080'
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl text-gray-900 mb-2">Virtual Tours</h1>
          <p className="text-gray-600">Experience curated exhibitions from anywhere in the world</p>
        </div>

        <Tabs value={activeExhibition} onValueChange={setActiveExhibition}>
          <TabsList className="mb-6">
            {mockExhibitions.map(ex => (
              <TabsTrigger key={ex.id} value={ex.id}>
                {ex.title}
              </TabsTrigger>
            ))}
          </TabsList>

          {mockExhibitions.map(exhibition => (
            <TabsContent key={exhibition.id} value={exhibition.id}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                {/* Exhibition Header */}
                <Card className="mb-8">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-2xl mb-2">{exhibition.title}</CardTitle>
                        <CardDescription className="text-base">{exhibition.description}</CardDescription>
                      </div>
                      <Button>
                        <Play className="w-4 h-4 mr-2" />
                        Start Tour
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                          <User className="w-5 h-5 text-purple-600" />
                        </div>
                        <div>
                          <p className="text-xs text-gray-500">Curator</p>
                          <p className="font-medium text-gray-900">{exhibition.curatorName}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                          <Calendar className="w-5 h-5 text-blue-600" />
                        </div>
                        <div>
                          <p className="text-xs text-gray-500">Duration</p>
                          <p className="font-medium text-gray-900">
                            {new Date(exhibition.startDate).toLocaleDateString()} - {new Date(exhibition.endDate).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                          <ImageIcon className="w-5 h-5 text-green-600" />
                        </div>
                        <div>
                          <p className="text-xs text-gray-500">Artworks</p>
                          <p className="font-medium text-gray-900">{exhibition.artworkIds.length} pieces</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* 360 Tour Viewer (Mock) */}
                <Card className="mb-8">
                  <div className="aspect-video bg-gradient-to-br from-gray-900 to-gray-700 relative overflow-hidden">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center text-white">
                        <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                          <Play className="w-10 h-10" />
                        </div>
                        <h3 className="text-xl mb-2">360° Virtual Tour</h3>
                        <p className="text-sm text-gray-300">Click to start your immersive gallery experience</p>
                      </div>
                    </div>
                    <div className="absolute top-4 left-4">
                      <Badge className="bg-white/20 text-white border-white/30">
                        Interactive Tour
                      </Badge>
                    </div>
                    <div className="absolute bottom-4 right-4 flex gap-2">
                      <Button size="sm" variant="secondary">Fullscreen</Button>
                      <Button size="sm" variant="secondary">VR Mode</Button>
                    </div>
                  </div>
                </Card>

                {/* Featured Artworks */}
                <div className="mb-6">
                  <h2 className="text-2xl text-gray-900 mb-4">Featured Artworks</h2>
                  <p className="text-gray-600 mb-6">
                    Explore the {exhibitionArtworks.length} artworks featured in this exhibition
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {exhibitionArtworks.map((artwork, index) => {
                    const artworkIndex = mockArtworks.findIndex(a => a.id === artwork.id);
                    const imageUrl = imageUrls[artworkIndex] || imageUrls[0];

                    return (
                      <motion.div
                        key={artwork.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1, duration: 0.4 }}
                      >
                        <Card className="overflow-hidden hover:shadow-lg transition-shadow">
                          <div className="grid grid-cols-2 gap-4">
                            <div className="aspect-square bg-gray-100">
                              <ImageWithFallback
                                src={imageUrl}
                                alt={artwork.title}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <CardContent className="p-4 flex flex-col justify-between">
                              <div>
                                <h3 className="font-semibold text-gray-900 mb-1">{artwork.title}</h3>
                                <p className="text-sm text-gray-600 mb-2">{artwork.artist}</p>
                                <p className="text-xs text-gray-500 line-clamp-3">{artwork.description}</p>
                              </div>
                              <Link to={`/artwork/${artwork.id}`}>
                                <Button variant="ghost" size="sm" className="w-full mt-3">
                                  View Details
                                  <ChevronRight className="w-4 h-4 ml-2" />
                                </Button>
                              </Link>
                            </CardContent>
                          </div>
                        </Card>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </div>
  );
}

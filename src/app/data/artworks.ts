export interface Artwork {
  id: string;
  title: string;
  artist: string;
  year: number;
  medium: string;
  dimensions: string;
  price: number;
  imageUrl: string;
  culturalHistory: string;
  description: string;
  category: string;
  frameType?: string;
  exhibitionId?: string;
  status: 'available' | 'sold' | 'reserved';
  artistId: string;
}

export interface Exhibition {
  id: string;
  title: string;
  description: string;
  curatorId: string;
  curatorName: string;
  startDate: string;
  endDate: string;
  artworkIds: string[];
}

export interface Sale {
  id: string;
  artworkId: string;
  buyerName: string;
  amount: number;
  date: string;
  status: 'pending' | 'completed' | 'cancelled';
}

export const mockArtworks: Artwork[] = [
  {
    id: '1',
    title: 'Serene Horizons',
    artist: 'Elena Rodriguez',
    year: 2023,
    medium: 'Oil on Canvas',
    dimensions: '48" x 36"',
    price: 12500,
    imageUrl: 'https://images.unsplash.com/photo-1700405084579-d093cb3adb80?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    culturalHistory: 'This piece represents the contemporary movement of abstract expressionism, drawing inspiration from the post-war American art scene. The artist combines traditional oil painting techniques with modern color theory to create a bridge between classical and contemporary art forms.',
    description: 'A vibrant abstract landscape that captures the essence of natural beauty through bold brushstrokes and dynamic color transitions.',
    category: 'Abstract',
    status: 'available',
    artistId: 'artist1',
    exhibitionId: 'ex1'
  },
  {
    id: '2',
    title: 'Urban Symphony',
    artist: 'Marcus Chen',
    year: 2024,
    medium: 'Mixed Media',
    dimensions: '60" x 40"',
    price: 18000,
    imageUrl: 'https://images.unsplash.com/photo-1693068111691-9386bbd397f7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    culturalHistory: 'Inspired by the Bauhaus movement and contemporary street art, this work reflects the intersection of industrial design and human experience in modern cities. The piece pays homage to the urban art revolution of the 1980s while incorporating digital-age aesthetics.',
    description: 'A powerful composition that explores the rhythm and energy of city life through layered textures and architectural elements.',
    category: 'Contemporary',
    frameType: 'Minimal Black',
    status: 'available',
    artistId: 'artist2',
    exhibitionId: 'ex1'
  },
  {
    id: '3',
    title: 'Ancestral Echoes',
    artist: 'Amara Okoye',
    year: 2023,
    medium: 'Acrylic and Gold Leaf',
    dimensions: '42" x 42"',
    price: 15000,
    imageUrl: 'https://images.unsplash.com/photo-1631607608345-598c70e0410b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    culturalHistory: 'This artwork is deeply rooted in West African artistic traditions, specifically drawing from Yoruba and Igbo cultural symbols. The use of gold leaf connects to ancient practices of royal portraiture and sacred art, while the contemporary acrylic techniques bridge traditional and modern artistic expressions.',
    description: 'A stunning piece that celebrates African heritage through symbolic patterns and luxurious materials.',
    category: 'Cultural',
    frameType: 'Antique Wood',
    status: 'available',
    artistId: 'artist3',
    exhibitionId: 'ex2'
  },
  {
    id: '4',
    title: 'Quantum Dreams',
    artist: 'Dr. Sarah Mitchell',
    year: 2024,
    medium: 'Digital Art Print',
    dimensions: '30" x 45"',
    price: 8500,
    imageUrl: 'https://images.unsplash.com/photo-1688241319063-f4d2632b707f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    culturalHistory: 'Part of the emerging digital art movement, this piece represents the intersection of science and art. Influenced by the op-art movement of the 1960s and contemporary digital aesthetics, it explores how technology reshapes our understanding of visual perception.',
    description: 'A mesmerizing digital composition that visualizes quantum physics concepts through geometric abstraction.',
    category: 'Digital',
    frameType: 'Floating Acrylic',
    status: 'available',
    artistId: 'artist4',
    exhibitionId: 'ex2'
  },
  {
    id: '5',
    title: 'Mediterranean Memories',
    artist: 'Giovanni Rossini',
    year: 2022,
    medium: 'Watercolor',
    dimensions: '24" x 18"',
    price: 6500,
    imageUrl: 'https://images.unsplash.com/photo-1766802981859-2d21c8c83a40?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    culturalHistory: 'Drawing from the Italian watercolor tradition that flourished during the Renaissance and Grand Tour era, this work continues the legacy of plein air painting. It reflects the cultural significance of the Mediterranean as a crossroads of civilizations and artistic exchange.',
    description: 'A delicate watercolor capturing the timeless beauty and light of the Mediterranean coast.',
    category: 'Landscape',
    frameType: 'Classic Oak',
    status: 'sold',
    artistId: 'artist5'
  },
  {
    id: '6',
    title: 'Silent Conversations',
    artist: 'Yuki Tanaka',
    year: 2024,
    medium: 'Ink on Rice Paper',
    dimensions: '36" x 24"',
    price: 11000,
    imageUrl: 'https://images.unsplash.com/photo-1761328762319-e6da55cb18a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    culturalHistory: 'Rooted in the Japanese Sumi-e tradition dating back to the 14th century, this artwork embodies the Zen Buddhist principles of simplicity and mindfulness. The minimalist approach reflects the ma (negative space) concept central to Japanese aesthetics.',
    description: 'A minimalist ink painting that speaks volumes through simplicity and negative space.',
    category: 'Minimalist',
    frameType: 'Black Metal',
    status: 'available',
    artistId: 'artist6',
    exhibitionId: 'ex3'
  },
  {
    id: '7',
    title: 'Industrial Revolution',
    artist: 'Viktor Petrov',
    year: 2023,
    medium: 'Steel and Copper',
    dimensions: '72" x 48" x 24"',
    price: 25000,
    imageUrl: 'https://images.unsplash.com/photo-1743965127369-6e28d86e2460?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    culturalHistory: 'This sculpture draws inspiration from the Russian Constructivist movement and the industrial art of the early 20th century. It examines the relationship between human labor, machinery, and social progress, themes central to modernist art movements.',
    description: 'A powerful sculptural work that transforms industrial materials into a meditation on progress and labor.',
    category: 'Sculpture',
    frameType: 'Industrial Steel',
    status: 'available',
    artistId: 'artist7',
    exhibitionId: 'ex3'
  },
  {
    id: '8',
    title: 'Flora Mystica',
    artist: 'Isabella Santos',
    year: 2024,
    medium: 'Oil and Botanicals',
    dimensions: '40" x 30"',
    price: 13500,
    imageUrl: 'https://images.unsplash.com/photo-1579783901837-c78c2310be05?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    culturalHistory: 'Inspired by the tradition of botanical illustration that flourished during the Age of Exploration and the Dutch Golden Age still life paintings, this work combines scientific observation with artistic beauty. It celebrates the Latin American tradition of using natural materials in art.',
    description: 'An enchanting blend of traditional painting and pressed botanicals creating a multi-dimensional experience.',
    category: 'Botanical',
    frameType: 'Natural Wood',
    status: 'reserved',
    artistId: 'artist8'
  }
];

export const mockExhibitions: Exhibition[] = [
  {
    id: 'ex1',
    title: 'Contemporary Visions',
    description: 'A curated collection exploring modern interpretations of classical themes through abstract and contemporary techniques.',
    curatorId: 'curator1',
    curatorName: 'Dr. Catherine Williams',
    startDate: '2024-01-15',
    endDate: '2024-03-30',
    artworkIds: ['1', '2']
  },
  {
    id: 'ex2',
    title: 'Cultural Crossroads',
    description: 'An exhibition celebrating diverse cultural heritages and the global exchange of artistic traditions.',
    curatorId: 'curator1',
    curatorName: 'Dr. Catherine Williams',
    startDate: '2024-02-01',
    endDate: '2024-04-15',
    artworkIds: ['3', '4']
  },
  {
    id: 'ex3',
    title: 'Material Matters',
    description: 'Exploring the intersection of medium, material, and meaning in contemporary art practice.',
    curatorId: 'curator2',
    curatorName: 'James Patterson',
    startDate: '2024-03-01',
    endDate: '2024-05-31',
    artworkIds: ['6', '7']
  }
];

export const mockSales: Sale[] = [
  {
    id: 's1',
    artworkId: '5',
    buyerName: 'Private Collector',
    amount: 6500,
    date: '2024-02-10',
    status: 'completed'
  }
];

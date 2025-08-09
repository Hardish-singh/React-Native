import { Album, Artist, Playlist, Song } from '@/types/music';

export const mockSongs: Song[] = [
  {
    id: '1',
    title: 'Epic Dramatic 1',
    artist: 'FreePD Artist',
    album: 'Public Domain Tunes',
    duration: 180,
    artwork: 'https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=800',
    audioUrl: 'https://freepd.com/wp-content/uploads/2021/01/Epic-Dramatic-1.mp3'
  },
  {
    id: '2',
    title: 'Classical Piano 01',
    artist: 'Musopen Performer',
    album: 'Public Domain Classics',
    duration: 210,
    artwork: 'https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg?auto=compress&cs=tinysrgb&w=800',
    audioUrl: 'https://musopen.org/download/audio/20221/Beethoven_Moonlight_Sonata.mp3'
  },
  {
    id: '3',
    title: 'Ambient Loop',
    artist: 'Archive Contributor',
    album: 'Creative Commons Collection',
    duration: 240,
    artwork: 'https://images.pexels.com/photos/2832432/pexels-photo-2832432.jpeg?auto=compress&cs=tinysrgb&w=800',
    audioUrl: 'https://archive.org/download/ambientloop/ambientloop.mp3'
  },
  {
    id: '5',
    title: 'Ocean Waves',
    artist: 'Ambient Flow',
    album: 'Natural Elements',
    duration: 267,
    artwork: 'https://images.pexels.com/photos/1032650/pexels-photo-1032650.jpeg?auto=compress&cs=tinysrgb&w=800',
    audioUrl: 'https://example.com/audio5.mp3'
  }
];

export const mockAlbums: Album[] = [
  {
    id: '1',
    title: 'Synthetic Nights',
    artist: 'Neon Dreams',
    artwork: 'https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=800',
    year: 2024,
    songs: [mockSongs[0]]
  },
  {
    id: '2',
    title: 'Circuit Dreams',
    artist: 'Digital Wave',
    artwork: 'https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg?auto=compress&cs=tinysrgb&w=800',
    year: 2023,
    songs: [mockSongs[1]]
  }
];

export const mockPlaylists: Playlist[] = [
  {
    id: '1',
    name: 'My Favorites',
    description: 'Songs I love the most',
    artwork: 'https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=800',
    songs: [mockSongs[0], mockSongs[2], mockSongs[4]],
    createdAt: new Date()
  },
  {
    id: '2',
    name: 'Chill Vibes',
    description: 'Perfect for relaxing',
    artwork: 'https://images.pexels.com/photos/1032650/pexels-photo-1032650.jpeg?auto=compress&cs=tinysrgb&w=800',
    songs: [mockSongs[4], mockSongs[2]],
    createdAt: new Date()
  }
];

export const mockArtists: Artist[] = [
  {
    id: '1',
    name: 'Neon Dreams',
    image: 'https://images.pexels.com/photos/1840608/pexels-photo-1840608.jpeg?auto=compress&cs=tinysrgb&w=800',
    followers: 125000,
    verified: true
  },
  {
    id: '2',
    name: 'Digital Wave',
    image: 'https://images.pexels.com/photos/1699161/pexels-photo-1699161.jpeg?auto=compress&cs=tinysrgb&w=800',
    followers: 89000,
    verified: true
  }
];
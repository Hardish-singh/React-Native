import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Play, MoveHorizontal as MoreHorizontal } from 'lucide-react-native';
import { Song } from '@/types/music';
import { usePlayerContext } from '@/context/PlayerContext';

interface SongCardProps {
  song: Song;
  showAlbum?: boolean;
}

export function SongCard({ song, showAlbum = true }: SongCardProps) {
  const { playSong, currentSong, isPlaying } = usePlayerContext();
  
  const isCurrentSong = currentSong?.id === song.id;
  
  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handlePlay = () => {
    playSong(song);
  };

  return (
    <TouchableOpacity style={styles.container} onPress={handlePlay}>
      <View style={styles.content}>
        <Image source={{ uri: song.artwork }} style={styles.artwork} />
        
        <View style={styles.details}>
          <Text style={[styles.title, isCurrentSong && styles.activeText]} numberOfLines={1}>
            {song.title}
          </Text>
          <Text style={styles.artist} numberOfLines={1}>
            {song.artist}
            {showAlbum && ` • ${song.album}`}
          </Text>
        </View>
        
        <View style={styles.actions}>
          <Text style={styles.duration}>{formatDuration(song.duration)}</Text>
          <TouchableOpacity style={styles.playButton}>
            <Play color="#8B5CF6" size={16} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.moreButton}>
            <MoreHorizontal color="#6B7280" size={20} />
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    marginVertical: 4,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
  },
  artwork: {
    width: 50,
    height: 50,
    borderRadius: 8,
    marginRight: 12,
  },
  details: {
    flex: 1,
    justifyContent: 'center',
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 2,
  },
  activeText: {
    color: '#8B5CF6',
  },
  artist: {
    fontSize: 14,
    color: '#6B7280',
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  duration: {
    fontSize: 12,
    color: '#9CA3AF',
    marginRight: 4,
  },
  playButton: {
    padding: 4,
  },
  moreButton: {
    padding: 4,
  },
});
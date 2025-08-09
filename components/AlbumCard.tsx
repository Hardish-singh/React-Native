import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Album } from '@/types/music';

interface AlbumCardProps {
  album: Album;
  size?: 'small' | 'medium' | 'large';
}

export function AlbumCard({ album, size = 'medium' }: AlbumCardProps) {
  const dimensions = {
    small: { width: 120, height: 120 },
    medium: { width: 160, height: 160 },
    large: { width: 200, height: 200 }
  };

  const cardSize = dimensions[size];

  return (
    <TouchableOpacity style={[styles.container, { width: cardSize.width }]}>
      <Image 
        source={{ uri: album.artwork }} 
        style={[styles.artwork, cardSize]}
      />
      <View style={styles.details}>
        <Text style={styles.title} numberOfLines={1}>
          {album.title}
        </Text>
        <Text style={styles.artist} numberOfLines={1}>
          {album.artist}
        </Text>
        <Text style={styles.year}>{album.year}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    marginRight: 16,
  },
  artwork: {
    borderRadius: 12,
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 6,
  },
  details: {
    paddingHorizontal: 4,
  },
  title: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 2,
  },
  artist: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 1,
  },
  year: {
    fontSize: 11,
    color: '#9CA3AF',
  },
});
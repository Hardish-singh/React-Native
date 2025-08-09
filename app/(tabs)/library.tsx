import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Plus, Clock, Heart, Download } from 'lucide-react-native';
import { SongCard } from '@/components/SongCard';
import { AlbumCard } from '@/components/AlbumCard';
import { MiniPlayer } from '@/components/MiniPlayer';
import { mockSongs, mockAlbums, mockPlaylists } from '@/data/mockData';

const quickActions = [
  { id: '1', title: 'Recently Played', icon: Clock, color: '#8B5CF6' },
  { id: '2', title: 'Liked Songs', icon: Heart, color: '#EC4899' },
  { id: '3', title: 'Downloaded', icon: Download, color: '#10B981' },
];

export default function LibraryScreen() {
  return (
    <View style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <Text style={styles.title}>Your Library</Text>
          <TouchableOpacity style={styles.addButton}>
            <Plus color="#8B5CF6" size={24} />
          </TouchableOpacity>
        </View>
        
        <ScrollView 
          style={styles.scrollView}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.quickActions}>
            {quickActions.map((action) => (
              <TouchableOpacity key={action.id} style={styles.quickActionCard}>
                <View style={[styles.quickActionIcon, { backgroundColor: action.color }]}>
                  <action.icon color="#FFFFFF" size={20} />
                </View>
                <Text style={styles.quickActionText}>{action.title}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Your Playlists</Text>
            <View style={styles.playlistGrid}>
              {mockPlaylists.map((playlist) => (
                <TouchableOpacity key={playlist.id} style={styles.playlistCard}>
                  <View style={styles.playlistInfo}>
                    <Text style={styles.playlistName}>{playlist.name}</Text>
                    <Text style={styles.playlistCount}>{playlist.songs.length} songs</Text>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Recently Added</Text>
            <View style={styles.songList}>
              {mockSongs.slice(0, 3).map((song) => (
                <SongCard key={song.id} song={song} />
              ))}
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Your Albums</Text>
            <ScrollView 
              horizontal 
              showsHorizontalScrollIndicator={false}
              style={styles.horizontalScroll}
            >
              {mockAlbums.map((album) => (
                <AlbumCard key={album.id} album={album} size="medium" />
              ))}
            </ScrollView>
          </View>
          
          <View style={styles.bottomSpacing} />
        </ScrollView>
      </SafeAreaView>
      
      <View style={styles.miniPlayerContainer}>
        <MiniPlayer />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  safeArea: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: '#1F2937',
  },
  addButton: {
    padding: 8,
  },
  scrollView: {
    flex: 1,
  },
  quickActions: {
    paddingHorizontal: 20,
    paddingVertical: 24,
    gap: 12,
  },
  quickActionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  quickActionIcon: {
    width: 40,
    height: 40,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  quickActionText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 16,
    paddingHorizontal: 20,
  },
  playlistGrid: {
    paddingHorizontal: 20,
    gap: 12,
  },
  playlistCard: {
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  playlistInfo: {
    flex: 1,
  },
  playlistName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 4,
  },
  playlistCount: {
    fontSize: 14,
    color: '#6B7280',
  },
  songList: {
    paddingHorizontal: 20,
    gap: 8,
  },
  horizontalScroll: {
    paddingLeft: 20,
  },
  miniPlayerContainer: {
    position: 'absolute',
    bottom: 88,
    left: 0,
    right: 0,
  },
  bottomSpacing: {
    height: 180,
  },
});
import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { SearchHeader } from '@/components/SearchHeader';
import { SongCard } from '@/components/SongCard';
import { AlbumCard } from '@/components/AlbumCard';
import { MiniPlayer } from '@/components/MiniPlayer';
import { mockSongs, mockAlbums } from '@/data/mockData';

const trendingGenres = [
  { name: 'Pop', color: '#EC4899' },
  { name: 'Electronic', color: '#8B5CF6' },
  { name: 'Hip Hop', color: '#F59E0B' },
  { name: 'Rock', color: '#EF4444' },
  { name: 'Jazz', color: '#10B981' },
  { name: 'Classical', color: '#6366F1' },
];

export default function SearchScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  
  const filteredSongs = mockSongs.filter(song =>
    song.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    song.artist.toLowerCase().includes(searchQuery.toLowerCase()) ||
    song.album.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredAlbums = mockAlbums.filter(album =>
    album.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    album.artist.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <View style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <Text style={styles.title}>Search</Text>
        </View>
        
        <SearchHeader onSearch={setSearchQuery} />
        
        <ScrollView 
          style={styles.scrollView}
          showsVerticalScrollIndicator={false}
        >
          {searchQuery ? (
            <>
              {filteredSongs.length > 0 && (
                <View style={styles.section}>
                  <Text style={styles.sectionTitle}>Songs</Text>
                  <View style={styles.songList}>
                    {filteredSongs.map((song) => (
                      <SongCard key={song.id} song={song} />
                    ))}
                  </View>
                </View>
              )}
              
              {filteredAlbums.length > 0 && (
                <View style={styles.section}>
                  <Text style={styles.sectionTitle}>Albums</Text>
                  <ScrollView 
                    horizontal 
                    showsHorizontalScrollIndicator={false}
                    style={styles.horizontalScroll}
                  >
                    {filteredAlbums.map((album) => (
                      <AlbumCard key={album.id} album={album} size="medium" />
                    ))}
                  </ScrollView>
                </View>
              )}
              
              {filteredSongs.length === 0 && filteredAlbums.length === 0 && (
                <View style={styles.noResults}>
                  <Text style={styles.noResultsTitle}>No results found</Text>
                  <Text style={styles.noResultsSubtitle}>
                    Try searching for something else
                  </Text>
                </View>
              )}
            </>
          ) : (
            <>
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Browse by Genre</Text>
                <View style={styles.genreGrid}>
                  {trendingGenres.map((genre, index) => (
                    <View key={index} style={[styles.genreCard, { backgroundColor: genre.color }]}>
                      <Text style={styles.genreText}>{genre.name}</Text>
                    </View>
                  ))}
                </View>
              </View>

              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Popular Right Now</Text>
                <ScrollView 
                  horizontal 
                  showsHorizontalScrollIndicator={false}
                  style={styles.horizontalScroll}
                >
                  {mockAlbums.map((album) => (
                    <AlbumCard key={album.id} album={album} size="large" />
                  ))}
                </ScrollView>
              </View>

              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Trending Songs</Text>
                <View style={styles.songList}>
                  {mockSongs.slice(0, 5).map((song) => (
                    <SongCard key={song.id} song={song} />
                  ))}
                </View>
              </View>
            </>
          )}
          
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
  scrollView: {
    flex: 1,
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
  genreGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 20,
    gap: 12,
  },
  genreCard: {
    width: '47%',
    borderRadius: 12,
    padding: 20,
    minHeight: 80,
    justifyContent: 'center',
  },
  genreText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  horizontalScroll: {
    paddingLeft: 20,
  },
  songList: {
    paddingHorizontal: 20,
    gap: 8,
  },
  noResults: {
    alignItems: 'center',
    paddingTop: 60,
    paddingHorizontal: 32,
  },
  noResultsTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 8,
  },
  noResultsSubtitle: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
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
import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Modal } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { SongCard } from '@/components/SongCard';
import { AlbumCard } from '@/components/AlbumCard';
import { MiniPlayer } from '@/components/MiniPlayer';
import { PlayerSheet } from '@/components/PlayerSheet';
import { mockSongs, mockAlbums } from '@/data/mockData';

export default function HomeScreen() {
  const [showPlayer, setShowPlayer] = useState(false);

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#8B5CF6', '#EC4899']}
        style={styles.gradient}
      >
        <SafeAreaView style={styles.safeArea}>
          <ScrollView 
            style={styles.scrollView}
            showsVerticalScrollIndicator={false}
          >
            <View style={styles.header}>
              <Text style={styles.greeting}>Good evening</Text>
              <Text style={styles.username}>Alex</Text>
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Recently Played</Text>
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

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Recommended for You</Text>
              <View style={styles.songList}>
                {mockSongs.map((song) => (
                  <SongCard key={song.id} song={song} />
                ))}
              </View>
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>New Releases</Text>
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

            <View style={styles.bottomSpacing} />
          </ScrollView>
        </SafeAreaView>
      </LinearGradient>

      <TouchableOpacity 
        style={styles.miniPlayerContainer}
        onPress={() => setShowPlayer(true)}
      >
        <MiniPlayer />
      </TouchableOpacity>

      <Modal
        visible={showPlayer}
        animationType="slide"
        presentationStyle="fullScreen"
      >
        <PlayerSheet onClose={() => setShowPlayer(false)} />
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradient: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 32,
  },
  greeting: {
    fontSize: 16,
    color: '#FFFFFF',
    opacity: 0.8,
    marginBottom: 4,
  },
  username: {
    fontSize: 32,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 16,
    paddingHorizontal: 20,
  },
  horizontalScroll: {
    paddingLeft: 20,
  },
  songList: {
    paddingHorizontal: 20,
    gap: 8,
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
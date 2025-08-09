import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Play, Pause, SkipForward, SkipBack, Heart, MoveHorizontal as MoreHorizontal, ChevronDown } from 'lucide-react-native';
import { usePlayerContext } from '@/context/PlayerContext';

const { width: screenWidth } = Dimensions.get('window');

interface PlayerSheetProps {
  onClose: () => void;
}

export function PlayerSheet({ onClose }: PlayerSheetProps) {
  const { 
    currentSong, 
    isPlaying, 
    currentTime, 
    duration, 
    togglePlayPause, 
    nextSong, 
    previousSong 
  } = usePlayerContext();

  if (!currentSong) {
    return null;
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const progressPercentage = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <LinearGradient
      colors={['#1F2937', '#111827']}
      style={styles.container}
    >
      <View style={styles.header}>
        <TouchableOpacity onPress={onClose} style={styles.closeButton}>
          <ChevronDown color="#FFFFFF" size={24} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Now Playing</Text>
        <TouchableOpacity style={styles.moreButton}>
          <MoreHorizontal color="#FFFFFF" size={24} />
        </TouchableOpacity>
      </View>

      <View style={styles.artworkContainer}>
        <Image source={{ uri: currentSong.artwork }} style={styles.artwork} />
      </View>

      <View style={styles.songInfo}>
        <Text style={styles.title}>{currentSong.title}</Text>
        <Text style={styles.artist}>{currentSong.artist}</Text>
      </View>

      <View style={styles.progressContainer}>
        <View style={styles.progressBar}>
          <View style={[styles.progress, { width: `${progressPercentage}%` }]} />
          <View style={[styles.progressThumb, { left: `${progressPercentage}%` }]} />
        </View>
        <View style={styles.timeLabels}>
          <Text style={styles.timeText}>{formatTime(currentTime)}</Text>
          <Text style={styles.timeText}>{formatTime(duration)}</Text>
        </View>
      </View>

      <View style={styles.controls}>
        <TouchableOpacity style={styles.heartButton}>
          <Heart color="#EC4899" size={24} />
        </TouchableOpacity>
        
        <View style={styles.playbackControls}>
          <TouchableOpacity onPress={previousSong} style={styles.controlButton}>
            <SkipBack color="#FFFFFF" size={32} />
          </TouchableOpacity>
          
          <TouchableOpacity onPress={togglePlayPause} style={styles.playButton}>
            {isPlaying ? (
              <Pause color="#1F2937" size={36} />
            ) : (
              <Play color="#1F2937" size={36} />
            )}
          </TouchableOpacity>
          
          <TouchableOpacity onPress={nextSong} style={styles.controlButton}>
            <SkipForward color="#FFFFFF" size={32} />
          </TouchableOpacity>
        </View>

        <View style={styles.placeholder} />
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 60,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 32,
  },
  closeButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  moreButton: {
    padding: 8,
  },
  artworkContainer: {
    alignItems: 'center',
    marginBottom: 32,
  },
  artwork: {
    width: screenWidth - 80,
    height: screenWidth - 80,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 10,
  },
  songInfo: {
    alignItems: 'center',
    paddingHorizontal: 32,
    marginBottom: 32,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 8,
  },
  artist: {
    fontSize: 18,
    color: '#D1D5DB',
    textAlign: 'center',
  },
  progressContainer: {
    paddingHorizontal: 32,
    marginBottom: 32,
  },
  progressBar: {
    height: 4,
    backgroundColor: '#374151',
    borderRadius: 2,
    position: 'relative',
    marginBottom: 8,
  },
  progress: {
    height: '100%',
    backgroundColor: '#EC4899',
    borderRadius: 2,
  },
  progressThumb: {
    position: 'absolute',
    top: -4,
    width: 12,
    height: 12,
    backgroundColor: '#EC4899',
    borderRadius: 6,
    marginLeft: -6,
  },
  timeLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  timeText: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  controls: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  heartButton: {
    padding: 12,
  },
  playbackControls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 24,
  },
  controlButton: {
    padding: 12,
  },
  playButton: {
    backgroundColor: '#FFFFFF',
    borderRadius: 35,
    width: 70,
    height: 70,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
  },
  placeholder: {
    width: 48,
  },
});
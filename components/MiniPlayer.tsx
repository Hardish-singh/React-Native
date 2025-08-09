import React, { useEffect, useState } from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";
import { Play, Pause, SkipForward } from "lucide-react-native";
import { Audio } from "expo-av";
import { usePlayerContext } from "@/context/PlayerContext";

// Type for your context
interface PlayerContextType {
  currentSong: {
    title: string;
    artist: string;
    artwork: string;
  } | null;
  isPlaying: boolean;
  togglePlayPause: () => void;
  nextSong: () => void;
  sound?: Audio.Sound | null; // ✅ Optional so TS won’t complain
}

export function MiniPlayer() {
  const {
    currentSong,
    isPlaying,
    togglePlayPause,
    nextSong,
    sound,
  } = usePlayerContext() as PlayerContextType;

  const [progress, setProgress] = useState<number>(0);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | undefined;

    if (sound) {
      interval = setInterval(async () => {
        try {
          const status = await sound.getStatusAsync();
          if (status.isLoaded && status.durationMillis) {
            const pct =
              (status.positionMillis / status.durationMillis) * 100;
            setProgress(pct);
          }
        } catch (err) {
          console.log("Error getting sound status:", err);
        }
      }, 500);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [sound]);

  if (!currentSong) return null;

  return (
    <View style={styles.wrapper}>
      <View style={styles.container}>
        <View style={styles.content}>
          <Image source={{ uri: currentSong.artwork }} style={styles.artwork} />

          <View style={styles.songInfo}>
            <Text style={styles.title} numberOfLines={1}>
              {currentSong.title}
            </Text>
            <Text style={styles.artist} numberOfLines={1}>
              {currentSong.artist}
            </Text>
          </View>

          <View style={styles.controls}>
            <TouchableOpacity
              style={styles.playButton}
              onPress={togglePlayPause}
            >
              {isPlaying ? (
                <Pause color="#FFFFFF" size={24} />
              ) : (
                <Play color="#FFFFFF" size={24} />
              )}
            </TouchableOpacity>

            <TouchableOpacity style={styles.nextButton} onPress={nextSong}>
              <SkipForward color="#8B5CF6" size={20} />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.progressBar}>
          <View style={[styles.progress, { width: `${progress}%` }]} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
  },
  container: {
    backgroundColor: "#FFFFFF",
    borderTopWidth: 1,
    borderTopColor: "#F3F4F6",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 8,
  },
  content: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
  },
  artwork: {
    width: 40,
    height: 40,
    borderRadius: 6,
    marginRight: 12,
  },
  songInfo: {
    flex: 1,
  },
  title: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1F2937",
    marginBottom: 2,
  },
  artist: {
    fontSize: 12,
    color: "#6B7280",
  },
  controls: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  playButton: {
    backgroundColor: "#8B5CF6",
    borderRadius: 20,
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
  },
  nextButton: {
    padding: 8,
  },
  progressBar: {
    height: 3,
    backgroundColor: "#F3F4F6",
  },
  progress: {
    height: "100%",
    backgroundColor: "#8B5CF6",
  },
});

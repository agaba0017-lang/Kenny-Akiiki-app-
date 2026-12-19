import React, { useRef, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { Audio } from 'expo-av';

const SONGS = [
  { title: 'Okwagala Kwo', artist: 'Kenny Akiiki', url: 'https://files.catbox.moe/0em09t.mp3' },
  { title: 'Engonzi Zaawe', artist: 'Kenny Akiiki', url: 'https://files.catbox.moe/4k2095.mp3' },
  { title: 'My Mom', artist: 'Kenny Akiiki', url: 'https://files.catbox.moe/vpd4r5.mp3' },
  { title: 'Mom', artist: 'Kenny Akiiki', url: 'https://files.catbox.moe/i1m7gj.mp3' },
  { title: 'Niyo Nsoonga', artist: 'Kenny Akiiki', url: 'https://files.catbox.moe/mt5zbw.mp3' },
  { title: 'Merry Christmas', artist: 'Kenny Akiiki', url: 'https://files.catbox.moe/n77yln.mp3' },
];

export default function App() {
  const soundRef = useRef(null);
  const [playingTitle, setPlayingTitle] = useState(null);
  async function playSong(song) {
    if (playingTitle === song.title) {
      if (soundRef.current) { await soundRef.current.stopAsync(); await soundRef.current.unloadAsync(); soundRef.current = null; }
      setPlayingTitle(null); return;
    }
    if (soundRef.current) { await soundRef.current.stopAsync(); await soundRef.current.unloadAsync(); soundRef.current = null; }
    const { sound } = await Audio.Sound.createAsync({ uri: song.url });
    soundRef.current = sound; await sound.playAsync(); setPlayingTitle(song.title);
  }
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>KENNY AKIIKI</Text>
      <Text style={styles.sub}>Official Music App 🎵</Text>
      {SONGS.map((song) => (
        <View key={song.title} style={styles.card}>
          <View style={{ flex: 1 }}>
            <Text style={styles.songTitle}>{song.title}</Text>
            <Text style={styles.artist}>{song.artist}</Text>
          </View>
          <TouchableOpacity style={styles.btn} onPress={() => playSong(song)}>
            <Text style={styles.btnText}>{playingTitle === song.title ? '⏹ STOP' : '▶ PLAY'}</Text>
          </TouchableOpacity>
        </View>
      ))}
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#111', padding: 20 },
  title: { color: '#FFD700', fontSize: 30, fontWeight: 'bold', textAlign: 'center', marginTop: 40 },
  sub: { color: 'white', fontSize: 16, textAlign: 'center', marginTop: 5, marginBottom: 25 },
  card: { backgroundColor: '#222', padding: 15, borderRadius: 15, marginBottom: 12, flexDirection: 'row', alignItems: 'center' },
  songTitle: { color: 'white', fontSize: 18, fontWeight: 'bold' },
  artist: { color: '#AAA', fontSize: 13, marginTop: 2 },
  btn: { backgroundColor: '#FFD700', paddingVertical: 10, paddingHorizontal: 16, borderRadius: 25 },
  btnText: { color: 'black', fontWeight: 'bold' },
});
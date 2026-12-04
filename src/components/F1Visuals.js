import React from 'react';
import { Image, ImageBackground, ScrollView, StyleSheet, Text, View } from 'react-native';

export const F1_PHOTOS = {
  abuDhabi: 'https://media.formula1.com/image/upload/t_16by9Centre/c_fit%2Ch_1552/q_auto/v1740000001/trackside-images/2025/F1_Grand_Prix_of_Abu_Dhabi/2250542834.webp',
  raceAction: 'https://media.formula1.com/image/upload/t_16by9Centre/c_fit%2Cw_448%2Ch_448/q_auto/v1740000001/trackside-images/2026/F1_Grand_Prix_of_Qatar/2307406558.webp',
};

const teamLogos = [
  ['McLaren', '#FF8000', 'mclaren/2025mclarenlogowhite.webp'],
  ['Ferrari', '#E8002D', 'ferrari/2025ferrarilogolight.webp'],
  ['Mercedes', '#00A19B', 'mercedes/2025mercedeslogowhite.webp'],
  ['Red Bull', '#3671C6', 'redbullracing/2025redbullracinglogowhite.webp'],
  ['Williams', '#64C4FF', 'williams/2025williamslogowhite.webp'],
  ['Aston Martin', '#229971', 'astonmartin/2025astonmartinlogowhite.webp'],
  ['Alpine', '#FF87BC', 'alpine/2025alpinelogowhite.webp'],
  ['Haas', '#B6BABD', 'haas/2025haaslogowhite.webp'],
  ['Racing Bulls', '#6692FF', 'racingbulls/2025racingbullslogowhite.webp'],
  ['Audi', '#D52E3F', 'audi/2026audilogowhite.webp'],
  ['Cadillac', '#C5A45F', 'cadillac/2026cadillaclogowhite.webp'],
].map(([name, color, logo]) => [name, color, `https://media.formula1.com/image/upload/c_fit%2Ch_64/q_auto/v1740000001/common/f1/${logo}`]);

export function TeamStrip() {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.teamStrip}>
      {teamLogos.map(([name, color, logo]) => (
        <View key={name} accessibilityLabel={name} style={styles.teamMark}>
          <View style={[styles.teamColor, { backgroundColor: color }]} />
          <Image accessible accessibilityLabel={`${name} logo`} source={{ uri: logo }} resizeMode="contain" style={styles.teamLogo} />
          <Text style={styles.teamName}>{name}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

export function PhotoHero({ source = F1_PHOTOS.abuDhabi, children, style }) {
  return (
    <ImageBackground source={{ uri: source }} resizeMode="cover" imageStyle={styles.photoImage} style={[styles.photoHero, style]}>
      <View style={styles.photoShade} />
      {children}
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  photoHero: { minHeight: 210, justifyContent: 'flex-end', overflow: 'hidden', backgroundColor: '#34363A' },
  photoImage: { borderRadius: 12 },
  photoShade: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(12, 13, 16, 0.32)' },
  teamStrip: { gap: 8, paddingRight: 4 },
  teamMark: { width: 88, height: 58, alignItems: 'center', justifyContent: 'center', gap: 3, backgroundColor: '#202126', borderRadius: 7, overflow: 'hidden' },
  teamColor: { position: 'absolute', top: 0, left: 0, right: 0, height: 3 },
  teamLogo: { width: 62, height: 24 },
  teamName: { color: '#E4E5E7', fontSize: 6, fontWeight: '600' },
});

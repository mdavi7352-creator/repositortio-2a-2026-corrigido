import React from 'react';
import { Linking, Pressable, StyleSheet, Text, View } from 'react-native';
import Screen from '../components/Screen';
import { colors } from '../constants/theme';
import { F1_LINKS } from '../constants/f1Links';
import { F1_PHOTOS, PhotoHero } from '../components/F1Visuals';

function open(url) { Linking.openURL(url).catch(() => {}); }

const collections = [
  ['Melhores momentos', 'Largadas, ultrapassagens e chegadas.', F1_LINKS.videos],
  ['Câmeras onboard', 'Veja a corrida pela perspectiva dos pilotos.', 'https://www.youtube.com/@F1/search?query=onboard'],
  ['Rádio das equipes', 'Mensagens e decisões durante a prova.', 'https://www.youtube.com/@F1/search?query=team%20radio'],
  ['Análises e bastidores', 'Entrevistas e histórias do paddock.', F1_LINKS.videos],
];

export default function DetailsScreen() {
  return (
    <Screen contentContainerStyle={styles.page}>
      <Text style={styles.title}>Vídeos</Text>
      <Text style={styles.subtitle}>Corridas, onboard e bastidores da temporada.</Text>
      <PhotoHero source={F1_PHOTOS.raceAction} style={styles.hero}>
        <View style={styles.heroCopy}><Text style={styles.heroEyebrow}>F1 VIDEO</Text><Text style={styles.heroTitle}>Veja a ação da pista.</Text><Pressable accessibilityRole="link" style={styles.heroButton} onPress={() => open(F1_LINKS.videos)}><Text style={styles.heroButtonText}>Abrir vídeos da F1 ↗</Text></Pressable></View>
      </PhotoHero>

      <Text style={styles.sectionTitle}>Coleções</Text>
      <View style={styles.list}>{collections.map(([title, description, url]) => <Pressable key={title} accessibilityRole="link" onPress={() => open(url)} style={styles.item}><View style={styles.itemCopy}><Text style={styles.itemTitle}>{title}</Text><Text style={styles.itemDescription}>{description}</Text></View><Text style={styles.arrow}>↗</Text></Pressable>)}</View>

      <View style={styles.f1tv}><Text style={styles.f1tvTitle}>F1 TV</Text><Text style={styles.f1tvCopy}>Veja os planos e confira a disponibilidade de transmissão na sua região. Alguns recursos exigem assinatura.</Text><Pressable onPress={() => open(F1_LINKS.f1tv)}><Text style={styles.f1tvLink}>Conhecer F1 TV ↗</Text></Pressable></View>
      <Text style={styles.note}>Os vídeos abrem nos canais oficiais da F1. A disponibilidade pode variar por país.</Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  page: { paddingHorizontal: 18, paddingTop: 16, paddingBottom: 28 }, title: { color: colors.text, fontSize: 25, fontWeight: '700' }, subtitle: { color: colors.muted, fontSize: 12, marginTop: 5, marginBottom: 16 },
  hero: { height: 205, minHeight: 205, borderRadius: 12, marginBottom: 22 }, heroCopy: { padding: 15 }, heroEyebrow: { color: '#FFFFFF', fontSize: 9, fontWeight: '600' }, heroTitle: { color: '#FFFFFF', fontSize: 22, fontWeight: '700', marginTop: 5 }, heroButton: { alignSelf: 'flex-start', backgroundColor: '#FFFFFF', borderRadius: 6, paddingHorizontal: 11, paddingVertical: 9, marginTop: 10 }, heroButtonText: { color: colors.text, fontSize: 10, fontWeight: '600' },
  sectionTitle: { color: colors.text, fontSize: 15, fontWeight: '700', marginBottom: 9 }, list: { backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border, borderRadius: 10, overflow: 'hidden' }, item: { minHeight: 55, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingVertical: 9, borderBottomWidth: 1, borderBottomColor: '#F0F1F2' }, itemCopy: { flex: 1 }, itemTitle: { color: colors.text, fontSize: 11, fontWeight: '600' }, itemDescription: { color: colors.muted, fontSize: 9, marginTop: 3 }, arrow: { color: colors.primary, fontSize: 14, marginLeft: 10 },
  f1tv: { backgroundColor: '#FFF7F7', borderWidth: 1, borderColor: '#F1DDDE', borderRadius: 10, padding: 13, marginTop: 18 }, f1tvTitle: { color: colors.text, fontSize: 15, fontWeight: '700' }, f1tvCopy: { color: colors.muted, fontSize: 10, lineHeight: 15, marginTop: 5 }, f1tvLink: { color: colors.primary, fontSize: 10, fontWeight: '600', marginTop: 9 }, note: { color: colors.muted, fontSize: 8, lineHeight: 13, marginTop: 14 },
});

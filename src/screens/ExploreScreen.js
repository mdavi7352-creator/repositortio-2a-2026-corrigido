import React from 'react';
import { Image, Linking, Pressable, StyleSheet, Text, View } from 'react-native';
import Screen from '../components/Screen';
import { colors } from '../constants/theme';
import { F1_LINKS } from '../constants/f1Links';
import { PhotoHero, TeamStrip } from '../components/F1Visuals';

const sessions = [
  { day: 'SEX 04', session: 'Treino Livre 1', code: 'TL1', time: '06:30' },
  { day: 'SEX 04', session: 'Treino Livre 2', code: 'TL2', time: '10:00' },
  { day: 'SÁB 05', session: 'Treino Livre 3', code: 'TL3', time: '07:30' },
  { day: 'SÁB 05', session: 'Classificação', code: 'Q', time: '11:00' },
  { day: 'DOM 06', session: 'Grande Prêmio', code: 'GP', time: '10:00', featured: true },
];
function open(url) { Linking.openURL(url).catch(() => {}); }

export default function ExploreScreen() {
  return (
    <Screen contentContainerStyle={styles.page}>
      <Text style={styles.kicker}>FIA FORMULA ONE WORLD CHAMPIONSHIP</Text>
      <Text style={styles.title}>Calendário</Text>
      <Text style={styles.subtitle}>A temporada 2026 chega à decisão em Yas Marina.</Text>
      <PhotoHero style={styles.heroPhoto}>
        <View style={styles.heroPhotoContent}><Text style={styles.heroTag}>PRÓXIMA ETAPA · ROUND 23</Text><Text style={styles.heroName}>ABU DHABI</Text><Text style={styles.circuit}>YAS MARINA CIRCUIT · 04—06 DEZ</Text></View>
      </PhotoHero>
      <View style={styles.trackCard}>
        <View style={styles.trackCardHeading}><View><Text style={styles.trackCardTitle}>Yas Marina Circuit</Text><Text style={styles.trackCardSubtitle}>O traçado de Abu Dhabi</Text></View><Text style={styles.trackBadge}>F1</Text></View>
        <Image
          accessibilityLabel="Mapa oficial do traçado do circuito Yas Marina, em Abu Dhabi"
          source={{ uri: 'https://media.formula1.com/image/upload/c_lfill%2Cw_3392/q_auto/v1740000001/content/dam/fom-website/2018-redesign-assets/Circuit%20maps%2016x9/Abu_Dhabi_Circuit.webp' }}
          resizeMode="contain"
          style={styles.trackMap}
        />
      </View>
      <View style={styles.trackFacts}><TrackFact value="5,281 km" label="EXTENSÃO"/><TrackFact value="58" label="VOLTAS"/><TrackFact value="16" label="CURVAS"/></View>
      <Pressable accessibilityRole="link" style={styles.heroButton} onPress={() => open(F1_LINKS.calendar)}><Text style={styles.heroButtonText}>Calendário oficial F1 ↗</Text></Pressable>

      <View style={styles.heading}><Text style={styles.sectionTitle}>PROGRAMAÇÃO DO GP</Text><Text style={styles.timezone}>HORÁRIO DE BRASÍLIA</Text></View>
      <View style={styles.schedule}>{sessions.map((item, index) => <View key={item.code} style={[styles.session, index === sessions.length - 1 && styles.lastSession]}><View style={[styles.codeBox, item.featured && styles.codeBoxFeatured]}><Text style={[styles.code, item.featured && styles.featuredText]}>{item.code}</Text></View><Text style={styles.day}>{item.day}</Text><Text style={[styles.sessionName, item.featured && styles.featuredText]}>{item.session}</Text><Text style={styles.time}>{item.time}</Text></View>)}</View>
      <Text style={styles.note}>Os horários podem mudar. Confirme a programação atualizada no calendário oficial.</Text>

      <View style={styles.watchCard}><Text style={styles.watchEyebrow}>ACOMPANHE CADA SESSÃO</Text><Text style={styles.watchTitle}>Ao vivo, do seu jeito.</Text><Text style={styles.watchCopy}>Consulte as opções de transmissão da sua região e abra a cronometragem oficial da F1. Alguns serviços exigem conta ou assinatura.</Text><View style={styles.watchButtons}><Pressable style={styles.watchPrimary} onPress={() => open(F1_LINKS.watch)}><Text style={styles.watchPrimaryText}>ONDE ASSISTIR ↗</Text></Pressable><Pressable style={styles.watchSecondary} onPress={() => open(F1_LINKS.liveTiming)}><Text style={styles.watchSecondaryText}>LIVE TIMING ↗</Text></Pressable></View></View>

      <Text style={styles.sectionTitle}>ATALHOS DO CAMPEONATO</Text>
      <QuickLink title="Resultados de 2026" subtitle="Classificação de cada Grande Prêmio" onPress={() => open(F1_LINKS.results)}/>
      <QuickLink title="Tabela de pilotos" subtitle="Pontos e posição no campeonato" onPress={() => open(F1_LINKS.standings)}/>
      <QuickLink title="Equipes e construtores" subtitle="Times e classificação da temporada" onPress={() => open(F1_LINKS.constructors)}/>
      <Text style={[styles.sectionTitle, { marginTop: 14 }]}>MARCAS DO GRID</Text>
      <TeamStrip />
    </Screen>
  );
}

function QuickLink({ title, subtitle, onPress }) { return <Pressable style={styles.quickLink} onPress={onPress}><View style={{ flex: 1 }}><Text style={styles.quickTitle}>{title}</Text><Text style={styles.quickSubtitle}>{subtitle}</Text></View><Text style={styles.arrow}>↗</Text></Pressable>; }
function TrackFact({ value, label }) { return <View style={styles.trackFact}><Text style={styles.trackValue}>{value}</Text><Text style={styles.trackLabel}>{label}</Text></View>; }

const styles = StyleSheet.create({
  page: { paddingHorizontal: 18, paddingTop: 16, paddingBottom: 28 }, kicker: { color: colors.primary, fontSize: 9, fontWeight: '700', marginBottom: 8 }, title: { color: colors.text, fontSize: 25, fontWeight: '700' }, subtitle: { color: colors.muted, fontSize: 12, lineHeight: 18, marginTop: 5, marginBottom: 16 },
  heroPhoto: { height: 195, minHeight: 195, borderRadius: 12, marginBottom: 12 }, heroPhotoContent: { padding: 15 }, heroTag: { color: '#FFFFFF', fontSize: 9, fontWeight: '700' }, heroName: { color: '#FFFFFF', fontSize: 30, lineHeight: 34, fontWeight: '800', letterSpacing: -0.5, marginTop: 6 }, circuit: { color: '#F1F1F1', fontSize: 10, marginTop: 4 }, heroButton: { alignSelf: 'flex-start', backgroundColor: colors.primary, borderRadius: 7, marginTop: 10, marginBottom: 14, paddingHorizontal: 12, paddingVertical: 10, flexDirection: 'row', gap: 10 }, heroButtonText: { color: '#fff', fontSize: 9, fontWeight: '700' }, trackFacts: { flexDirection: 'row', backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border, borderRadius: 10, marginBottom: 20, paddingVertical: 12 }, trackFact: { flex: 1, alignItems: 'center', borderRightWidth: 1, borderRightColor: colors.border }, trackValue: { color: colors.text, fontSize: 13, fontWeight: '700' }, trackLabel: { color: colors.muted, fontSize: 7, marginTop: 4 },
  trackCard: { backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border, borderRadius: 10, paddingHorizontal: 13, paddingTop: 12, paddingBottom: 8, marginBottom: 10 }, trackCardHeading: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }, trackCardTitle: { color: colors.text, fontSize: 13, fontWeight: '700' }, trackCardSubtitle: { color: colors.muted, fontSize: 9, marginTop: 3 }, trackBadge: { color: colors.primary, fontSize: 13, fontWeight: '900', fontStyle: 'italic' }, trackMap: { width: '100%', height: 170, marginTop: 3 },
  heading: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 9 }, sectionTitle: { color: colors.text, fontSize: 15, fontWeight: '700', marginBottom: 10 }, timezone: { color: colors.muted, fontSize: 8, fontWeight: '600' }, schedule: { backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border, borderRadius: 10, paddingHorizontal: 11 }, session: { flexDirection: 'row', alignItems: 'center', minHeight: 43, gap: 8, borderBottomWidth: 1, borderBottomColor: '#EFF0F2' }, lastSession: { borderBottomWidth: 0 }, codeBox: { width: 25, height: 22, borderRadius: 5, backgroundColor: '#F1F2F4', justifyContent: 'center', alignItems: 'center' }, codeBoxFeatured: { backgroundColor: colors.primary }, code: { color: colors.text, fontSize: 8, fontWeight: '700' }, featuredText: { color: '#fff' }, day: { color: colors.muted, fontSize: 8, fontWeight: '600', width: 40 }, sessionName: { flex: 1, color: colors.text, fontSize: 10, fontWeight: '500' }, time: { color: colors.text, fontSize: 10, fontWeight: '700' }, note: { color: colors.muted, fontSize: 8, lineHeight: 13, marginTop: 7, marginBottom: 18 },
  watchCard: { backgroundColor: '#FFF7F7', borderWidth: 1, borderColor: '#F1DDDE', borderRadius: 10, padding: 14, marginBottom: 20 }, watchEyebrow: { color: colors.primary, fontSize: 8, fontWeight: '700' }, watchTitle: { color: colors.text, fontSize: 16, fontWeight: '700', marginTop: 5 }, watchCopy: { color: colors.muted, fontSize: 10, lineHeight: 16, marginTop: 6, marginBottom: 11 }, watchButtons: { flexDirection: 'row', gap: 8 }, watchPrimary: { flex: 1, alignItems: 'center', paddingVertical: 10, backgroundColor: colors.primary, borderRadius: 7 }, watchPrimaryText: { color: '#fff', fontSize: 9, fontWeight: '700' }, watchSecondary: { flex: 1, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: colors.border, borderRadius: 7, backgroundColor: '#FFFFFF' }, watchSecondaryText: { color: colors.text, fontSize: 9, fontWeight: '600' }, quickLink: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.surface, borderColor: colors.border, borderWidth: 1, borderRadius: 9, padding: 12, marginBottom: 8 }, quickTitle: { color: colors.text, fontSize: 11, fontWeight: '600' }, quickSubtitle: { color: colors.muted, fontSize: 9, marginTop: 4 }, arrow: { color: colors.primary, fontSize: 15 },
});

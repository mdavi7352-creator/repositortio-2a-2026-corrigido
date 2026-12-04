import React, { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, Linking, Pressable, StyleSheet, Text, View } from 'react-native';
import Screen from '../components/Screen';
import { colors } from '../constants/theme';
import { F1_LINKS } from '../constants/f1Links';
import { TeamStrip, PhotoHero } from '../components/F1Visuals';
import { getLatestSession } from '../services/f1';

function open(url) { Linking.openURL(url).catch(() => {}); }

export default function HomeScreen() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [updatedAt, setUpdatedAt] = useState(null);

  const load = useCallback(async () => {
    try {
      setData(await getLatestSession());
      setUpdatedAt(new Date());
      setError('');
    } catch {
      setError('Não foi possível atualizar. Confira sua conexão ou abra o Live Timing da F1.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
    const timer = setInterval(load, 15000);
    return () => clearInterval(timer);
  }, [load]);

  const session = data?.session;
  const sessionDate = session?.date_start
    ? new Date(session.date_start).toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo', day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })
    : 'Aguardando a próxima sessão';
  const timeLabel = updatedAt?.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }) || '—';

  return (
    <Screen contentContainerStyle={styles.page}>
      <View style={styles.header}><Text style={styles.wordmark}>F1 <Text style={styles.wordmarkDetail}>PADDOCK</Text></Text><Text style={styles.season}>2026</Text></View>

      <PhotoHero style={styles.hero}>
        <View style={styles.heroCopy}><Text style={styles.heroEyebrow}>TEMPORADA 2026</Text><Text style={styles.heroTitle}>A última corrida{ '\n' }do ano.</Text><Text style={styles.heroSubtitle}>Abu Dhabi · 6 de dezembro</Text></View>
      </PhotoHero>

      <View style={styles.raceCard}>
        <View style={styles.raceHeading}><View><Text style={styles.sectionLabel}>PRÓXIMA CORRIDA</Text><Text style={styles.raceName}>Grande Prêmio de Abu Dhabi</Text><Text style={styles.racePlace}>Yas Marina Circuit · Etapa 23</Text></View><View style={styles.round}><Text style={styles.roundNumber}>23</Text><Text style={styles.roundLabel}>ETAPA</Text></View></View>
        <View style={styles.divider}/>
        <View style={styles.raceFacts}><View><Text style={styles.factValue}>10:00</Text><Text style={styles.factLabel}>HORÁRIO DE BRASÍLIA</Text></View><View><Text style={styles.factValue}>58</Text><Text style={styles.factLabel}>VOLTAS</Text></View><View><Text style={styles.factValue}>5,281 km</Text><Text style={styles.factLabel}>EXTENSÃO</Text></View></View>
        <View style={styles.actions}><Pressable style={styles.actionPrimary} onPress={() => open(F1_LINKS.watch)}><Text style={styles.actionPrimaryText}>Onde assistir</Text></Pressable><Pressable style={styles.actionSecondary} onPress={() => open(F1_LINKS.liveTiming)}><Text style={styles.actionSecondaryText}>Live Timing ↗</Text></Pressable></View>
      </View>

      <View style={styles.sectionHeader}><Text style={styles.sectionTitle}>Equipes</Text><Pressable onPress={() => open(F1_LINKS.teams)}><Text style={styles.seeAll}>Ver todas ↗</Text></Pressable></View>
      <TeamStrip />

      <View style={[styles.sectionHeader, styles.timingHeader]}><View><Text style={styles.sectionTitle}>Cronometragem</Text><Text style={styles.sectionHint}>Sessão mais recente · OpenF1</Text></View><Pressable accessibilityRole="button" onPress={load}><Text style={styles.refresh}>Atualizar</Text></Pressable></View>
      <View style={styles.timingCard}>
        <View style={styles.timingStatus}><View style={[styles.statusDot, data?.live && styles.statusDotLive]}/><Text style={styles.statusText}>{data?.live ? 'Sessão ao vivo' : 'Sem sessão ao vivo'}</Text><Text style={styles.updateTime}>{timeLabel}</Text></View>
        <Text style={styles.sessionName}>{session ? `${session.meeting_name || 'Grande Prêmio'} · ${session.session_name || 'Sessão'}` : 'Aguardando dados da sessão'}</Text>
        <Text style={styles.sessionDetail}>{session?.circuit_short_name || session?.location || sessionDate}</Text>
        {loading && !data ? <ActivityIndicator color={colors.primary} style={{ marginVertical: 16 }} /> : null}
        {!!error && <Text style={styles.error}>{error}</Text>}
        {data?.positions?.length ? <View style={styles.positionList}>
          <Text style={styles.positionCaption}>{data.live ? 'POSIÇÕES RECEBIDAS' : 'ÚLTIMA POSIÇÃO REGISTRADA · HISTÓRICO'}</Text>
          {data.positions.slice(0, 5).map((entry) => <View style={styles.driverRow} key={entry.driver_number}><Text style={styles.driverPosition}>{String(entry.position).padStart(2, '0')}</Text><Text style={styles.driverName}>{entry.driver?.name_acronym || entry.driver?.full_name || `Piloto ${entry.driver_number}`}</Text><Text style={styles.driverNumber}>{entry.driver_number}</Text></View>)}
        </View> : <Text style={styles.empty}>{data?.live ? 'Esperando dados da pista.' : 'As posições aparecem quando a API publica dados da sessão.'}</Text>}
        <Text style={styles.disclaimer}>OpenF1 é uma API independente. O acesso aos dados ao vivo pode exigir assinatura. Para tempos oficiais, use o Live Timing da F1.</Text>
      </View>

      <View style={styles.sectionHeader}><Text style={styles.sectionTitle}>Da pista</Text><Pressable onPress={() => open(F1_LINKS.news)}><Text style={styles.seeAll}>Notícias ↗</Text></Pressable></View>
      <Pressable style={styles.newsRow} onPress={() => open(F1_LINKS.news)}><View style={styles.newsAccent}/><View style={styles.newsCopy}><Text style={styles.newsTitle}>A temporada termina em Yas Marina</Text><Text style={styles.newsText}>Leia notícias, análises e atualizações no site da F1.</Text></View><Text style={styles.newsArrow}>↗</Text></Pressable>
      <Text style={styles.footer}>F1 Paddock · App independente</Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  page: { paddingHorizontal: 18, paddingTop: 10, paddingBottom: 28 },
  header: { height: 38, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 },
  wordmark: { color: colors.text, fontSize: 19, fontWeight: '900', letterSpacing: -0.6 }, wordmarkDetail: { color: colors.muted, fontSize: 9, letterSpacing: 1.2 }, season: { color: colors.muted, fontSize: 11, fontWeight: '700' },
  hero: { height: 205, minHeight: 205, borderRadius: 12, marginBottom: 14 }, heroCopy: { padding: 16 }, heroEyebrow: { color: '#FFFFFF', fontSize: 10, fontWeight: '700' }, heroTitle: { color: '#FFFFFF', fontSize: 28, lineHeight: 31, fontWeight: '800', letterSpacing: -0.6, marginTop: 6 }, heroSubtitle: { color: '#F2F2F2', fontSize: 11, marginTop: 6 },
  raceCard: { backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border, borderRadius: 12, padding: 15, marginBottom: 22 }, raceHeading: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10 }, sectionLabel: { color: colors.primary, fontSize: 9, fontWeight: '800', marginBottom: 5 }, raceName: { color: colors.text, fontSize: 16, fontWeight: '700' }, racePlace: { color: colors.muted, fontSize: 10, marginTop: 4 }, round: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#F8E9E9', alignItems: 'center', justifyContent: 'center' }, roundNumber: { color: colors.primary, fontSize: 16, fontWeight: '800', lineHeight: 18 }, roundLabel: { color: colors.primary, fontSize: 6, fontWeight: '700' }, divider: { height: 1, backgroundColor: colors.border, marginVertical: 13 }, raceFacts: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 14 }, factValue: { color: colors.text, fontSize: 13, fontWeight: '700' }, factLabel: { color: colors.muted, fontSize: 7, marginTop: 4 }, actions: { flexDirection: 'row', gap: 8 }, actionPrimary: { backgroundColor: colors.primary, borderRadius: 7, paddingVertical: 10, paddingHorizontal: 12 }, actionPrimaryText: { color: '#FFFFFF', fontSize: 10, fontWeight: '700' }, actionSecondary: { borderWidth: 1, borderColor: colors.border, borderRadius: 7, paddingVertical: 10, paddingHorizontal: 12 }, actionSecondaryText: { color: colors.text, fontSize: 10, fontWeight: '600' },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 9 }, sectionTitle: { color: colors.text, fontSize: 16, fontWeight: '700' }, seeAll: { color: colors.primary, fontSize: 10, fontWeight: '600' }, timingHeader: { marginTop: 22 }, sectionHint: { color: colors.muted, fontSize: 9, marginTop: 3 }, refresh: { color: colors.primary, fontSize: 10, fontWeight: '600' },
  timingCard: { backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border, borderRadius: 12, padding: 14, marginBottom: 22 }, timingStatus: { flexDirection: 'row', alignItems: 'center', gap: 6 }, statusDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: '#A4A8AE' }, statusDotLive: { backgroundColor: '#2C9A60' }, statusText: { color: colors.muted, fontSize: 9, fontWeight: '600' }, updateTime: { color: colors.muted, fontSize: 9, marginLeft: 'auto' }, sessionName: { color: colors.text, fontSize: 14, fontWeight: '700', marginTop: 10 }, sessionDetail: { color: colors.muted, fontSize: 10, marginTop: 4 }, positionList: { borderTopWidth: 1, borderTopColor: colors.border, marginTop: 12, paddingTop: 10 }, positionCaption: { color: colors.muted, fontSize: 8, fontWeight: '600', marginBottom: 4 }, driverRow: { minHeight: 35, flexDirection: 'row', alignItems: 'center', borderBottomWidth: 1, borderBottomColor: '#F0F1F2' }, driverPosition: { width: 34, color: colors.primary, fontSize: 10, fontWeight: '700' }, driverName: { flex: 1, color: colors.text, fontSize: 11, fontWeight: '600' }, driverNumber: { color: colors.muted, fontSize: 10 }, empty: { color: colors.muted, fontSize: 10, lineHeight: 15, marginTop: 12 }, error: { color: colors.primary, fontSize: 10, lineHeight: 15, marginTop: 10 }, disclaimer: { color: colors.muted, fontSize: 8, lineHeight: 13, marginTop: 10 },
  newsRow: { flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border, borderRadius: 10, padding: 12 }, newsAccent: { width: 3, height: 36, backgroundColor: colors.primary, borderRadius: 2 }, newsCopy: { flex: 1 }, newsTitle: { color: colors.text, fontSize: 11, fontWeight: '700' }, newsText: { color: colors.muted, fontSize: 9, marginTop: 3 }, newsArrow: { color: colors.primary, fontSize: 14 }, footer: { color: colors.muted, textAlign: 'center', fontSize: 8, marginTop: 20 },
});

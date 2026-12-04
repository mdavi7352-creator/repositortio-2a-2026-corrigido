import React from 'react';
import { Linking, Pressable, StyleSheet, Text, View } from 'react-native';
import Screen from '../components/Screen';
import { colors } from '../constants/theme';
import { F1_LINKS } from '../constants/f1Links';

const groups = [
  { title: 'Temporada', items: [
    ['Live Timing', 'Cronometragem durante as sessões', F1_LINKS.liveTiming],
    ['Calendário', 'Datas e programação dos GPs', F1_LINKS.calendar],
    ['Resultados', 'Resultados por etapa', F1_LINKS.results],
    ['Pilotos e classificação', 'Pontos e posição no campeonato', F1_LINKS.standings],
    ['Equipes', 'Times e construtores', F1_LINKS.teams],
  ] },
  { title: 'Notícias e conteúdo', items: [
    ['F1 News', 'Notícias e análises', F1_LINKS.news],
    ['Vídeos', 'Highlights e onboard', F1_LINKS.videos],
    ['F1 Unlocked', 'Reportagens e especiais', F1_LINKS.unlocked],
    ['F1 TV', 'Transmissão e recursos disponíveis por região', F1_LINKS.f1tv],
  ] },
  { title: 'Mais categorias e experiências', items: [
    ['F1 Academy', 'Calendário e notícias', F1_LINKS.f1Academy],
    ['Fórmula 2', 'Calendário e resultados', F1_LINKS.f2],
    ['F1 Fantasy', 'Jogo oficial da temporada', F1_LINKS.fantasy],
    ['Ingressos', 'Disponibilidade por Grande Prêmio', F1_LINKS.tickets],
    ['Loja oficial', 'Produtos da F1 e das equipes', F1_LINKS.store],
  ] },
];

function open(url) { Linking.openURL(url).catch(() => {}); }

export default function MoreScreen() {
  return (
    <Screen contentContainerStyle={styles.page}>
      <Text style={styles.title}>Mais da F1</Text>
      <Text style={styles.subtitle}>Atalhos para serviços e conteúdos oficiais.</Text>
      {groups.map((group) => <View key={group.title} style={styles.group}><Text style={styles.groupTitle}>{group.title}</Text><View style={styles.list}>{group.items.map(([title, description, url]) => <Pressable key={title} accessibilityRole="link" onPress={() => open(url)} style={styles.item}><View style={styles.itemText}><Text style={styles.itemTitle}>{title}</Text><Text style={styles.itemDescription}>{description}</Text></View><Text style={styles.arrow}>↗</Text></Pressable>)}</View></View>)}
      <Text style={styles.disclaimer}>F1 Paddock é um app independente, sem vínculo com a Formula 1, FIA ou equipes. Serviços e transmissões podem variar por região e exigir assinatura.</Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  page: { paddingHorizontal: 18, paddingTop: 16, paddingBottom: 28 }, title: { color: colors.text, fontSize: 25, fontWeight: '700' }, subtitle: { color: colors.muted, fontSize: 12, marginTop: 5, marginBottom: 20 }, group: { marginBottom: 17 }, groupTitle: { color: colors.text, fontSize: 14, fontWeight: '700', marginBottom: 8 }, list: { backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border, borderRadius: 10, overflow: 'hidden' }, item: { minHeight: 52, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: '#F0F1F2' }, itemText: { flex: 1 }, itemTitle: { color: colors.text, fontSize: 10, fontWeight: '600' }, itemDescription: { color: colors.muted, fontSize: 8, marginTop: 3 }, arrow: { color: colors.primary, fontSize: 13, marginLeft: 10 }, disclaimer: { color: colors.muted, fontSize: 8, lineHeight: 13, marginTop: 2, marginBottom: 8 },
});

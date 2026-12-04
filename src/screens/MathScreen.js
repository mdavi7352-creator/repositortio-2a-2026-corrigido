import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import Screen from '../components/Screen';

const topics = [
  { n: '01', title: 'Estratégia de pit stop', copy: 'A equipe compara o tempo perdido no pit lane com o ganho de ritmo dos pneus novos.', formula: 'Ganho líquido = voltas × ganho por volta − tempo no pit', example: 'Exemplo: 10 × 0,8 s − 22 s = −14 s', color: '#E85B48' },
  { n: '02', title: 'Probabilidade de chuva', copy: 'Previsão, radar e condições da pista ajudam a escolher quando trocar os pneus.', formula: 'Probabilidade = cenários com chuva ÷ cenários analisados', example: 'A equipe combina fontes diferentes; a previsão é uma estimativa.', color: '#458DBA' },
  { n: '03', title: 'Média de velocidade', copy: 'A distância da pista e o tempo de volta mostram a velocidade média do carro.', formula: 'Velocidade média = distância ÷ tempo', example: '5,281 km ÷ 1,5 min = 211,24 km/h', color: '#329B73' },
  { n: '04', title: 'Ritmo e desgaste', copy: 'Comparar voltas revela perda de ritmo e desgaste dos pneus e de outras peças.', formula: 'Variação por volta = (tempo final − inicial) ÷ voltas', example: '2 s de diferença em 10 voltas = 0,2 s por volta.', color: '#846BC2' },
];

export default function MathScreen() {
  return <Screen contentContainerStyle={styles.page}>
    <View style={styles.hero}>
      <Text style={styles.kicker}>F1 · CIÊNCIA DA CORRIDA</Text>
      <Text style={styles.heroTitle}>Matemática{ '\n' }em velocidade</Text>
      <Text style={styles.heroCopy}>Dos cálculos no pit wall aos dados que chegam do carro.</Text>
      <View style={styles.symbols}><Text style={styles.symbol}>∑</Text><Text style={styles.symbol}>Δt</Text><Text style={styles.symbol}>v = d/t</Text><Text style={styles.symbol}>P(x)</Text></View>
      <Text style={styles.caption}>DADOS · MODELOS · DECISÕES</Text>
    </View>
    <View style={styles.intro}><Text style={styles.sigma}>∑</Text><View style={{flex: 1}}><Text style={styles.introTitle}>Cada segundo conta</Text><Text style={styles.introCopy}>A matemática transforma informação em decisões de corrida.</Text></View></View>
    {topics.map(item => <View key={item.n} style={styles.card}>
      <View style={styles.cardHead}><Text style={[styles.number, {color: item.color, backgroundColor: `${item.color}18`}]}>{item.n}</Text><Text style={styles.cardTitle}>{item.title}</Text></View>
      <Text style={styles.copy}>{item.copy}</Text><Text style={styles.formula}>{item.formula}</Text><Text style={styles.example}>{item.example}</Text>
    </View>)}
    <View style={styles.telemetry}><Text style={styles.captionDark}>DADOS DO CARRO</Text><Text style={styles.telemetryTitle}>Telemetria</Text><Text style={styles.telemetryCopy}>Sensores registram velocidade, aceleração e temperatura. Engenheiros analisam esses sinais para entender o desempenho do carro.</Text><View style={styles.chart}>{[25,42,34,58,47,72,56,82,63,90,68,78,48,61,37,53,29,45].map((h,i)=><View key={i} style={[styles.bar,{height:h}]}/>)}</View><View style={styles.labels}><Text style={styles.label}>INÍCIO DA VOLTA</Text><Text style={styles.label}>FIM DA VOLTA</Text></View><Text style={styles.chartNote}>Gráfico ilustrativo, sem conexão com telemetria ao vivo.</Text></View>
    <Text style={styles.note}>Exemplos educativos. Estratégias variam conforme a pista, o carro e as condições da corrida.</Text>
  </Screen>;
}

const styles = StyleSheet.create({
  page: { paddingHorizontal: 18, paddingTop: 15, paddingBottom: 30, backgroundColor: '#F2F4F7' },
  hero: { backgroundColor: '#172131', borderRadius: 16, padding: 18, marginBottom: 15 }, kicker: { color: '#FF8371', fontSize: 8, fontWeight: '900', letterSpacing: 1.4 }, heroTitle: { color: '#FFF', fontSize: 28, lineHeight: 32, fontWeight: '900', marginTop: 10 }, heroCopy: { color: '#B6BFCC', fontSize: 10, lineHeight: 16, marginTop: 8 }, symbols: { flexDirection: 'row', gap: 7, marginTop: 17, paddingTop: 13, borderTopWidth: 1, borderTopColor: '#344153' }, symbol: { color: '#EAF0F6', backgroundColor: '#283548', borderRadius: 5, overflow: 'hidden', paddingHorizontal: 9, paddingVertical: 6, fontSize: 10, fontWeight: '800' }, caption: { color: '#8793A3', fontSize: 7, fontWeight: '800', letterSpacing: 1, marginTop: 10 },
  intro: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 12 }, sigma: { color: '#E85B48', backgroundColor: '#FCEAE6', width: 34, height: 34, textAlign: 'center', textAlignVertical: 'center', borderRadius: 9, overflow: 'hidden', fontSize: 19, fontWeight: '800' }, introTitle: { color: '#202734', fontSize: 11, fontWeight: '800' }, introCopy: { color: '#697381', fontSize: 8, lineHeight: 13, marginTop: 3 },
  card: { backgroundColor: '#FFF', borderWidth: 1, borderColor: '#E2E6EB', borderRadius: 11, padding: 12, marginBottom: 8 }, cardHead: { flexDirection: 'row', alignItems: 'center', gap: 9 }, number: { width: 26, height: 26, borderRadius: 7, textAlign: 'center', textAlignVertical: 'center', overflow: 'hidden', fontSize: 8, fontWeight: '900' }, cardTitle: { color: '#202631', fontSize: 11, fontWeight: '800' }, copy: { color: '#697381', fontSize: 8, lineHeight: 13, marginTop: 8 }, formula: { color: '#313B49', backgroundColor: '#F3F5F7', borderRadius: 5, padding: 8, fontSize: 8, fontWeight: '800', marginTop: 8 }, example: { color: '#747D89', fontSize: 7, lineHeight: 11, marginTop: 6 },
  telemetry: { backgroundColor: '#202B3A', borderRadius: 11, padding: 13, marginTop: 4 }, captionDark: { color: '#9AA8B9', fontSize: 7, fontWeight: '900', letterSpacing: 1.2 }, telemetryTitle: { color: '#FFF', fontSize: 16, fontWeight: '800', marginTop: 3 }, telemetryCopy: { color: '#C0C8D2', fontSize: 8, lineHeight: 14, marginTop: 7 }, chart: { height: 88, flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', gap: 3, borderBottomWidth: 1, borderColor: '#596778', marginTop: 13 }, bar: { flex: 1, backgroundColor: '#70D7B3', borderTopLeftRadius: 2, borderTopRightRadius: 2 }, labels: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 5 }, label: { color: '#98A5B5', fontSize: 6, fontWeight: '800' }, chartNote: { color: '#AAB5C3', fontSize: 7, marginTop: 8 }, note: { color: '#747D89', fontSize: 7, lineHeight: 12, marginTop: 9 },
});

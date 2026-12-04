import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '../constants/theme';

const items = [
  { id: 'race', label: 'Corrida' },
  { id: 'calendar', label: 'Calendário' },
  { id: 'videos', label: 'Vídeos' },
  { id: 'more', label: 'Mais' },
  { id: 'math', label: 'Matemática' },
];

export default function BottomNavigation({ activePage, onChange }) {
  return (
    <View style={styles.bar}>
      {items.map((item) => {
        const active = activePage === item.id;
        return (
          <Pressable
            key={item.id}
            accessibilityRole="button"
            accessibilityState={{ selected: active }}
            accessibilityLabel={item.label}
            onPress={() => onChange(item.id)}
            style={styles.item}
          >
            <Text style={[styles.label, active && styles.active]}>{item.label}</Text>
            {active ? <View style={styles.indicator} /> : null}
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: { flexDirection: 'row', paddingTop: 12, paddingBottom: 10, backgroundColor: colors.surface, borderTopWidth: 1, borderTopColor: colors.border },
  item: { flex: 1, alignItems: 'center', paddingVertical: 6 },
  label: { color: colors.muted, fontSize: 10, fontWeight: '600' },
  active: { color: colors.primary },
  indicator: { position: 'absolute', top: -13, width: 22, height: 2, borderRadius: 2, backgroundColor: colors.primary },
});

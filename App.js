import React, { useState } from 'react';
import { SafeAreaView, StatusBar, StyleSheet, View } from 'react-native';
import HomeScreen from './src/screens/HomeScreen';
import ExploreScreen from './src/screens/ExploreScreen';
import DetailsScreen from './src/screens/DetailsScreen';
import MoreScreen from './src/screens/MoreScreen';
import MathScreen from './src/screens/MathScreen';
import BottomNavigation from './src/components/BottomNavigation';
import { colors } from './src/constants/theme';

export default function App() {
  const [activePage, setActivePage] = useState('race');
  const pages = {
    race: <HomeScreen />,
    calendar: <ExploreScreen />,
    videos: <DetailsScreen />,
    more: <MoreScreen />,
    math: <MathScreen />,
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
      <View style={styles.container}>
        <View style={styles.content}>{pages[activePage] || pages.race}</View>
        <BottomNavigation activePage={activePage} onChange={setActivePage} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  container: { flex: 1, backgroundColor: colors.background },
  content: { flex: 1 },
});

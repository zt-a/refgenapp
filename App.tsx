import React, { useState } from 'react';
import { View, StyleSheet, StatusBar, Dimensions, Animated } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import './i18n';
import { I18nextProvider } from 'react-i18next';
import i18n from './i18n';
import { colors } from './constants/colors';
import GenerateScreen from './screens/GenerateScreen';
import LibraryScreen from './screens/LibraryScreen';
import SettingsScreen from './screens/SettingsScreen';
import BottomNav from './components/BottomNav';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

type Screen = 'generate' | 'library' | 'settings';

function AppContent() {
  const [activeScreen, setActiveScreen] = useState<Screen>('generate');
  const fadeAnim = React.useRef(new Animated.Value(1)).current;

  React.useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 0,
      duration: 100,
      useNativeDriver: true,
    }).start(() => {
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 200,
        useNativeDriver: true,
      }).start();
    });
  }, [activeScreen]);

  const renderScreen = () => {
    switch (activeScreen) {
      case 'generate':
        return (
          <Animated.View style={[styles.screen, { opacity: fadeAnim }]}>
            <GenerateScreen />
          </Animated.View>
        );
      case 'library':
        return (
          <Animated.View style={[styles.screen, { opacity: fadeAnim }]}>
            <LibraryScreen />
          </Animated.View>
        );
      case 'settings':
        return (
          <Animated.View style={[styles.screen, { opacity: fadeAnim }]}>
            <SettingsScreen />
          </Animated.View>
        );
      default:
        return null;
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={colors.background} />
      
      <View style={styles.backgroundGradient1} />
      <View style={styles.backgroundGradient2} />
      
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        {renderScreen()}
      </SafeAreaView>
      
      <BottomNav 
        activeTab={activeScreen} 
        onTabPress={(tab) => setActiveScreen(tab as Screen)} 
      />
    </View>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <I18nextProvider i18n={i18n}>
        <AppContent />
      </I18nextProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  safeArea: {
    flex: 1,
  },
  screen: {
    flex: 1,
  },
  backgroundGradient1: {
    position: 'absolute',
    top: -SCREEN_HEIGHT * 0.1,
    left: -SCREEN_WIDTH * 0.1,
    width: SCREEN_WIDTH * 0.5,
    height: SCREEN_HEIGHT * 0.5,
    backgroundColor: colors.indigo900 + '40',
    borderRadius: SCREEN_WIDTH,
  },
  backgroundGradient2: {
    position: 'absolute',
    bottom: -SCREEN_HEIGHT * 0.1,
    right: -SCREEN_WIDTH * 0.1,
    width: SCREEN_WIDTH * 0.5,
    height: SCREEN_HEIGHT * 0.5,
    backgroundColor: colors.violet + '30',
    borderRadius: SCREEN_WIDTH,
  },
});

import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useRef } from 'react';
import { Animated, Dimensions, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { colors } from '../constants/colors';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const NAV_WIDTH = SCREEN_WIDTH - 48;
const ITEM_WIDTH = NAV_WIDTH / 3;

type TabId = 'library' | 'generate' | 'settings';

interface TabItem {
  id: TabId;
  iconName: string;
  labelKey: string;
}

interface BottomNavProps {
  activeTab: TabId;
  onTabPress: (tab: TabId) => void;
}

const tabs: TabItem[] = [
  { id: 'library', iconName: 'library-outline', labelKey: 'tabs.library' },
  { id: 'generate', iconName: 'sparkles', labelKey: 'tabs.generate' },
  { id: 'settings', iconName: 'settings-outline', labelKey: 'tabs.settings' },
];

export default function BottomNav({ activeTab, onTabPress }: BottomNavProps) {
  const { t } = useTranslation();
  const activeIndex = tabs.findIndex((tab) => tab.id === activeTab);
  const indicatorPosition = useRef(new Animated.Value(activeIndex * ITEM_WIDTH)).current;
  const offset = activeTab === 'library' ? 6 : 0;

  useEffect(() => {
    const newIndex = tabs.findIndex((tab) => tab.id === activeTab);
    Animated.spring(indicatorPosition, {
      toValue: newIndex * ITEM_WIDTH,
      useNativeDriver: true,
      damping: 15,
      stiffness: 150,
    }).start();
  }, [activeTab]);

  return (
    <View style={styles.container}>
      <View style={styles.nav}>
        <Animated.View 
          style={[
            styles.indicator, 
            { 
              transform: [
                { translateX: Animated.add(indicatorPosition, new Animated.Value(offset)) }
              ]
            }
          ]} 
        />

        
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <TouchableOpacity
              key={tab.id}
              style={styles.tab}
              onPress={() => onTabPress(tab.id)}
              activeOpacity={0.7}
            >
              <View
                style={[
                  styles.tabContent,
                  isActive && styles.tabContentActive,
                ]}
              >
                <Ionicons
                  name={tab.iconName as any}
                  size={24}
                  color={isActive ? colors.white : colors.white40}
                />
                <Text
                  style={[
                    styles.tabLabel,
                    isActive && styles.tabLabelActive,
                  ]}
                >
                  {t(tab.labelKey)}
                </Text>
              </View>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 20,
    left: 0,
    right: 0,
    alignItems: 'center',
    zIndex: 10,
  },
  nav: {
    width: NAV_WIDTH,
    flexDirection: 'row',
    backgroundColor: colors.black40,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 6,
    position: 'relative',
  },
  indicator: {
    position: 'absolute',
    width: ITEM_WIDTH - 8,
    height: '100%',
    backgroundColor: colors.white10,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: colors.white05,
    top: 5,
  },
  tab: {
    flex: 1,
    zIndex: 1,
  },
  tabContent: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    gap: 4,
  },
  tabContentActive: {},
  tabLabel: {
    fontSize: 10,
    fontWeight: '500',
    color: colors.white40,
  },
  tabLabelActive: {
    color: colors.white,
  },
});

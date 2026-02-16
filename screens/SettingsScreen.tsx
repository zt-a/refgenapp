import { Ionicons } from '@expo/vector-icons';
import { Picker } from '@react-native-picker/picker';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import BottomNav from '../components/BottomNav';
import { colors } from '../constants/colors';
import i18n from '../i18n';

type SettingsItemType = 'toggle' | 'value' | 'link' | 'language';

interface SettingsItem {
  iconName: string;
  labelKey: string;
  type: SettingsItemType;
  value?: boolean | string;
  danger?: boolean;
}

interface SettingsSection {
  titleKey: string;
  items: SettingsItem[];
}

interface SettingsScreenProps {}

const sections: SettingsSection[] = [
  {
    titleKey: 'settings.preferences',
    items: [
      { iconName: 'moon', labelKey: 'settings.darkMode', type: 'toggle', value: true },
      { iconName: 'text', labelKey: 'settings.fontSize', type: 'value', value: 'Medium' },
      { iconName: 'notifications', labelKey: 'settings.notifications', type: 'toggle', value: true },
      { iconName: 'language', labelKey: 'settings.language', type: 'language' },
    ],
  },
  {
    titleKey: 'settings.account',
    items: [
      { iconName: 'shield-checkmark', labelKey: 'settings.privacy', type: 'link' },
      { iconName: 'time', labelKey: 'settings.history', type: 'link' },
      { iconName: 'log-out', labelKey: 'settings.signOut', type: 'link', danger: true },
    ],
  },
];

export default function SettingsScreen({}: SettingsScreenProps) {
  const { t } = useTranslation();
  const [toggles, setToggles] = useState({
    darkMode: true,
    notifications: true,
  });

  const [activeTab, setActiveTab] = useState<'library' | 'generate' | 'settings'>('settings');
  const [selectedLanguage, setSelectedLanguage] = useState(i18n.language);
  const [showLanguagePickerIndex, setShowLanguagePickerIndex] = useState<number | null>(null);

  const toggleSwitch = (key: string) => {
    setToggles((prev) => ({ ...prev, [key]: !prev[key as keyof typeof prev] }));
  };

  const handleLanguageChange = (lang: string) => {
    setSelectedLanguage(lang);
    i18n.changeLanguage(lang);
    setShowLanguagePickerIndex(null);
  };

  const getLanguageLabel = (lang: string): string => {
    switch (lang) {
      case 'ru':
        return t('languages.russian');
      case 'ky':
        return t('languages.kyrgyz');
      case 'en':
      default:
        return t('languages.english');
    }
  };

  return (
    <View style={{ flex: 1 }}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={0}
      >
        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 140 }}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.header}>
            <Text style={styles.title}>{t('settings.title')}</Text>
          </View>

          <View style={styles.sections}>
            {sections.map((section, sectionIndex) => (
              <View key={sectionIndex} style={styles.section}>
                <Text style={styles.sectionTitle}>{t(section.titleKey)}</Text>
                <View style={styles.sectionContent}>
                  {section.items.map((item, itemIndex) => {
                    const isLanguagePickerVisible =
                      item.type === 'language' && showLanguagePickerIndex === itemIndex;

                    return (
                      <View key={itemIndex}>
                        <TouchableOpacity
                          style={[
                            styles.item,
                            itemIndex !== section.items.length - 1 && styles.itemBorder,
                          ]}
                          activeOpacity={0.7}
                          onPress={() => {
                            if (item.type === 'language') {
                              setShowLanguagePickerIndex(
                                isLanguagePickerVisible ? null : itemIndex
                              );
                            }
                          }}
                        >
                          <View style={styles.itemLeft}>
                            <View
                              style={[
                                styles.iconContainer,
                                item.danger && styles.iconContainerDanger,
                              ]}
                            >
                              <Ionicons
                                name={item.iconName as any}
                                size={20}
                                color={item.danger ? colors.error80 : colors.indigo400}
                              />
                            </View>
                            <Text
                              style={[
                                styles.itemLabel,
                                item.danger && styles.itemLabelDanger,
                              ]}
                            >
                              {t(item.labelKey)}
                            </Text>
                          </View>

                          <View style={styles.itemRight}>
                            {item.type === 'toggle' && (
                              <Switch
                                value={
                                  item.labelKey === 'settings.darkMode'
                                    ? toggles.darkMode
                                    : toggles.notifications
                                }
                                onValueChange={() =>
                                  toggleSwitch(
                                    item.labelKey === 'settings.darkMode'
                                      ? 'darkMode'
                                      : 'notifications'
                                  )
                                }
                                trackColor={{
                                  false: colors.white20,
                                  true: colors.success80,
                                }}
                                thumbColor={colors.white}
                              />
                            )}

                            {item.type === 'value' && (
                              <View style={styles.valueContainer}>
                                <Text style={styles.valueText}>{item.value}</Text>
                                <Ionicons
                                  name="chevron-forward"
                                  size={16}
                                  color={colors.white30}
                                />
                              </View>
                            )}

                            {item.type === 'language' && (
                              <View style={styles.valueContainer}>
                                <Text style={styles.valueText}>
                                  {getLanguageLabel(selectedLanguage)}
                                </Text>
                                <Ionicons
                                  name="chevron-down"
                                  size={16}
                                  color={colors.white30}
                                />
                              </View>
                            )}

                            {item.type === 'link' && (
                              <Ionicons name="chevron-forward" size={16} color={colors.white30} />
                            )}
                          </View>
                        </TouchableOpacity>

                        {/* Picker прямо под кнопкой */}
                        {isLanguagePickerVisible && (
                          <View style={styles.languagePickerSection}>
                            <Picker
                              selectedValue={selectedLanguage}
                              onValueChange={handleLanguageChange}
                              style={styles.languagePicker}
                              dropdownIconColor={colors.indigo400}
                            >
                              <Picker.Item label={t('languages.english')} value="en" />
                              <Picker.Item label={t('languages.russian')} value="ru" />
                              <Picker.Item label={t('languages.kyrgyz')} value="ky" />
                            </Picker>
                          </View>
                        )}
                      </View>
                    );
                  })}
                </View>
              </View>
            ))}

            <View style={styles.footer}>
              <Text style={styles.footerText}>{t('settings.version')}</Text>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      <BottomNav activeTab={activeTab} onTabPress={setActiveTab} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: {
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 32,
  },
  title: { fontSize: 30, fontWeight: 'bold', color: colors.white },
  sections: { gap: 32 },
  section: { gap: 16 },
  sectionTitle: {
    fontSize: 12,
    fontWeight: 'bold',
    color: colors.white40,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginLeft: 8,
  },
  sectionContent: {
    backgroundColor: colors.white05,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 16,
    overflow: 'hidden',
  },
  item: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
  },
  itemBorder: { borderBottomWidth: 1, borderBottomColor: colors.white05 },
  itemLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  iconContainer: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: colors.indigo500 + '20',
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconContainerDanger: { backgroundColor: colors.error + '20' },
  itemLabel: { fontSize: 16, fontWeight: '500', color: colors.white90 },
  itemLabelDanger: { color: colors.error80 },
  itemRight: { flexDirection: 'row', alignItems: 'center' },
  valueContainer: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  valueText: { fontSize: 14, color: colors.white40 },
  languagePickerSection: {
    backgroundColor: colors.white05,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    marginHorizontal: 16,
    marginBottom: 8,
  },
  languagePicker: { color: colors.white },
  footer: { paddingTop: 32, alignItems: 'center' },
  footerText: { fontSize: 12, color: colors.white20, fontFamily: 'monospace' },
});

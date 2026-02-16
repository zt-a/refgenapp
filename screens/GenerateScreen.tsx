import { Ionicons } from '@expo/vector-icons';
import { Picker } from '@react-native-picker/picker';
import React, { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Animated,
  Dimensions,
  Keyboard,
  KeyboardAvoidingView,
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import BottomNav from '../components/BottomNav';
import { colors } from '../constants/colors';
import i18n from '../i18n';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

interface GenerateScreenProps {}

const stepsKeys = [
  'generate.analyzing',
  'generate.gathering',
  'generate.structuring',
  'generate.refining',
  'generate.finalPolishing',
];

const languagesMap: Record<string, string> = {
  en: 'English',
  ru: 'Русский',
  ky: 'Кыргызча',
};

export default function GenerateScreen({}: GenerateScreenProps) {
  const { t } = useTranslation();
  const [topic, setTopic] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [progress, setProgress] = useState(0);
  const [step, setStep] = useState(0);
  const [activeTab, setActiveTab] = useState<'library' | 'generate' | 'settings'>('generate');

  const [pages, setPages] = useState(6);
  const [language, setLanguage] = useState(i18n.language);

  // Для iOS модалок Picker
  const [showPagesPicker, setShowPagesPicker] = useState(false);
  const [showLanguagePicker, setShowLanguagePicker] = useState(false);

  const pulseAnim = useRef(new Animated.Value(1)).current;
  const progressAnim = useRef(new Animated.Value(0)).current;
  const scrollRef = useRef<ScrollView>(null);

  // Генерация прогресса
  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (isGenerating) {
      setProgress(0);
      setStep(0);
      progressAnim.setValue(0);

      const totalTime = 5000;

      interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            setIsGenerating(false);
            return 100;
          }
          return prev + 1;
        });
      }, totalTime / 100);

      const stepInterval = setInterval(() => {
        setStep((prev) => (prev < stepsKeys.length - 1 ? prev + 1 : prev));
      }, totalTime / stepsKeys.length);

      return () => {
        clearInterval(interval);
        clearInterval(stepInterval);
      };
    }
  }, [isGenerating]);

  // Анимация пульса
  useEffect(() => {
    if (isGenerating) {
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, { toValue: 1.1, duration: 1000, useNativeDriver: true }),
          Animated.timing(pulseAnim, { toValue: 1, duration: 1000, useNativeDriver: true }),
        ])
      ).start();
    } else {
      pulseAnim.setValue(1);
    }
  }, [isGenerating]);

  // Анимация прогресса
  useEffect(() => {
    Animated.timing(progressAnim, { toValue: progress, duration: 100, useNativeDriver: false }).start();
  }, [progress]);

  const handleGenerate = () => {
    if (!topic.trim()) return;
    setIsGenerating(true);
  };

  // Скролл при клавиатуре только для Android
  useEffect(() => {
    if (Platform.OS === 'android') {
      const showSub = Keyboard.addListener('keyboardDidShow', () => {
        scrollRef.current?.scrollToEnd({ animated: true });
      });
      return () => showSub.remove();
    }
  }, []);

  // --- Рендер генерации ---
  if (isGenerating) {
    return (
      <View style={styles.container}>
        <View style={styles.generatingContainer}>
          <Animated.View style={[styles.circleContainer, { transform: [{ scale: pulseAnim }] }]}>
            <View style={styles.circleOuter}>
              <View style={styles.circleInner}>
                <Ionicons name="bulb" size={40} color={colors.white} />
              </View>
            </View>
          </Animated.View>

          <Text style={styles.generatingTitle}>{t('generate.generating')}</Text>
          <Text style={styles.stepText}>{t(stepsKeys[step])}</Text>

          <View style={styles.progressBar}>
            <Animated.View
              style={[
                styles.progressFill,
                {
                  width: progressAnim.interpolate({ inputRange: [0, 100], outputRange: ['0%', '100%'] }),
                },
              ]}
            />
          </View>
        </View>
      </View>
    );
  }

  // --- Основной экран ---
  return (
    <View style={{ flex: 1 }}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView
          ref={scrollRef}
          contentContainerStyle={{ flexGrow: 1, paddingBottom: 140 }}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.header}>
            <View style={styles.logoContainer}>
              <Ionicons name="sparkles" size={24} color={colors.indigo400} />
            </View>
            <Text style={styles.title}>{t('generate.title')}</Text>
            <Text style={styles.subtitle}>{t('generate.subtitle')}</Text>
          </View>

          <View style={styles.content}>
            <View style={styles.inputContainer}>
              <TextInput
                style={styles.textInput}
                value={topic}
                onChangeText={setTopic}
                placeholder={t('generate.placeholder')}
                placeholderTextColor={colors.white30}
                multiline
                maxLength={500}
                onFocus={() => {
                  if (Platform.OS === 'android') scrollRef.current?.scrollToEnd({ animated: true });
                }}
              />
              <Text style={styles.charCount}>{topic.length}/500</Text>
            </View>

            <View style={styles.optionsRow}>
              {/* --- Pages Picker --- */}
              <View style={styles.pickerContainer}>
                <Text style={styles.pickerLabel}>{t('generate.pages')}</Text>
                {Platform.OS === 'ios' ? (
                  <>
                    <TouchableOpacity
                      style={styles.iosPickerButton}
                      onPress={() => setShowPagesPicker(true)}
                    >
                      <Text style={styles.iosPickerText}>{pages}</Text>
                      <Ionicons name="chevron-down" size={16} color={colors.white40} />
                    </TouchableOpacity>
                    <Modal transparent animationType="slide" visible={showPagesPicker}>
                      <View style={styles.modalOverlay}>
                        <View style={styles.modalContent}>
                          <Picker
                            selectedValue={pages}
                            onValueChange={(itemValue) => {
                              setPages(itemValue);
                              setShowPagesPicker(false);
                            }}
                          >
                            {[6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 25, 30].map((num) => (
                              <Picker.Item key={num} label={`${num}`} value={num} />
                            ))}
                          </Picker>
                        </View>
                      </View>
                    </Modal>
                  </>
                ) : (
                  <Picker
                    selectedValue={pages}
                    onValueChange={(itemValue) => setPages(itemValue)}
                    style={styles.picker}
                    dropdownIconColor={colors.indigo400}
                    mode="dropdown"
                  >
                    {[6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 25, 30].map((num) => (
                      <Picker.Item key={num} label={`${num}`} value={num} />
                    ))}
                  </Picker>
                )}
              </View>

              {/* --- Language Picker --- */}
              <View style={styles.pickerContainer}>
                <Text style={styles.pickerLabel}>{t('generate.language')}</Text>
                {Platform.OS === 'ios' ? (
                  <>
                    <TouchableOpacity
                      style={styles.iosPickerButton}
                      onPress={() => setShowLanguagePicker(true)}
                    >
                      <Text style={styles.iosPickerText}>{languagesMap[language]}</Text>
                      <Ionicons name="chevron-down" size={16} color={colors.white40} />
                    </TouchableOpacity>
                    <Modal transparent animationType="slide" visible={showLanguagePicker}>
                      <View style={styles.modalOverlay}>
                        <View style={styles.modalContent}>
                          <Picker
                            selectedValue={language}
                            onValueChange={(itemValue) => {
                              setLanguage(itemValue);
                              i18n.changeLanguage(itemValue);
                              setShowLanguagePicker(false);
                            }}
                          >
                            {Object.entries(languagesMap).map(([code, label]) => (
                              <Picker.Item key={code} label={label} value={code} />
                            ))}
                          </Picker>
                        </View>
                      </View>
                    </Modal>
                  </>
                ) : (
                  <Picker
                    selectedValue={language}
                    onValueChange={(itemValue) => {
                      setLanguage(itemValue);
                      i18n.changeLanguage(itemValue);
                    }}
                    style={styles.picker}
                    dropdownIconColor={colors.violet}
                    mode="dropdown"
                  >
                    {Object.entries(languagesMap).map(([code, label]) => (
                      <Picker.Item key={code} label={label} value={code} />
                    ))}
                  </Picker>
                )}
              </View>
            </View>

            <TouchableOpacity
              style={[styles.generateButton, !topic.trim() && styles.generateButtonDisabled]}
              onPress={handleGenerate}
              disabled={!topic.trim()}
            >
              <Text style={styles.generateButtonText}>{t('generate.generate')}</Text>
              <Ionicons name="sparkles" size={20} color={colors.black} />
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      <BottomNav activeTab={activeTab} onTabPress={setActiveTab} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: { alignItems: 'center', paddingTop: 40, paddingBottom: 40 },
  logoContainer: { width: 56, height: 56, borderRadius: 16, backgroundColor: colors.white05, borderWidth: 1, borderColor: colors.border, justifyContent: 'center', alignItems: 'center', marginBottom: 16 },
  title: { fontSize: 36, fontWeight: 'bold', color: colors.white, letterSpacing: 0 },
  subtitle: { fontSize: 14, color: colors.white60, marginTop: 4 },
  content: { flex: 1, paddingHorizontal: 24, justifyContent: 'center' },
  inputContainer: { backgroundColor: colors.black40, borderRadius: 24, borderWidth: 1, borderColor: colors.border, marginBottom: 24, position: 'relative' },
  textInput: { height: 160, padding: 24, fontSize: 16, color: colors.white, textAlignVertical: 'top' },
  charCount: { position: 'absolute', bottom: 16, right: 20, fontSize: 12, color: colors.white30 },
  optionsRow: { flexDirection: 'row', gap: 16, marginBottom: 24 },
  pickerContainer: { flex: 1, backgroundColor: colors.white05, borderRadius: 16, borderWidth: 1, borderColor: colors.border, paddingHorizontal: 12, paddingVertical: Platform.OS === 'ios' ? 0 : 4, justifyContent: 'center' },
  pickerLabel: { fontSize: 12, color: colors.white60, marginBottom: 4 },
  picker: { color: colors.white, height: 60 },
  iosPickerButton: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 12, backgroundColor: colors.white05, borderRadius: 12 },
  iosPickerText: { fontSize: 16, color: colors.white },
  modalOverlay: { flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.5)' },
  modalContent: { backgroundColor: colors.background, paddingBottom: 40 },
  generateButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, backgroundColor: colors.white, borderRadius: 24, paddingVertical: 20, paddingHorizontal: 32, shadowColor: colors.white, shadowOffset: { width: 0, height: 0 }, shadowOpacity: 0.3, shadowRadius: 20, elevation: 10 },
  generateButtonDisabled: { opacity: 0.5 },
  generateButtonText: { fontSize: 18, fontWeight: 'bold', color: colors.black },
  generatingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: 32 },
  circleContainer: { width: 128, height: 128, justifyContent: 'center', alignItems: 'center' },
  circleOuter: { width: 128, height: 128, borderRadius: 64, borderWidth: 4, borderColor: colors.white10, justifyContent: 'center', alignItems: 'center' },
  circleInner: { width: 100, height: 100, borderRadius: 50, backgroundColor: colors.primary, justifyContent: 'center', alignItems: 'center' },
  generatingTitle: { fontSize: 24, fontWeight: 'bold', color: colors.white },
  stepText: { fontSize: 14, color: colors.indigo300, height: 20 },
  progressBar: { width: '100%', height: 6, backgroundColor: colors.white05, borderRadius: 3, overflow: 'hidden', paddingHorizontal: 24 },
  progressFill: { height: '100%', backgroundColor: colors.primary, borderRadius: 3 },
});

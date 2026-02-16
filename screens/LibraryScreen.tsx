import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import BottomNav from '../components/BottomNav';
import { colors } from '../constants/colors';

interface Essay {
  id: string;
  title: string;
  preview: string;
  date: string;
  grade: string;
  wordCount: number;
  subject: string;
}

interface LibraryScreenProps {}

const essays: Essay[] = [
  {
    id: '1',
    title: 'The Impact of AI on Modern Education',
    preview: 'Artificial Intelligence is reshaping the landscape of education by personalizing learning...',
    date: 'Feb 14, 2024',
    grade: 'A+',
    wordCount: 2450,
    subject: 'Computer Science',
  },
  {
    id: '2',
    title: 'Sustainable Urban Planning',
    preview: 'As urbanization accelerates, the need for sustainable city planning becomes critical...',
    date: 'Feb 10, 2024',
    grade: 'A',
    wordCount: 1800,
    subject: 'Urban Studies',
  },
  {
    id: '3',
    title: 'History of Renaissance Art',
    preview: 'The Renaissance period marked a distinct transition from medieval to early modern...',
    date: 'Feb 05, 2024',
    grade: 'B+',
    wordCount: 3100,
    subject: 'Art History',
  },
];

export default function LibraryScreen({}: LibraryScreenProps) {
  const fadeAnims = useRef(essays.map(() => new Animated.Value(0))).current;
  const [activeTab, setActiveTab] = useState<'library' | 'generate' | 'settings'>('library');

  useEffect(() => {
    fadeAnims.forEach((anim, index) => {
      Animated.timing(anim, {
        toValue: 1,
        duration: 400,
        delay: index * 100,
        useNativeDriver: true,
      }).start();
    });
  }, []);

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
            <Text style={styles.title}>Library</Text>
            <TouchableOpacity style={styles.searchButton}>
              <Ionicons name="search" size={20} color={colors.white70} />
            </TouchableOpacity>
          </View>

          <View style={styles.grid}>
            {essays.map((essay, index) => (
              <Animated.View
                key={essay.id}
                style={[
                  styles.card,
                  index === 0 ? styles.cardSmall : styles.cardLarge,
                  { opacity: fadeAnims[index] },
                ]}
              >
                <View style={styles.cardHeader}>
                  <View style={styles.subjectBadge}>
                    <Text style={styles.subjectText}>{essay.subject}</Text>
                  </View>
                  {index === 0 && <Text style={styles.dateText}>{essay.date}</Text>}
                </View>

                <View style={styles.cardContent}>
                  <Text
                    style={[
                      styles.cardTitle,
                      index === 0 ? styles.cardTitleLarge : styles.cardTitleSmall,
                    ]}
                    numberOfLines={2}
                  >
                    {essay.title}
                  </Text>

                  {index === 0 && (
                    <Text style={styles.preview} numberOfLines={2}>
                      {essay.preview}
                    </Text>
                  )}
                </View>

                <View style={styles.cardFooter}>
                  <View style={styles.cardMeta}>
                    {index === 0 ? (
                      <>
                        <View style={styles.metaItem}>
                          <Ionicons name="pencil" size={12} color={colors.white40} />
                          <Text style={styles.metaText}>{essay.wordCount}w</Text>
                        </View>
                        <View style={styles.metaItem}>
                          <Ionicons name="school" size={12} color={colors.success80} />
                          <Text style={[styles.metaText, styles.gradeText]}>{essay.grade}</Text>
                        </View>
                      </>
                    ) : (
                      <View style={styles.metaItem}>
                        <Ionicons name="school" size={12} color={colors.success80} />
                        <Text style={[styles.metaText, styles.gradeText]}>{essay.grade}</Text>
                      </View>
                    )}
                  </View>
                  <Ionicons name="chevron-forward" size={12} color={colors.white30} />
                </View>
              </Animated.View>
            ))}

            <TouchableOpacity style={styles.loadMore}>
              <Text style={styles.loadMoreText}>Load more archives</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      {/* Закрепленный BottomNav */}
      <BottomNav activeTab={activeTab} onTabPress={setActiveTab} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 60,
    paddingBottom: 32,
  },
  title: { fontSize: 30, fontWeight: 'bold', color: colors.white },
  searchButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.white05,
    borderWidth: 1,
    borderColor: colors.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  grid: { gap: 16 },
  card: {
    backgroundColor: colors.white05,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 20,
    justifyContent: 'space-between',
  },
  cardLarge: { aspectRatio: 2 },
  cardSmall: { aspectRatio: 1 },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  subjectBadge: {
    backgroundColor: colors.indigo500 + '20',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.indigo500 + '30',
  },
  subjectText: { fontSize: 10, fontWeight: '600', color: colors.indigo300 },
  dateText: { fontSize: 12, color: colors.white40 },
  cardContent: { flex: 1 },
  cardTitle: { fontWeight: 'bold', color: colors.white },
  cardTitleLarge: { fontSize: 18, marginBottom: 8 },
  cardTitleSmall: { fontSize: 14, marginBottom: 4 },
  preview: { fontSize: 14, color: colors.white60 },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: colors.white05,
    marginTop: 'auto',
  },
  cardMeta: { flexDirection: 'row', gap: 12 },
  metaItem: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  metaText: { fontSize: 10, color: colors.white40 },
  gradeText: { color: colors.success80 },
  loadMore: {
    padding: 24,
    borderWidth: 1,
    borderColor: colors.white10,
    borderStyle: 'dashed',
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadMoreText: { fontSize: 14, fontWeight: '500', color: colors.white30 },
});

import React, { useState, useCallback } from 'react';
import {
  View, Text, StyleSheet, FlatList, StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
import { colors, PHASES } from '../theme';
import { getState, fmtDate, daysSince } from '../utils/storage';

export default function JournalScreen() {
  const [entries, setEntries] = useState([]);
  const [startDate, setStartDate] = useState(null);

  useFocusEffect(
    useCallback(() => {
      load();
    }, [])
  );

  async function load() {
    const s = await getState();
    if (s) {
      setEntries([...s.entries].reverse());
      setStartDate(s.startDate);
    }
  }

  function dayOf(dateStr) {
    if (!startDate) return '—';
    return daysSince(startDate, dateStr);
  }

  function renderEntry({ item }) {
    const phaseData = PHASES[item.phase] || PHASES[1];
    return (
      <View style={[s.entry, item.status === 'success' ? s.successBorder : s.failBorder]}>
        <View style={s.entryMeta}>
          <View>
            <Text style={s.entryDay}>Dia {dayOf(item.date)}</Text>
            <Text style={s.entryDate}>{fmtDate(item.date)}</Text>
          </View>
          <View style={[s.badge, item.status === 'success' ? s.badgeSuccess : s.badgeFail]}>
            <Text style={[s.badgeText, item.status === 'success' ? { color: colors.accent2 } : { color: colors.danger }]}>
              {item.status === 'success' ? '✓ MANTIVE' : '✗ FALHEI'}
            </Text>
          </View>
        </View>
        <Text style={s.phaseTag}>{phaseData.label}</Text>
        <Text style={s.entryNote}>{item.note}</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={s.safe}>
      <StatusBar barStyle="light-content" backgroundColor={colors.bg} />
      <View style={s.header}>
        <Text style={s.title}>Diário</Text>
        <Text style={s.subtitle}>{entries.length} {entries.length === 1 ? 'entrada' : 'entradas'}</Text>
      </View>
      {entries.length === 0 ? (
        <View style={s.empty}>
          <Text style={s.emptyText}>Nenhum registro ainda.</Text>
          <Text style={s.emptySubText}>Faça seu primeiro check-in.</Text>
        </View>
      ) : (
        <FlatList
          data={entries}
          keyExtractor={(item) => item.date}
          renderItem={renderEntry}
          contentContainerStyle={s.list}
        />
      )}
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  header: {
    padding: 20,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  title: {
    fontFamily: 'PlayfairDisplay_700Bold',
    fontSize: 28,
    color: colors.accent,
  },
  subtitle: {
    fontFamily: 'IBMPlexMono_400Regular',
    fontSize: 10,
    color: colors.text3,
    letterSpacing: 1,
    marginTop: 2,
  },
  list: { padding: 16, gap: 12 },
  entry: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderLeftWidth: 3,
    padding: 16,
  },
  successBorder: { borderLeftColor: colors.accent2 },
  failBorder: { borderLeftColor: colors.danger },
  entryMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 6,
  },
  entryDay: {
    fontFamily: 'PlayfairDisplay_700Bold',
    fontSize: 14,
    color: colors.text,
  },
  entryDate: {
    fontFamily: 'IBMPlexMono_400Regular',
    fontSize: 9,
    color: colors.text3,
    marginTop: 2,
  },
  badge: {
    borderWidth: 1,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  badgeSuccess: { borderColor: colors.accent2 },
  badgeFail: { borderColor: colors.danger },
  badgeText: {
    fontFamily: 'IBMPlexMono_500Medium',
    fontSize: 8,
    letterSpacing: 1,
  },
  phaseTag: {
    fontFamily: 'IBMPlexMono_400Regular',
    fontSize: 9,
    color: colors.text3,
    letterSpacing: 1,
    marginBottom: 8,
  },
  entryNote: {
    fontFamily: 'IBMPlexSans_400Regular',
    fontSize: 13,
    color: colors.text2,
    lineHeight: 20,
  },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  emptyText: {
    fontFamily: 'PlayfairDisplay_400Regular_Italic',
    fontSize: 18,
    color: colors.text3,
    marginBottom: 6,
  },
  emptySubText: {
    fontFamily: 'IBMPlexMono_400Regular',
    fontSize: 11,
    color: colors.text3,
    letterSpacing: 1,
  },
});

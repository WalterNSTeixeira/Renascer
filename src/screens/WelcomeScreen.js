import React from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, ScrollView, StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../theme';
import { todayStr, saveState } from '../utils/storage';

export default function WelcomeScreen({ onStart }) {
  async function handleStart() {
    const state = {
      startDate: todayStr(),
      entries: [],
    };
    await saveState(state);
    onStart();
  }

  return (
    <SafeAreaView style={s.safe}>
      <StatusBar barStyle="light-content" backgroundColor={colors.bg} />
      <ScrollView contentContainerStyle={s.container}>

        <View style={s.logoWrap}>
          <Text style={s.logo}>Renascer</Text>
          <Text style={s.tagline}>SUA JORNADA DE 61 DIAS</Text>
        </View>

        <View style={s.card}>
          <Text style={s.cardTitle}>Dia da Despedida</Text>
          <Text style={s.cardBody}>
            Este é o seu ponto de partida.{'\n\n'}
            Hoje é o último dia antes da jornada começar. Uma despedida consciente — não uma fraqueza, mas uma escolha.{'\n\n'}
            Amanhã, você começa a construir uma versão mais livre de você mesmo.
          </Text>
        </View>

        <View style={s.phases}>
          <Text style={s.phasesTitle}>A JORNADA</Text>
          {[
            { label: 'Fase 1 · 15 dias', desc: 'Pornografia proibida' },
            { label: 'Fase 2 · 15 dias', desc: 'Corte visual total' },
            { label: 'Fase 3 · 30 dias', desc: 'Máx. 1x por dia' },
            { label: 'Fase 4 · 30 dias', desc: 'Dia sim, dia não' },
          ].map((p, i) => (
            <View key={i} style={s.phaseRow}>
              <View style={s.phaseNum}>
                <Text style={s.phaseNumText}>{i + 1}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={s.phaseLabel}>{p.label}</Text>
                <Text style={s.phaseDesc}>{p.desc}</Text>
              </View>
            </View>
          ))}
        </View>

        <View style={s.ruleCard}>
          <Text style={s.ruleTitle}>⚠ REGRA IMPORTANTE</Text>
          <Text style={s.ruleText}>
            Se você falhar em qualquer dia, o protocolo te recua uma fase. Seu diário é preservado — mas você recomeça da fase anterior. Honestidade é tudo aqui.
          </Text>
        </View>

        <TouchableOpacity style={s.startBtn} onPress={handleStart} activeOpacity={0.8}>
          <Text style={s.startBtnText}>COMEÇAR AMANHÃ →</Text>
        </TouchableOpacity>

        <Text style={s.footer}>
          Todos os dados ficam apenas no seu dispositivo.
        </Text>

      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  container: { padding: 24, paddingBottom: 48 },
  logoWrap: { alignItems: 'center', paddingVertical: 36 },
  logo: {
    fontFamily: 'PlayfairDisplay_700Bold',
    fontSize: 40,
    color: colors.accent,
    letterSpacing: 2,
  },
  tagline: {
    fontFamily: 'IBMPlexMono_400Regular',
    fontSize: 10,
    color: colors.text3,
    letterSpacing: 4,
    marginTop: 6,
  },
  card: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.accent,
    borderLeftWidth: 3,
    padding: 20,
    marginBottom: 20,
  },
  cardTitle: {
    fontFamily: 'PlayfairDisplay_400Regular_Italic',
    fontSize: 20,
    color: colors.accent,
    marginBottom: 12,
  },
  cardBody: {
    fontFamily: 'IBMPlexSans_300Light',
    fontSize: 14,
    color: colors.text2,
    lineHeight: 22,
  },
  phases: { marginBottom: 20 },
  phasesTitle: {
    fontFamily: 'IBMPlexMono_400Regular',
    fontSize: 10,
    color: colors.text3,
    letterSpacing: 3,
    marginBottom: 12,
  },
  phaseRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 14,
    gap: 14,
  },
  phaseNum: {
    width: 32,
    height: 32,
    borderWidth: 1,
    borderColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  phaseNumText: {
    fontFamily: 'PlayfairDisplay_700Bold',
    fontSize: 16,
    color: colors.accent,
  },
  phaseLabel: {
    fontFamily: 'IBMPlexMono_500Medium',
    fontSize: 12,
    color: colors.text,
    marginBottom: 2,
  },
  phaseDesc: {
    fontFamily: 'IBMPlexSans_300Light',
    fontSize: 12,
    color: colors.text3,
  },
  ruleCard: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.danger,
    borderLeftWidth: 3,
    padding: 16,
    marginBottom: 24,
  },
  ruleTitle: {
    fontFamily: 'IBMPlexMono_500Medium',
    fontSize: 11,
    color: colors.danger,
    marginBottom: 8,
    letterSpacing: 1,
  },
  ruleText: {
    fontFamily: 'IBMPlexSans_300Light',
    fontSize: 13,
    color: colors.text2,
    lineHeight: 20,
  },
  startBtn: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: colors.accent,
    padding: 16,
    alignItems: 'center',
    marginBottom: 20,
  },
  startBtnText: {
    fontFamily: 'IBMPlexMono_500Medium',
    fontSize: 13,
    color: colors.accent,
    letterSpacing: 2,
  },
  footer: {
    fontFamily: 'IBMPlexMono_400Regular',
    fontSize: 10,
    color: colors.text3,
    textAlign: 'center',
    letterSpacing: 1,
  },
});

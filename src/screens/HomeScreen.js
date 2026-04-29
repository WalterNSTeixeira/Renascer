import React, { useState, useCallback } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  StatusBar, Modal, Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
import { colors, PHASES, TOTAL_DAYS } from '../theme';
import {
  getState, saveState, todayStr, fmtDate,
  daysSince, getCurrentPhase, calcStreak, isYesDay,
} from '../utils/storage';

export default function HomeScreen({ navigation }) {
  const [state, setState] = useState(null);
  const [showResetModal, setShowResetModal] = useState(false);

  useFocusEffect(
    useCallback(() => {
      load();
    }, [])
  );

  async function load() {
    const s = await getState();
    setState(s);
  }

  if (!state) return null;

  const today = todayStr();
  const dayNum = daysSince(state.startDate);
  const phase = getCurrentPhase(dayNum);
  const phaseData = PHASES[phase];
  const streak = calcStreak(state.entries);
  const pct = Math.min(100, Math.round((dayNum / TOTAL_DAYS) * 100));
  const daysLeft = Math.max(0, TOTAL_DAYS - dayNum);
  const todayEntry = state.entries.find(e => e.date === today);

  // Phase 4 alternating hint
  let alertMsg = phaseData.alertMsg;
  if (phase === 4) {
    const yes = isYesDay(dayNum);
    alertMsg = `Hoje é um dia ${yes ? 'SIM ✓ — Permitido (1x)' : 'NÃO ✗ — Proibido'}.`;
  }

  async function handleReset() {
    const { resetState } = await import('../utils/storage');
    await resetState();
    setShowResetModal(false);
    navigation.replace('Welcome');
  }

  const phaseColors = [colors.accent, colors.accent, colors.accent2, colors.accent2, colors.accent];

  return (
    <SafeAreaView style={s.safe}>
      <StatusBar barStyle="light-content" backgroundColor={colors.bg} />
      <ScrollView contentContainerStyle={s.container}>

        {/* Header */}
        <View style={s.header}>
          <Text style={s.logo}>Renascer</Text>
          <Text style={s.tagline}>SUA JORNADA</Text>
        </View>

        {/* Phase banner */}
        <View style={[s.phaseBanner, { borderLeftColor: phaseColors[phase] }]}>
          <Text style={[s.phaseLabel, { color: phaseColors[phase] }]}>{phaseData.label}</Text>
          <Text style={s.phaseName}>{phaseData.name}</Text>
          <Text style={s.phaseDesc}>{phaseData.desc}</Text>
        </View>

        {/* Counters */}
        <View style={s.counters}>
          {[
            { num: dayNum, lbl: 'Dia atual' },
            { num: streak, lbl: 'Sequência' },
            { num: daysLeft, lbl: 'Restantes' },
          ].map((c, i) => (
            <View key={i} style={s.counterCard}>
              <Text style={s.counterNum}>{c.num}</Text>
              <Text style={s.counterLbl}>{c.lbl}</Text>
            </View>
          ))}
        </View>

        {/* Progress */}
        <View style={s.progressWrap}>
          <View style={s.progressHeader}>
            <Text style={s.progressTitle}>PROGRESSO TOTAL</Text>
            <Text style={s.progressPct}>{pct}%</Text>
          </View>
          <View style={s.progressTrack}>
            <View style={[s.progressFill, { width: `${pct}%` }]} />
          </View>
        </View>

        {/* Phase timeline */}
        <View style={s.timeline}>
          {['D0','15d','15d','30d','30d'].map((lbl, i) => {
            let style = s.tlFuture;
            if (i < phase) style = s.tlDone;
            if (i === phase) style = s.tlActive;
            return (
              <View key={i} style={[s.tlCell, style]}>
                <Text style={[s.tlNum, i === phase && { color: colors.accent }]}>{lbl}</Text>
              </View>
            );
          })}
        </View>

        {/* Alert */}
        {alertMsg && (
          <View style={[s.alert, phaseData.alertType === 'warning' ? s.alertWarn : s.alertInfo]}>
            <Text style={[s.alertText, phaseData.alertType === 'warning' ? { color: colors.accent } : { color: colors.accent2 }]}>
              {alertMsg}
            </Text>
          </View>
        )}

        {/* Daily check-in */}
        {todayEntry ? (
          <View style={[s.checkedCard, todayEntry.status === 'success' ? s.successBorder : s.failBorder]}>
            <Text style={s.checkedIcon}>{todayEntry.status === 'success' ? '✓' : '✗'}</Text>
            <Text style={s.checkedMsg}>
              {todayEntry.status === 'success' ? 'Você manteve hoje.' : 'Você falhou hoje.'}
            </Text>
            <Text style={s.checkedSub}>Check-in registrado · {fmtDate(today)}</Text>
          </View>
        ) : (
          <TouchableOpacity
            style={s.checkBtn}
            onPress={() => navigation.navigate('CheckIn')}
            activeOpacity={0.8}
          >
            <Text style={s.checkBtnTitle}>CHECK-IN DE HOJE</Text>
            <Text style={s.checkBtnSub}>{phaseData.question}</Text>
            <Text style={s.checkBtnArrow}>Registrar →</Text>
          </TouchableOpacity>
        )}

        {/* Reset */}
        <TouchableOpacity
          style={s.resetBtn}
          onPress={() => setShowResetModal(true)}
          activeOpacity={0.7}
        >
          <Text style={s.resetBtnText}>⚠ Reiniciar toda a jornada</Text>
        </TouchableOpacity>

      </ScrollView>

      {/* Reset Modal */}
      <Modal visible={showResetModal} transparent animationType="fade">
        <View style={s.modalOverlay}>
          <View style={s.modal}>
            <Text style={s.modalTitle}>Reiniciar a jornada?</Text>
            <Text style={s.modalBody}>
              Todo seu progresso e diário serão apagados.{'\n\n'}
              <Text style={{ color: colors.text }}>Esta ação não pode ser desfeita.</Text>
              {'\n\n'}
              Lembre: recomeçar faz parte. Cada reinício é uma chance de ir mais longe.
            </Text>
            <View style={s.modalActions}>
              <TouchableOpacity
                style={[s.modalBtn, s.modalBtnGhost]}
                onPress={() => setShowResetModal(false)}
              >
                <Text style={s.modalBtnGhostText}>Cancelar</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[s.modalBtn, s.modalBtnDanger]}
                onPress={handleReset}
              >
                <Text style={s.modalBtnDangerText}>Sim, reiniciar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  container: { padding: 20, paddingBottom: 48 },

  header: { alignItems: 'center', paddingVertical: 24 },
  logo: {
    fontFamily: 'PlayfairDisplay_700Bold',
    fontSize: 32,
    color: colors.accent,
    letterSpacing: 2,
  },
  tagline: {
    fontFamily: 'IBMPlexMono_400Regular',
    fontSize: 9,
    color: colors.text3,
    letterSpacing: 4,
    marginTop: 4,
  },

  phaseBanner: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderLeftWidth: 3,
    padding: 16,
    marginBottom: 16,
  },
  phaseLabel: {
    fontFamily: 'IBMPlexMono_400Regular',
    fontSize: 10,
    letterSpacing: 2,
    marginBottom: 4,
  },
  phaseName: {
    fontFamily: 'PlayfairDisplay_700Bold',
    fontSize: 18,
    color: colors.text,
    marginBottom: 4,
  },
  phaseDesc: {
    fontFamily: 'IBMPlexSans_300Light',
    fontSize: 13,
    color: colors.text2,
    lineHeight: 18,
  },

  counters: { flexDirection: 'row', gap: 10, marginBottom: 16 },
  counterCard: {
    flex: 1,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 14,
    alignItems: 'center',
  },
  counterNum: {
    fontFamily: 'PlayfairDisplay_700Bold',
    fontSize: 30,
    color: colors.accent,
    lineHeight: 36,
  },
  counterLbl: {
    fontFamily: 'IBMPlexMono_400Regular',
    fontSize: 8,
    color: colors.text3,
    letterSpacing: 1,
    textTransform: 'uppercase',
    marginTop: 2,
  },

  progressWrap: { marginBottom: 16 },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  progressTitle: {
    fontFamily: 'IBMPlexMono_400Regular',
    fontSize: 9,
    color: colors.text3,
    letterSpacing: 2,
  },
  progressPct: {
    fontFamily: 'IBMPlexMono_400Regular',
    fontSize: 9,
    color: colors.accent,
  },
  progressTrack: {
    height: 3,
    backgroundColor: colors.surface2,
    borderRadius: 2,
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.accent,
    borderRadius: 2,
  },

  timeline: { flexDirection: 'row', marginBottom: 16, gap: 2 },
  tlCell: {
    flex: 1,
    padding: 8,
    alignItems: 'center',
    borderWidth: 1,
  },
  tlActive: {
    borderColor: colors.accent,
    backgroundColor: colors.surface,
  },
  tlDone: {
    borderColor: colors.accent2,
    backgroundColor: 'rgba(126,184,164,0.05)',
  },
  tlFuture: {
    borderColor: colors.border,
    opacity: 0.4,
  },
  tlNum: {
    fontFamily: 'IBMPlexMono_400Regular',
    fontSize: 10,
    color: colors.text2,
  },

  alert: {
    padding: 12,
    borderWidth: 1,
    marginBottom: 16,
  },
  alertWarn: {
    borderColor: colors.accent,
    backgroundColor: 'rgba(200,169,110,0.06)',
  },
  alertInfo: {
    borderColor: colors.accent2,
    backgroundColor: 'rgba(126,184,164,0.06)',
  },
  alertText: {
    fontFamily: 'IBMPlexSans_400Regular',
    fontSize: 12,
    lineHeight: 18,
  },

  checkBtn: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.accent,
    padding: 20,
    marginBottom: 12,
  },
  checkBtnTitle: {
    fontFamily: 'IBMPlexMono_500Medium',
    fontSize: 10,
    color: colors.accent,
    letterSpacing: 2,
    marginBottom: 6,
  },
  checkBtnSub: {
    fontFamily: 'PlayfairDisplay_400Regular',
    fontSize: 16,
    color: colors.text,
    marginBottom: 12,
    lineHeight: 22,
  },
  checkBtnArrow: {
    fontFamily: 'IBMPlexMono_400Regular',
    fontSize: 11,
    color: colors.accent,
  },

  checkedCard: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderLeftWidth: 3,
    padding: 20,
    alignItems: 'center',
    marginBottom: 12,
  },
  successBorder: { borderLeftColor: colors.accent2 },
  failBorder: { borderLeftColor: colors.danger },
  checkedIcon: {
    fontFamily: 'PlayfairDisplay_700Bold',
    fontSize: 28,
    color: colors.accent2,
    marginBottom: 4,
  },
  checkedMsg: {
    fontFamily: 'PlayfairDisplay_400Regular',
    fontSize: 16,
    color: colors.text2,
    marginBottom: 4,
  },
  checkedSub: {
    fontFamily: 'IBMPlexMono_400Regular',
    fontSize: 10,
    color: colors.text3,
  },

  resetBtn: {
    borderWidth: 1,
    borderColor: colors.danger,
    padding: 14,
    alignItems: 'center',
    marginTop: 8,
  },
  resetBtnText: {
    fontFamily: 'IBMPlexMono_400Regular',
    fontSize: 11,
    color: colors.danger,
    letterSpacing: 1,
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.85)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  modal: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 28,
    width: '100%',
  },
  modalTitle: {
    fontFamily: 'PlayfairDisplay_700Bold',
    fontSize: 20,
    color: colors.accent,
    marginBottom: 12,
  },
  modalBody: {
    fontFamily: 'IBMPlexSans_300Light',
    fontSize: 14,
    color: colors.text2,
    lineHeight: 22,
    marginBottom: 24,
  },
  modalActions: { flexDirection: 'row', gap: 10 },
  modalBtn: {
    flex: 1,
    padding: 14,
    alignItems: 'center',
    borderWidth: 1,
  },
  modalBtnGhost: { borderColor: colors.border },
  modalBtnGhostText: {
    fontFamily: 'IBMPlexMono_400Regular',
    fontSize: 11,
    color: colors.text2,
  },
  modalBtnDanger: { borderColor: colors.danger },
  modalBtnDangerText: {
    fontFamily: 'IBMPlexMono_400Regular',
    fontSize: 11,
    color: colors.danger,
  },
});

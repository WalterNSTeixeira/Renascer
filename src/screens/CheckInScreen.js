import React, { useState, useEffect } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  TextInput, StatusBar, Modal, KeyboardAvoidingView, Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, PHASES } from '../theme';
import {
  getState, saveState, todayStr, fmtDate,
  daysSince, getCurrentPhase, isYesDay, applyPenalty,
} from '../utils/storage';

export default function CheckInScreen({ navigation }) {
  const [state, setState] = useState(null);
  const [selected, setSelected] = useState(null);
  const [note, setNote] = useState('');
  const [showFailModal, setShowFailModal] = useState(false);
  const [pendingState, setPendingState] = useState(null);

  useEffect(() => {
    load();
  }, []);

  async function load() {
    const s = await getState();
    setState(s);
  }

  if (!state) return null;

  const today = todayStr();
  const dayNum = daysSince(state.startDate);
  const phase = getCurrentPhase(dayNum);
  const phaseData = PHASES[phase];

  // Already checked?
  const todayEntry = state.entries.find(e => e.date === today);
  if (todayEntry) {
    navigation.goBack();
    return null;
  }

  let alertMsg = phaseData.alertMsg;
  if (phase === 4) {
    const yes = isYesDay(dayNum);
    alertMsg = `Hoje é um dia ${yes ? 'SIM ✓ — Permitido (1x)' : 'NÃO ✗ — Proibido'}.`;
  }

  async function handleSave() {
    if (!selected) {
      alert('Selecione se você manteve ou falhou hoje.');
      return;
    }
    if (!note.trim()) {
      alert('Escreva seu relato do dia antes de salvar.');
      return;
    }

    const newEntry = {
      date: today,
      status: selected,
      note: note.trim(),
      phase,
    };

    const newState = {
      ...state,
      entries: [...state.entries, newEntry],
    };

    if (selected === 'fail') {
      setPendingState(newState);
      setShowFailModal(true);
    } else {
      await saveState(newState);
      navigation.goBack();
    }
  }

  async function acceptPenalty() {
    const penalized = applyPenalty(pendingState);
    await saveState(penalized);
    setShowFailModal(false);
    navigation.goBack();
  }

  const prevPhaseName = PHASES[Math.max(1, phase - 1)].name;

  return (
    <SafeAreaView style={s.safe}>
      <StatusBar barStyle="light-content" backgroundColor={colors.bg} />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={s.container}>

          {/* Back */}
          <TouchableOpacity onPress={() => navigation.goBack()} style={s.back}>
            <Text style={s.backText}>← Voltar</Text>
          </TouchableOpacity>

          <Text style={s.screenTitle}>Check-in de Hoje</Text>
          <Text style={s.dateText}>{fmtDate(today)} · {phaseData.label}</Text>

          {/* Alert */}
          {alertMsg && (
            <View style={[s.alert, phaseData.alertType === 'warning' ? s.alertWarn : s.alertInfo]}>
              <Text style={[s.alertText, phaseData.alertType === 'warning' ? { color: colors.accent } : { color: colors.accent2 }]}>
                {alertMsg}
              </Text>
            </View>
          )}

          {/* Question */}
          <Text style={s.question}>{phaseData.question}</Text>

          {/* Yes / No */}
          <View style={s.btnRow}>
            <TouchableOpacity
              style={[s.choiceBtn, s.successBtn, selected === 'success' && s.successActive]}
              onPress={() => setSelected('success')}
              activeOpacity={0.8}
            >
              <Text style={[s.choiceBtnText, { color: colors.accent2 }]}>✓  Sim, mantive</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[s.choiceBtn, s.failBtn, selected === 'fail' && s.failActive]}
              onPress={() => setSelected('fail')}
              activeOpacity={0.8}
            >
              <Text style={[s.choiceBtnText, { color: colors.danger }]}>✗  Falhei hoje</Text>
            </TouchableOpacity>
          </View>

          {/* Journal */}
          <Text style={s.journalLabel}>RELATO DO DIA *</Text>
          <TextInput
            style={s.textarea}
            multiline
            numberOfLines={6}
            placeholder="Como foi hoje? O que sentiu? O que fez diferente?..."
            placeholderTextColor={colors.text3}
            value={note}
            onChangeText={setNote}
            textAlignVertical="top"
          />

          {/* Save */}
          <TouchableOpacity style={s.saveBtn} onPress={handleSave} activeOpacity={0.8}>
            <Text style={s.saveBtnText}>SALVAR DIA →</Text>
          </TouchableOpacity>

        </ScrollView>
      </KeyboardAvoidingView>

      {/* Fail Modal */}
      <Modal visible={showFailModal} transparent animationType="fade">
        <View style={s.modalOverlay}>
          <View style={s.modal}>
            <Text style={s.modalTitle}>Você falhou hoje.</Text>
            <Text style={s.modalBody}>
              Não é o fim — cada queda faz parte da jornada.{'\n\n'}
              Mas o protocolo exige honestidade: você vai recuar para a{' '}
              <Text style={{ color: colors.text }}>Fase {Math.max(1, phase - 1)} — {prevPhaseName}</Text>.
              {'\n\n'}
              Seu diário é mantido. A memória das batalhas pertence a você.
            </Text>
            <TouchableOpacity style={s.acceptBtn} onPress={acceptPenalty} activeOpacity={0.8}>
              <Text style={s.acceptBtnText}>ACEITO A CONSEQUÊNCIA</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  container: { padding: 20, paddingBottom: 60 },

  back: { marginBottom: 20 },
  backText: {
    fontFamily: 'IBMPlexMono_400Regular',
    fontSize: 12,
    color: colors.text3,
  },

  screenTitle: {
    fontFamily: 'PlayfairDisplay_700Bold',
    fontSize: 26,
    color: colors.text,
    marginBottom: 4,
  },
  dateText: {
    fontFamily: 'IBMPlexMono_400Regular',
    fontSize: 10,
    color: colors.text3,
    letterSpacing: 1,
    marginBottom: 20,
  },

  alert: {
    padding: 12,
    borderWidth: 1,
    marginBottom: 20,
  },
  alertWarn: { borderColor: colors.accent, backgroundColor: 'rgba(200,169,110,0.06)' },
  alertInfo: { borderColor: colors.accent2, backgroundColor: 'rgba(126,184,164,0.06)' },
  alertText: {
    fontFamily: 'IBMPlexSans_400Regular',
    fontSize: 13,
    lineHeight: 18,
  },

  question: {
    fontFamily: 'PlayfairDisplay_400Regular_Italic',
    fontSize: 18,
    color: colors.text,
    lineHeight: 26,
    marginBottom: 20,
  },

  btnRow: { flexDirection: 'row', gap: 10, marginBottom: 24 },
  choiceBtn: {
    flex: 1,
    padding: 14,
    borderWidth: 1,
    alignItems: 'center',
  },
  successBtn: { borderColor: colors.accent2 },
  successActive: { backgroundColor: 'rgba(126,184,164,0.15)' },
  failBtn: { borderColor: colors.danger },
  failActive: { backgroundColor: 'rgba(201,110,110,0.15)' },
  choiceBtnText: {
    fontFamily: 'IBMPlexMono_500Medium',
    fontSize: 11,
    letterSpacing: 1,
  },

  journalLabel: {
    fontFamily: 'IBMPlexMono_400Regular',
    fontSize: 9,
    color: colors.text3,
    letterSpacing: 2,
    marginBottom: 8,
  },
  textarea: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    color: colors.text,
    fontFamily: 'IBMPlexSans_400Regular',
    fontSize: 14,
    padding: 14,
    minHeight: 130,
    marginBottom: 20,
    lineHeight: 22,
  },

  saveBtn: {
    borderWidth: 1,
    borderColor: colors.accent,
    padding: 16,
    alignItems: 'center',
  },
  saveBtnText: {
    fontFamily: 'IBMPlexMono_500Medium',
    fontSize: 13,
    color: colors.accent,
    letterSpacing: 2,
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
    borderColor: colors.danger,
    padding: 28,
    width: '100%',
  },
  modalTitle: {
    fontFamily: 'PlayfairDisplay_700Bold',
    fontSize: 22,
    color: colors.danger,
    marginBottom: 12,
  },
  modalBody: {
    fontFamily: 'IBMPlexSans_300Light',
    fontSize: 14,
    color: colors.text2,
    lineHeight: 22,
    marginBottom: 24,
  },
  acceptBtn: {
    borderWidth: 1,
    borderColor: colors.accent,
    padding: 14,
    alignItems: 'center',
  },
  acceptBtnText: {
    fontFamily: 'IBMPlexMono_500Medium',
    fontSize: 12,
    color: colors.accent,
    letterSpacing: 1,
  },
});

import AsyncStorage from '@react-native-async-storage/async-storage';
import { PHASES } from '../theme';

const KEY = 'renascer_v2';

export async function getState() {
  try {
    const raw = await AsyncStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export async function saveState(state) {
  await AsyncStorage.setItem(KEY, JSON.stringify(state));
}

export async function resetState() {
  await AsyncStorage.removeItem(KEY);
}

export function todayStr() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function fmtDate(str) {
  const [y, m, d] = str.split('-');
  const months = ['Jan','Fev','Mar','Abr','Mai','Jun','Jul','Ago','Set','Out','Nov','Dez'];
  return `${parseInt(d)} de ${months[parseInt(m) - 1]} de ${y}`;
}

export function daysSince(startStr, endStr) {
  const start = new Date(startStr + 'T00:00:00');
  const end = endStr
    ? new Date(endStr + 'T00:00:00')
    : new Date(new Date().toDateString());
  return Math.max(0, Math.floor((end - start) / 86400000));
}

export function addDays(dateStr, n) {
  const d = new Date(dateStr + 'T00:00:00');
  d.setDate(d.getDate() + n);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function getCurrentPhase(dayNum) {
  if (dayNum === 0) return 0;
  if (dayNum <= 15) return 1;
  if (dayNum <= 30) return 2;
  if (dayNum <= 60) return 3;
  return 4;
}

export function calcStreak(entries) {
  if (!entries.length) return 0;
  const sorted = [...entries].sort((a, b) => b.date.localeCompare(a.date));
  let streak = 0;
  for (const e of sorted) {
    if (e.status === 'success') streak++;
    else break;
  }
  return streak;
}

export function applyPenalty(state) {
  const entries = state.entries;
  const lastFail = [...entries].reverse().find(e => e.status === 'fail');
  if (!lastFail) return state;

  const failPhase = lastFail.phase;
  const newPhase = Math.max(1, failPhase - 1);
  const phaseStartDays = [0, 1, 16, 31, 61];
  const targetDay = phaseStartDays[newPhase];
  const newStart = addDays(todayStr(), -targetDay);

  return { ...state, startDate: newStart };
}

export function isYesDay(dayNum) {
  return dayNum % 2 === 1;
}

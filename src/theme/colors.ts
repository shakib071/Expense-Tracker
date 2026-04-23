export interface Theme {
  bg: string;
  card: string;
  border: string;
  text: string;
  subtext: string;
  accent: string;
  accentSoft: string;
  avatarBg: string;
  statCard: string;
  rowBg: string;
  switchTrackFalse: string;
  danger: string;
}

export const DARK: Theme = {
  bg: '#0F1923',
  card: '#1A2535',
  border: '#243044',
  text: '#FFFFFF',
  subtext: '#8A9BB5',
  accent: '#4B9EFF',
  accentSoft: 'rgba(75,158,255,0.15)',
  avatarBg: '#4B9EFF',
  statCard: '#243044',
  rowBg: '#1A2535',
  switchTrackFalse: '#334155',
  danger: '#FF5C6A',
};

export const LIGHT: Theme = {
  bg: '#F0F4FA',
  card: '#FFFFFF',
  border: '#E2E8F0',
  text: '#0F1923',
  subtext: '#64748B',
  accent: '#3B82F6',
  accentSoft: 'rgba(59,130,246,0.10)',
  avatarBg: '#3B82F6',
  statCard: '#EBF2FF',
  rowBg: '#FFFFFF',
  switchTrackFalse: '#CBD5E1',
  danger: '#EF4444',
};
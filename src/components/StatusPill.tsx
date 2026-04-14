import { StyleSheet, Text, View } from 'react-native';
import { theme } from '../theme';

type Tone = 'neutral' | 'success' | 'warning' | 'danger' | 'primary';

type StatusPillProps = {
  label: string;
  tone?: Tone;
};

const toneColors: Record<Tone, { bg: string; text: string; border: string }> = {
  neutral: { bg: '#F4F3FA', text: theme.colors.text, border: '#E4E2EF' },
  success: { bg: '#E9F9F1', text: theme.colors.success, border: '#CFF0E0' },
  warning: { bg: '#FFF4DF', text: theme.colors.warning, border: '#FCE2B7' },
  danger: { bg: '#FFE8EE', text: theme.colors.danger, border: '#FACCD7' },
  primary: { bg: theme.colors.primarySoft, text: theme.colors.primaryDark, border: '#D7CFFF' },
};

export const StatusPill = ({ label, tone = 'neutral' }: StatusPillProps) => (
  <View style={[styles.pill, { backgroundColor: toneColors[tone].bg, borderColor: toneColors[tone].border }]}>
    <Text style={[styles.text, { color: toneColors[tone].text }]}>{label}</Text>
  </View>
);

const styles = StyleSheet.create({
  pill: {
    alignSelf: 'flex-start',
    borderRadius: theme.radii.pill,
    borderWidth: 1,
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: 6,
  },
  text: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.1,
  },
});

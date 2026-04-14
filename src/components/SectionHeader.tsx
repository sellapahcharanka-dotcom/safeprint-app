import { StyleSheet, Text, View } from 'react-native';
import { theme } from '../theme';

type SectionHeaderProps = {
  title: string;
  subtitle?: string;
  compact?: boolean;
};

export const SectionHeader = ({ title, subtitle, compact = false }: SectionHeaderProps) => {
  return (
    <View style={[styles.container, compact && styles.compact]}>
      <Text style={styles.title}>{title}</Text>
      {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    gap: theme.spacing.xs,
    marginBottom: theme.spacing.md,
  },
  compact: {
    marginBottom: theme.spacing.sm,
  },
  title: {
    fontSize: theme.typography.section,
    fontWeight: '700',
    color: theme.colors.text,
    letterSpacing: -0.2,
  },
  subtitle: {
    color: theme.colors.textMuted,
    fontSize: 14,
    lineHeight: 20,
  },
});

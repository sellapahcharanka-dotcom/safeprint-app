import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { getHomeContactsPreview, contacts, deviceState, productState } from '../constants/mockData';
import { Card } from '../components/Card';
import { ContactRow } from '../components/ContactRow';
import { SectionHeader } from '../components/SectionHeader';
import { getProductStatusLabel } from '../utils/uiHelpers';
import { StatusPill } from '../components/StatusPill';
import { DeviceStatusCard } from '../components/DeviceStatusCard';
import { theme } from '../theme';

export const HomeScreen = () => {
  const [silentMode, setSilentMode] = useState(productState.silentMode);
  const preview = useMemo(() => getHomeContactsPreview(3), []);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.hero}>
        <Text style={styles.heroTitle}>SafePrint</Text>
        <Text style={styles.heroSubtitle}>Alerte discrète, rapide et fiable pour vous protéger au quotidien.</Text>
        <StatusPill label={getProductStatusLabel(productState.status)} tone="primary" />
      </View>

      <Pressable style={styles.primaryPanicButton} onPress={() => console.log('Activer SafePrint')}>
        <Text style={styles.primaryPanicLabel}>Activer SafePrint</Text>
        <Text style={styles.primaryPanicHint}>Un seul geste pour prévenir vos proches</Text>
      </Pressable>

      <Card>
        <SectionHeader
          title="Contacts de confiance"
          subtitle={`Aperçu des contacts prioritaires · ${preview.length} affichés sur ${contacts.length} contacts enregistrés`}
          compact
        />
        {preview.map((contact) => (
          <ContactRow key={contact.id} contact={contact} showPriorityBadge />
        ))}
      </Card>

      <View style={styles.sectionGap}>
        <SectionHeader title="Appareils connectés" compact />
        <DeviceStatusCard device={deviceState} />
      </View>

      <Card>
        <SectionHeader title="Actions rapides" compact />
        <View style={styles.quickActions}>
          <Pressable style={styles.quickActionButton} onPress={() => console.log('Démarrer un trajet sécurisé')}>
            <Text style={styles.quickActionTitle}>Démarrer un trajet sécurisé</Text>
            <Text style={styles.quickActionText}>Partage de progression en direct</Text>
          </Pressable>
          <Pressable style={styles.quickActionButton} onPress={() => console.log('Aide et assistance')}>
            <Text style={styles.quickActionTitle}>Aide et assistance</Text>
            <Text style={styles.quickActionText}>Accès immédiat au support</Text>
          </Pressable>
        </View>
      </Card>

      <Card>
        <View style={styles.toggleRow}>
          <View style={styles.toggleTextWrap}>
            <Text style={styles.toggleTitle}>Mode silencieux / Alarme sonore</Text>
            <Text style={styles.toggleDesc}>{silentMode ? 'Mode silencieux actif' : 'Alarme sonore active'}</Text>
          </View>
          <Switch value={silentMode} onValueChange={setSilentMode} trackColor={{ true: theme.colors.primary, false: '#D1CEDF' }} />
        </View>
      </Card>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  content: {
    padding: theme.spacing.lg,
    gap: theme.spacing.lg,
    paddingBottom: theme.spacing.xxl,
  },
  hero: {
    gap: theme.spacing.sm,
  },
  heroTitle: {
    fontSize: theme.typography.title,
    fontWeight: '800',
    color: theme.colors.text,
    letterSpacing: -0.4,
  },
  heroSubtitle: {
    color: theme.colors.textMuted,
    fontSize: theme.typography.body,
    lineHeight: 21,
    marginBottom: theme.spacing.xs,
  },
  primaryPanicButton: {
    backgroundColor: theme.colors.primary,
    borderRadius: theme.radii.xl,
    paddingVertical: theme.spacing.xl,
    paddingHorizontal: theme.spacing.lg,
    alignItems: 'center',
    shadowColor: theme.colors.primaryDark,
    shadowOpacity: 0.3,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 8 },
    elevation: 6,
  },
  primaryPanicLabel: {
    color: '#FFF',
    fontSize: 22,
    fontWeight: '800',
    letterSpacing: 0.2,
  },
  primaryPanicHint: {
    color: '#EDEAFF',
    marginTop: theme.spacing.xs,
    fontSize: 13,
    fontWeight: '500',
  },
  sectionGap: {
    gap: theme.spacing.sm,
  },
  quickActions: {
    gap: theme.spacing.sm,
  },
  quickActionButton: {
    backgroundColor: theme.colors.surfaceSoft,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radii.md,
    padding: theme.spacing.md,
  },
  quickActionTitle: {
    color: theme.colors.primaryDark,
    fontWeight: '700',
    fontSize: 15,
  },
  quickActionText: {
    color: theme.colors.textMuted,
    marginTop: 3,
  },
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: theme.spacing.md,
  },
  toggleTextWrap: {
    flex: 1,
  },
  toggleTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: theme.colors.text,
  },
  toggleDesc: {
    marginTop: 4,
    color: theme.colors.textMuted,
  },
});

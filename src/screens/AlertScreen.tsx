import { useEffect, useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { AlertContactCard } from '../components/AlertContactCard';
import { Card } from '../components/Card';
import { SectionHeader } from '../components/SectionHeader';
import { StatusPill } from '../components/StatusPill';
import { alertState, contacts } from '../constants/mockData';
import { ProductStatus } from '../constants/types';
import { theme } from '../theme';
import { formatDelaySeconds } from '../utils/uiHelpers';

export const AlertScreen = () => {
  const [elapsed, setElapsed] = useState(Math.floor((Date.now() - new Date(alertState.triggeredAtIso).getTime()) / 1000));
  const [productStatus, setProductStatus] = useState<ProductStatus>('ALERTE_DECLENCHEE');

  useEffect(() => {
    const timer = setInterval(() => {
      setElapsed(Math.floor((Date.now() - new Date(alertState.triggeredAtIso).getTime()) / 1000));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const alertedContacts = useMemo(
    () =>
      alertState.alertedContacts
        .map((item) => {
          const contact = contacts.find((entry) => entry.id === item.contactId);
          return contact ? { ...item, contact } : null;
        })
        .filter((item): item is NonNullable<typeof item> => item !== null),
    [],
  );

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Card style={styles.successHeaderCard}>
        <Text style={styles.successTitle}>Alerte envoyée avec succès</Text>
        <Text style={styles.successSubtitle}>Vos contacts sont notifiés. Le suivi en direct est actif.</Text>
        <Text style={styles.timerValue}>{formatDelaySeconds(elapsed)}</Text>
        <Text style={styles.timerLabel}>Depuis le déclenchement</Text>
        <View style={styles.badges}>
          <StatusPill label="Suivi en direct actif" tone={alertState.liveTracking ? 'success' : 'warning'} />
          <StatusPill label="Enregistrement en cours" tone="primary" />
        </View>
        {alertState.networkWeak ? <Text style={styles.warning}>⚠️ Réseau faible : la remontée peut être ralentie.</Text> : null}
      </Card>

      <Card>
        <SectionHeader title="Position en temps réel" compact />
        <View style={styles.mapMock}>
          <View style={styles.pulseOuter}>
            <View style={styles.pulseMiddle}>
              <View style={styles.pulseInner} />
            </View>
          </View>
          <Text style={styles.mapText}>Latitude 48.8566 · Longitude 2.3522</Text>
          <Text style={styles.mapCaption}>Pulsation active simulée autour de la position</Text>
        </View>
      </Card>

      <View style={styles.sectionList}>
        <SectionHeader title="Contacts alertés" subtitle={`${alertedContacts.length} contact(s) informé(s)`} compact />
        {alertedContacts.map((item) => (
          <AlertContactCard
            key={item.contact.id}
            contact={item.contact}
            status={item.status}
            channels={item.channels.join(' + ')}
          />
        ))}
      </View>

      <Card>
        <SectionHeader title="Actions immédiates" compact />
        <View style={styles.actionsRow}>
          <Pressable style={styles.actionButton} onPress={() => console.log('CALL')}>
            <Text style={styles.actionText}>Appeler</Text>
          </Pressable>
          <Pressable style={styles.actionButton} onPress={() => console.log('ROUTE')}>
            <Text style={styles.actionText}>Itinéraire</Text>
          </Pressable>
        </View>
        <View style={styles.actionsRow}>
          <Pressable style={styles.actionButton} onPress={() => console.log('EMERGENCY_SERVICES')}>
            <Text style={styles.actionText}>Services d’urgence</Text>
          </Pressable>
          <Pressable
            style={[styles.actionButton, styles.safeButton]}
            onPress={() => {
              setProductStatus('INCIDENT_CLOTURE');
              console.log('Je suis en sécurité');
            }}
          >
            <Text style={[styles.actionText, styles.safeText]}>Je suis en sécurité</Text>
          </Pressable>
        </View>
        <Text style={styles.localStatus}>État local: {productStatus === 'INCIDENT_CLOTURE' ? 'Incident clôturé' : 'Alerte déclenchée'}</Text>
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
  successHeaderCard: {
    backgroundColor: '#F4F1FF',
    borderColor: '#D9CEFF',
  },
  successTitle: {
    color: theme.colors.primaryDark,
    fontWeight: '800',
    fontSize: 22,
  },
  successSubtitle: {
    marginTop: theme.spacing.xs,
    color: theme.colors.textMuted,
    fontSize: 14,
  },
  timerValue: {
    marginTop: theme.spacing.md,
    fontSize: 46,
    fontWeight: '800',
    color: theme.colors.text,
    letterSpacing: 1,
  },
  timerLabel: {
    marginTop: 2,
    color: theme.colors.textMuted,
    fontSize: 13,
  },
  badges: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: theme.spacing.sm,
    marginTop: theme.spacing.md,
  },
  warning: {
    marginTop: theme.spacing.md,
    color: theme.colors.warning,
    fontWeight: '700',
  },
  mapMock: {
    minHeight: 190,
    borderRadius: theme.radii.md,
    backgroundColor: '#ECE8FF',
    alignItems: 'center',
    justifyContent: 'center',
    gap: theme.spacing.sm,
  },
  pulseOuter: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(105, 82, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pulseMiddle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: 'rgba(105, 82, 255, 0.35)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pulseInner: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: theme.colors.primary,
  },
  mapText: {
    color: theme.colors.text,
    fontWeight: '700',
    textAlign: 'center',
    paddingHorizontal: theme.spacing.md,
  },
  mapCaption: {
    color: theme.colors.textMuted,
    fontSize: 12,
  },
  sectionList: {
    gap: theme.spacing.sm,
  },
  actionsRow: {
    flexDirection: 'row',
    gap: theme.spacing.sm,
    marginBottom: theme.spacing.sm,
  },
  actionButton: {
    flex: 1,
    borderRadius: theme.radii.md,
    backgroundColor: theme.colors.primarySoft,
    paddingVertical: theme.spacing.md,
    alignItems: 'center',
  },
  actionText: {
    color: theme.colors.primaryDark,
    fontWeight: '700',
  },
  safeButton: {
    backgroundColor: '#EAF8F2',
  },
  safeText: {
    color: theme.colors.success,
  },
  localStatus: {
    marginTop: theme.spacing.sm,
    color: theme.colors.textMuted,
    textAlign: 'center',
    fontSize: 13,
  },
});

import { ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { useState } from 'react';
import { Card } from '../components/Card';
import { SectionHeader } from '../components/SectionHeader';
import { deviceState, productState } from '../constants/mockData';
import { theme } from '../theme';

export const SettingsScreen = () => {
  const [silentMode, setSilentMode] = useState(productState.silentMode);
  const [autoAlert, setAutoAlert] = useState(true);
  const [vibration, setVibration] = useState(true);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <SectionHeader title="Réglages" subtitle="Préférences d’alerte et informations matérielles." />

      <Card>
        <SectionHeader title="Préférences d’alerte" compact />
        <View style={styles.row}>
          <Text style={styles.rowText}>Détection automatique d’inactivité</Text>
          <Switch value={autoAlert} onValueChange={setAutoAlert} trackColor={{ true: theme.colors.primary, false: '#D1CEDF' }} />
        </View>
        <View style={styles.divider} />
        <View style={styles.row}>
          <Text style={styles.rowText}>Vibration renforcée</Text>
          <Switch value={vibration} onValueChange={setVibration} trackColor={{ true: theme.colors.primary, false: '#D1CEDF' }} />
        </View>
      </Card>

      <Card>
        <SectionHeader title="Mode sonore" compact />
        <View style={styles.row}>
          <View style={styles.rowTextWrap}>
            <Text style={styles.rowText}>Mode silencieux</Text>
            <Text style={styles.rowSubtext}>{silentMode ? 'Alerte discrète activée' : 'Alarme sonore activée'}</Text>
          </View>
          <Switch value={silentMode} onValueChange={setSilentMode} trackColor={{ true: theme.colors.primary, false: '#D1CEDF' }} />
        </View>
      </Card>

      <Card>
        <SectionHeader title="Infos appareil" compact />
        <View style={styles.metaRow}>
          <Text style={styles.metaLabel}>Boîtier</Text>
          <Text style={styles.metaValue}>{deviceState.boxName}</Text>
        </View>
        <View style={styles.metaRow}>
          <Text style={styles.metaLabel}>Batterie</Text>
          <Text style={styles.metaValue}>{deviceState.batteryPercent}%</Text>
        </View>
        <View style={styles.metaRow}>
          <Text style={styles.metaLabel}>Bluetooth</Text>
          <Text style={styles.metaValue}>{deviceState.bluetoothConnected ? 'Connecté' : 'Déconnecté'}</Text>
        </View>
        <View style={styles.metaRow}>
          <Text style={styles.metaLabel}>Réseau</Text>
          <Text style={styles.metaValue}>{deviceState.networkLabel}</Text>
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
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: theme.spacing.md,
  },
  rowTextWrap: {
    flex: 1,
  },
  rowText: {
    flex: 1,
    color: theme.colors.text,
    fontWeight: '600',
  },
  rowSubtext: {
    marginTop: 2,
    color: theme.colors.textMuted,
    fontSize: 12,
  },
  divider: {
    height: 1,
    backgroundColor: theme.colors.border,
    marginVertical: theme.spacing.md,
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: theme.spacing.sm,
    gap: theme.spacing.md,
  },
  metaLabel: {
    color: theme.colors.textMuted,
  },
  metaValue: {
    color: theme.colors.text,
    fontWeight: '700',
    flexShrink: 1,
    textAlign: 'right',
  },
});

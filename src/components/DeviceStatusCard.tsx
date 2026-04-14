import { StyleSheet, Text, View } from 'react-native';
import { DeviceState } from '../constants/types';
import { Card } from './Card';
import { StatusPill } from './StatusPill';
import { theme } from '../theme';

type DeviceStatusCardProps = {
  device: DeviceState;
};

const deviceLabel = {
  CONNECTED: 'Boîtier connecté',
  DISCONNECTED: 'Boîtier déconnecté',
  LOW_BATTERY: 'Batterie faible',
  SYNCING: 'Synchronisation',
} as const;

export const DeviceStatusCard = ({ device }: DeviceStatusCardProps) => {
  const tone = device.status === 'CONNECTED' ? 'success' : device.status === 'LOW_BATTERY' ? 'warning' : 'danger';

  return (
    <Card>
      <View style={styles.head}>
        <View>
          <Text style={styles.name}>{device.boxName}</Text>
          <Text style={styles.caption}>Matériel de sécurité principal</Text>
        </View>
        <StatusPill label={deviceLabel[device.status]} tone={tone} />
      </View>

      <View style={styles.metricsGrid}>
        <View style={styles.metricCard}>
          <Text style={styles.metricLabel}>Batterie</Text>
          <Text style={styles.metricValue}>{device.batteryPercent}%</Text>
        </View>
        <View style={styles.metricCard}>
          <Text style={styles.metricLabel}>Bluetooth</Text>
          <Text style={styles.metricValue}>{device.bluetoothConnected ? 'Connecté' : 'Déconnecté'}</Text>
        </View>
      </View>
      <Text style={styles.network}>Réseau: {device.networkLabel}</Text>
    </Card>
  );
};

const styles = StyleSheet.create({
  head: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: theme.spacing.sm,
  },
  name: {
    fontSize: 16,
    fontWeight: '700',
    color: theme.colors.text,
  },
  caption: {
    marginTop: 2,
    color: theme.colors.textMuted,
    fontSize: 12,
  },
  metricsGrid: {
    marginTop: theme.spacing.md,
    flexDirection: 'row',
    gap: theme.spacing.sm,
  },
  metricCard: {
    flex: 1,
    backgroundColor: theme.colors.surfaceSoft,
    borderRadius: theme.radii.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    padding: theme.spacing.sm,
  },
  metricLabel: {
    color: theme.colors.textMuted,
    fontSize: 12,
  },
  metricValue: {
    marginTop: 4,
    color: theme.colors.text,
    fontWeight: '700',
  },
  network: {
    marginTop: theme.spacing.sm,
    color: theme.colors.textMuted,
    fontSize: 13,
  },
});

import { StyleSheet, Text, View } from 'react-native';
import { AlertStatus, Contact } from '../constants/types';
import { Card } from './Card';
import { StatusPill } from './StatusPill';
import { getAlertStatusLabel } from '../utils/uiHelpers';
import { theme } from '../theme';

type AlertContactCardProps = {
  contact: Contact;
  status: AlertStatus;
  channels: string;
};

export const AlertContactCard = ({ contact, status, channels }: AlertContactCardProps) => {
  const tone =
    status === 'CONFIRMEE' ? 'success' : status === 'RECUE' || status === 'ENVOYEE' ? 'primary' : status === 'ECHEC' ? 'danger' : 'warning';

  return (
    <Card style={[styles.card, status === 'CONFIRMEE' && styles.confirmed, status === 'ECHEC' && styles.failed]}>
      <View style={styles.row}>
        <View style={styles.info}>
          <Text style={styles.name}>{`${contact.firstName} ${contact.lastName}`}</Text>
          <Text style={styles.channels}>Canaux: {channels}</Text>
        </View>
        <StatusPill label={getAlertStatusLabel(status)} tone={tone} />
      </View>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    padding: theme.spacing.md,
  },
  confirmed: {
    borderColor: '#CDEEDC',
    backgroundColor: '#F5FCF8',
  },
  failed: {
    borderColor: '#F7CED8',
    backgroundColor: '#FFF7F9',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: theme.spacing.md,
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: 15,
    fontWeight: '700',
    color: theme.colors.text,
  },
  channels: {
    color: theme.colors.textMuted,
    marginTop: 4,
    fontSize: 13,
  },
});

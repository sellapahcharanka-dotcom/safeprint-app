import { StyleSheet, Text, View } from 'react-native';
import { Contact } from '../constants/types';
import { getContactStatusLabel } from '../utils/uiHelpers';
import { theme } from '../theme';
import { StatusPill } from './StatusPill';

type ContactRowProps = {
  contact: Contact;
  showPriorityBadge?: boolean;
};

export const ContactRow = ({ contact, showPriorityBadge = false }: ContactRowProps) => {
  const tone = contact.status === 'INDISPONIBLE' ? 'warning' : contact.status === 'SUIVI_ACTIF' ? 'primary' : 'success';

  return (
    <View style={styles.row}>
      <View style={styles.main}>
        <Text style={styles.name}>{`${contact.firstName} ${contact.lastName}`}</Text>
        <Text style={styles.phone}>{contact.phone}</Text>
        {showPriorityBadge && contact.priority ? <Text style={styles.priority}>Contact prioritaire</Text> : null}
      </View>
      <StatusPill label={getContactStatusLabel(contact.status)} tone={tone} />
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: theme.spacing.sm,
    borderBottomColor: theme.colors.border,
    borderBottomWidth: StyleSheet.hairlineWidth,
    gap: theme.spacing.md,
  },
  main: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    color: theme.colors.text,
    fontWeight: '600',
  },
  phone: {
    color: theme.colors.textMuted,
    marginTop: 2,
  },
  priority: {
    marginTop: 5,
    color: theme.colors.primaryDark,
    fontSize: 12,
    fontWeight: '700',
  },
});

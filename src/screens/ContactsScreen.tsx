import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { contacts } from '../constants/mockData';
import { Card } from '../components/Card';
import { ContactRow } from '../components/ContactRow';
import { SectionHeader } from '../components/SectionHeader';
import { theme } from '../theme';

export const ContactsScreen = () => {
  const priorityContacts = contacts.filter((contact) => contact.priority);
  const otherContacts = contacts.filter((contact) => !contact.priority);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <SectionHeader
        title="Contacts de confiance"
        subtitle="Ajoutez autant de contacts que nécessaire pour renforcer votre réseau d’alerte."
      />

      <Card style={styles.heroCard}>
        <Text style={styles.highlight}>Aucune limite de contacts</Text>
        <Text style={styles.subHighlight}>Créez un cercle de sécurité complet : proches, collègues, voisins, accompagnants.</Text>
        <Pressable style={styles.addButton} onPress={() => console.log('Ajouter un contact')}>
          <Text style={styles.addButtonText}>Ajouter un contact</Text>
        </Pressable>
      </Card>

      <Card>
        <SectionHeader title="Contacts prioritaires" subtitle={`${priorityContacts.length} contact(s) prioritaire(s)`} compact />
        <View>
          {priorityContacts.map((contact) => (
            <ContactRow key={contact.id} contact={contact} showPriorityBadge />
          ))}
        </View>
      </Card>

      <Card>
        <SectionHeader title="Autres contacts" subtitle={`${otherContacts.length} contact(s)`} compact />
        <View>
          {otherContacts.map((contact) => (
            <ContactRow key={contact.id} contact={contact} />
          ))}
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
  heroCard: {
    backgroundColor: '#F5F2FF',
    borderColor: '#DED4FF',
  },
  highlight: {
    fontSize: 24,
    fontWeight: '800',
    color: theme.colors.primaryDark,
    letterSpacing: -0.3,
  },
  subHighlight: {
    marginTop: theme.spacing.xs,
    color: theme.colors.textMuted,
    fontSize: 15,
    lineHeight: 21,
  },
  addButton: {
    marginTop: theme.spacing.lg,
    borderRadius: theme.radii.md,
    backgroundColor: theme.colors.primary,
    paddingVertical: theme.spacing.md,
    alignItems: 'center',
  },
  addButtonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },
});

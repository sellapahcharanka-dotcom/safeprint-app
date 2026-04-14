import { AlertState, Contact, DeviceState, ProductState } from './types';

export const contacts: Contact[] = [
  {
    id: 'c1',
    firstName: 'Camille',
    lastName: 'Renaud',
    priority: true,
    phone: '+33 6 12 00 11 22',
    status: 'SUIVI_ACTIF',
  },
  {
    id: 'c2',
    firstName: 'Alex',
    lastName: 'Martin',
    priority: true,
    phone: '+33 6 15 00 44 12',
    status: 'DISPONIBLE',
  },
  {
    id: 'c3',
    firstName: 'Sam',
    lastName: 'Dubois',
    priority: true,
    phone: '+33 6 78 20 31 90',
    status: 'INDISPONIBLE',
  },
  {
    id: 'c4',
    firstName: 'Jordan',
    lastName: 'Petit',
    priority: false,
    phone: '+33 6 88 01 45 30',
    status: 'DISPONIBLE',
  },
  {
    id: 'c5',
    firstName: 'Noa',
    lastName: 'Leroy',
    priority: false,
    phone: '+33 6 99 15 54 80',
    status: 'DISPONIBLE',
  },
];

export const productState: ProductState = {
  status: 'PRET',
  silentMode: true,
  recording: true,
};

export const deviceState: DeviceState = {
  boxName: 'SafePrint Clip V2',
  status: 'CONNECTED',
  batteryPercent: 78,
  bluetoothConnected: true,
  networkLabel: '4G - Stable',
};

export const alertState: AlertState = {
  active: true,
  triggeredAtIso: new Date(Date.now() - 1000 * 60 * 3 - 18_000).toISOString(),
  networkWeak: true,
  liveTracking: true,
  alertedContacts: [
    { contactId: 'c1', status: 'CONFIRMEE', channels: ['SMS', 'NOTIFICATION'] },
    { contactId: 'c2', status: 'RECUE', channels: ['SMS', 'NOTIFICATION'] },
    { contactId: 'c3', status: 'ENVOYEE', channels: ['SMS'] },
    { contactId: 'c4', status: 'ECHEC', channels: ['NOTIFICATION'] },
  ],
};

export const getHomeContactsPreview = (limit = 3): Contact[] => contacts.slice(0, limit);

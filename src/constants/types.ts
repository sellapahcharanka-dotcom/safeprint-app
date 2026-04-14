export type ProductStatus =
  | 'PRET'
  | 'SURVEILLANCE_ACTIVE'
  | 'ALERTE_DECLENCHEE'
  | 'INCIDENT_CLOTURE';

export type DeviceStatus = 'CONNECTED' | 'DISCONNECTED' | 'LOW_BATTERY' | 'SYNCING';

export type ContactStatus = 'DISPONIBLE' | 'SUIVI_ACTIF' | 'INDISPONIBLE';

export type AlertStatus = 'DECLENCHEE' | 'ENVOYEE' | 'RECUE' | 'CONFIRMEE' | 'ECHEC';

export type AlertChannel = 'SMS' | 'NOTIFICATION';

export type EmergencyAction = 'CALL' | 'ROUTE' | 'EMERGENCY_SERVICES';

export type Contact = {
  id: string;
  firstName: string;
  lastName: string;
  priority: boolean;
  phone: string;
  status: ContactStatus;
};

export type DeviceState = {
  boxName: string;
  status: DeviceStatus;
  batteryPercent: number;
  bluetoothConnected: boolean;
  networkLabel: string;
};

export type AlertedContact = {
  contactId: string;
  status: AlertStatus;
  channels: AlertChannel[];
};

export type ProductState = {
  status: ProductStatus;
  silentMode: boolean;
  recording: boolean;
};

export type AlertState = {
  active: boolean;
  triggeredAtIso: string;
  networkWeak: boolean;
  liveTracking: boolean;
  alertedContacts: AlertedContact[];
};

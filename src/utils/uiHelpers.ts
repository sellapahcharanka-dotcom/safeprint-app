import { AlertStatus, ContactStatus, ProductStatus } from '../constants/types';

export const getProductStatusLabel = (status: ProductStatus): string => {
  switch (status) {
    case 'PRET':
      return 'Prêt';
    case 'SURVEILLANCE_ACTIVE':
      return 'Surveillance active';
    case 'ALERTE_DECLENCHEE':
      return 'Alerte déclenchée';
    case 'INCIDENT_CLOTURE':
      return 'Incident clôturé';
    default:
      return status;
  }
};

export const getContactStatusLabel = (status: ContactStatus): string => {
  switch (status) {
    case 'DISPONIBLE':
      return 'Disponible';
    case 'SUIVI_ACTIF':
      return 'Suivi actif';
    case 'INDISPONIBLE':
      return 'Indisponible';
    default:
      return status;
  }
};

export const getAlertStatusLabel = (status: AlertStatus): string => {
  switch (status) {
    case 'DECLENCHEE':
      return 'Déclenchée';
    case 'ENVOYEE':
      return 'Envoyée';
    case 'RECUE':
      return 'Reçue';
    case 'CONFIRMEE':
      return 'Confirmée';
    case 'ECHEC':
      return 'Échec';
    default:
      return status;
  }
};

export const formatDelaySeconds = (seconds: number): string => {
  const safe = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
};

import { Tag } from 'rsuite';
import type { AppointmentStatus } from '../../types/domain';

interface AppointmentStatusBadgeProps {
  status: AppointmentStatus;
}

export function AppointmentStatusBadge({
  status,
}: AppointmentStatusBadgeProps) {
  const normalized = status.toLowerCase();

  if (normalized === 'confirmed') {
    return <Tag color="green">Confirmado</Tag>;
  }

  if (normalized === 'cancelled') {
    return <Tag color="red">Cancelado</Tag>;
  }

  return <Tag color="orange">{status}</Tag>;
}

import { Modal, Stack } from 'rsuite';
import type { Appointment } from '../../types/domain';
import { formatDateTime } from '../../utils/date';
import { formatCurrency } from '../../utils/currency';
import { AppointmentStatusBadge } from './appointment-status-badge';

interface AppointmentDetailModalProps {
  open: boolean;
  appointment?: Appointment | null;
  onClose: () => void;
}

export function AppointmentDetailModal({
  open,
  appointment,
  onClose,
}: AppointmentDetailModalProps) {
  return (
    <Modal open={open} onClose={onClose}>
      <Modal.Header>
        <Modal.Title>Detalle del turno</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {appointment ? (
          <Stack direction="column" spacing={16} alignItems="stretch">
            <div className="detail-grid">
              <div>
                <span className="detail-label">Cliente</span>
                <strong>{appointment.customer.name ?? 'Sin nombre'}</strong>
              </div>
              <div>
                <span className="detail-label">Teléfono</span>
                <strong>{appointment.customer.phone}</strong>
              </div>
              <div>
                <span className="detail-label">Servicio</span>
                <strong>{appointment.service.name}</strong>
              </div>
              <div>
                <span className="detail-label">Precio</span>
                <strong>{formatCurrency(appointment.service.price)}</strong>
              </div>
              <div>
                <span className="detail-label">Barbero</span>
                <strong>{appointment.staff.name}</strong>
              </div>
              <div>
                <span className="detail-label">Fecha y hora</span>
                <strong>{formatDateTime(appointment.startsAt)}</strong>
              </div>
              <div>
                <span className="detail-label">Estado</span>
                <AppointmentStatusBadge status={appointment.status} />
              </div>
            </div>
          </Stack>
        ) : null}
      </Modal.Body>
    </Modal>
  );
}

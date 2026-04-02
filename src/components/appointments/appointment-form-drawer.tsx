import { useEffect, useState } from 'react';
import {
  Button,
  DatePicker,
  Drawer,
  Form,
  Input,
  Message,
  SelectPicker,
  Stack,
  TimePicker,
} from 'rsuite';
import type {
  Appointment,
  CreateAppointmentPayload,
  Service,
  Staff,
} from '../../types/domain';
import dayjs from 'dayjs';

interface AppointmentFormDrawerProps {
  open: boolean;
  staffOptions: Staff[];
  serviceOptions: Service[];
  initialAppointment?: Appointment | null;
  loading?: boolean;
  saveError?: string | null;
  onClose: () => void;
  onCreate: (payload: CreateAppointmentPayload) => void;
  onReschedule: (appointmentId: string, payload: { date: string; time: string }) => void;
}

interface FormState {
  customerName: string;
  customerPhone: string;
  serviceId: string | null;
  staffId: string | null;
  date: Date | null;
  time: Date | null;
}

function buildInitialState(appointment?: Appointment | null): FormState {
  return {
    customerName: appointment?.customer.name ?? '',
    customerPhone: appointment?.customer.phone ?? '',
    serviceId: appointment?.serviceId ?? null,
    staffId: appointment?.staffId ?? null,
    date: appointment ? new Date(appointment.startsAt) : null,
    time: appointment ? new Date(appointment.startsAt) : null,
  };
}

export function AppointmentFormDrawer({
  open,
  staffOptions,
  serviceOptions,
  initialAppointment,
  loading,
  saveError,
  onClose,
  onCreate,
  onReschedule,
}: AppointmentFormDrawerProps) {
  const [formValue, setFormValue] = useState<FormState>(buildInitialState(initialAppointment));

  useEffect(() => {
    setFormValue(buildInitialState(initialAppointment));
  }, [initialAppointment, open]);

  const isEditing = Boolean(initialAppointment);

  const submit = () => {
    if (!formValue.date || !formValue.time || !formValue.serviceId || !formValue.staffId) {
      return;
    }

    const date = dayjs(formValue.date).format('YYYY-MM-DD');
    const time = dayjs(formValue.time).format('HH:mm');

    if (isEditing && initialAppointment) {
      onReschedule(initialAppointment.id, { date, time });
      return;
    }

    onCreate({
      customerName: formValue.customerName.trim(),
      customerPhone: formValue.customerPhone.trim(),
      serviceId: formValue.serviceId,
      staffId: formValue.staffId,
      date,
      time,
    });
  };

  return (
    <Drawer open={open} onClose={onClose} size="sm">
      <Drawer.Header>
        <Drawer.Title>{isEditing ? 'Reprogramar turno' : 'Nuevo turno manual'}</Drawer.Title>
      </Drawer.Header>
      <Drawer.Body>
        <Stack direction="column" spacing={16} alignItems="stretch">
          {saveError ? (
            <Message type="error" showIcon>
              {saveError}
            </Message>
          ) : null}
          <Form fluid formValue={formValue} onChange={(value) => setFormValue(value as FormState)}>
            <Form.Group controlId="customerName">
              <Form.ControlLabel>Cliente</Form.ControlLabel>
              <Form.Control
                name="customerName"
                accepter={Input}
                placeholder="Nombre del cliente"
                disabled={isEditing}
              />
            </Form.Group>
            <Form.Group controlId="customerPhone">
              <Form.ControlLabel>Teléfono</Form.ControlLabel>
              <Form.Control
                name="customerPhone"
                accepter={Input}
                placeholder="54911..."
                disabled={isEditing}
              />
            </Form.Group>
            <Form.Group controlId="serviceId">
              <Form.ControlLabel>Servicio</Form.ControlLabel>
              <SelectPicker
                data={serviceOptions.map((service) => ({
                  label: service.name,
                  value: service.id,
                }))}
                value={formValue.serviceId}
                onChange={(value) =>
                  setFormValue((current) => ({ ...current, serviceId: value as string }))
                }
                block
                placeholder="Seleccionar servicio"
                disabled={isEditing}
              />
            </Form.Group>
            <Form.Group controlId="staffId">
              <Form.ControlLabel>Barbero</Form.ControlLabel>
              <SelectPicker
                data={staffOptions.map((staff) => ({
                  label: staff.name,
                  value: staff.id,
                }))}
                value={formValue.staffId}
                onChange={(value) =>
                  setFormValue((current) => ({ ...current, staffId: value as string }))
                }
                block
                placeholder="Seleccionar barbero"
                disabled={isEditing}
              />
            </Form.Group>
            <Form.Group controlId="date">
              <Form.ControlLabel>Fecha</Form.ControlLabel>
              <DatePicker
                oneTap
                format="dd/MM/yyyy"
                value={formValue.date}
                onChange={(value) =>
                  setFormValue((current) => ({ ...current, date: value ?? null }))
                }
                block
              />
            </Form.Group>
            <Form.Group controlId="time">
              <Form.ControlLabel>Hora</Form.ControlLabel>
              <TimePicker
                format="HH:mm"
                value={formValue.time}
                onChange={(value) =>
                  setFormValue((current) => ({ ...current, time: value ?? null }))
                }
                block
              />
            </Form.Group>
          </Form>
        </Stack>
      </Drawer.Body>
      <Drawer.Footer>
        <Button appearance="subtle" onClick={onClose}>
          Cancelar
        </Button>
        <Button appearance="primary" color="orange" onClick={submit} loading={loading}>
          {isEditing ? 'Guardar nueva fecha' : 'Crear turno'}
        </Button>
      </Drawer.Footer>
    </Drawer>
  );
}

import { useMemo, useState } from 'react';
import { Message, Stack, toaster } from 'rsuite';
import type { Appointment } from '../types/domain';
import { PageHeader } from '../components/common/page-header';
import { DateFilter } from '../components/common/date-filter';
import { LoadingState } from '../components/common/loading-state';
import { ErrorState } from '../components/common/error-state';
import { EmptyState } from '../components/common/empty-state';
import { ConfirmActionModal } from '../components/common/confirm-action-modal';
import { AppointmentDetailModal } from '../components/appointments/appointment-detail-modal';
import { AppointmentsTable } from '../components/appointments/appointments-table';
import { AppointmentFormDrawer } from '../components/appointments/appointment-form-drawer';
import {
  useAppointments,
  useCancelAppointment,
  useCreateAppointment,
  useRescheduleAppointment,
} from '../hooks/use-appointments';
import { useActiveStaff } from '../hooks/use-staff';
import { useServices } from '../hooks/use-services';
import { getErrorMessage } from '../services/http';
import { toApiDate } from '../utils/date';

export function AppointmentsPage() {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [appointmentToView, setAppointmentToView] = useState<Appointment | null>(null);
  const [appointmentToCancel, setAppointmentToCancel] = useState<Appointment | null>(null);
  const [drawerMode, setDrawerMode] = useState<'create' | 'edit' | null>(null);
  const [appointmentToEdit, setAppointmentToEdit] = useState<Appointment | null>(null);

  const date = useMemo(() => toApiDate(selectedDate), [selectedDate]);
  const appointmentsQuery = useAppointments(date);
  const activeStaffQuery = useActiveStaff();
  const servicesQuery = useServices();
  const cancelMutation = useCancelAppointment();
  const createMutation = useCreateAppointment();
  const rescheduleMutation = useRescheduleAppointment();

  const mutationError = createMutation.error || rescheduleMutation.error;
  const mutationErrorMessage = mutationError ? getErrorMessage(mutationError) : null;

  if (appointmentsQuery.isLoading || activeStaffQuery.isLoading || servicesQuery.isLoading) {
    return <LoadingState message="Cargando agenda..." />;
  }

  if (appointmentsQuery.isError || activeStaffQuery.isError || servicesQuery.isError) {
    return (
      <ErrorState
        message="No pudimos obtener la agenda o los catálogos auxiliares necesarios."
      />
    );
  }

  const appointments = appointmentsQuery.data ?? [];

  return (
    <Stack direction="column" spacing={24} alignItems="stretch">
      <PageHeader
        title="Turnos"
        subtitle="Gestioná la agenda, cancelaciones y reprogramaciones desde una sola vista."
        actionLabel="Nuevo turno"
        onAction={() => {
          setAppointmentToEdit(null);
          setDrawerMode('create');
        }}
        extra={<DateFilter value={selectedDate} onChange={setSelectedDate} />}
      />

      {appointments.length === 0 ? (
        <EmptyState
          title="No hay turnos para esta fecha"
          description="Probá cambiar el filtro o cargá una nueva reserva manualmente."
          actionLabel="Crear turno"
          onAction={() => setDrawerMode('create')}
        />
      ) : (
        <AppointmentsTable
          data={appointments}
          onView={setAppointmentToView}
          onCancel={setAppointmentToCancel}
          onReschedule={(appointment) => {
            setAppointmentToEdit(appointment);
            setDrawerMode('edit');
          }}
        />
      )}

      <AppointmentDetailModal
        open={Boolean(appointmentToView)}
        appointment={appointmentToView}
        onClose={() => setAppointmentToView(null)}
      />

      <ConfirmActionModal
        open={Boolean(appointmentToCancel)}
        title="Cancelar turno"
        description="Esta acción cambia el estado del turno a cancelado. Podés seguir viendo el registro en el historial."
        confirmLabel="Cancelar turno"
        confirmLoading={cancelMutation.isPending}
        onClose={() => setAppointmentToCancel(null)}
        onConfirm={() => {
          if (!appointmentToCancel) return;

          cancelMutation.mutate(appointmentToCancel.id, {
            onSuccess: () => {
              toaster.push(
                <Message showIcon type="success">
                  Turno cancelado correctamente.
                </Message>,
              );
              setAppointmentToCancel(null);
            },
            onError: (error) => {
              toaster.push(
                <Message showIcon type="error">
                  {getErrorMessage(error)}
                </Message>,
              );
            },
          });
        }}
      />

      <AppointmentFormDrawer
        open={drawerMode !== null}
        initialAppointment={drawerMode === 'edit' ? appointmentToEdit : null}
        staffOptions={activeStaffQuery.data ?? []}
        serviceOptions={servicesQuery.data ?? []}
        loading={createMutation.isPending || rescheduleMutation.isPending}
        saveError={mutationErrorMessage}
        onClose={() => {
          setDrawerMode(null);
          setAppointmentToEdit(null);
        }}
        onCreate={(payload) => {
          createMutation.mutate(payload, {
            onSuccess: () => {
              toaster.push(
                <Message showIcon type="success">
                  Turno creado correctamente.
                </Message>,
              );
              setDrawerMode(null);
            },
            onError: (error) => {
              toaster.push(
                <Message showIcon type="error">
                  {getErrorMessage(error)}
                </Message>,
              );
            },
          });
        }}
        onReschedule={(appointmentId, payload) => {
          rescheduleMutation.mutate(
            { id: appointmentId, payload },
            {
              onSuccess: () => {
                toaster.push(
                  <Message showIcon type="success">
                    Turno reprogramado correctamente.
                  </Message>,
                );
                setDrawerMode(null);
                setAppointmentToEdit(null);
              },
              onError: (error) => {
                toaster.push(
                  <Message showIcon type="error">
                    {getErrorMessage(error)}
                  </Message>,
                );
              },
            },
          );
        }}
      />

      <Message type="info" showIcon>
        El frontend ya está preparado para creación manual y reprogramación. Si el backend todavía no
        expone `POST /appointments` o `PATCH /appointments/:id/reschedule`, esta UI mostrará el error
        de integración sin romper el panel.
      </Message>
    </Stack>
  );
}

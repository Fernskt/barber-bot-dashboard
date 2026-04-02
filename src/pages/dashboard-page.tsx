import CalendarIcon from '@rsuite/icons/legacy/Calendar';
import PeoplesIcon from '@rsuite/icons/legacy/Peoples';
import CubeIcon from '@rsuite/icons/legacy/Cube';
import BellIcon from '@rsuite/icons/legacy/Bell';
import { Panel, Stack } from 'rsuite';
import { PageHeader } from '../components/common/page-header';
import { StatCard } from '../components/common/stat-card';
import { LoadingState } from '../components/common/loading-state';
import { ErrorState } from '../components/common/error-state';
import { useAppointments } from '../hooks/use-appointments';
import { useBusinessConfig } from '../hooks/use-business-config';
import { useActiveStaff } from '../hooks/use-staff';
import { useServices } from '../hooks/use-services';
import { formatDateTime, startOfTodayDate } from '../utils/date';

export function DashboardPage() {
  const today = startOfTodayDate();
  const businessConfigQuery = useBusinessConfig();
  const appointmentsTodayQuery = useAppointments(today);
  const allAppointmentsQuery = useAppointments();
  const activeStaffQuery = useActiveStaff();
  const servicesQuery = useServices();

  if (
    businessConfigQuery.isLoading ||
    appointmentsTodayQuery.isLoading ||
    allAppointmentsQuery.isLoading ||
    activeStaffQuery.isLoading ||
    servicesQuery.isLoading
  ) {
    return <LoadingState message="Preparando el dashboard..." />;
  }

  if (
    businessConfigQuery.isError ||
    appointmentsTodayQuery.isError ||
    allAppointmentsQuery.isError ||
    activeStaffQuery.isError ||
    servicesQuery.isError
  ) {
    return (
      <ErrorState
        message="No pudimos cargar todas las métricas del panel. Revisá la API y reintentá."
      />
    );
  }

  const businessName = businessConfigQuery.data?.businessName ?? 'Tu barbería';
  const upcomingAppointments = (allAppointmentsQuery.data ?? [])
    .filter((appointment) => appointment.status !== 'cancelled')
    .slice(0, 5);

  return (
    <Stack direction="column" spacing={24} alignItems="stretch">
      <PageHeader
        title={`Bienvenido a ${businessName}`}
        subtitle="Una vista rápida de la operación diaria, próximos turnos y estado general del negocio."
      />

      <div className="stats-grid">
        <StatCard
          label="Turnos de hoy"
          value={appointmentsTodayQuery.data?.length ?? 0}
          helper="Agenda del día en curso"
          accent="gold"
          icon={<CalendarIcon />}
        />
        <StatCard
          label="Barberos activos"
          value={activeStaffQuery.data?.length ?? 0}
          helper="Equipo disponible hoy"
          accent="green"
          icon={<PeoplesIcon />}
        />
        <StatCard
          label="Servicios cargados"
          value={servicesQuery.data?.length ?? 0}
          helper="Oferta publicada en el sistema"
          accent="blue"
          icon={<CubeIcon />}
        />
        <StatCard
          label="Recordatorios"
          value={upcomingAppointments.length}
          helper="Próximos turnos a monitorear"
          accent="slate"
          icon={<BellIcon />}
        />
      </div>

      <div className="content-grid">
        <Panel bordered className="surface-panel">
          <h3>Próximos turnos</h3>
          <div className="list-stack">
            {upcomingAppointments.map((appointment) => (
              <div className="appointment-preview" key={appointment.id}>
                <div>
                  <strong>{appointment.customer.name ?? 'Sin nombre'}</strong>
                  <span>
                    {appointment.service.name} con {appointment.staff.name}
                  </span>
                </div>
                <strong>{formatDateTime(appointment.startsAt)}</strong>
              </div>
            ))}
          </div>
        </Panel>

        <Panel bordered className="surface-panel">
          <h3>Estado del negocio</h3>
          <div className="list-stack">
            <div className="info-row">
              <span>Mensaje de bienvenida</span>
              <strong>{businessConfigQuery.data?.welcomeMessage || 'No configurado'}</strong>
            </div>
            <div className="info-row">
              <span>Dirección</span>
              <strong>{businessConfigQuery.data?.address || 'No configurada'}</strong>
            </div>
            <div className="info-row">
              <span>Teléfono</span>
              <strong>{businessConfigQuery.data?.phone || 'No configurado'}</strong>
            </div>
            <div className="info-row">
              <span>Ventana de reservas</span>
              <strong>{businessConfigQuery.data?.bookingWindowDays ?? 30} días</strong>
            </div>
          </div>
        </Panel>
      </div>
    </Stack>
  );
}

import { Button, Panel, Stack, Table } from 'rsuite';
import type { Appointment } from '../../types/domain';
import { formatDateTime } from '../../utils/date';
import { AppointmentStatusBadge } from './appointment-status-badge';

const { Column, HeaderCell, Cell } = Table;

interface AppointmentsTableProps {
  data: Appointment[];
  onView: (appointment: Appointment) => void;
  onCancel: (appointment: Appointment) => void;
  onReschedule: (appointment: Appointment) => void;
}

export function AppointmentsTable({
  data,
  onView,
  onCancel,
  onReschedule,
}: AppointmentsTableProps) {
  return (
    <Panel bordered className="table-panel">
      <Table data={data} autoHeight hover bordered cellBordered>
        <Column flexGrow={1.3} minWidth={200}>
          <HeaderCell>Cliente</HeaderCell>
          <Cell>{(rowData: Appointment) => rowData.customer.name ?? 'Sin nombre'}</Cell>
        </Column>
        <Column flexGrow={1} minWidth={150}>
          <HeaderCell>Servicio</HeaderCell>
          <Cell>{(rowData: Appointment) => rowData.service.name}</Cell>
        </Column>
        <Column flexGrow={1} minWidth={150}>
          <HeaderCell>Barbero</HeaderCell>
          <Cell>{(rowData: Appointment) => rowData.staff.name}</Cell>
        </Column>
        <Column flexGrow={1} minWidth={160}>
          <HeaderCell>Fecha y hora</HeaderCell>
          <Cell>{(rowData: Appointment) => formatDateTime(rowData.startsAt)}</Cell>
        </Column>
        <Column flexGrow={0.8} minWidth={120}>
          <HeaderCell>Estado</HeaderCell>
          <Cell>{(rowData: Appointment) => <AppointmentStatusBadge status={rowData.status} />}</Cell>
        </Column>
        <Column width={240} fixed="right">
          <HeaderCell>Acciones</HeaderCell>
          <Cell style={{ padding: '6px' }}>
            {(rowData: Appointment) => (
              <Stack spacing={8}>
                <Button size="xs" appearance="ghost" onClick={() => onView(rowData)}>
                  Ver detalle
                </Button>
                <Button size="xs" appearance="ghost" onClick={() => onReschedule(rowData)}>
                  Reprogramar
                </Button>
                <Button
                  size="xs"
                  appearance="primary"
                  color="red"
                  disabled={rowData.status === 'cancelled'}
                  onClick={() => onCancel(rowData)}
                >
                  Cancelar
                </Button>
              </Stack>
            )}
          </Cell>
        </Column>
      </Table>
    </Panel>
  );
}

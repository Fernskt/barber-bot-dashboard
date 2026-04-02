import { useState } from 'react';
import {
  Button,
  Drawer,
  Input,
  Message,
  Stack,
  Table,
  Tag,
  toaster,
} from 'rsuite';
import type { CustomerWithHistory } from '../../types/domain';
import { formatDateTime } from '../../utils/date';
import { formatCurrency } from '../../utils/currency';
import { useUpdateCustomerNotes } from '../../hooks/use-customers';
import { getErrorMessage } from '../../services/http';
import { AppointmentStatusBadge } from '../appointments/appointment-status-badge';

const { Column, HeaderCell, Cell } = Table;

interface CustomerDetailDrawerProps {
  open: boolean;
  customer: CustomerWithHistory | null;
  onClose: () => void;
}

export function CustomerDetailDrawer({
  open,
  customer,
  onClose,
}: CustomerDetailDrawerProps) {
  const [notes, setNotes] = useState('');
  const updateNotesMutation = useUpdateCustomerNotes();

  const handleOpen = () => {
    setNotes(customer?.notes ?? '');
  };

  const totalSpent = (customer?.appointments ?? [])
    .filter((a) => a.status !== 'cancelled')
    .reduce((sum, a) => sum + (a.service?.price ?? 0), 0);

  const lastVisit =
    customer?.appointments?.find((a) => a.status !== 'cancelled')?.startsAt ??
    null;

  const handleSaveNotes = () => {
    if (!customer) return;

    updateNotesMutation.mutate(
      { id: customer.id, payload: { notes } },
      {
        onSuccess: () => {
          toaster.push(
            <Message type="success" showIcon>
              Notas guardadas correctamente.
            </Message>,
          );
        },
        onError: (error) => {
          toaster.push(
            <Message type="error" showIcon>
              {getErrorMessage(error)}
            </Message>,
          );
        },
      },
    );
  };

  return (
    <Drawer size="md" open={open} onClose={onClose} onEnter={handleOpen}>
      <Drawer.Header>
        <Drawer.Title>
          {customer?.name ?? 'Sin nombre'} — {customer?.phone}
        </Drawer.Title>
      </Drawer.Header>
      <Drawer.Body>
        {customer ? (
          <Stack direction="column" spacing={24} alignItems="stretch">
            <Stack spacing={16} wrap>
              <Tag color="blue">
                {customer.appointments.length} turno
                {customer.appointments.length !== 1 ? 's' : ''}
              </Tag>
              <Tag color="green">Total: {formatCurrency(totalSpent)}</Tag>
              {lastVisit ? (
                <Tag color="violet">
                  Última visita: {formatDateTime(lastVisit)}
                </Tag>
              ) : null}
              {customer.lastService ? (
                <Tag color="cyan">
                  Último servicio: {customer.lastService.name}
                </Tag>
              ) : null}
            </Stack>

            <div>
              <p style={{ marginBottom: 8, fontWeight: 600 }}>
                Notas internas
              </p>
              <Input
                as="textarea"
                rows={3}
                value={notes}
                onChange={setNotes}
                placeholder="Ej: siempre pide fade con tijera..."
              />
              <Button
                appearance="primary"
                size="sm"
                style={{ marginTop: 8 }}
                loading={updateNotesMutation.isPending}
                onClick={handleSaveNotes}
              >
                Guardar notas
              </Button>
            </div>

            <div>
              <p style={{ marginBottom: 8, fontWeight: 600 }}>
                Historial de turnos
              </p>
              <Table
                data={customer.appointments}
                autoHeight
                hover
                bordered
                cellBordered
              >
                <Column flexGrow={1} minWidth={140}>
                  <HeaderCell>Fecha</HeaderCell>
                  <Cell>
                    {(row) => formatDateTime((row as typeof customer.appointments[0]).startsAt)}
                  </Cell>
                </Column>
                <Column flexGrow={1} minWidth={120}>
                  <HeaderCell>Servicio</HeaderCell>
                  <Cell>
                    {(row) => (row as typeof customer.appointments[0]).service?.name ?? '-'}
                  </Cell>
                </Column>
                <Column flexGrow={1} minWidth={120}>
                  <HeaderCell>Barbero</HeaderCell>
                  <Cell>
                    {(row) => (row as typeof customer.appointments[0]).staff?.name ?? '-'}
                  </Cell>
                </Column>
                <Column width={100}>
                  <HeaderCell>Precio</HeaderCell>
                  <Cell>
                    {(row) =>
                      formatCurrency(
                        (row as typeof customer.appointments[0]).service?.price ?? 0,
                      )
                    }
                  </Cell>
                </Column>
                <Column width={120}>
                  <HeaderCell>Estado</HeaderCell>
                  <Cell>
                    {(row) => (
                      <AppointmentStatusBadge
                        status={(row as typeof customer.appointments[0]).status}
                      />
                    )}
                  </Cell>
                </Column>
              </Table>
            </div>
          </Stack>
        ) : null}
      </Drawer.Body>
    </Drawer>
  );
}

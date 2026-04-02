import { useState } from 'react';
import { Button, Panel, Stack, Table } from 'rsuite';
import type { CustomerWithHistory } from '../types/domain';
import { PageHeader } from '../components/common/page-header';
import { LoadingState } from '../components/common/loading-state';
import { ErrorState } from '../components/common/error-state';
import { EmptyState } from '../components/common/empty-state';
import { CustomerDetailDrawer } from '../components/customers/customer-detail-drawer';
import { useCustomers } from '../hooks/use-customers';
import { formatDateTime } from '../utils/date';
import { formatCurrency } from '../utils/currency';

const { Column, HeaderCell, Cell } = Table;

function getTotalSpent(customer: CustomerWithHistory) {
  return customer.appointments
    .filter((a) => a.status !== 'cancelled')
    .reduce((sum, a) => sum + (a.service?.price ?? 0), 0);
}

function getLastVisit(customer: CustomerWithHistory) {
  return (
    customer.appointments.find((a) => a.status !== 'cancelled')?.startsAt ??
    null
  );
}

function getVisitCount(customer: CustomerWithHistory) {
  return customer.appointments.filter((a) => a.status !== 'cancelled').length;
}

export function CustomersPage() {
  const [selectedCustomer, setSelectedCustomer] =
    useState<CustomerWithHistory | null>(null);
  const customersQuery = useCustomers();

  if (customersQuery.isLoading) {
    return <LoadingState message="Cargando clientes..." />;
  }

  if (customersQuery.isError) {
    return (
      <ErrorState message="No pudimos obtener el listado de clientes." />
    );
  }

  const customers = customersQuery.data ?? [];

  return (
    <Stack direction="column" spacing={24} alignItems="stretch">
      <PageHeader
        title="Clientes"
        subtitle="Historial de clientes, turnos anteriores y notas internas."
      />

      {customers.length === 0 ? (
        <EmptyState
          title="Todavía no hay clientes registrados"
          description="Los clientes aparecen aquí automáticamente cuando hacen su primera reserva."
        />
      ) : (
        <Panel bordered className="table-panel">
          <Table data={customers} autoHeight hover bordered cellBordered>
            <Column flexGrow={1} minWidth={160}>
              <HeaderCell>Nombre</HeaderCell>
              <Cell>
                {(row) =>
                  (row as CustomerWithHistory).name ?? (
                    <span style={{ color: '#aaa' }}>Sin nombre</span>
                  )
                }
              </Cell>
            </Column>
            <Column width={160}>
              <HeaderCell>Teléfono</HeaderCell>
              <Cell dataKey="phone" />
            </Column>
            <Column width={100}>
              <HeaderCell>Visitas</HeaderCell>
              <Cell>
                {(row) => getVisitCount(row as CustomerWithHistory)}
              </Cell>
            </Column>
            <Column flexGrow={1} minWidth={140}>
              <HeaderCell>Último servicio</HeaderCell>
              <Cell>
                {(row) =>
                  (row as CustomerWithHistory).lastService?.name ?? (
                    <span style={{ color: '#aaa' }}>—</span>
                  )
                }
              </Cell>
            </Column>
            <Column width={180}>
              <HeaderCell>Última visita</HeaderCell>
              <Cell>
                {(row) => {
                  const date = getLastVisit(row as CustomerWithHistory);
                  return date ? (
                    formatDateTime(date)
                  ) : (
                    <span style={{ color: '#aaa' }}>—</span>
                  );
                }}
              </Cell>
            </Column>
            <Column width={130}>
              <HeaderCell>Total gastado</HeaderCell>
              <Cell>
                {(row) =>
                  formatCurrency(getTotalSpent(row as CustomerWithHistory))
                }
              </Cell>
            </Column>
            <Column width={130} fixed="right">
              <HeaderCell>Acciones</HeaderCell>
              <Cell>
                {(row) => (
                  <Button
                    size="xs"
                    appearance="ghost"
                    onClick={() =>
                      setSelectedCustomer(row as CustomerWithHistory)
                    }
                  >
                    Ver historial
                  </Button>
                )}
              </Cell>
            </Column>
          </Table>
        </Panel>
      )}

      <CustomerDetailDrawer
        open={!!selectedCustomer}
        customer={selectedCustomer}
        onClose={() => setSelectedCustomer(null)}
      />
    </Stack>
  );
}

import { useState } from 'react';
import { Button, Message, Panel, Stack, Table, toaster } from 'rsuite';
import type { Service } from '../types/domain';
import { PageHeader } from '../components/common/page-header';
import { LoadingState } from '../components/common/loading-state';
import { ErrorState } from '../components/common/error-state';
import { EmptyState } from '../components/common/empty-state';
import { ServiceFormDrawer } from '../components/services/service-form-drawer';
import { useCreateService, useServices, useUpdateService } from '../hooks/use-services';
import { getErrorMessage } from '../services/http';
import { formatCurrency } from '../utils/currency';

const { Column, HeaderCell, Cell } = Table;

function RatingCell({ avgRating, totalRatings }: { avgRating?: number | null; totalRatings?: number }) {
  if (!avgRating) return <span style={{ color: '#aaa' }}>Sin calificaciones</span>;
  return <span>⭐ {avgRating.toFixed(1)} <span style={{ color: '#aaa', fontSize: 12 }}>({totalRatings})</span></span>;
}

export function ServicesPage() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const servicesQuery = useServices();
  const createMutation = useCreateService();
  const updateMutation = useUpdateService();

  if (servicesQuery.isLoading) {
    return <LoadingState message="Cargando servicios..." />;
  }

  if (servicesQuery.isError) {
    return (
      <ErrorState message="No pudimos cargar los servicios. Si el backend aún no expone `/services`, esta vista ya quedó lista para conectarse en cuanto esté disponible." />
    );
  }

  const saveError = createMutation.error || updateMutation.error;

  return (
    <Stack direction="column" spacing={24} alignItems="stretch">
      <PageHeader
        title="Servicios"
        subtitle="Gestioná la oferta comercial con una experiencia clara y lista para crecer."
        actionLabel="Nuevo servicio"
        onAction={() => {
          setSelectedService(null);
          setDrawerOpen(true);
        }}
      />

      {(servicesQuery.data ?? []).length === 0 ? (
        <EmptyState
          title="No hay servicios cargados"
          description="Creá el catálogo inicial para poder asignar turnos y mostrar opciones al bot."
          actionLabel="Crear servicio"
          onAction={() => setDrawerOpen(true)}
        />
      ) : (
        <Panel bordered className="table-panel">
          <Table data={servicesQuery.data ?? []} autoHeight hover bordered cellBordered>
            <Column flexGrow={1} minWidth={220}>
              <HeaderCell>Nombre</HeaderCell>
              <Cell dataKey="name" />
            </Column>
            <Column width={170}>
              <HeaderCell>Duración</HeaderCell>
              <Cell>{(rowData: Service) => `${rowData.durationMinutes} min`}</Cell>
            </Column>
            <Column width={150}>
              <HeaderCell>Precio</HeaderCell>
              <Cell>{(rowData: Service) => formatCurrency(rowData.price)}</Cell>
            </Column>
            <Column width={200}>
              <HeaderCell>Rating</HeaderCell>
              <Cell>
                {(rowData: Service) => (
                  <RatingCell avgRating={rowData.avgRating} totalRatings={rowData.totalRatings} />
                )}
              </Cell>
            </Column>
            <Column width={160} fixed="right">
              <HeaderCell>Acciones</HeaderCell>
              <Cell>
                {(rowData: Service) => (
                  <Button
                    size="xs"
                    appearance="ghost"
                    onClick={() => {
                      setSelectedService(rowData);
                      setDrawerOpen(true);
                    }}
                  >
                    Editar
                  </Button>
                )}
              </Cell>
            </Column>
          </Table>
        </Panel>
      )}

      <ServiceFormDrawer
        open={drawerOpen}
        initialService={selectedService}
        loading={createMutation.isPending || updateMutation.isPending}
        saveError={saveError ? getErrorMessage(saveError) : null}
        onClose={() => {
          setDrawerOpen(false);
          setSelectedService(null);
        }}
        onSubmit={(payload) => {
          if (!payload.name || !payload.durationMinutes || payload.price === null) {
            toaster.push(
              <Message showIcon type="warning">
                Completá nombre, duración y precio.
              </Message>,
            );
            return;
          }

          if (selectedService) {
            updateMutation.mutate(
              { id: selectedService.id, payload },
              {
                onSuccess: () => {
                  toaster.push(
                    <Message type="success" showIcon>
                      Servicio actualizado.
                    </Message>,
                  );
                  setDrawerOpen(false);
                  setSelectedService(null);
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
            return;
          }

          createMutation.mutate(payload, {
            onSuccess: () => {
              toaster.push(
                <Message type="success" showIcon>
                  Servicio creado.
                </Message>,
              );
              setDrawerOpen(false);
            },
            onError: (error) => {
              toaster.push(
                <Message type="error" showIcon>
                  {getErrorMessage(error)}
                </Message>,
              );
            },
          });
        }}
      />
    </Stack>
  );
}

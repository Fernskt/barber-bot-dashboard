import { useState } from 'react';
import { Button, Message, Panel, Stack, Table, Toggle, toaster } from 'rsuite';
import type { Staff } from '../types/domain';
import { PageHeader } from '../components/common/page-header';
import { LoadingState } from '../components/common/loading-state';
import { ErrorState } from '../components/common/error-state';
import { EmptyState } from '../components/common/empty-state';
import { StaffFormDrawerFixed } from '../components/staff/staff-form-drawer-fixed';
import { StaffAvailabilityDrawer } from '../components/staff/staff-availability-drawer';
import {
  useCreateStaff,
  useStaff,
  useToggleStaffActive,
  useUpdateStaff,
} from '../hooks/use-staff';
import { getErrorMessage } from '../services/http';

const { Column, HeaderCell, Cell } = Table;

function RatingCell({ avgRating, totalRatings }: { avgRating?: number | null; totalRatings?: number }) {
  if (!avgRating) return <span style={{ color: '#aaa' }}>Sin calificaciones</span>;
  return <span>⭐ {avgRating.toFixed(1)} <span style={{ color: '#aaa', fontSize: 12 }}>({totalRatings})</span></span>;
}

export function StaffPage() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedStaff, setSelectedStaff] = useState<Staff | null>(null);
  const [availabilityStaff, setAvailabilityStaff] = useState<Staff | null>(null);
  const staffQuery = useStaff();
  const createMutation = useCreateStaff();
  const updateMutation = useUpdateStaff();
  const toggleMutation = useToggleStaffActive();

  if (staffQuery.isLoading) {
    return <LoadingState message="Cargando staff..." />;
  }

  if (staffQuery.isError) {
    return <ErrorState message="No pudimos obtener el listado del staff." />;
  }

  const saveError = createMutation.error || updateMutation.error;

  return (
    <Stack direction="column" spacing={24} alignItems="stretch">
      <PageHeader
        title="Staff"
        subtitle="Administrá tu equipo, el estado de cada barbero y su disponibilidad general."
        actionLabel="Nuevo barbero"
        onAction={() => {
          setSelectedStaff(null);
          setDrawerOpen(true);
        }}
      />

      {(staffQuery.data ?? []).length === 0 ? (
        <EmptyState
          title="Todavía no cargaste barberos"
          description="Creá el primer perfil para empezar a asignar turnos."
          actionLabel="Crear barbero"
          onAction={() => {
            setSelectedStaff(null);
            setDrawerOpen(true);
          }}
        />
      ) : (
        <Panel bordered className="table-panel">
          <Table data={staffQuery.data ?? []} autoHeight hover bordered cellBordered>
            <Column flexGrow={1} minWidth={200}>
              <HeaderCell>Nombre</HeaderCell>
              <Cell dataKey="name" />
            </Column>
            <Column width={150}>
              <HeaderCell>Activo</HeaderCell>
              <Cell>
                {(rowData: Staff) => (
                  <Toggle
                    checked={rowData.active}
                    checkedChildren="Sí"
                    unCheckedChildren="No"
                    onChange={() => {
                      toggleMutation.mutate(rowData.id, {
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
                )}
              </Cell>
            </Column>
            <Column width={200}>
              <HeaderCell>Rating</HeaderCell>
              <Cell>
                {(rowData: Staff) => (
                  <RatingCell avgRating={rowData.avgRating} totalRatings={rowData.totalRatings} />
                )}
              </Cell>
            </Column>
            <Column width={220} fixed="right">
              <HeaderCell>Acciones</HeaderCell>
              <Cell>
                {(rowData: Staff) => (
                  <Stack spacing={8}>
                    <Button
                      size="xs"
                      appearance="ghost"
                      onClick={() => {
                        setSelectedStaff(rowData);
                        setDrawerOpen(true);
                      }}
                    >
                      Editar
                    </Button>
                    <Button
                      size="xs"
                      appearance="ghost"
                      onClick={() => setAvailabilityStaff(rowData)}
                    >
                      Horarios
                    </Button>
                  </Stack>
                )}
              </Cell>
            </Column>
          </Table>
        </Panel>
      )}

      <StaffAvailabilityDrawer
        open={!!availabilityStaff}
        staff={availabilityStaff}
        onClose={() => setAvailabilityStaff(null)}
      />

      <StaffFormDrawerFixed
        open={drawerOpen}
        initialStaff={selectedStaff}
        loading={createMutation.isPending || updateMutation.isPending}
        saveError={saveError ? getErrorMessage(saveError) : null}
        onClose={() => {
          setDrawerOpen(false);
          setSelectedStaff(null);
        }}
        onSubmit={(payload) => {
          if (selectedStaff) {
            updateMutation.mutate(
              { id: selectedStaff.id, payload },
              {
                onSuccess: () => {
                  toaster.push(
                    <Message type="success" showIcon>
                      Staff actualizado.
                    </Message>,
                  );
                  setDrawerOpen(false);
                  setSelectedStaff(null);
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
                  Barbero creado correctamente.
                </Message>,
              );
              setDrawerOpen(false);
              setSelectedStaff(null);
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

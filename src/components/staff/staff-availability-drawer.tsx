import { useEffect, useState } from 'react';
import {
  Button,
  Drawer,
  Input,
  Message,
  Stack,
  Toggle,
  toaster,
} from 'rsuite';
import type { Staff, StaffAvailability } from '../../types/domain';
import { useSetStaffAvailability, useStaffAvailability } from '../../hooks/use-staff';
import { getErrorMessage } from '../../services/http';

const DAYS = [
  { dayOfWeek: 1, label: 'Lunes' },
  { dayOfWeek: 2, label: 'Martes' },
  { dayOfWeek: 3, label: 'Miércoles' },
  { dayOfWeek: 4, label: 'Jueves' },
  { dayOfWeek: 5, label: 'Viernes' },
  { dayOfWeek: 6, label: 'Sábado' },
  { dayOfWeek: 0, label: 'Domingo' },
];

interface DayState {
  dayOfWeek: number;
  isAvailable: boolean;
  startTime: string;
  endTime: string;
}

function buildDefaultDays(records: StaffAvailability[]): DayState[] {
  return DAYS.map(({ dayOfWeek }) => {
    const record = records.find((r) => r.dayOfWeek === dayOfWeek);
    return {
      dayOfWeek,
      isAvailable: record ? record.isAvailable : true,
      startTime: record?.startTime ?? '',
      endTime: record?.endTime ?? '',
    };
  });
}

interface Props {
  open: boolean;
  staff: Staff | null;
  onClose: () => void;
}

export function StaffAvailabilityDrawer({ open, staff, onClose }: Props) {
  const availabilityQuery = useStaffAvailability(staff?.id ?? null);
  const setAvailabilityMutation = useSetStaffAvailability();

  const [days, setDays] = useState<DayState[]>(buildDefaultDays([]));

  useEffect(() => {
    if (availabilityQuery.data) {
      setDays(buildDefaultDays(availabilityQuery.data));
    }
  }, [availabilityQuery.data]);

  // Reset when staff changes
  useEffect(() => {
    if (!open) return;
    setDays(buildDefaultDays(availabilityQuery.data ?? []));
  }, [open, availabilityQuery.data]);

  function updateDay(dayOfWeek: number, patch: Partial<DayState>) {
    setDays((prev) =>
      prev.map((d) => (d.dayOfWeek === dayOfWeek ? { ...d, ...patch } : d)),
    );
  }

  function handleSave() {
    if (!staff) return;

    setAvailabilityMutation.mutate(
      {
        staffId: staff.id,
        payload: {
          schedules: days.map((d) => ({
            dayOfWeek: d.dayOfWeek,
            isAvailable: d.isAvailable,
            startTime: d.startTime || null,
            endTime: d.endTime || null,
          })),
        },
      },
      {
        onSuccess: () => {
          toaster.push(
            <Message type="success" showIcon>
              Horarios guardados.
            </Message>,
          );
          onClose();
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
  }

  return (
    <Drawer open={open} onClose={onClose} size="sm">
      <Drawer.Header>
        <Drawer.Title>
          Horarios — {staff?.name ?? ''}
        </Drawer.Title>
      </Drawer.Header>

      <Drawer.Body>
        {availabilityQuery.isLoading ? (
          <p>Cargando...</p>
        ) : (
          <Stack direction="column" spacing={16} alignItems="stretch">
            <p style={{ color: '#888', fontSize: 13, margin: 0 }}>
              Configurá los días y horarios de este barbero. Si dejás los
              horarios vacíos, se usan los del negocio.
            </p>

            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid #eee' }}>
                  <th style={{ textAlign: 'left', padding: '8px 4px', fontWeight: 500 }}>
                    Día
                  </th>
                  <th style={{ textAlign: 'center', padding: '8px 4px', fontWeight: 500 }}>
                    Trabaja
                  </th>
                  <th style={{ textAlign: 'center', padding: '8px 4px', fontWeight: 500 }}>
                    Desde
                  </th>
                  <th style={{ textAlign: 'center', padding: '8px 4px', fontWeight: 500 }}>
                    Hasta
                  </th>
                </tr>
              </thead>
              <tbody>
                {DAYS.map(({ dayOfWeek, label }) => {
                  const day = days.find((d) => d.dayOfWeek === dayOfWeek)!;
                  return (
                    <tr
                      key={dayOfWeek}
                      style={{
                        borderBottom: '1px solid #f5f5f5',
                        opacity: day.isAvailable ? 1 : 0.4,
                      }}
                    >
                      <td style={{ padding: '10px 4px' }}>{label}</td>
                      <td style={{ textAlign: 'center', padding: '10px 4px' }}>
                        <Toggle
                          checked={day.isAvailable}
                          checkedChildren="Sí"
                          unCheckedChildren="No"
                          onChange={(val) =>
                            updateDay(dayOfWeek, { isAvailable: val })
                          }
                        />
                      </td>
                      <td style={{ textAlign: 'center', padding: '10px 4px' }}>
                        <Input
                          style={{ width: 80 }}
                          placeholder="09:00"
                          value={day.startTime}
                          disabled={!day.isAvailable}
                          onChange={(val) =>
                            updateDay(dayOfWeek, { startTime: val })
                          }
                        />
                      </td>
                      <td style={{ textAlign: 'center', padding: '10px 4px' }}>
                        <Input
                          style={{ width: 80 }}
                          placeholder="18:00"
                          value={day.endTime}
                          disabled={!day.isAvailable}
                          onChange={(val) =>
                            updateDay(dayOfWeek, { endTime: val })
                          }
                        />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </Stack>
        )}
      </Drawer.Body>

      <Drawer.Actions>
        <Button onClick={onClose} appearance="subtle">
          Cancelar
        </Button>
        <Button
          appearance="primary"
          loading={setAvailabilityMutation.isPending}
          onClick={handleSave}
        >
          Guardar horarios
        </Button>
      </Drawer.Actions>
    </Drawer>
  );
}

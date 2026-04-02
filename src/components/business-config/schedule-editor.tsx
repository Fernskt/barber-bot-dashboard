import { Input, InputGroup, Panel, Stack, TagInput, Toggle } from 'rsuite';
import { WEEK_DAYS } from '../../utils/constants';
import type { BusinessConfigFormValues } from '../../utils/business-config';

interface ScheduleEditorProps {
  values: BusinessConfigFormValues;
  onChange: (nextValues: BusinessConfigFormValues) => void;
}

export function ScheduleEditor({ values, onChange }: ScheduleEditorProps) {
  return (
    <Stack direction="column" spacing={16} alignItems="stretch">
      {WEEK_DAYS.map((day) => {
        const current = values.schedule[day.key];

        return (
          <Panel key={day.key} bordered className="schedule-card">
            <div className="schedule-card__header">
              <div>
                <strong>{day.label}</strong>
                <span className="schedule-card__hint">
                  Definí horario de atención y slots reservables.
                </span>
              </div>
              <Toggle
                checked={!current.isClosed}
                checkedChildren="Abierto"
                unCheckedChildren="Cerrado"
                onChange={(checked) =>
                  onChange({
                    ...values,
                    schedule: {
                      ...values.schedule,
                      [day.key]: {
                        ...current,
                        isClosed: !checked,
                      },
                    },
                  })
                }
              />
            </div>
            <Stack spacing={12} wrap>
              <InputGroup inside className="schedule-card__field">
                <InputGroup.Addon>Horario</InputGroup.Addon>
                <Input
                  value={current.openingHour}
                  placeholder="10:00-19:00"
                  disabled={current.isClosed}
                  onChange={(nextValue) =>
                    onChange({
                      ...values,
                      schedule: {
                        ...values.schedule,
                        [day.key]: {
                          ...current,
                          openingHour: nextValue,
                        },
                      },
                    })
                  }
                />
              </InputGroup>
              <TagInput
                className="schedule-card__tags"
                value={current.slots}
                placeholder="Agregar slots como 10:00"
                disabled={current.isClosed}
                trigger={['Enter', 'Comma']}
                onChange={(nextValue) =>
                  onChange({
                    ...values,
                    schedule: {
                      ...values.schedule,
                      [day.key]: {
                        ...current,
                        slots: [...nextValue],
                      },
                    },
                  })
                }
              />
            </Stack>
          </Panel>
        );
      })}
    </Stack>
  );
}

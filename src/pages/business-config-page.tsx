import { useEffect, useState } from 'react';
import { Button, Form, Input, InputNumber, Message, Panel, Stack, toaster } from 'rsuite';
import { PageHeader } from '../components/common/page-header';
import { LoadingState } from '../components/common/loading-state';
import { ErrorState } from '../components/common/error-state';
import { ScheduleEditor } from '../components/business-config/schedule-editor';
import { useBusinessConfig, useUpdateBusinessConfig } from '../hooks/use-business-config';
import { getErrorMessage } from '../services/http';
import {
  buildBusinessConfigFormValues,
  buildBusinessConfigPayload,
  type BusinessConfigFormValues,
} from '../utils/business-config';

export function BusinessConfigPage() {
  const configQuery = useBusinessConfig();
  const updateMutation = useUpdateBusinessConfig();
  const [values, setValues] = useState<BusinessConfigFormValues | null>(null);

  useEffect(() => {
    if (configQuery.data) {
      setValues(buildBusinessConfigFormValues(configQuery.data));
    }
  }, [configQuery.data]);

  if (configQuery.isLoading || !values) {
    return <LoadingState message="Cargando configuración del negocio..." />;
  }

  if (configQuery.isError) {
    return <ErrorState message="No pudimos cargar la configuración del negocio." />;
  }

  return (
    <Stack direction="column" spacing={24} alignItems="stretch">
      <PageHeader
        title="Configuración del negocio"
        subtitle="Todo lo que definas acá impacta en el panel administrativo y en la experiencia del bot de WhatsApp."
      />

      <Panel bordered className="surface-panel">
        <h3>Datos del negocio</h3>
        <Form fluid>
          <div className="form-grid">
            <Form.Group controlId="businessName">
              <Form.ControlLabel>Nombre del negocio</Form.ControlLabel>
              <Input
                value={values.businessName}
                onChange={(value) => setValues((current) => current && { ...current, businessName: value })}
              />
            </Form.Group>
            <Form.Group controlId="phone">
              <Form.ControlLabel>Teléfono</Form.ControlLabel>
              <Input
                value={values.phone}
                onChange={(value) => setValues((current) => current && { ...current, phone: value })}
              />
            </Form.Group>
            <Form.Group controlId="address">
              <Form.ControlLabel>Dirección</Form.ControlLabel>
              <Input
                value={values.address}
                onChange={(value) => setValues((current) => current && { ...current, address: value })}
              />
            </Form.Group>
            <Form.Group controlId="bookingWindowDays">
              <Form.ControlLabel>Ventana máxima de reserva (días)</Form.ControlLabel>
              <InputNumber
                value={values.bookingWindowDays}
                min={1}
                step={1}
                style={{ width: '100%' }}
                onChange={(value) =>
                  setValues((current) =>
                    current && { ...current, bookingWindowDays: Number(value ?? 30) },
                  )
                }
              />
            </Form.Group>
          </div>
          <Form.Group controlId="welcomeMessage">
            <Form.ControlLabel>Mensaje de bienvenida</Form.ControlLabel>
            <Input
              as="textarea"
              rows={4}
              value={values.welcomeMessage}
              onChange={(value) =>
                setValues((current) => current && { ...current, welcomeMessage: value })
              }
            />
          </Form.Group>
        </Form>
      </Panel>

      <Panel bordered className="surface-panel">
        <h3>Horarios de atención y slots reservables</h3>
        <p className="section-description">
          Podés manejar cada día con apertura/cierre, franja horaria y slots concretos sin tocar JSON.
        </p>
        <ScheduleEditor values={values} onChange={setValues} />
      </Panel>

      <Stack justifyContent="space-between">
        <Message type="info" showIcon>
          Los días cerrados se calculan automáticamente según el estado de cada día en la grilla.
        </Message>
        <Button
          appearance="primary"
          color="orange"
          loading={updateMutation.isPending}
          onClick={() => {
            updateMutation.mutate(buildBusinessConfigPayload(values), {
              onSuccess: () => {
                toaster.push(
                  <Message type="success" showIcon>
                    Configuración guardada.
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
            });
          }}
        >
          Guardar cambios
        </Button>
      </Stack>
    </Stack>
  );
}

import { useEffect, useState } from 'react';
import { Button, Drawer, Form, Input, InputNumber, Message } from 'rsuite';
import type { Service } from '../../types/domain';

interface ServiceFormDrawerProps {
  open: boolean;
  initialService?: Service | null;
  loading?: boolean;
  saveError?: string | null;
  onClose: () => void;
  onSubmit: (payload: {
    name: string;
    durationMinutes: number;
    price: number;
  }) => void;
}

export function ServiceFormDrawer({
  open,
  initialService,
  loading,
  saveError,
  onClose,
  onSubmit,
}: ServiceFormDrawerProps) {
  const [name, setName] = useState('');
  const [durationMinutes, setDurationMinutes] = useState<number | null>(30);
  const [price, setPrice] = useState<number | null>(0);

  useEffect(() => {
    setName(initialService?.name ?? '');
    setDurationMinutes(initialService?.durationMinutes ?? 30);
    setPrice(initialService?.price ?? 0);
  }, [initialService, open]);

  return (
    <Drawer open={open} onClose={onClose} size="xs">
      <Drawer.Header>
        <Drawer.Title>{initialService ? 'Editar servicio' : 'Nuevo servicio'}</Drawer.Title>
      </Drawer.Header>
      <Drawer.Body>
        {saveError ? (
          <Message type="error" showIcon>
            {saveError}
          </Message>
        ) : null}
        <Form fluid>
          <Form.Group controlId="service-name">
            <Form.ControlLabel>Nombre</Form.ControlLabel>
            <Input value={name} onChange={setName} placeholder="Corte clásico" />
          </Form.Group>
          <Form.Group controlId="service-duration">
            <Form.ControlLabel>Duración (minutos)</Form.ControlLabel>
            <InputNumber value={durationMinutes} onChange={(value) => setDurationMinutes(value as number)} min={5} step={5} style={{ width: '100%' }} />
          </Form.Group>
          <Form.Group controlId="service-price">
            <Form.ControlLabel>Precio</Form.ControlLabel>
            <InputNumber value={price} onChange={(value) => setPrice(value as number)} min={0} step={500} style={{ width: '100%' }} />
          </Form.Group>
        </Form>
      </Drawer.Body>
      <Drawer.Footer>
        <Button appearance="subtle" onClick={onClose}>
          Cancelar
        </Button>
        <Button
          appearance="primary"
          color="orange"
          loading={loading}
          onClick={() =>
            onSubmit({
              name: name.trim(),
              durationMinutes: Number(durationMinutes ?? 0),
              price: Number(price ?? 0),
            })
          }
        >
          Guardar
        </Button>
      </Drawer.Footer>
    </Drawer>
  );
}

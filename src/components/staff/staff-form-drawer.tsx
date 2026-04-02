import { useEffect, useState } from 'react';
import { Button, Drawer, Form, Input, Message, Toggle } from 'rsuite';
import type { Staff } from '../../types/domain';

interface StaffFormDrawerProps {
  open: boolean;
  initialStaff?: Staff | null;
  loading?: boolean;
  saveError?: string | null;
  onClose: () => void;
  onSubmit: (payload: { name: string; active: boolean }) => void;
}

export function StaffFormDrawer({
  open,
  initialStaff,
  loading,
  saveError,
  onClose,
  onSubmit,
}: StaffFormDrawerProps) {
  const [name, setName] = useState('');
  const [active, setActive] = useState(true);

  useEffect(() => {
    setName(initialStaff?.name ?? '');
    setActive(initialStaff?.active ?? true);
  }, [initialStaff, open]);

  return (
    <Drawer open={open} onClose={onClose} size="xs">
      <Drawer.Header>
        <Drawer.Title>{initialStaff ? 'Editar barbero' : 'Nuevo barbero'}</Drawer.Title>
      </Drawer.Header>
      <Drawer.Body>
        {saveError ? (
          <Message type="error" showIcon>
            {saveError}
          </Message>
        ) : null}
        <Form fluid>
          <Form.Group controlId="staff-name">
            <Form.ControlLabel>Nombre</Form.ControlLabel>
            <Input value={name} onChange={setName} placeholder="Ej. Lucas" />
          </Form.Group>
          <Form.Group controlId="staff-active">
            <Form.ControlLabel>Activo</Form.ControlLabel>
            <Toggle checked={active} onChange={setActive} checkedChildren="Sí" unCheckedChildren="No" />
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
          onClick={() => onSubmit({ name: name.trim(), active })}
        >
          Guardar
        </Button>
      </Drawer.Footer>
    </Drawer>
  );
}

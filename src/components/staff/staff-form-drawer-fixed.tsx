import { useEffect, useState } from 'react';
import { Button, Drawer, Form, Input, Message, Stack, Toggle } from 'rsuite';
import type { Staff } from '../../types/domain';

interface StaffFormDrawerFixedProps {
  open: boolean;
  initialStaff?: Staff | null;
  loading?: boolean;
  saveError?: string | null;
  onClose: () => void;
  onSubmit: (payload: { name: string; active: boolean }) => void;
}

export function StaffFormDrawerFixed({
  open,
  initialStaff,
  loading,
  saveError,
  onClose,
  onSubmit,
}: StaffFormDrawerFixedProps) {
  const [name, setName] = useState('');
  const [active, setActive] = useState(true);

  const isEditing = Boolean(initialStaff);
  const trimmedName = name.trim();
  const canSubmit = trimmedName.length > 0 && !loading;

  useEffect(() => {
    setName(initialStaff?.name ?? '');
    setActive(initialStaff?.active ?? true);
  }, [initialStaff, open]);

  const submit = () => {
    if (!trimmedName) {
      return;
    }

    onSubmit({ name: trimmedName, active });
  };

  return (
    <Drawer open={open} onClose={onClose} size="xs">
      <Drawer.Header>
        <Drawer.Title>{isEditing ? 'Editar barbero' : 'Nuevo barbero'}</Drawer.Title>
      </Drawer.Header>
      <Drawer.Body>
        <Stack direction="column" spacing={16} alignItems="stretch">
          {saveError ? (
            <Message type="error" showIcon>
              {saveError}
            </Message>
          ) : null}
          <Form fluid onSubmit={submit}>
            <Form.Group controlId="staff-name">
              <Form.ControlLabel>Nombre</Form.ControlLabel>
              <Input value={name} onChange={setName} placeholder="Ej. Lucas" />
            </Form.Group>
            <Form.Group controlId="staff-active">
              <Form.ControlLabel>Activo</Form.ControlLabel>
              <Toggle checked={active} onChange={setActive} checkedChildren="Si" unCheckedChildren="No" />
            </Form.Group>
          </Form>
          <Button
            appearance="primary"
            color="orange"
            loading={loading}
            disabled={!canSubmit}
            onClick={submit}
          >
            {isEditing ? 'Guardar cambios' : 'Crear barbero'}
          </Button>
        </Stack>
      </Drawer.Body>
      <Drawer.Footer>
        <Button appearance="subtle" onClick={onClose}>
          Cancelar
        </Button>
      </Drawer.Footer>
    </Drawer>
  );
}

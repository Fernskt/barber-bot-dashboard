import { Link } from 'react-router-dom';
import { Button, Panel, Stack } from 'rsuite';

export function NotFoundPage() {
  return (
    <div className="centered-page">
      <Panel bordered className="state-card">
        <Stack direction="column" spacing={16} alignItems="center">
          <h1>404</h1>
          <p>La pantalla que buscás no existe o ya no está disponible.</p>
          <Button as={Link} to="/dashboard" appearance="primary" color="orange">
            Volver al panel
          </Button>
        </Stack>
      </Panel>
    </div>
  );
}

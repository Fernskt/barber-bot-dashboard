import { useNavigate } from 'react-router-dom';
import { Button, Input, Panel, Stack } from 'rsuite';
import { enableFakeSession } from '../utils/session';

export function LoginPage() {
  const navigate = useNavigate();

  return (
    <div className="login-page">
      <div className="login-page__panel">
        <div className="login-hero">
          <span className="brand-kicker">Barber Bot</span>
          <h1>Controlá tu barbería desde un solo lugar</h1>
          <p>
            Placeholder de acceso listo para reemplazar por autenticación real cuando el backend
            la exponga.
          </p>
        </div>
        <Panel bordered className="login-card">
          <Stack direction="column" spacing={16} alignItems="stretch">
            <div>
              <h3>Ingresar al panel</h3>
              <p>Usá este acceso temporal para entrar al admin.</p>
            </div>
            <Input placeholder="admin@barberbot.local" />
            <Input type="password" placeholder="********" />
            <Button
              appearance="primary"
              color="orange"
              size="lg"
              onClick={() => {
                enableFakeSession();
                navigate('/dashboard');
              }}
            >
              Entrar al panel
            </Button>
          </Stack>
        </Panel>
      </div>
    </div>
  );
}

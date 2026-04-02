import type { PropsWithChildren } from 'react';
import { Button, Stack } from 'rsuite';
import { useNavigate } from 'react-router-dom';
import { SidebarNav } from '../components/app-shell/sidebar-nav';
import { clearFakeSession } from '../utils/session';

export function AdminLayout({ children }: PropsWithChildren) {
  const navigate = useNavigate();

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <div className="brand-block">
          <span className="brand-kicker">Barber Bot</span>
          <h2>Admin Studio</h2>
          <p>Gestión clara de agenda, staff y configuración.</p>
        </div>
        <SidebarNav />
      </aside>
      <div className="admin-main">
        <header className="admin-topbar">
          <div>
            <span className="topbar-label">Panel administrativo</span>
            <h3>Operación diaria de la barbería</h3>
          </div>
          <Stack spacing={12}>
            <div className="status-pill">API: {import.meta.env.VITE_API_URL ?? 'http://localhost:3000'}</div>
            <Button
              appearance="subtle"
              onClick={() => {
                clearFakeSession();
                navigate('/login');
              }}
            >
              Salir
            </Button>
          </Stack>
        </header>
        <main className="admin-content">{children}</main>
      </div>
    </div>
  );
}

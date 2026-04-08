import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Message } from 'rsuite';
import { useAuth } from '../context/auth-context';
import { getErrorMessage } from '../services/http';
import loginBg from '../assets/login.jpg';

export function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async () => {
    setError(null);
    setLoading(true);
    try {
      await login({ email, password });
      navigate('/dashboard');
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="lp-root">
      {/* ── LEFT: imagen hero ── */}
      <div className="lp-hero" style={{ backgroundImage: `url(${loginBg})` }}>
        <div className="lp-hero__overlay" />
        <div className="lp-hero__content">
          <div className="lp-hero__badge">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
              <polyline points="9 22 9 12 15 12 15 22"/>
            </svg>
            Panel de administración
          </div>
          <h1 className="lp-hero__title">Barber Bot</h1>
          <p className="lp-hero__subtitle">
            Controlá tu barbería<br />desde un solo lugar
          </p>
          <div className="lp-hero__features">
            <div className="lp-feature">
              <span className="lp-feature__dot" />
              Gestión de turnos en tiempo real
            </div>
            <div className="lp-feature">
              <span className="lp-feature__dot" />
              Control de servicios y personal
            </div>
            <div className="lp-feature">
              <span className="lp-feature__dot" />
              Estadísticas y reportes
            </div>
          </div>
        </div>
        <div className="lp-hero__footer">
          © 2026 Barber Bot · Todos los derechos reservados
        </div>
      </div>

      {/* ── RIGHT: formulario ── */}
      <div className="lp-form-side">
        <div className="lp-form-card">
          <div className="lp-form-card__header">
            <div className="lp-logo-mark">BB</div>
            <div>
              <h2 className="lp-form-card__title">Bienvenido de vuelta</h2>
              <p className="lp-form-card__subtitle">Ingresá tus credenciales para continuar</p>
            </div>
          </div>

          {error && (
            <Message type="error" style={{ marginBottom: 8 }}>
              {error}
            </Message>
          )}

          <div className="lp-field-group">
            <label className="lp-label">Correo electrónico</label>
            <div className="lp-input-wrap">
              <svg className="lp-input-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                <polyline points="22,6 12,13 2,6"/>
              </svg>
              <input
                className="lp-input"
                type="email"
                placeholder="admin@barberbot.local"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
              />
            </div>
          </div>

          <div className="lp-field-group">
            <label className="lp-label">Contraseña</label>
            <div className="lp-input-wrap">
              <svg className="lp-input-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
              </svg>
              <input
                className="lp-input"
                type={showPassword ? 'text' : 'password'}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
                autoComplete="current-password"
              />
              <button
                type="button"
                className="lp-eye-btn"
                onClick={() => setShowPassword((v) => !v)}
                tabIndex={-1}
              >
                {showPassword ? (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/>
                    <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/>
                    <line x1="1" y1="1" x2="23" y2="23"/>
                  </svg>
                ) : (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                    <circle cx="12" cy="12" r="3"/>
                  </svg>
                )}
              </button>
            </div>
          </div>

          <Button
            appearance="primary"
            color="orange"
            size="lg"
            loading={loading}
            onClick={handleLogin}
            style={{ width: '100%', marginTop: 8, height: 48, fontSize: 15, fontWeight: 700, letterSpacing: '0.02em' }}
          >
            Ingresar al panel
          </Button>

          <p className="lp-form-hint">
            Acceso restringido a personal autorizado.
          </p>
        </div>
      </div>
    </div>
  );
}

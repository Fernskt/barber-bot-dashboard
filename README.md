# Barber Bot — Admin Studio (Frontend)

Panel administrativo web para gestionar la operación diaria de una barbería: agenda de turnos, catálogo de servicios, staff y configuración del negocio. Funciona como complemento visual de la API de Barber Bot y del bot de WhatsApp.

---

## Tech stack

| Herramienta | Versión | Rol |
|---|---|---|
| React | 18 | UI |
| TypeScript | 5 | Tipado estático |
| Vite | 6 | Bundler / dev server |
| RSuite | 5 | Componentes UI |
| TanStack Query | 5 | Server state / caché |
| React Router | 7 | Ruteo SPA |
| Axios | 1 | Cliente HTTP |
| Day.js | 1 | Manejo de fechas |

---

## Estructura del proyecto

```
src/
├── app/                  # Entry point, providers y query client
├── layouts/              # AdminLayout con sidebar y topbar
├── pages/                # Vistas de alto nivel (una por ruta)
│   ├── login-page.tsx
│   ├── appointments-page.tsx
│   ├── business-config-page.tsx
│   └── not-found-page.tsx
├── components/
│   ├── common/           # PageHeader, StatCard, LoadingState, EmptyState, ErrorState, etc.
│   ├── appointments/     # Tabla, badge de estado, modal de detalle, drawer de formulario
│   ├── services/         # Drawer de formulario de servicios
│   └── staff/            # Drawer de formulario de staff
├── hooks/                # Custom hooks (useAppointments, useServices, useBusinessConfig, etc.)
├── services/
│   ├── http.ts           # Instancia de Axios + helper getErrorMessage
│   └── api/              # Funciones de acceso a la API por dominio
├── types/                # Tipos compartidos (domain, api)
└── utils/                # Helpers (date, currency, session, business-config, constants)
```

---

## Funcionalidades

### Turnos (`/dashboard/appointments`)
- Listado de turnos filtrado por fecha
- Creación manual de nuevo turno (drawer lateral)
- Reprogramación de turno existente
- Cancelación con modal de confirmación
- Modal de detalle con información completa del turno
- Badge de estado (pendiente, confirmado, cancelado, completado)

### Configuración del negocio (`/dashboard/config`)
- Edición de nombre, teléfono, dirección y mensaje de bienvenida
- Editor visual de horarios por día de la semana (apertura, cierre y slots reservables)
- Ventana máxima de reserva (en días)
- Los días cerrados se calculan automáticamente

### Servicios
- CRUD de servicios (nombre, duración, precio) desde drawer lateral

### Staff
- ABM de barberos/as con estado activo/inactivo desde drawer lateral

---

## Variables de entorno

Copiá `.env.example` a `.env.local` antes de iniciar:

```bash
cp .env.example .env.local
```

| Variable | Descripción | Default |
|---|---|---|
| `VITE_API_URL` | URL base de la API de Barber Bot | `http://localhost:3000` |

---

## Instalación y desarrollo

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev

# Build de producción
npm run build

# Previsualizar build
npm run preview
```

El dev server levanta en `http://localhost:5173` por defecto.

---

## Autenticación

La autenticación está implementada como **placeholder**: el login guarda una sesión falsa en `sessionStorage` (`barber_bot_session`). Esto permite navegar el panel sin backend de auth mientras la API lo expone. Para reemplazarlo, editá `src/utils/session.ts` y la lógica del guard en el router.

---

## Integración con la API

El cliente HTTP (`src/services/http.ts`) usa Axios apuntando a `VITE_API_URL`. Todos los endpoints están centralizados en `src/services/api/`:

| Módulo | Endpoints principales |
|---|---|
| `appointments.ts` | `GET /appointments/by-date`, `POST /appointments`, `PATCH /appointments/:id/cancel`, `PATCH /appointments/:id/reschedule` |
| `services.ts` | `GET /services`, `POST /services`, `PATCH /services/:id` |
| `business-config.ts` | `GET /business-config`, `PATCH /business-config` |

Si un endpoint aún no está disponible en el backend, el panel muestra el error de integración sin romper el resto de la UI.

---

## Scripts disponibles

| Comando | Descripción |
|---|---|
| `npm run dev` | Servidor de desarrollo con HMR |
| `npm run build` | Compilación TypeScript + build Vite |
| `npm run preview` | Preview del build generado |

import DashboardIcon from '@rsuite/icons/legacy/Dashboard';
import CalendarIcon from '@rsuite/icons/legacy/Calendar';
import PeoplesIcon from '@rsuite/icons/legacy/Peoples';
import UserInfoIcon from '@rsuite/icons/legacy/UserInfo';
import GearCircleIcon from '@rsuite/icons/legacy/GearCircle';
import CubeIcon from '@rsuite/icons/legacy/Cube';
import { NavLink } from 'react-router-dom';

const NAV_ITEMS = [
  { to: '/dashboard', label: 'Dashboard', icon: <DashboardIcon /> },
  { to: '/appointments', label: 'Turnos', icon: <CalendarIcon /> },
  { to: '/customers', label: 'Clientes', icon: <UserInfoIcon /> },
  { to: '/staff', label: 'Staff', icon: <PeoplesIcon /> },
  { to: '/services', label: 'Servicios', icon: <CubeIcon /> },
  { to: '/business-config', label: 'Negocio', icon: <GearCircleIcon /> },
];

export function SidebarNav() {
  return (
    <nav className="sidebar-nav">
      {NAV_ITEMS.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          className={({ isActive }) =>
            `sidebar-link${isActive ? ' is-active' : ''}`
          }
        >
          <span className="sidebar-link__icon">{item.icon}</span>
          <span>{item.label}</span>
        </NavLink>
      ))}
    </nav>
  );
}

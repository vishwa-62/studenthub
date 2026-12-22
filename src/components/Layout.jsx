import { useState } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  UserPlus,
  Users,
  BarChart3,
  Settings,
  GraduationCap,
  Menu,
  X,
  ChevronLeft,
  ChevronRight,
  Bell,
  Moon,
  Sun,
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext.jsx';
import { useStudents } from '../context/StudentContext.jsx';

const navItems = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/register', label: 'Register Student', icon: UserPlus },
  { to: '/students', label: 'Manage Students', icon: Users },
  { to: '/analytics', label: 'Analytics', icon: BarChart3 },
  { to: '/settings', label: 'Settings', icon: Settings },
];

const pageTitles = {
  '/': { title: 'Dashboard', subtitle: 'Overview of your student management system' },
  '/register': { title: 'Register Student', subtitle: 'Add a new student record to the system' },
  '/students': { title: 'Manage Students', subtitle: 'View, search, edit, and manage student records' },
  '/analytics': { title: 'Analytics', subtitle: 'Insights and trends from student data' },
  '/settings': { title: 'Settings', subtitle: 'Manage preferences and application data' },
};

export default function Layout() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const { students } = useStudents();
  const location = useLocation();

  const current = pageTitles[location.pathname] || { title: 'EduTrack', subtitle: 'Student Registration & Management System' };
  const activeCount = students.filter((s) => s.status === 'Active').length;
  const [todayLabel] = useState(() =>
    new Date().toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })
  );

  const closeMobile = () => setMobileOpen(false);

  return (
    <div className={`app-shell ${collapsed ? 'sidebar-collapsed' : ''}`}>
      {mobileOpen && <button className="sidebar-overlay" aria-label="Close menu" onClick={closeMobile} />}

      <aside className={`sidebar ${mobileOpen ? 'mobile-open' : ''}`}>
        <div className="sidebar-top">
          <div className="brand">
            <div className="brand-mark" aria-hidden="true">
              <GraduationCap size={22} />
            </div>
            <div className="brand-text">
              <span className="brand-name">EduTrack</span>
              <span className="brand-tagline">Education Management</span>
            </div>
          </div>
          <button className="sidebar-close-mobile" onClick={closeMobile} aria-label="Close menu">
            <X size={20} />
          </button>
        </div>

        <nav className="sidebar-nav" aria-label="Main navigation">
          <p className="nav-section-label">Main Menu</p>
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                onClick={closeMobile}
                title={collapsed ? item.label : undefined}
              >
                <span className="nav-icon"><Icon size={20} /></span>
                <span className="nav-label">{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="sidebar-footer">
          <div className="sidebar-stats">
            <div className="sidebar-stat">
              <span className="sidebar-stat-value">{students.length}</span>
              <span className="sidebar-stat-label">Total Students</span>
            </div>
            <div className="sidebar-stat">
              <span className="sidebar-stat-value active">{activeCount}</span>
              <span className="sidebar-stat-label">Active</span>
            </div>
          </div>
          <button
            className="collapse-btn"
            onClick={() => setCollapsed((c) => !c)}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
            <span className="collapse-label">Collapse</span>
          </button>
        </div>
      </aside>

      <div className="main-wrap">
        <header className="topbar">
          <div className="topbar-left">
            <button className="mobile-menu-btn" onClick={() => setMobileOpen(true)} aria-label="Open menu">
              <Menu size={22} />
            </button>
            <div className="topbar-title-wrap">
              <h2 className="topbar-title">{current.title}</h2>
              <p className="topbar-subtitle">{current.subtitle}</p>
            </div>
          </div>
          <div className="topbar-right">
            <div className="topbar-date">
              {todayLabel}
            </div>
            <button className="icon-btn topbar-icon-btn" onClick={toggleTheme} aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`} title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}>
              {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
            </button>
            <div className="topbar-notification" title="Notifications">
              <Bell size={20} />
              {students.length > 0 && <span className="notification-dot" aria-hidden="true"></span>}
            </div>
            <div className="topbar-avatar" aria-label="Administrator profile" title="Administrator">
              <span>AD</span>
            </div>
          </div>
        </header>

        <main className="main-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

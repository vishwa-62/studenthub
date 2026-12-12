import { Bell, ChevronDown, Menu, Moon, Sun } from 'lucide-react';

export default function Navbar({ theme, currentPage, onThemeToggle, onMenu, onNavigate }) {
  const date = new Intl.DateTimeFormat('en', { weekday: 'long', month: 'long', day: 'numeric' }).format(new Date());
  return <header className="topbar">
    <button className="icon-button mobile-menu" onClick={onMenu} aria-label="Open navigation"><Menu size={21} /></button>
    <div className="breadcrumbs"><span>Workspace</span><span className="crumb-slash">/</span><strong>{currentPage}</strong></div>
    <div className="topbar-right">
      <span className="today-label">{date}</span>
      <button className="icon-button theme-toggle" onClick={onThemeToggle} aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`} title="Toggle theme">
        {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
      </button>
      <button className="icon-button notification-button" aria-label="Notifications"><Bell size={18} /><i /></button>
      <button className="profile-button" onClick={() => onNavigate('about')} aria-label="Open profile and about">
        <span className="avatar avatar-small">VS</span><span className="profile-name">Vishwa S</span><ChevronDown size={15} />
      </button>
    </div>
  </header>;
}

import { BookOpen, ChartNoAxesColumn, GraduationCap, Info, LayoutDashboard, Menu, Plus, Users, X } from 'lucide-react';

const items = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'register', label: 'Register Student', icon: Plus },
  { id: 'students', label: 'Manage Students', icon: Users },
  { id: 'about', label: 'About', icon: Info },
];

export default function Sidebar({ active, onNavigate, collapsed, onToggle, mobileOpen, onClose }) {
  return <>
    {mobileOpen && <button className="mobile-scrim" aria-label="Close navigation" onClick={onClose} />}
    <aside className={`sidebar ${collapsed ? 'is-collapsed' : ''} ${mobileOpen ? 'mobile-open' : ''}`}>
      <div className="brand">
        <div className="brand-mark"><GraduationCap size={22} strokeWidth={2.2} /></div>
        <div className="brand-copy"><strong>student<span>hub</span></strong><small>SMART MANAGEMENT</small></div>
        <button className="icon-button sidebar-collapse" onClick={onToggle} aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}>
          {collapsed ? <Menu size={18} /> : <X size={18} />}
        </button>
        <button className="icon-button mobile-close" onClick={onClose} aria-label="Close navigation"><X size={19} /></button>
      </div>
      <div className="nav-caption">WORKSPACE</div>
      <nav className="side-nav" aria-label="Main navigation">
        {items.map(({ id, label, icon: Icon }) => (
          <button key={id} className={`nav-item ${active === id ? 'active' : ''}`} onClick={() => { onNavigate(id); onClose(); }} title={collapsed ? label : undefined}>
            <Icon size={19} strokeWidth={1.9} /><span>{label}</span>
          </button>
        ))}
      </nav>
      <div className="sidebar-bottom">
        <div className="sidebar-mini"><div className="mini-icon"><BookOpen size={17} /></div><div><strong>Need a hand?</strong><span>Explore your workspace</span></div></div>
        <div className="sidebar-foot"><span className="online-dot" /> All systems operational</div>
      </div>
    </aside>
  </>;
}

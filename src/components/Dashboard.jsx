import { ArrowRight, ArrowUpRight, Clock3, Users, UserCheck, UserRoundX, Layers3 } from 'lucide-react';
import StudentCard from './StudentCard.jsx';

const shortName = (name) => name.split(' ').map((part) => part[0]).slice(0, 2).join('').toUpperCase();
const avatarColors = ['lavender', 'mint', 'peach', 'blue', 'rose'];

export default function Dashboard({ students, onNavigate, onViewStudent }) {
  const active = students.filter((student) => student.status === 'Active').length;
  const inactive = students.length - active;
  const departments = [...new Set(students.map((student) => student.department))].length;
  const recent = [...students].sort((a, b) => b.registrationDate.localeCompare(a.registrationDate)).slice(0, 5);
  const distribution = [...new Set(students.map((student) => student.department))]
    .map((name) => ({ name, count: students.filter((student) => student.department === name).length }))
    .sort((a, b) => b.count - a.count);
  const maxCount = Math.max(1, ...distribution.map((item) => item.count));
  const stats = [
    { title: 'Total students', value: students.length, note: 'Registered in the system', icon: Users, tone: 'blue' },
    { title: 'Active students', value: active, note: 'Currently enrolled', icon: UserCheck, tone: 'green' },
    { title: 'Inactive students', value: inactive, note: 'Not currently active', icon: UserRoundX, tone: 'orange' },
    { title: 'Departments', value: departments, note: 'With registered students', icon: Layers3, tone: 'purple' },
  ];
  return <div className="dashboard-page">
    <section className="welcome-row">
      <div><div className="eyebrow"><span className="eyebrow-line" /> YOUR CAMPUS, IN ONE PLACE</div><h1>Good to see you, Vishwa <span className="wave">✦</span></h1><p>Here’s what’s happening with your students today.</p></div>
      <button className="button button-primary" onClick={() => onNavigate('register')}><span>＋</span> Register student</button>
    </section>
    <section className="stat-grid">{stats.map((stat) => <StudentCard key={stat.title} {...stat} />)}</section>
    <section className="dashboard-grid">
      <article className="panel recent-panel">
        <div className="panel-heading"><div><h2>Recently registered</h2><p>Your latest student additions</p></div><button className="text-button" onClick={() => onNavigate('students')}>View all <ArrowRight size={15} /></button></div>
        {recent.length ? <div className="recent-list">{recent.map((student, index) => <button className="recent-row" key={student.id} onClick={() => onViewStudent(student)}>
          <span className={`avatar ${avatarColors[index % avatarColors.length]}`}>{shortName(student.fullName)}</span>
          <span className="recent-person"><strong>{student.fullName}</strong><small>{student.department}</small></span>
          <span className="recent-date">{new Date(`${student.registrationDate}T00:00:00`).toLocaleDateString('en', { month: 'short', day: 'numeric' })}</span>
          <span className={`status-pill ${student.status === 'Active' ? 'status-active' : 'status-inactive'}`}><i />{student.status}</span>
        </button>)}</div> : <div className="dashboard-empty"><div className="empty-illustration"><Users size={24} /></div><strong>Your student list starts here</strong><span>Register your first student to see the activity.</span><button className="text-button" onClick={() => onNavigate('register')}>Add a student <ArrowRight size={15} /></button></div>}
        {recent.length > 0 && <button className="view-all-mobile" onClick={() => onNavigate('students')}>View all students <ArrowRight size={15} /></button>}
      </article>
      <article className="panel department-panel">
        <div className="panel-heading"><div><h2>Department overview</h2><p>Student distribution by department</p></div><span className="panel-heading-icon"><Layers3 size={18} /></span></div>
        {distribution.length ? <div className="department-chart">{distribution.map((item, index) => <div className="department-row" key={item.name}>
          <div className="department-label"><span>{item.name}</span><strong>{item.count}</strong></div>
          <div className="progress-track"><span className={`progress-fill fill-${index % 5}`} style={{ width: `${Math.max(7, item.count / maxCount * 100)}%` }} /></div>
        </div>)}</div> : <div className="chart-empty"><div className="empty-illustration"><Layers3 size={23} /></div><span>Department stats will appear here<br />when you add students.</span></div>}
        <div className="chart-footnote"><span><span className="chart-dot" /> Students registered</span><span><ArrowUpRight size={14} /> Live data</span></div>
      </article>
    </section>
    <section className="dashboard-bottom">
      <div className="tip-card"><div className="tip-icon"><Clock3 size={19} /></div><div><strong>Stay up to date</strong><span>Student data is saved automatically as you work.</span></div><span className="tip-sparkle">✳</span></div>
      <button className="quick-link" onClick={() => onNavigate('students')}><span className="quick-link-icon"><Users size={18} /></span><span><strong>Manage your students</strong><small>Search, filter, and update your roster</small></span><ArrowRight size={17} /></button>
    </section>
  </div>;
}

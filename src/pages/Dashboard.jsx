import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Users,
  UserCheck,
  UserX,
  Building2,
  UserPlus,
  ArrowRight,
  TrendingUp,
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts';
import { useStudents } from '../context/StudentContext.jsx';
import StatsCard from '../components/StatsCard.jsx';
import EmptyState from '../components/EmptyState.jsx';
import { formatDate, getInitials, avatarColor } from '../utils/helpers';
import { DEPARTMENTS } from '../utils/constants';

const PIE_COLORS = ['#2563eb', '#94a3b8'];

export default function Dashboard() {
  const { students } = useStudents();
  const navigate = useNavigate();

  const stats = useMemo(() => {
    const total = students.length;
    const active = students.filter((s) => s.status === 'Active').length;
    const inactive = total - active;
    const depts = new Set(students.map((s) => s.department).filter(Boolean));
    // departments with students, but also show count out of available
    return { total, active, inactive, departments: depts.size };
  }, [students]);

  const departmentData = useMemo(() => {
    const counts = {};
    DEPARTMENTS.forEach((d) => { counts[d] = 0; });
    students.forEach((s) => {
      if (s.department) counts[s.department] = (counts[s.department] || 0) + 1;
    });
    return Object.entries(counts)
      .map(([name, count]) => ({ name: name.replace('Business Administration', 'Business Admin'), fullName: name, count }))
      .filter((d) => d.count > 0 || students.length === 0 ? true : true);
    // show all departments for a professional look, but keep it readable
  }, [students]);

  const statusData = useMemo(() => [
    { name: 'Active', value: stats.active },
    { name: 'Inactive', value: stats.inactive },
  ], [stats]);

  const recentStudents = useMemo(() => {
    return [...students]
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, 5);
  }, [students]);

  const hasData = students.length > 0;

  return (
    <div className="container-page">
      <div className="welcome-banner">
        <div className="welcome-text">
          <h1 className="welcome-title">Welcome to EduTrack</h1>
          <p className="welcome-sub">
            Manage student registrations, records, and academic insights from one professional dashboard. Everything stays synced in real time.
          </p>
        </div>
        <div className="welcome-actions">
          <button className="btn btn-white" onClick={() => navigate('/register')}>
            <UserPlus size={18} />
            Register Student
          </button>
          <button className="btn btn-outline-white" onClick={() => navigate('/students')}>
            View All Students
            <ArrowRight size={18} />
          </button>
        </div>
      </div>

      <div className="stats-grid">
        <StatsCard
          label="Total Students"
          value={stats.total}
          icon={Users}
          color="blue"
          meta={hasData ? `${stats.active} currently active` : 'No students registered yet'}
          metaTone="neutral"
        />
        <StatsCard
          label="Active Students"
          value={stats.active}
          icon={UserCheck}
          color="green"
          meta={hasData ? `${stats.total ? Math.round((stats.active / stats.total) * 100) : 0}% of total students` : 'Active records will appear here'}
          metaTone={hasData ? 'positive' : 'neutral'}
        />
        <StatsCard
          label="Inactive Students"
          value={stats.inactive}
          icon={UserX}
          color="amber"
          meta={hasData ? `${stats.inactive} record${stats.inactive === 1 ? '' : 's'} marked inactive` : 'No inactive records'}
          metaTone="neutral"
        />
        <StatsCard
          label="Departments"
          value={stats.departments}
          icon={Building2}
          color="violet"
          meta={`Out of ${DEPARTMENTS.length} available departments`}
          metaTone="neutral"
        />
      </div>

      <div className="dashboard-grid">
        <div className="card">
          <div className="card-header">
            <div>
              <h3 className="card-title">Department-wise Distribution</h3>
              <p className="card-subtitle">Number of registered students in each department</p>
            </div>
          </div>
          <div className="card-body">
            {hasData ? (
              <div className="chart-container">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={departmentData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                    <XAxis dataKey="name" tick={{ fontSize: 12, fill: 'var(--text-muted)' }} axisLine={false} tickLine={false} interval={0} angle={-20} textAnchor="end" height={60} />
                    <YAxis allowDecimals={false} tick={{ fontSize: 12, fill: 'var(--text-muted)' }} axisLine={false} tickLine={false} />
                    <Tooltip
                      cursor={{ fill: 'var(--bg-muted)' }}
                      contentStyle={{ borderRadius: 10, border: '1px solid var(--border)', background: 'var(--bg-elevated)', color: 'var(--text)' }}
                      formatter={(value) => [value, 'Students']}
                      labelFormatter={(label, payload) => payload?.[0]?.payload?.fullName || label}
                    />
                    <Bar dataKey="count" fill="#2563eb" radius={[6, 6, 0, 0]} maxBarSize={52} name="Students" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <EmptyState
                icon={Building2}
                title="No department data yet"
                description="Register students to see department-wise distribution on this chart."
                action={<button className="btn btn-primary btn-sm" onClick={() => navigate('/register')}><UserPlus size={16} />Add Student</button>}
              />
            )}
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <div>
              <h3 className="card-title">Student Status</h3>
              <p className="card-subtitle">Active vs inactive breakdown</p>
            </div>
          </div>
          <div className="card-body">
            {hasData ? (
              <div className="chart-container">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={statusData}
                      dataKey="value"
                      nameKey="name"
                      innerRadius={70}
                      outerRadius={105}
                      paddingAngle={3}
                      stroke="none"
                    >
                      {statusData.map((entry, index) => (
                        <Cell key={entry.name} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={{ borderRadius: 10, border: '1px solid var(--border)', background: 'var(--bg-elevated)', color: 'var(--text)' }} />
                    <Legend verticalAlign="bottom" iconType="circle" />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <EmptyState
                icon={TrendingUp}
                title="No status data"
                description="Student status distribution will appear here once records are added."
              />
            )}
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <div>
            <h3 className="card-title">Recent Registrations</h3>
            <p className="card-subtitle">Latest students added to the system</p>
          </div>
          {hasData && (
            <button className="btn btn-secondary btn-sm" onClick={() => navigate('/students')}>
              View All
              <ArrowRight size={15} />
            </button>
          )}
        </div>
        {recentStudents.length > 0 ? (
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Student ID</th>
                  <th>Department</th>
                  <th>Year</th>
                  <th>Status</th>
                  <th>Registered</th>
                </tr>
              </thead>
              <tbody>
                {recentStudents.map((s) => (
                  <tr key={s.id}>
                    <td>
                      <div className="table-student-cell">
                        <div className="table-avatar" style={{ background: avatarColor(s.fullName) }}>
                          {getInitials(s.fullName)}
                        </div>
                        <div>
                          <div className="table-student-name">{s.fullName}</div>
                          <div className="table-student-sub">{s.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="cell-id">{s.id}</td>
                    <td>{s.department}</td>
                    <td>{s.academicYear}</td>
                    <td>
                      <span className={`badge ${s.status === 'Active' ? 'badge-active' : 'badge-inactive'}`}>
                        <span className="badge-dot"></span>
                        {s.status}
                      </span>
                    </td>
                    <td className="cell-muted">{formatDate(s.createdAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <EmptyState
            icon={Users}
            title="No students registered yet"
            description="Get started by registering your first student. Dashboard stats and charts will update automatically."
            action={<button className="btn btn-primary" onClick={() => navigate('/register')}><UserPlus size={16} />Register First Student</button>}
          />
        )}
      </div>
    </div>
  );
}

import { useMemo } from 'react';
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
  LineChart,
  Line,
} from 'recharts';
import { BarChart3, PieChart as PieChartIcon, TrendingUp, Users } from 'lucide-react';
import { useStudents } from '../context/StudentContext.jsx';
import StatsCard from '../components/StatsCard.jsx';
import EmptyState from '../components/EmptyState.jsx';
import { DEPARTMENTS, ACADEMIC_YEARS } from '../utils/constants';
import { monthLabel, sortMonthLabels } from '../utils/helpers';

const STATUS_COLORS = ['#16a34a', '#94a3b8'];
const GENDER_COLORS = ['#2563eb', '#ec4899', '#8b5cf6', '#64748b'];

export default function Analytics() {
  const { students } = useStudents();
  const hasData = students.length > 0;

  const summary = useMemo(() => {
    const total = students.length;
    const active = students.filter((s) => s.status === 'Active').length;
    const inactive = total - active;
    const departments = new Set(students.map((s) => s.department).filter(Boolean)).size;
    return { total, active, inactive, departments };
  }, [students]);

  const departmentData = useMemo(() => {
    const counts = {};
    DEPARTMENTS.forEach((d) => { counts[d] = 0; });
    students.forEach((s) => {
      if (s.department) counts[s.department] = (counts[s.department] || 0) + 1;
    });
    // include non-standard departments if any
    students.forEach((s) => {
      if (s.department && counts[s.department] === undefined) counts[s.department] = 1;
    });
    return Object.entries(counts).map(([name, count]) => ({
      name: name === 'Business Administration' ? 'Business Admin' : name,
      fullName: name,
      students: count,
    }));
  }, [students]);

  const genderData = useMemo(() => {
    const counts = {};
    students.forEach((s) => {
      const g = s.gender || 'Not specified';
      counts[g] = (counts[g] || 0) + 1;
    });
    return Object.entries(counts).map(([name, value]) => ({ name, value }));
  }, [students]);

  const yearData = useMemo(() => {
    const counts = {};
    ACADEMIC_YEARS.forEach((y) => { counts[y] = 0; });
    students.forEach((s) => {
      if (s.academicYear) counts[s.academicYear] = (counts[s.academicYear] || 0) + 1;
    });
    return Object.entries(counts).map(([name, studentsCount]) => ({ name, students: studentsCount }));
  }, [students]);

  const statusData = useMemo(() => [
    { name: 'Active', value: summary.active },
    { name: 'Inactive', value: summary.inactive },
  ], [summary]);

  const monthlyData = useMemo(() => {
    const counts = {};
    students.forEach((s) => {
      const label = monthLabel(s.createdAt || s.enrollmentDate);
      if (!label) return;
      counts[label] = (counts[label] || 0) + 1;
    });
    const labels = sortMonthLabels(Object.keys(counts));
    return labels.map((label) => ({ month: label, registrations: counts[label] }));
  }, [students]);

  const tooltipStyle = {
    borderRadius: 10,
    border: '1px solid var(--border)',
    background: 'var(--bg-elevated)',
    color: 'var(--text)',
    boxShadow: 'var(--shadow-md)',
  };

  return (
    <div className="container-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Analytics</h1>
          <p className="page-subtitle">Insights and trends calculated from your real student records.</p>
        </div>
      </div>

      <div className="stats-grid">
        <StatsCard label="Total Students" value={summary.total} icon={Users} color="blue" meta="All registered records" />
        <StatsCard label="Active" value={summary.active} icon={TrendingUp} color="green" meta={summary.total ? `${Math.round((summary.active / summary.total) * 100)}% active rate` : 'No data yet'} metaTone={summary.total ? 'positive' : 'neutral'} />
        <StatsCard label="Inactive" value={summary.inactive} icon={Users} color="amber" meta="Records marked inactive" />
        <StatsCard label="Departments" value={summary.departments} icon={BarChart3} color="violet" meta={`Represented out of ${DEPARTMENTS.length}`} />
      </div>

      {!hasData ? (
        <div className="card">
          <EmptyState
            icon={BarChart3}
            title="No analytics data available"
            description="Analytics charts will appear here once you register students. Add records manually or load demo data from Settings to explore the dashboard."
          />
        </div>
      ) : (
        <div className="analytics-grid">
          <div className="card span-2">
            <div className="card-header">
              <div>
                <h3 className="card-title">Department-wise Student Count</h3>
                <p className="card-subtitle">How students are distributed across departments</p>
              </div>
            </div>
            <div className="card-body">
              <div className="chart-container tall">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={departmentData} margin={{ top: 10, right: 10, left: -10, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                    <XAxis dataKey="name" tick={{ fontSize: 12, fill: 'var(--text-muted)' }} axisLine={false} tickLine={false} interval={0} angle={-20} textAnchor="end" height={60} />
                    <YAxis allowDecimals={false} tick={{ fontSize: 12, fill: 'var(--text-muted)' }} axisLine={false} tickLine={false} />
                    <Tooltip
                      cursor={{ fill: 'var(--bg-muted)' }}
                      contentStyle={tooltipStyle}
                      formatter={(value) => [value, 'Students']}
                      labelFormatter={(label, payload) => payload?.[0]?.payload?.fullName || label}
                    />
                    <Bar dataKey="students" fill="#2563eb" radius={[6, 6, 0, 0]} maxBarSize={56} name="Students" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <div>
                <h3 className="card-title">Gender Distribution</h3>
                <p className="card-subtitle">Breakdown of students by gender</p>
              </div>
            </div>
            <div className="card-body">
              {genderData.length > 0 ? (
                <div className="chart-container">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie data={genderData} dataKey="value" nameKey="name" innerRadius={65} outerRadius={100} paddingAngle={3} stroke="none">
                        {genderData.map((entry, index) => (
                          <Cell key={entry.name} fill={GENDER_COLORS[index % GENDER_COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip contentStyle={tooltipStyle} />
                      <Legend verticalAlign="bottom" iconType="circle" />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              ) : (
                <EmptyState icon={PieChartIcon} title="No gender data" description="Gender distribution will appear when students are registered." />
              )}
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <div>
                <h3 className="card-title">Active vs Inactive</h3>
                <p className="card-subtitle">Current student status overview</p>
              </div>
            </div>
            <div className="card-body">
              <div className="chart-container">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={statusData} dataKey="value" nameKey="name" innerRadius={65} outerRadius={100} paddingAngle={3} stroke="none">
                      {statusData.map((entry, index) => (
                        <Cell key={entry.name} fill={STATUS_COLORS[index % STATUS_COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={tooltipStyle} />
                    <Legend verticalAlign="bottom" iconType="circle" />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <div>
                <h3 className="card-title">Academic Year Distribution</h3>
                <p className="card-subtitle">Students across academic years</p>
              </div>
            </div>
            <div className="card-body">
              <div className="chart-container">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={yearData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                    <XAxis dataKey="name" tick={{ fontSize: 12, fill: 'var(--text-muted)' }} axisLine={false} tickLine={false} />
                    <YAxis allowDecimals={false} tick={{ fontSize: 12, fill: 'var(--text-muted)' }} axisLine={false} tickLine={false} />
                    <Tooltip cursor={{ fill: 'var(--bg-muted)' }} contentStyle={tooltipStyle} formatter={(value) => [value, 'Students']} />
                    <Bar dataKey="students" fill="#0ea5e9" radius={[6, 6, 0, 0]} maxBarSize={60} name="Students" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <div>
                <h3 className="card-title">Monthly Registration Trend</h3>
                <p className="card-subtitle">New student registrations over time</p>
              </div>
            </div>
            <div className="card-body">
              {monthlyData.length > 0 ? (
                <div className="chart-container">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={monthlyData} margin={{ top: 10, right: 20, left: -10, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                      <XAxis dataKey="month" tick={{ fontSize: 12, fill: 'var(--text-muted)' }} axisLine={false} tickLine={false} />
                      <YAxis allowDecimals={false} tick={{ fontSize: 12, fill: 'var(--text-muted)' }} axisLine={false} tickLine={false} />
                      <Tooltip contentStyle={tooltipStyle} formatter={(value) => [value, 'Registrations']} />
                      <Line type="monotone" dataKey="registrations" stroke="#2563eb" strokeWidth={3} dot={{ r: 4, fill: '#2563eb' }} activeDot={{ r: 6 }} name="Registrations" />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              ) : (
                <EmptyState icon={TrendingUp} title="No trend data" description="Monthly registration trends will appear as students are added." />
              )}
            </div>
            <p className="chart-legend-note">Trend is based on the registration date recorded when each student was added.</p>
          </div>
        </div>
      )}
    </div>
  );
}

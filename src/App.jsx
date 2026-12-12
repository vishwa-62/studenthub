import { useCallback, useEffect, useMemo, useState } from 'react';
import { ArrowRight, GraduationCap, Plus, Users } from 'lucide-react';
import Sidebar from './components/Sidebar.jsx';
import Navbar from './components/Navbar.jsx';
import Dashboard from './components/Dashboard.jsx';
import StudentForm from './components/StudentForm.jsx';
import SearchFilter from './components/SearchFilter.jsx';
import StudentTable from './components/StudentTable.jsx';
import EditStudentModal from './components/EditStudentModal.jsx';
import DeleteConfirmation from './components/DeleteConfirmation.jsx';
import StudentProfile from './components/StudentProfile.jsx';
import Toast from './components/Toast.jsx';
import Footer from './components/Footer.jsx';
import { SAMPLE_STUDENTS } from './data.js';
import { exportStudentsCsv, readStudents, THEME_KEY, writeStudents } from './utils.js';

function About() {
  return <div className="about-page"><div className="page-heading"><div><div className="eyebrow"><span className="eyebrow-line" /> BUILT FOR BETTER ORGANIZATION</div><h1>About StudentHub</h1><p>A simpler way to keep your student community organized.</p></div></div>
    <section className="about-hero"><div className="about-logo"><GraduationCap size={30} /></div><span className="modal-kicker">STUDENT MANAGEMENT, MADE SIMPLE</span><h2>Everything your student roster needs.<br /><span>Nothing it doesn’t.</span></h2><p>StudentHub brings student registration, records, and quick insights into one thoughtful workspace. Designed as a Week 2 Full Stack Web Development Internship project for Codomax Digital Solutions.</p><div className="about-meta"><span><strong>Developer</strong>Vishwa S</span><span><strong>Project</strong>Week 2 Internship</span><span><strong>Version</strong>1.0.0</span></div></section>
    <div className="about-feature-grid"><article className="about-feature"><span className="feature-mark blue"><Users size={19} /></span><h3>Student-first records</h3><p>Create, update, and explore complete student profiles from one accessible roster.</p></article><article className="about-feature"><span className="feature-mark violet"><GraduationCap size={19} /></span><h3>Useful at a glance</h3><p>See enrollment totals, activity, recent registrations, and department distribution together.</p></article><article className="about-feature"><span className="feature-mark green"><ArrowRight size={19} /></span><h3>Private by design</h3><p>Data is stored in this browser only. No account, external database, or backend required.</p></article></div>
    <div className="about-disclaimer">Demonstration project · Sample records are fictional · StudentHub is not affiliated with any education institution.</div>
  </div>;
}

export default function App() {
  const [students, setStudents] = useState(() => readStudents() ?? SAMPLE_STUDENTS);
  const [activePage, setActivePage] = useState('dashboard');
  const [theme, setTheme] = useState(() => {
    try { return window.localStorage.getItem(THEME_KEY) === 'dark' ? 'dark' : 'light'; } catch { return 'light'; }
  });
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [filters, setFilters] = useState({ search: '', department: '', academicYear: '', status: '' });
  const [sort, setSort] = useState({ key: 'registrationDate', direction: 'desc' });
  const [page, setPage] = useState(1);
  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [viewing, setViewing] = useState(null);
  const [toast, setToast] = useState(null);
  const pageSize = 7;

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { window.localStorage.setItem(THEME_KEY, theme); } catch { /* Theme remains available for this session. */ }
  }, [theme]);
  useEffect(() => {
    if (!writeStudents(students)) setToast({ type: 'error', message: 'Could not save changes to browser storage. Check your browser storage settings.' });
  }, [students]);
  useEffect(() => { setPage(1); }, [filters]);

  const notify = useCallback((message, type = 'success') => setToast({ message, type }), []);
  const navigate = (pageName) => { setActivePage(pageName); setMobileOpen(false); if (pageName === 'register') setEditing(null); };
  const addStudent = (student) => {
    if (students.some((existing) => existing.id.toLowerCase() === student.id.toLowerCase() || existing.email.toLowerCase() === student.email.toLowerCase())) {
      notify('A student with that ID or email already exists.', 'error'); return;
    }
    setStudents((current) => [...current, student]);
    notify(`${student.fullName} has been registered successfully.`);
    setActivePage('students');
  };
  const updateStudent = (student) => {
    setStudents((current) => current.map((item) => item.id === editing?.id ? student : item));
    setEditing(null); setViewing(null); notify(`${student.fullName}’s record has been updated.`);
  };
  const deleteStudent = () => {
    setStudents((current) => current.filter((student) => student.id !== deleting.id));
    notify(`${deleting.fullName} has been removed.`, 'info'); setDeleting(null); setViewing(null);
  };
  const filteredStudents = useMemo(() => {
    const query = filters.search.trim().toLowerCase();
    return students.filter((student) => {
      const matchesQuery = !query || [student.fullName, student.id, student.email].some((value) => value?.toLowerCase().includes(query));
      return matchesQuery && (!filters.department || student.department === filters.department) && (!filters.academicYear || student.academicYear === filters.academicYear) && (!filters.status || student.status === filters.status);
    }).sort((a, b) => {
      const first = String(a[sort.key] || '').toLowerCase();
      const second = String(b[sort.key] || '').toLowerCase();
      return first.localeCompare(second, undefined, { numeric: true }) * (sort.direction === 'asc' ? 1 : -1);
    });
  }, [students, filters, sort]);
  const changeSort = (key) => setSort((current) => ({ key, direction: current.key === key && current.direction === 'asc' ? 'desc' : 'asc' }));
  const openEdit = (student) => { setViewing(null); setEditing(student); };
  const pageTitle = { dashboard: 'Overview', register: 'Register student', students: 'Manage students', about: 'About' }[activePage];
  return <div className="app-shell">
    <Sidebar active={activePage} onNavigate={navigate} collapsed={collapsed} onToggle={() => setCollapsed((value) => !value)} mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    <main className="main-area">
      <Navbar theme={theme} currentPage={pageTitle} onThemeToggle={() => setTheme((value) => value === 'light' ? 'dark' : 'light')} onMenu={() => setMobileOpen(true)} onNavigate={navigate} />
      <div className="page-content">
        {activePage === 'dashboard' && <Dashboard students={students} onNavigate={navigate} onViewStudent={setViewing} />}
        {activePage === 'register' && <div className="register-page">
          <div className="page-heading"><div><div className="eyebrow"><span className="eyebrow-line" /> STUDENT ENROLLMENT</div><h1>Register a student</h1><p>Add a new student to your campus community.</p></div><button className="button button-quiet" onClick={() => navigate('students')}><Users size={16} /> View students</button></div>
          <div className="registration-layout"><section className="panel registration-panel"><div className="registration-panel-head"><span className="registration-icon"><Plus size={19} /></span><div><h2>Student registration</h2><p>Enter the student’s personal and academic information.</p></div></div><StudentForm students={students} onSubmit={addStudent} onCancel={() => navigate('dashboard')} /></section><aside className="form-aside"><div className="aside-note"><span className="aside-note-icon"><GraduationCap size={19} /></span><h3>A good place to start</h3><p>Every student profile gives you a clearer picture of your campus community.</p><div className="aside-stat"><span className="aside-stat-icon"><Users size={16} /></span><span><strong>{students.length} students</strong><small>currently in your workspace</small></span></div></div><div className="aside-privacy"><span>✦</span><p>Your data is saved securely in this browser. No external account or database.</p></div></aside></div>
        </div>}
        {activePage === 'students' && <div className="students-page">
          <div className="page-heading"><div><div className="eyebrow"><span className="eyebrow-line" /> YOUR CAMPUS DIRECTORY</div><h1>Manage students</h1><p>One place for every student profile, always up to date.</p></div><button className="button button-primary" onClick={() => navigate('register')}><Plus size={16} /> Add student</button></div>
          <SearchFilter filters={filters} onChange={setFilters} onReset={() => setFilters({ search: '', department: '', academicYear: '', status: '' })} onExport={() => { exportStudentsCsv(filteredStudents); notify(`${filteredStudents.length} student records exported.`); }} resultCount={filteredStudents.length} totalCount={students.length} />
          <section className="panel students-table-panel"><div className="table-heading"><div><h2>Student directory <span>{filteredStudents.length}</span></h2><p>Browse and manage your registered students</p></div><div className="table-legend"><span><i className="legend-active" /> Active</span><span><i className="legend-inactive" /> Inactive</span></div></div><StudentTable students={filteredStudents} totalCount={students.length} sort={sort} onSort={changeSort} onView={setViewing} onEdit={openEdit} onDelete={setDeleting} page={page} pageSize={pageSize} onPageChange={setPage} emptyAction={() => navigate('register')} /></section>
          <div className="directory-note"><span>Showing real-time records from this browser.</span><button onClick={() => navigate('dashboard')}>Back to dashboard <ArrowRight size={14} /></button></div>
        </div>}
        {activePage === 'about' && <About />}
      </div>
      <Footer />
    </main>
    <EditStudentModal student={editing} students={students} onClose={() => setEditing(null)} onSave={updateStudent} />
    <DeleteConfirmation student={deleting} onCancel={() => setDeleting(null)} onConfirm={deleteStudent} />
    <StudentProfile student={viewing} onClose={() => setViewing(null)} onEdit={openEdit} />
    <Toast toast={toast} onClose={() => setToast(null)} />
  </div>;
}

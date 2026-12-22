import { useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  Search,
  Eye,
  Pencil,
  Trash2,
  Download,
  Filter,
  X,
  UserPlus,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
} from 'lucide-react';
import { useStudents } from '../context/StudentContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import { DEPARTMENTS, ACADEMIC_YEARS } from '../utils/constants';
import { formatDate, toCSV, downloadFile, getInitials, avatarColor } from '../utils/helpers';
import Pagination from '../components/Pagination.jsx';
import EmptyState from '../components/EmptyState.jsx';
import StudentDetailsModal from '../components/StudentDetailsModal.jsx';
import EditStudentModal from '../components/EditStudentModal.jsx';
import DeleteConfirmationModal from '../components/DeleteConfirmationModal.jsx';

const PAGE_SIZE = 8;

function SortIcon({ sortBy, col }) {
  if (col === 'name') {
    if (sortBy === 'name_asc') return <ArrowUp size={14} />;
    if (sortBy === 'name_desc') return <ArrowDown size={14} />;
    return <ArrowUpDown size={14} />;
  }
  if (col === 'date') {
    if (sortBy === 'date_asc') return <ArrowUp size={14} />;
    if (sortBy === 'date_desc') return <ArrowDown size={14} />;
    return <ArrowUpDown size={14} />;
  }
  return <ArrowUpDown size={14} />;
}

export default function ManageStudents() {
  const { students, updateStudent, deleteStudent } = useStudents();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();

  const [search, setSearch] = useState('');
  const [department, setDepartment] = useState('all');
  const [year, setYear] = useState('all');
  const [status, setStatus] = useState('all');
  const [sortBy, setSortBy] = useState('date_desc');
  const [page, setPage] = useState(1);

  const updateSearch = (value) => { setSearch(value); setPage(1); };
  const updateDepartment = (value) => { setDepartment(value); setPage(1); };
  const updateYear = (value) => { setYear(value); setPage(1); };
  const updateStatus = (value) => { setStatus(value); setPage(1); };


  const [viewStudent, setViewStudent] = useState(null);
  const [editStudent, setEditStudent] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  // Allow navigation state to prefill search (e.g. from dashboard quick action)
  useEffect(() => {
    if (location.state?.search) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- syncing from navigation state once
      setSearch(location.state.search);
      navigate(location.pathname, { replace: true, state: {} });
    }
  }, [location, navigate]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    let list = students.filter((s) => {
      const matchesSearch =
        !q ||
        s.fullName.toLowerCase().includes(q) ||
        s.id.toLowerCase().includes(q) ||
        s.email.toLowerCase().includes(q);
      const matchesDept = department === 'all' || s.department === department;
      const matchesYear = year === 'all' || s.academicYear === year;
      const matchesStatus = status === 'all' || s.status === status;
      return matchesSearch && matchesDept && matchesYear && matchesStatus;
    });

    list.sort((a, b) => {
      switch (sortBy) {
        case 'name_asc':
          return a.fullName.localeCompare(b.fullName);
        case 'name_desc':
          return b.fullName.localeCompare(a.fullName);
        case 'date_asc':
          return new Date(a.createdAt) - new Date(b.createdAt);
        case 'date_desc':
        default:
          return new Date(b.createdAt) - new Date(a.createdAt);
      }
    });

    return list;
  }, [students, search, department, year, status, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginated = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const hasActiveFilters = search || department !== 'all' || year !== 'all' || status !== 'all';

  const clearFilters = () => {
    setSearch('');
    setDepartment('all');
    setYear('all');
    setStatus('all');
    setPage(1);
  };

  const handleExport = () => {
    if (filtered.length === 0) {
      showToast('There are no student records to export.', 'warning');
      return;
    }
    const csv = toCSV(filtered);
    const stamp = new Date().toISOString().slice(0, 10);
    downloadFile(csv, `edutrack-students-${stamp}.csv`);
    showToast(`Exported ${filtered.length} student record${filtered.length === 1 ? '' : 's'} as CSV.`, 'success');
  };

  const handleSaveEdit = (updated) => {
    updateStudent(editStudent.id, updated);
    // also update view modal if open for same student
    if (viewStudent && viewStudent.id === editStudent.id) {
      setViewStudent({ ...viewStudent, ...updated });
    }
    setEditStudent(null);
    showToast(`"${updated.fullName}" was updated successfully.`, 'success');
  };

  const handleConfirmDelete = (student) => {
    deleteStudent(student.id);
    if (viewStudent && viewStudent.id === student.id) setViewStudent(null);
    if (editStudent && editStudent.id === student.id) setEditStudent(null);
    setDeleteTarget(null);
    showToast(`"${student.fullName}" was deleted.`, 'success');
  };

  const openEditFromView = (student) => {
    setViewStudent(null);
    setEditStudent(student);
  };

  const toggleNameSort = () => {
    setSortBy((s) => (s === 'name_asc' ? 'name_desc' : 'name_asc'));
    setPage(1);
  };
  const toggleDateSort = () => {
    setSortBy((s) => (s === 'date_desc' ? 'date_asc' : 'date_desc'));
    setPage(1);
  };

  return (
    <div className="container-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Manage Students</h1>
          <p className="page-subtitle">View, search, edit, and manage all registered student records.</p>
        </div>
        <div className="page-header-actions">
          <button className="btn btn-secondary" onClick={handleExport}>
            <Download size={16} />
            Export CSV
          </button>
          <button className="btn btn-primary" onClick={() => navigate('/register')}>
            <UserPlus size={16} />
            Add Student
          </button>
        </div>
      </div>

      <div className="card">
        <div className="toolbar">
          <div className="toolbar-row">
            <div className="search-input-wrap">
              <Search size={18} className="search-icon" />
              <input
                className="input"
                type="text"
                placeholder="Search by name, student ID, or email..."
                value={search}
                onChange={(e) => updateSearch(e.target.value)}
                aria-label="Search students"
              />
            </div>
            <div className="filter-group">
              <select className="select filter-select" value={department} onChange={(e) => updateDepartment(e.target.value)} aria-label="Filter by department">
                <option value="all">All Departments</option>
                {DEPARTMENTS.map((d) => <option key={d} value={d}>{d}</option>)}
              </select>
              <select className="select filter-select" value={year} onChange={(e) => updateYear(e.target.value)} aria-label="Filter by academic year">
                <option value="all">All Years</option>
                {ACADEMIC_YEARS.map((y) => <option key={y} value={y}>{y}</option>)}
              </select>
              <select className="select filter-select" value={status} onChange={(e) => updateStatus(e.target.value)} aria-label="Filter by status">
                <option value="all">All Status</option>
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
              {hasActiveFilters && (
                <button className="btn btn-ghost" onClick={clearFilters}>
                  <X size={16} />
                  Clear
                </button>
              )}
            </div>
          </div>
          <div className="toolbar-row">
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--text-muted)', fontSize: 13 }}>
              <Filter size={15} />
              <span>
                {hasActiveFilters ? 'Filtered results' : 'All students'} 
              </span>
            </div>
            <span className="toolbar-meta">
              {filtered.length} {filtered.length === 1 ? 'record' : 'records'} found
            </span>
          </div>
        </div>

        {students.length === 0 ? (
          <EmptyState
            icon={UserPlus}
            title="No students yet"
            description="Your student directory is empty. Register a student to start managing records, or load demo data from Settings."
            action={
              <>
                <button className="btn btn-primary" onClick={() => navigate('/register')}><UserPlus size={16} />Register Student</button>
                <button className="btn btn-secondary" onClick={() => navigate('/settings')}>Open Settings</button>
              </>
            }
          />
        ) : filtered.length === 0 ? (
          <EmptyState
            icon={Search}
            title="No matching students"
            description="We couldn't find any students matching your search or filters. Try adjusting your criteria."
            action={<button className="btn btn-secondary" onClick={clearFilters}>Clear Filters</button>}
          />
        ) : (
          <>
            <div className="table-wrap">
              <table className="table">
                <thead>
                  <tr>
                    <th className="th-sortable" onClick={toggleNameSort} aria-sort={sortBy === 'name_asc' ? 'ascending' : sortBy === 'name_desc' ? 'descending' : 'none'}>
                      <span className="th-sort-inner">Student <SortIcon sortBy={sortBy} col="name" /></span>
                    </th>
                    <th>Student ID</th>
                    <th className="hide-mobile">Email</th>
                    <th>Department</th>
                    <th className="hide-mobile">Year</th>
                    <th>Status</th>
                    <th className="th-sortable hide-mobile" onClick={toggleDateSort} aria-sort={sortBy === 'date_asc' ? 'ascending' : sortBy === 'date_desc' ? 'descending' : 'none'}>
                      <span className="th-sort-inner">Registered <SortIcon sortBy={sortBy} col="date" /></span>
                    </th>
                    <th style={{ width: 120 }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {paginated.map((s) => (
                    <tr key={s.id}>
                      <td>
                        <div className="table-student-cell">
                          <div className="table-avatar" style={{ background: avatarColor(s.fullName) }}>
                            {getInitials(s.fullName)}
                          </div>
                          <div>
                            <div className="table-student-name">{s.fullName}</div>
                            <div className="table-student-sub">{s.phone}</div>
                          </div>
                        </div>
                      </td>
                      <td className="cell-id">{s.id}</td>
                      <td className="cell-muted hide-mobile">{s.email}</td>
                      <td>{s.department}</td>
                      <td className="hide-mobile">{s.academicYear}</td>
                      <td>
                        <span className={`badge ${s.status === 'Active' ? 'badge-active' : 'badge-inactive'}`}>
                          <span className="badge-dot"></span>
                          {s.status}
                        </span>
                      </td>
                      <td className="cell-muted hide-mobile">{formatDate(s.createdAt)}</td>
                      <td>
                        <div className="table-actions">
                          <button className="icon-btn" onClick={() => setViewStudent(s)} aria-label={`View ${s.fullName}`} title="View details">
                            <Eye size={17} />
                          </button>
                          <button className="icon-btn primary" onClick={() => setEditStudent(s)} aria-label={`Edit ${s.fullName}`} title="Edit">
                            <Pencil size={17} />
                          </button>
                          <button className="icon-btn danger" onClick={() => setDeleteTarget(s)} aria-label={`Delete ${s.fullName}`} title="Delete">
                            <Trash2 size={17} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <Pagination
              currentPage={safePage}
              totalPages={totalPages}
              totalItems={filtered.length}
              pageSize={PAGE_SIZE}
              onPageChange={setPage}
            />
          </>
        )}
      </div>

      {viewStudent && (
        <StudentDetailsModal
          student={viewStudent}
          onClose={() => setViewStudent(null)}
          onEdit={openEditFromView}
        />
      )}
      {editStudent && (
        <EditStudentModal
          student={editStudent}
          existingStudents={students}
          onClose={() => setEditStudent(null)}
          onSave={handleSaveEdit}
        />
      )}
      {deleteTarget && (
        <DeleteConfirmationModal
          student={deleteTarget}
          onCancel={() => setDeleteTarget(null)}
          onConfirm={handleConfirmDelete}
        />
      )}
    </div>
  );
}

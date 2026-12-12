import { ArrowDown, ArrowUp, ArrowUpDown, Eye, MoreHorizontal, Pencil, Trash2, Users } from 'lucide-react';
import { useState } from 'react';

const initials = (name) => name.split(' ').map((word) => word[0]).slice(0, 2).join('').toUpperCase();
const colors = ['lavender', 'mint', 'peach', 'blue', 'rose'];

export default function StudentTable({ students, onView, onEdit, onDelete, sort, onSort, page, pageSize, onPageChange, totalCount, emptyAction }) {
  const [menuId, setMenuId] = useState(null);
  const pageCount = Math.max(1, Math.ceil(students.length / pageSize));
  const visible = students.slice((page - 1) * pageSize, page * pageSize);
  const sortButton = (label, key) => {
    const active = sort.key === key;
    const Icon = active ? (sort.direction === 'asc' ? ArrowUp : ArrowDown) : ArrowUpDown;
    return <button className={`sort-button ${active ? 'sort-active' : ''}`} onClick={() => onSort(key)}>{label}<Icon size={14} /></button>;
  };
  const dateLabel = (date) => date ? new Date(`${date}T00:00:00`).toLocaleDateString('en', { month: 'short', day: 'numeric', year: 'numeric' }) : '—';
  return <div className="table-wrap">
    {visible.length ? <table className="student-table">
      <thead><tr><th>{sortButton('Student', 'fullName')}</th><th>{sortButton('Student ID', 'id')}</th><th>Department</th><th>{sortButton('Year', 'academicYear')}</th><th>{sortButton('Status', 'status')}</th><th>{sortButton('Registered', 'registrationDate')}</th><th><span className="sr-only">Actions</span></th></tr></thead>
      <tbody>{visible.map((student, index) => <tr key={student.id}>
        <td><button className="student-cell" onClick={() => onView(student)}><span className={`avatar table-avatar ${colors[(index + (page - 1) * pageSize) % colors.length]}`}>{initials(student.fullName)}</span><span><strong>{student.fullName}</strong><small>{student.email}</small></span></button></td>
        <td><span className="id-code">{student.id}</span></td><td><span className="department-chip">{student.department}</span></td><td><span className="year-text">{student.academicYear}</span></td>
        <td><span className={`status-pill ${student.status === 'Active' ? 'status-active' : 'status-inactive'}`}><i />{student.status}</span></td><td><span className="date-text">{dateLabel(student.registrationDate)}</span></td>
        <td><div className="row-actions"><button className="row-action view-action" onClick={() => onView(student)} title="View profile" aria-label={`View ${student.fullName}`}><Eye size={16} /></button><button className="row-action" onClick={() => onEdit(student)} title="Edit student" aria-label={`Edit ${student.fullName}`}><Pencil size={15} /></button><div className="more-wrap"><button className="row-action" aria-label={`More actions for ${student.fullName}`} onClick={() => setMenuId(menuId === student.id ? null : student.id)}><MoreHorizontal size={17} /></button>{menuId === student.id && <><button className="menu-dismiss" aria-label="Close actions menu" onClick={() => setMenuId(null)} /><div className="row-menu"><button onClick={() => { onView(student); setMenuId(null); }}><Eye size={14} /> View profile</button><button onClick={() => { onEdit(student); setMenuId(null); }}><Pencil size={14} /> Edit student</button><button className="danger-menu" onClick={() => { onDelete(student); setMenuId(null); }}><Trash2 size={14} /> Delete student</button></div></>}</div></div></td>
      </tr>)}</tbody>
    </table> : <div className="table-empty"><div className="empty-illustration"><Users size={25} /></div><h3>No students found</h3><p>Try adjusting your filters or add a new student to get started.</p>{emptyAction && <button className="button button-primary" onClick={emptyAction}>Register student</button>}</div>}
    {visible.length > 0 && <div className="table-footer"><span>Showing <strong>{(page - 1) * pageSize + 1}–{Math.min(page * pageSize, students.length)}</strong> of <strong>{students.length}</strong> students <span className="footer-total">· {totalCount} total</span></span><div className="pagination"><button onClick={() => onPageChange(Math.max(1, page - 1))} disabled={page <= 1}>Previous</button>{Array.from({ length: pageCount }, (_, index) => index + 1).map((number) => <button key={number} className={page === number ? 'page-active' : ''} aria-label={`Page ${number}`} onClick={() => onPageChange(number)}>{number}</button>)}<button onClick={() => onPageChange(Math.min(pageCount, page + 1))} disabled={page >= pageCount}>Next</button></div></div>}
  </div>;
}

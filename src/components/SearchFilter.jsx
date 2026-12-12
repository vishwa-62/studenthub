import { useEffect, useRef } from 'react';
import { Download, RotateCcw, Search, SlidersHorizontal, X } from 'lucide-react';
import { ACADEMIC_YEARS, DEPARTMENTS } from '../data.js';

export default function SearchFilter({ filters, onChange, onReset, onExport, resultCount, totalCount }) {
  const searchRef = useRef(null);
  const set = (key, value) => onChange({ ...filters, [key]: value });
  const hasFilters = Object.values(filters).some(Boolean);
  useEffect(() => {
    const handleShortcut = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        searchRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleShortcut);
    return () => window.removeEventListener('keydown', handleShortcut);
  }, []);
  return <div className="filter-panel">
    <div className="filter-topline"><div className="filter-label"><span className="filter-icon"><SlidersHorizontal size={16} /></span><strong>Find a student</strong><span className="filter-count">{resultCount} of {totalCount}</span></div><button className="button button-outline export-button" onClick={onExport} disabled={!totalCount}><Download size={15} /> Export CSV</button></div>
    <div className="filter-controls">
      <label className="search-control"><Search size={17} /><input ref={searchRef} value={filters.search} onChange={(event) => set('search', event.target.value)} placeholder="Search name, ID, or email..." aria-label="Search students" />{filters.search && <button aria-label="Clear search" onClick={() => set('search', '')}><X size={15} /></button>}<kbd>Ctrl K</kbd></label>
      <select aria-label="Filter by department" value={filters.department} onChange={(event) => set('department', event.target.value)}><option value="">All departments</option>{DEPARTMENTS.map((department) => <option key={department}>{department}</option>)}</select>
      <select aria-label="Filter by academic year" value={filters.academicYear} onChange={(event) => set('academicYear', event.target.value)}><option value="">All years</option>{ACADEMIC_YEARS.map((year) => <option key={year}>{year}</option>)}</select>
      <select aria-label="Filter by status" value={filters.status} onChange={(event) => set('status', event.target.value)}><option value="">All statuses</option><option>Active</option><option>Inactive</option></select>
      {hasFilters && <button className="reset-filter" onClick={onReset}><RotateCcw size={14} /> Reset</button>}
    </div>
  </div>;
}

import { useRef, useState } from 'react';
import {
  Sun,
  Moon,
  Download,
  Upload,
  Trash2,
  Database,
  Info,
  ShieldAlert,
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext.jsx';
import { useStudents } from '../context/StudentContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import { downloadFile } from '../utils/helpers';
import { isValidStudent, sanitizeStudent } from '../utils/storage';

function ConfirmDialog({ title, message, warning, confirmLabel, confirmTone = 'danger', onCancel, onConfirm }) {
  return (
    <div className="modal-overlay" role="dialog" aria-modal="true" aria-label={title} onMouseDown={(e) => e.target === e.currentTarget && onCancel()}>
      <div className="modal modal-sm">
        <div className="modal-header">
          <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
            <div style={{ width: 44, height: 44, borderRadius: 12, background: confirmTone === 'danger' ? '#fee2e2' : '#dbeafe', color: confirmTone === 'danger' ? '#dc2626' : '#2563eb', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <ShieldAlert size={22} />
            </div>
            <div>
              <h3 className="modal-title">{title}</h3>
              <p className="modal-subtitle">Please confirm this action.</p>
            </div>
          </div>
        </div>
        <div className="modal-body">
          <p className="confirm-message">{message}</p>
          {warning && <div className="confirm-warning">{warning}</div>}
        </div>
        <div className="modal-footer">
          <button className="btn btn-secondary" onClick={onCancel}>Cancel</button>
          <button className={`btn ${confirmTone === 'danger' ? 'btn-danger' : 'btn-primary'}`} onClick={onConfirm}>{confirmLabel}</button>
        </div>
      </div>
    </div>
  );
}

export default function Settings() {
  const { theme, setTheme } = useTheme();
  const { students, clearAll, loadDemoData, importStudents } = useStudents();
  const { showToast } = useToast();
  const fileInputRef = useRef(null);
  const [showClearConfirm, setShowClearConfirm] = useState(false);
  const [pendingImport, setPendingImport] = useState(null); // { students: [], fileName }

  const handleExport = () => {
    if (students.length === 0) {
      showToast('There is no student data to export.', 'warning');
      return;
    }
    const payload = {
      app: 'EduTrack',
      exportedAt: new Date().toISOString(),
      count: students.length,
      students,
    };
    const stamp = new Date().toISOString().slice(0, 10);
    downloadFile(JSON.stringify(payload, null, 2), `edutrack-data-${stamp}.json`, 'application/json');
    showToast(`Exported ${students.length} student record${students.length === 1 ? '' : 's'} as JSON.`, 'success');
  };

  const handleImportClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    if (!file.name.toLowerCase().endsWith('.json')) {
      showToast('Please select a valid .json file.', 'error');
      return;
    }

    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      const rawList = Array.isArray(parsed) ? parsed : Array.isArray(parsed?.students) ? parsed.students : null;
      if (!rawList) {
        showToast('Invalid file format. Expected a JSON array or an object with a "students" array.', 'error');
        return;
      }

      const valid = [];
      let invalidCount = 0;
      const seen = new Set();
      for (const item of rawList) {
        if (!isValidStudent(item)) {
          invalidCount++;
          continue;
        }
        const clean = sanitizeStudent(item);
        if (seen.has(clean.id.toLowerCase())) {
          invalidCount++;
          continue;
        }
        seen.add(clean.id.toLowerCase());
        valid.push(clean);
      }

      if (valid.length === 0) {
        showToast('No valid student records were found in the selected file.', 'error');
        return;
      }

      setPendingImport({ students: valid, fileName: file.name, invalidCount, total: rawList.length });
    } catch (err) {
      console.error('Import failed:', err);
      showToast('Could not read the file. Make sure it is valid JSON.', 'error');
    }
  };

  const confirmImport = () => {
    if (!pendingImport) return;
    importStudents(pendingImport.students);
    showToast(`Imported ${pendingImport.students.length} student record${pendingImport.students.length === 1 ? '' : 's'} from "${pendingImport.fileName}".`, 'success');
    setPendingImport(null);
  };

  const handleClearAll = () => {
    clearAll();
    setShowClearConfirm(false);
    showToast('All student data has been cleared.', 'success');
  };

  const handleLoadDemo = () => {
    const before = new Set(students.map((s) => s.id.toLowerCase()));
    loadDemoData();
    // compute how many were actually new based on known demo IDs vs current
    // message stays accurate even if called repeatedly
    const demoIds = ['stu-2026-001','stu-2026-002','stu-2026-003','stu-2026-004','stu-2026-005','stu-2026-006','stu-2026-007','stu-2026-008'];
    const added = demoIds.filter((id) => !before.has(id)).length;
    if (added === 0) {
      showToast('Demo data is already loaded.', 'info');
    } else {
      showToast(`Added ${added} demo student record${added === 1 ? '' : 's'}.`, 'success');
    }
  };

  return (
    <div className="container-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Settings</h1>
          <p className="page-subtitle">Manage appearance, data, and application preferences.</p>
        </div>
      </div>

      <div className="settings-grid">
        <div className="card">
          <div className="card-header">
            <div>
              <h3 className="card-title">Appearance</h3>
              <p className="card-subtitle">Customize how EduTrack looks for you.</p>
            </div>
          </div>
          <div className="card-body">
            <div className="setting-row">
              <div className="setting-info">
                <p className="setting-label">Theme</p>
                <p className="setting-desc">Choose light or dark mode. Your preference is saved automatically on this device.</p>
              </div>
              <div className="setting-control">
                <div className="theme-switch" role="radiogroup" aria-label="Theme selection">
                  <button
                    className={`theme-option ${theme === 'light' ? 'active' : ''}`}
                    onClick={() => setTheme('light')}
                    role="radio"
                    aria-checked={theme === 'light'}
                  >
                    <Sun size={16} /> Light
                  </button>
                  <button
                    className={`theme-option ${theme === 'dark' ? 'active' : ''}`}
                    onClick={() => setTheme('dark')}
                    role="radio"
                    aria-checked={theme === 'dark'}
                  >
                    <Moon size={16} /> Dark
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <div>
              <h3 className="card-title">Data Management</h3>
              <p className="card-subtitle">Export, import, or manage your student records.</p>
            </div>
          </div>
          <div className="card-body">
            <div className="setting-row">
              <div className="setting-info">
                <p className="setting-label">Export student data</p>
                <p className="setting-desc">Download all student records as a JSON file. Useful for backups or moving data.</p>
              </div>
              <div className="setting-control">
                <button className="btn btn-secondary" onClick={handleExport}>
                  <Download size={16} /> Export JSON
                </button>
              </div>
            </div>

            <div className="setting-row">
              <div className="setting-info">
                <p className="setting-label">Import student data</p>
                <p className="setting-desc">Import student records from a valid EduTrack JSON export. Matching student IDs will be updated; new IDs will be added.</p>
              </div>
              <div className="setting-control">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".json,application/json"
                  className="file-input-hidden"
                  onChange={handleFileChange}
                  aria-label="Import JSON file"
                />
                <button className="btn btn-secondary" onClick={handleImportClick}>
                  <Upload size={16} /> Import JSON
                </button>
              </div>
            </div>

            <div className="setting-row">
              <div className="setting-info">
                <p className="setting-label">Load demo data</p>
                <p className="setting-desc">Add sample student records for testing. This does not remove your existing students.</p>
              </div>
              <div className="setting-control">
                <button className="btn btn-secondary" onClick={handleLoadDemo}>
                  <Database size={16} /> Load Demo Data
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="card danger-zone">
          <div className="card-header">
            <div>
              <h3 className="card-title" style={{ color: 'var(--danger)' }}>Danger Zone</h3>
              <p className="card-subtitle">Irreversible actions. Please proceed with caution.</p>
            </div>
          </div>
          <div className="card-body">
            <div className="setting-row">
              <div className="setting-info">
                <p className="setting-label">Clear all student data</p>
                <p className="setting-desc">Permanently delete all student records from this browser. This action cannot be undone.</p>
              </div>
              <div className="setting-control">
                <button className="btn btn-danger" onClick={() => setShowClearConfirm(true)}>
                  <Trash2 size={16} /> Clear All Data
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <div>
              <h3 className="card-title">Application Information</h3>
              <p className="card-subtitle">Details about this EduTrack installation.</p>
            </div>
          </div>
          <div className="card-body">
            <div className="about-list">
              <div className="about-row">
                <span className="about-key">Application</span>
                <span className="about-val">EduTrack</span>
              </div>
              <div className="about-row">
                <span className="about-key">Full name</span>
                <span className="about-val">Student Registration &amp; Management System</span>
              </div>
              <div className="about-row">
                <span className="about-key">Version</span>
                <span className="about-val">1.0.0</span>
              </div>
              <div className="about-row">
                <span className="about-key">Built with</span>
                <span className="about-val">React, Vite, React Router, Recharts</span>
              </div>
              <div className="about-row">
                <span className="about-key">Data storage</span>
                <span className="about-val">Browser LocalStorage (this device)</span>
              </div>
              <div className="about-row">
                <span className="about-key">Total records</span>
                <span className="about-val">{students.length} student{students.length === 1 ? '' : 's'}</span>
              </div>
              <div className="about-row">
                <span className="about-key">Theme preference</span>
                <span className="about-val" style={{ textTransform: 'capitalize' }}>{theme}</span>
              </div>
            </div>
            <div className="info-banner" style={{ marginTop: 20, marginBottom: 0 }}>
              <Info size={18} style={{ flexShrink: 0, marginTop: 2 }} />
              <div>
                <strong>Local data notice</strong>
                EduTrack stores data in your browser's LocalStorage. Clearing browser data or using a different browser/device will affect the records shown here. Use Export JSON to keep a backup.
              </div>
            </div>
          </div>
        </div>
      </div>

      {showClearConfirm && (
        <ConfirmDialog
          title="Clear All Student Data"
          message={<>This will permanently delete <strong>{students.length}</strong> student record{students.length === 1 ? '' : 's'} from EduTrack on this device.</>}
          warning="This action cannot be undone. Consider exporting a JSON backup before clearing."
          confirmLabel="Yes, Clear All Data"
          confirmTone="danger"
          onCancel={() => setShowClearConfirm(false)}
          onConfirm={handleClearAll}
        />
      )}

      {pendingImport && (
        <ConfirmDialog
          title="Import Student Data"
          message={
            <>
              Found <strong>{pendingImport.students.length}</strong> valid student record{pendingImport.students.length === 1 ? '' : 's'} in <strong>{pendingImport.fileName}</strong>.
              {pendingImport.invalidCount > 0 ? ` ${pendingImport.invalidCount} invalid or duplicate entr${pendingImport.invalidCount === 1 ? 'y was' : 'ies were'} skipped.` : ''}
            </>
          }
          warning="Records with matching Student IDs will be updated. New records will be added. Your existing records with different IDs will be kept."
          confirmLabel="Import Records"
          confirmTone="primary"
          onCancel={() => setPendingImport(null)}
          onConfirm={confirmImport}
        />
      )}
    </div>
  );
}

import { useState } from 'react';
import { RotateCcw, Save, UserPlus } from 'lucide-react';
import { DEPARTMENTS, ACADEMIC_YEARS, SEMESTERS, GENDERS } from '../utils/constants';
import { validateStudent, hasErrors } from '../utils/validation';
import { todayISO } from '../utils/helpers';

const emptyForm = (id) => ({
  id: id || '',
  fullName: '',
  email: '',
  phone: '',
  dob: '',
  gender: '',
  department: '',
  academicYear: '',
  semester: '',
  enrollmentDate: todayISO(),
  address: '',
  status: 'Active',
});

export default function StudentForm({
  initialValues,
  mode = 'create',
  existingStudents = [],
  nextId,
  onSubmit,
  onCancel,
  submitLabel,
}) {
  const isEdit = mode === 'edit';
  const makeInitial = () => (initialValues ? { ...emptyForm(initialValues.id), ...initialValues } : emptyForm(nextId ? nextId() : ''));
  const [values, setValues] = useState(makeInitial);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => {
      const next = { ...prev, [name]: value };
      // live-validate touched fields
      if (touched[name]) {
        const fieldErrors = validateStudent(next, existingStudents, isEdit ? initialValues?.id : null);
        setErrors((prevErr) => ({ ...prevErr, [name]: fieldErrors[name] || '' }));
      }
      return next;
    });
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const fieldErrors = validateStudent(values, existingStudents, isEdit ? initialValues?.id : null);
    setErrors((prev) => ({ ...prev, [name]: fieldErrors[name] || '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const allErrors = validateStudent(values, existingStudents, isEdit ? initialValues?.id : null);
    setErrors(allErrors);
    // mark all touched
    const allTouched = {};
    Object.keys(values).forEach((k) => { allTouched[k] = true; });
    setTouched(allTouched);
    if (hasErrors(allErrors)) return;

    const payload = {
      id: values.id.trim(),
      fullName: values.fullName.trim(),
      email: values.email.trim().toLowerCase(),
      phone: values.phone.trim(),
      dob: values.dob,
      gender: values.gender,
      department: values.department,
      academicYear: values.academicYear,
      semester: values.semester,
      enrollmentDate: values.enrollmentDate,
      address: values.address.trim(),
      status: values.status,
      createdAt: isEdit ? (initialValues.createdAt || new Date().toISOString()) : new Date().toISOString(),
    };
    onSubmit(payload);
  };

  const handleReset = () => {
    if (isEdit) {
      setValues({ ...emptyForm(initialValues.id), ...initialValues });
    } else {
      const fresh = emptyForm(nextId ? nextId() : '');
      setValues({ ...fresh, enrollmentDate: todayISO(), status: 'Active' });
    }
    setErrors({});
    setTouched({});
  };

  const today = todayISO();

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="form-section">
        <div className="form-section-header">
          <h3 className="form-section-title">Student Information</h3>
          <p className="form-section-desc">Basic identification details for the student record.</p>
        </div>
        <div className="form-grid">
          <div className="form-group">
            <label className="form-label" htmlFor={`${mode}-id`}>Student ID <span className="required">*</span></label>
            <input
              id={`${mode}-id`}
              name="id"
              className={`input ${errors.id ? 'error' : ''}`}
              value={values.id}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="STU-2026-001"
              readOnly={isEdit}
              aria-invalid={!!errors.id}
              aria-describedby={errors.id ? `${mode}-id-error` : undefined}
            />
            {errors.id ? <span className="field-error" id={`${mode}-id-error`}>{errors.id}</span> : <span className="field-hint">{isEdit ? 'Student ID cannot be changed.' : 'Auto-generated. You can edit if needed.'}</span>}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor={`${mode}-fullName`}>Full Name <span className="required">*</span></label>
            <input
              id={`${mode}-fullName`}
              name="fullName"
              className={`input ${errors.fullName ? 'error' : ''}`}
              value={values.fullName}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="Enter student's full name"
              autoComplete="name"
              aria-invalid={!!errors.fullName}
            />
            {errors.fullName && <span className="field-error">{errors.fullName}</span>}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor={`${mode}-email`}>Email Address <span className="required">*</span></label>
            <input
              id={`${mode}-email`}
              name="email"
              type="email"
              className={`input ${errors.email ? 'error' : ''}`}
              value={values.email}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="student@example.com"
              autoComplete="email"
              aria-invalid={!!errors.email}
            />
            {errors.email && <span className="field-error">{errors.email}</span>}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor={`${mode}-phone`}>Phone Number <span className="required">*</span></label>
            <input
              id={`${mode}-phone`}
              name="phone"
              className={`input ${errors.phone ? 'error' : ''}`}
              value={values.phone}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="10-digit mobile number"
              inputMode="numeric"
              maxLength={10}
              autoComplete="tel"
              aria-invalid={!!errors.phone}
            />
            {errors.phone ? <span className="field-error">{errors.phone}</span> : <span className="field-hint">Indian mobile number (starts with 6-9).</span>}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor={`${mode}-dob`}>Date of Birth <span className="required">*</span></label>
            <input
              id={`${mode}-dob`}
              name="dob"
              type="date"
              className={`input ${errors.dob ? 'error' : ''}`}
              value={values.dob}
              onChange={handleChange}
              onBlur={handleBlur}
              max={today}
              aria-invalid={!!errors.dob}
            />
            {errors.dob && <span className="field-error">{errors.dob}</span>}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor={`${mode}-gender`}>Gender <span className="required">*</span></label>
            <select
              id={`${mode}-gender`}
              name="gender"
              className={`select ${errors.gender ? 'error' : ''}`}
              value={values.gender}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={!!errors.gender}
            >
              <option value="">Select gender</option>
              {GENDERS.map((g) => <option key={g} value={g}>{g}</option>)}
            </select>
            {errors.gender && <span className="field-error">{errors.gender}</span>}
          </div>
        </div>
      </div>

      <div className="form-section">
        <div className="form-section-header">
          <h3 className="form-section-title">Academic Details</h3>
          <p className="form-section-desc">Department, year, and enrollment information.</p>
        </div>
        <div className="form-grid">
          <div className="form-group">
            <label className="form-label" htmlFor={`${mode}-department`}>Department <span className="required">*</span></label>
            <select
              id={`${mode}-department`}
              name="department"
              className={`select ${errors.department ? 'error' : ''}`}
              value={values.department}
              onChange={handleChange}
              onBlur={handleBlur}
            >
              <option value="">Select department</option>
              {DEPARTMENTS.map((d) => <option key={d} value={d}>{d}</option>)}
            </select>
            {errors.department && <span className="field-error">{errors.department}</span>}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor={`${mode}-academicYear`}>Academic Year <span className="required">*</span></label>
            <select
              id={`${mode}-academicYear`}
              name="academicYear"
              className={`select ${errors.academicYear ? 'error' : ''}`}
              value={values.academicYear}
              onChange={handleChange}
              onBlur={handleBlur}
            >
              <option value="">Select academic year</option>
              {ACADEMIC_YEARS.map((y) => <option key={y} value={y}>{y}</option>)}
            </select>
            {errors.academicYear && <span className="field-error">{errors.academicYear}</span>}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor={`${mode}-semester`}>Semester <span className="required">*</span></label>
            <select
              id={`${mode}-semester`}
              name="semester"
              className={`select ${errors.semester ? 'error' : ''}`}
              value={values.semester}
              onChange={handleChange}
              onBlur={handleBlur}
            >
              <option value="">Select semester</option>
              {SEMESTERS.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
            {errors.semester && <span className="field-error">{errors.semester}</span>}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor={`${mode}-enrollmentDate`}>Enrollment Date <span className="required">*</span></label>
            <input
              id={`${mode}-enrollmentDate`}
              name="enrollmentDate"
              type="date"
              className={`input ${errors.enrollmentDate ? 'error' : ''}`}
              value={values.enrollmentDate}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {errors.enrollmentDate && <span className="field-error">{errors.enrollmentDate}</span>}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor={`${mode}-status`}>Student Status <span className="required">*</span></label>
            <select
              id={`${mode}-status`}
              name="status"
              className={`select ${errors.status ? 'error' : ''}`}
              value={values.status}
              onChange={handleChange}
              onBlur={handleBlur}
            >
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
            {errors.status && <span className="field-error">{errors.status}</span>}
          </div>

          <div className="form-group full">
            <label className="form-label" htmlFor={`${mode}-address`}>Address <span className="required">*</span></label>
            <textarea
              id={`${mode}-address`}
              name="address"
              className={`textarea ${errors.address ? 'error' : ''}`}
              value={values.address}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="Enter full residential address"
              rows={3}
            />
            {errors.address && <span className="field-error">{errors.address}</span>}
          </div>
        </div>
      </div>

      <div className="form-actions">
        {onCancel && (
          <div className="form-actions-left">
            <button type="button" className="btn btn-ghost" onClick={onCancel}>Cancel</button>
          </div>
        )}
        <button type="button" className="btn btn-secondary" onClick={handleReset}>
          <RotateCcw size={16} />
          {isEdit ? 'Reset Changes' : 'Reset Form'}
        </button>
        <button type="submit" className="btn btn-primary">
          {isEdit ? <Save size={16} /> : <UserPlus size={16} />}
          {submitLabel || (isEdit ? 'Save Changes' : 'Register Student')}
        </button>
      </div>
    </form>
  );
}

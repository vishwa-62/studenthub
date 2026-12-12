import { useMemo, useState } from 'react';
import { ArrowLeft, Check, RotateCcw, UserPlus } from 'lucide-react';
import { ACADEMIC_YEARS, DEPARTMENTS } from '../data.js';
import { createStudentId, validateStudent } from '../utils.js';

const emptyValues = (students) => ({ id: createStudentId(students), fullName: '', email: '', mobile: '', dob: '', gender: '', department: '', academicYear: '', registrationDate: new Date().toISOString().slice(0, 10), status: 'Active' });

export default function StudentForm({ students, onSubmit, onCancel, editingStudent, onSaveEdit }) {
  const initialValues = useMemo(() => editingStudent ? { ...editingStudent } : emptyValues(students), [editingStudent]);
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const isEditing = Boolean(editingStudent);
  const update = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: '' }));
  };
  const reset = () => { setValues(emptyValues(students)); setErrors({}); };
  const submit = (event) => {
    event.preventDefault();
    const nextErrors = validateStudent(values, students, editingStudent?.id);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      document.querySelector(`[name="${Object.keys(nextErrors)[0]}"]`)?.focus();
      return;
    }
    (isEditing ? onSaveEdit : onSubmit)({ ...values, fullName: values.fullName.trim(), email: values.email.trim().toLowerCase(), id: values.id.trim() });
    if (!isEditing) reset();
  };
  const field = (name, label, input, required = true, hint = '') => <label className={`form-field ${errors[name] ? 'has-error' : ''}`} key={name}>
    <span className="field-label">{label}{required && <i>*</i>}</span>{input}
    {errors[name] ? <span className="field-error" role="alert">{errors[name]}</span> : hint && <span className="field-hint">{hint}</span>}
  </label>;
  const input = (name, type = 'text', props = {}) => <input name={name} id={name} type={type} value={values[name] || ''} onChange={update} aria-invalid={Boolean(errors[name])} {...props} />;
  const select = (name, options, placeholder) => <select name={name} id={name} value={values[name] || ''} onChange={update} aria-invalid={Boolean(errors[name])}><option value="">{placeholder}</option>{options.map((option) => <option key={option} value={option}>{option}</option>)}</select>;
  return <form className={`student-form ${isEditing ? 'modal-form' : ''}`} onSubmit={submit} noValidate>
    {!isEditing && <div className="form-intro"><div className="form-step"><span>01</span> STUDENT PROFILE</div><p>Fields marked <i>*</i> are required</p></div>}
    <div className="form-section-title"><span className="section-number">1</span><div><h3>Personal information</h3><p>Basic details to identify the student</p></div></div>
    <div className="form-grid">
      {field('id', 'Student ID', input('id', 'text', { placeholder: 'STU-YYYY-001', readOnly: !isEditing, className: !isEditing ? 'input-readonly' : '' }), true, !isEditing ? 'Generated automatically to avoid duplicates.' : '')}
      {field('fullName', 'Full name', input('fullName', 'text', { placeholder: 'e.g. Alex Morgan', autoComplete: 'name' }))}
      {field('email', 'Email address', input('email', 'email', { placeholder: 'alex@example.com', autoComplete: 'email' }))}
      {field('mobile', 'Mobile number', input('mobile', 'tel', { placeholder: '10-digit mobile number', inputMode: 'numeric', maxLength: 10, autoComplete: 'tel' }))}
      {field('dob', 'Date of birth', input('dob', 'date', { max: new Date().toISOString().slice(0, 10) }))}
      {field('gender', 'Gender', select('gender', ['Female', 'Male', 'Non-binary', 'Prefer not to say'], 'Select gender'))}
    </div>
    <div className="form-section-title section-spaced"><span className="section-number section-number-violet">2</span><div><h3>Academic information</h3><p>Enrollment and program details</p></div></div>
    <div className="form-grid">
      {field('department', 'Department', select('department', DEPARTMENTS, 'Select department'))}
      {field('academicYear', 'Academic year', select('academicYear', ACADEMIC_YEARS, 'Select academic year'))}
      {field('registrationDate', 'Registration date', input('registrationDate', 'date'))}
      {field('status', 'Student status', select('status', ['Active', 'Inactive'], 'Select status'))}
    </div>
    <div className="form-actions">
      {!isEditing && <button type="button" className="button button-quiet" onClick={() => onCancel?.()}><ArrowLeft size={16} /> Back</button>}
      <div className="form-actions-right">
        {!isEditing && <button type="button" className="button button-outline" onClick={reset}><RotateCcw size={15} /> Reset</button>}
        <button type="submit" className="button button-primary"><Check size={16} /> {isEditing ? 'Save changes' : 'Register student'}</button>
      </div>
    </div>
    {isEditing && <p className="modal-form-footnote"><UserPlus size={14} /> Changes update your student record instantly.</p>}
  </form>;
}

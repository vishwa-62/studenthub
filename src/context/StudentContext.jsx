import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { loadStudents, saveStudents } from '../utils/storage';
import { DEMO_STUDENTS } from '../utils/constants';
import { generateStudentId } from '../utils/helpers';

const StudentContext = createContext(null);

export function StudentProvider({ children }) {
  const [students, setStudents] = useState(() => loadStudents());

  useEffect(() => {
    saveStudents(students);
  }, [students]);

  const addStudent = useCallback((student) => {
    setStudents((prev) => {
      // guard against duplicate id/email
      const exists = prev.some((s) => s.id.toLowerCase() === student.id.toLowerCase());
      if (exists) return prev;
      return [student, ...prev];
    });
  }, []);

  const updateStudent = useCallback((id, updates) => {
    setStudents((prev) => prev.map((s) => (s.id === id ? { ...s, ...updates, id: s.id } : s)));
  }, []);

  const deleteStudent = useCallback((id) => {
    setStudents((prev) => prev.filter((s) => s.id !== id));
  }, []);

  const clearAll = useCallback(() => {
    setStudents([]);
  }, []);

  const loadDemoData = useCallback(() => {
    setStudents((prev) => {
      const existingIds = new Set(prev.map((s) => s.id.toLowerCase()));
      const toAdd = DEMO_STUDENTS.filter((s) => !existingIds.has(s.id.toLowerCase()));
      if (toAdd.length === 0) return prev;
      return [...toAdd, ...prev];
    });
  }, []);

  const importStudents = useCallback((incoming) => {
    // incoming is already sanitized/validated by caller; merge by id (replace existing)
    setStudents((prev) => {
      const map = new Map(prev.map((s) => [s.id.toLowerCase(), s]));
      for (const s of incoming) {
        map.set(s.id.toLowerCase(), s);
      }
      // newest first by createdAt
      return Array.from(map.values()).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    });
  }, []);

  const nextId = useCallback(() => {
    return generateStudentId(students.map((s) => s.id));
  }, [students]);

  const getStudent = useCallback((id) => students.find((s) => s.id === id) || null, [students]);

  const value = useMemo(() => ({
    students,
    addStudent,
    updateStudent,
    deleteStudent,
    clearAll,
    loadDemoData,
    importStudents,
    nextId,
    getStudent,
  }), [students, addStudent, updateStudent, deleteStudent, clearAll, loadDemoData, importStudents, nextId, getStudent]);

  return <StudentContext.Provider value={value}>{children}</StudentContext.Provider>;
}

export function useStudents() {
  const ctx = useContext(StudentContext);
  if (!ctx) throw new Error('useStudents must be used within StudentProvider');
  return ctx;
}

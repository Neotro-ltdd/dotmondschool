import React, { useState, useEffect, useRef } from 'react';
import { api } from '../../../services/api';
import { useActiveTerm } from '../../../hooks/useActiveTerm';
import { useDialog } from '../../../context/DialogContext';
import { getSessionOptions } from '../../../utils/sessionOptions';
import { Download, Upload, FileSpreadsheet, Eye } from 'lucide-react';
import '../Dashboard.css';

interface ClassItem {
  id: string;
  level: string;
  name: string;
  section: string;
}

interface SubjectOption {
  subjectId: string;
  subjectName: string;
}

interface ScoreRow {
  studentId: string;
  studentName: string;
  registrationNumber: string;
  caData?: Record<string, number> | null;
  caTotal?: number | null;
  exam?: number | null;
  total?: number | null;
  isSubmitted: boolean;
}

export default function Scoresheets() {
  const { showAlert } = useDialog();
  const { session: activeSession, term: activeTerm } = useActiveTerm();

  const [activeTab, setActiveTab] = useState<'preview' | 'upload'>('preview');
  const [session, setSession] = useState('');
  const [term, setTerm] = useState('');
  const [classes, setClasses] = useState<ClassItem[]>([]);
  const [selectedClassId, setSelectedClassId] = useState('');
  const [subjects, setSubjects] = useState<SubjectOption[]>([]);
  const [selectedSubjectId, setSelectedSubjectId] = useState('');

  const [scores, setScores] = useState<ScoreRow[]>([]);
  const [loadingScores, setLoadingScores] = useState(false);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (activeSession && !session) setSession(activeSession);
    if (activeTerm && !term) setTerm(activeTerm);
  }, [activeSession, activeTerm]);

  useEffect(() => {
    api.get('/setup/classes').then((data) => {
      const list = Array.isArray(data) ? data : [];
      setClasses(list);
      if (list.length > 0) setSelectedClassId(list[0].id);
    }).catch(() => {});
  }, []);

  useEffect(() => {
    if (!selectedClassId) return;
    api.get(`/academics/scores/status?classId=${selectedClassId}`).then((data) => {
      const list: SubjectOption[] = (data?.subjects || []).map((s: any) => ({
        subjectId: s.subjectId,
        subjectName: s.subjectName,
      }));
      setSubjects(list);
      setSelectedSubjectId(list.length > 0 ? list[0].subjectId : '');
    }).catch(() => setSubjects([]));
  }, [selectedClassId]);

  useEffect(() => {
    if (!selectedClassId || !selectedSubjectId || !session || !term) {
      setScores([]);
      return;
    }
    setLoadingScores(true);
    const params = new URLSearchParams({
      classId: selectedClassId,
      subjectId: selectedSubjectId,
      session,
      term,
    });
    api.get(`/academics/scores/subject?${params.toString()}`)
      .then((data) => setScores(Array.isArray(data) ? data : []))
      .catch(() => setScores([]))
      .finally(() => setLoadingScores(false));
  }, [selectedClassId, selectedSubjectId, session, term]);

  const selectedClass = classes.find((c) => c.id === selectedClassId);
  const selectedSubject = subjects.find((s) => s.subjectId === selectedSubjectId);

  const handleDownloadCsv = () => {
    if (scores.length === 0) {
      showAlert('No scores to download for this selection.');
      return;
    }
    const headers = ['RegistrationNumber', 'StudentName', 'FirstTest', 'SecondTest', 'CATotal', 'Exam', 'Total', 'Status'];
    const rows = scores.map((r) => {
      const t1 = r.caData?.['First Test'] ?? 0;
      const t2 = r.caData?.['Second Test'] ?? 0;
      return [
        `"${r.registrationNumber || ''}"`,
        `"${r.studentName || ''}"`,
        t1,
        t2,
        r.caTotal ?? 0,
        r.exam ?? 0,
        r.total ?? 0,
        r.isSubmitted ? 'Submitted' : 'Draft',
      ].join(',');
    });
    const csv = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Scoresheet_${selectedClass?.name || 'Class'}_${selectedSubject?.subjectName || 'Subject'}.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const handleUploadScoresheet = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !selectedClassId || !selectedSubjectId) return;
    try {
      setUploading(true);
      const formData = new FormData();
      formData.append('file', file);
      formData.append('classId', selectedClassId);
      formData.append('subjectId', selectedSubjectId);
      formData.append('session', session);
      formData.append('term', term);
      const res = await api.post('/academics/scores/upload', formData);
      showAlert(res?.message || 'Scoresheet uploaded successfully!');
      setActiveTab('preview');
    } catch (err: any) {
      showAlert(err?.message || 'Failed to upload scoresheet.');
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  return (
    <div className="dashboard-page">
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.25rem' }}>
        <div>
          <h1 style={{ margin: 0, fontSize: '1.5rem', fontWeight: 800, color: '#0F172A' }}>Scoresheets</h1>
          <p style={{ margin: '0.25rem 0 0', color: '#64748B', fontSize: '0.9rem' }}>
            Preview, download, and re-upload subject CA & Exam scoresheets (including drafts).
          </p>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button
            type="button"
            className={`view-toggle-btn ${activeTab === 'preview' ? 'active' : ''}`}
            onClick={() => setActiveTab('preview')}
          >
            <Eye size={16} /> Preview & Download
          </button>
          <button
            type="button"
            className={`view-toggle-btn ${activeTab === 'upload' ? 'active' : ''}`}
            onClick={() => setActiveTab('upload')}
          >
            <Upload size={16} /> Upload Scoresheet
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="card" style={{ padding: '1rem 1.25rem', marginBottom: '1.25rem', display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'flex-end' }}>
        <div>
          <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, color: '#475569', marginBottom: '0.25rem' }}>SESSION</label>
          <select value={session} onChange={(e) => setSession(e.target.value)} style={{ padding: '0.5rem 0.75rem', borderRadius: 8, border: '1px solid #CBD5E1' }}>
            {getSessionOptions(session).map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>
        <div>
          <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, color: '#475569', marginBottom: '0.25rem' }}>TERM</label>
          <select value={term} onChange={(e) => setTerm(e.target.value)} style={{ padding: '0.5rem 0.75rem', borderRadius: 8, border: '1px solid #CBD5E1' }}>
            <option value="First Term">First Term</option>
            <option value="Second Term">Second Term</option>
            <option value="Third Term">Third Term</option>
          </select>
        </div>
        <div>
          <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, color: '#475569', marginBottom: '0.25rem' }}>CLASS</label>
          <select value={selectedClassId} onChange={(e) => setSelectedClassId(e.target.value)} style={{ padding: '0.5rem 0.75rem', borderRadius: 8, border: '1px solid #CBD5E1', minWidth: 180 }}>
            {classes.map((c) => (
              <option key={c.id} value={c.id}>{c.level} {c.name} {c.section}</option>
            ))}
          </select>
        </div>
        <div>
          <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, color: '#475569', marginBottom: '0.25rem' }}>SUBJECT</label>
          <select value={selectedSubjectId} onChange={(e) => setSelectedSubjectId(e.target.value)} style={{ padding: '0.5rem 0.75rem', borderRadius: 8, border: '1px solid #CBD5E1', minWidth: 220 }}>
            {subjects.map((s) => (
              <option key={s.subjectId} value={s.subjectId}>{s.subjectName}</option>
            ))}
          </select>
        </div>
        {activeTab === 'preview' && (
          <button
            type="button"
            onClick={handleDownloadCsv}
            disabled={scores.length === 0}
            style={{ marginLeft: 'auto', display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.55rem 1rem', borderRadius: 8, border: 'none', background: '#0F172A', color: '#fff', fontWeight: 600, cursor: 'pointer' }}
          >
            <Download size={16} /> Download Scoresheet (.csv)
          </button>
        )}
      </div>

      {activeTab === 'preview' ? (
        <div className="card" style={{ padding: '1rem', overflowX: 'auto' }}>
          {loadingScores ? (
            <p style={{ textAlign: 'center', padding: '2rem', color: '#64748B' }}>Loading scores...</p>
          ) : scores.length === 0 ? (
            <p style={{ textAlign: 'center', padding: '2rem', color: '#64748B' }}>No scores found for this class and subject.</p>
          ) : (
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.88rem' }}>
              <thead>
                <tr style={{ borderBottom: '2px solid #E2E8F0', textAlign: 'left', color: '#475569' }}>
                  <th style={{ padding: '0.75rem' }}>Reg. No</th>
                  <th style={{ padding: '0.75rem' }}>Student Name</th>
                  <th style={{ padding: '0.75rem', textAlign: 'center' }}>1st Test</th>
                  <th style={{ padding: '0.75rem', textAlign: 'center' }}>2nd Test</th>
                  <th style={{ padding: '0.75rem', textAlign: 'center' }}>CA Total</th>
                  <th style={{ padding: '0.75rem', textAlign: 'center' }}>Exam</th>
                  <th style={{ padding: '0.75rem', textAlign: 'center' }}>Total</th>
                  <th style={{ padding: '0.75rem', textAlign: 'center' }}>Status</th>
                </tr>
              </thead>
              <tbody>
                {scores.map((row) => (
                  <tr key={row.studentId} style={{ borderBottom: '1px solid #F1F5F9' }}>
                    <td style={{ padding: '0.65rem 0.75rem', fontFamily: 'monospace', fontWeight: 600 }}>{row.registrationNumber}</td>
                    <td style={{ padding: '0.65rem 0.75rem', fontWeight: 600 }}>{row.studentName}</td>
                    <td style={{ padding: '0.65rem 0.75rem', textAlign: 'center' }}>{row.caData?.['First Test'] ?? '-'}</td>
                    <td style={{ padding: '0.65rem 0.75rem', textAlign: 'center' }}>{row.caData?.['Second Test'] ?? '-'}</td>
                    <td style={{ padding: '0.65rem 0.75rem', textAlign: 'center', fontWeight: 600 }}>{row.caTotal ?? '-'}</td>
                    <td style={{ padding: '0.65rem 0.75rem', textAlign: 'center' }}>{row.exam ?? '-'}</td>
                    <td style={{ padding: '0.65rem 0.75rem', textAlign: 'center', fontWeight: 700 }}>{row.total ?? '-'}</td>
                    <td style={{ padding: '0.65rem 0.75rem', textAlign: 'center' }}>
                      <span style={{
                        padding: '0.2rem 0.6rem',
                        borderRadius: 9999,
                        fontSize: '0.75rem',
                        fontWeight: 700,
                        background: row.isSubmitted ? '#DCFCE7' : '#FEF3C7',
                        color: row.isSubmitted ? '#166534' : '#92400E',
                      }}>
                        {row.isSubmitted ? 'Submitted' : 'Draft'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      ) : (
        <div className="card" style={{ padding: '2rem', textAlign: 'center' }}>
          <FileSpreadsheet size={40} style={{ color: '#059669', marginBottom: '0.75rem' }} />
          <h3 style={{ margin: '0 0 0.5rem', color: '#0F172A' }}>Upload Subject Scoresheet</h3>
          <p style={{ color: '#64748B', fontSize: '0.9rem', marginBottom: '1.25rem' }}>
            Select the Class, Subject, Session, and Term above, then upload the `.xlsx` scoresheet file.
          </p>
          <input
            ref={fileInputRef}
            type="file"
            accept=".xlsx,.xls"
            onChange={handleUploadScoresheet}
            style={{ display: 'none' }}
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            disabled={uploading || !selectedClassId || !selectedSubjectId}
            style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.7rem 1.4rem', borderRadius: 10, border: 'none', background: '#059669', color: '#fff', fontWeight: 700, cursor: 'pointer' }}
          >
            <Upload size={16} /> {uploading ? 'Uploading...' : 'Select & Upload Scoresheet'}
          </button>
        </div>
      )}
    </div>
  );
}

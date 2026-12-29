import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { TenantProvider } from './context/TenantContext';
import { DialogProvider } from './context/DialogContext';
import { BranchProvider } from './context/BranchContext';
import { ThemeProvider } from './context/ThemeContext';

import { 
  LandingPage, 
  NeotroLanding, 
  NeotroB2BLanding,
  PublicAdmissionForm, 
  NeotroAdmissionForm, 
  PublicScheduleVisitForm, 
  NeotroScheduleVisitForm 
} from './pages/public';
import { DotmondLogin as Login, NeotroLogin, DotmondChangePassword as ChangePassword, NeotroChangePassword, MasterLogin } from './pages/auth';
import DashboardLayout from './components/layout/DashboardLayout';
import SystemLayout from './components/layout/SystemLayout';
import { OfflineIndicator } from './components/pwa/OfflineIndicator';

const Overview = lazy(() => import('./pages/dashboard/Overview'));
const SchoolConfig = lazy(() => import('./pages/dashboard/settings/SchoolConfig'));
const Classes = lazy(() => import('./pages/dashboard/academics/Classes'));
const Subjects = lazy(() => import('./pages/dashboard/academics/Subjects'));
const Teachers = lazy(() => import('./pages/dashboard/teachers/Teachers'));
const Students = lazy(() => import('./pages/dashboard/students/Students'));
const StudentRecords = lazy(() => import('./pages/dashboard/records/StudentRecords'));
const Approvals = lazy(() => import('./pages/dashboard/approvals/Approvals'));
const OnlineVerifications = lazy(() => import('./pages/dashboard/finance/OnlineVerifications'));
const PointOfSale = lazy(() => import('./pages/dashboard/finance/PointOfSale'));
const ProxyPaymentUpload = lazy(() => import('./pages/dashboard/finance/ProxyPaymentUpload'));
const StudentLedger = lazy(() => import('./pages/dashboard/finance/StudentLedger'));
const TermInvoices = lazy(() => import('./pages/dashboard/finance/TermInvoices'));
const FinancialReportsHub = lazy(() => import('./pages/dashboard/finance/FinancialReportsHub'));
const ReceiptViewer = lazy(() => import('./pages/dashboard/finance/ReceiptViewer'));
const FinanceAssets = lazy(() => import('./pages/dashboard/finance-setup/FinanceAssets'));
const FinanceFeeBuilder = lazy(() => import('./pages/dashboard/finance-setup/FinanceFeeBuilder'));
const ClassFees = lazy(() => import('./pages/dashboard/finance-setup/ClassFees'));
const Reports = lazy(() => import('./pages/dashboard/reports/Reports'));
const AcademicAnalysis = lazy(() => import('./pages/dashboard/reports/AcademicAnalysis'));
const AttendanceReport = lazy(() => import('./pages/dashboard/reports/AttendanceReport'));
const ResultSheetViewer = lazy(() => import('./pages/dashboard/reports/ResultSheetViewer'));
const ResultSample = lazy(() => import('./pages/dashboard/reports/ResultSample'));
const ResultManagement = lazy(() => import('./pages/dashboard/results/ResultManagement'));
const AdminReviewResults = lazy(() => import('./pages/dashboard/results/AdminReviewResults'));
const Scoresheets = lazy(() => import('./pages/dashboard/results/Scoresheets'));
const RoleManagement = lazy(() => import('./pages/dashboard/admin/operations/RoleManagement'));
const SubjectAllocations = lazy(() => import('./pages/dashboard/admin/operations/SubjectAllocations'));
const ClassAllocations = lazy(() => import('./pages/dashboard/admin/operations/ClassAllocations'));
const SessionOperation = lazy(() => import('./pages/dashboard/admin/operations/SessionOperation'));
const TermSetup = lazy(() => import('./pages/dashboard/admin/operations/TermSetup'));
const TemplateGallery = lazy(() => import('./pages/dashboard/admin/operations/TemplateGallery'));
const GradingRules = lazy(() => import('./pages/dashboard/admin/operations/GradingRules'));
const GateScanner = lazy(() => import('./pages/dashboard/admin/GateScanner'));
const GateAttendanceLog = lazy(() => import('./pages/dashboard/admin/GateAttendanceLog'));
const ManualClearance = lazy(() => import('./pages/dashboard/admin/ManualClearance'));
const ManualScan = lazy(() => import('./pages/dashboard/admin/ManualScan'));
const SystemOverview = lazy(() => import('./pages/dashboard/admin/SystemOverview'));
const SystemSchools = lazy(() => import('./pages/dashboard/admin/SystemSchools'));
const SchoolManagement = lazy(() => import('./pages/dashboard/admin/SchoolManagement'));
const SystemSettings = lazy(() => import('./pages/dashboard/admin/SystemSettings'));
const PromotionManagement = lazy(() => import('./pages/dashboard/operations/PromotionManagement'));
const BranchManagement = lazy(() => import('./pages/dashboard/operations/BranchManagement').then(m => ({ default: m.BranchManagement })));
const MyClass = lazy(() => import('./pages/dashboard/teacher/MyClass'));
const ContinuousAssessment = lazy(() => import('./pages/dashboard/teacher/ContinuousAssessment'));
const AttendanceRegister = lazy(() => import('./pages/dashboard/teacher/AttendanceRegister'));
const Utilities = lazy(() => import('./pages/dashboard/teacher/Utilities'));
const TeacherResults = lazy(() => import('./pages/dashboard/teacher/TeacherResults'));
const StaffAttendanceReport = lazy(() => import('./pages/dashboard/attendance/StaffAttendanceReport'));
const ParentHub = lazy(() => import('./pages/dashboard/parent/ParentHub'));
const ParentUserManual = lazy(() => import('./pages/dashboard/parent/ParentUserManual'));
const VendorHub = lazy(() => import('./pages/dashboard/vendor/VendorHub'));
const AdmissionsHub = lazy(() => import('./pages/dashboard/admissions/AdmissionsHub'));
const ProfileSettings = lazy(() => import('./pages/dashboard/ProfileSettings'));
const PublicParentIntakeForm = lazy(() => import('./pages/public/PublicParentIntakeForm'));
const ParentIntakePage = lazy(() => import('./pages/dashboard/admissions/ParentIntakePage'));
import { AiChatbot } from './components/ai/AiChatbot';
import { InstallAppPrompt } from './components/pwa/InstallAppPrompt';
import { PwaUpdateBanner } from './components/pwa/PwaUpdateBanner';
import { PWAProvider } from './context/PWAContext';
import './App.css';

function App() {
  const isNeotro = (import.meta.env.VITE_CLIENT_BRANDING || 'dotmond') === 'neotro';

  return (
    <PWAProvider>
      <ThemeProvider>
        <OfflineIndicator />
        <PwaUpdateBanner />
        <TenantProvider>
        <AuthProvider>
          <BranchProvider>
            <DialogProvider>
              <BrowserRouter>
                <Suspense fallback={<div style={{ padding: '2rem', textAlign: 'center', color: '#64748B' }}>Loading...</div>}>
                <Routes>
                  <Route 
                    path="/" 
                    element={<NeotroB2BLanding />} 
                  />
                  <Route 
                    path="/login" 
                    element={isNeotro ? <NeotroLogin /> : <Login />} 
                  />
                  <Route path="/neotro-login" element={<NeotroLogin />} />
                  <Route path="/master-login" element={<MasterLogin />} />
                  <Route 
                    path="/apply-admission" 
                    element={isNeotro ? <NeotroAdmissionForm /> : <PublicAdmissionForm />} 
                  />
                  <Route 
                    path="/schedule-visit" 
                    element={isNeotro ? <NeotroScheduleVisitForm /> : <PublicScheduleVisitForm />} 
                  />
                  <Route path="/neotro-landing" element={<NeotroLanding />} />
                  <Route path="/neotro-admission" element={<NeotroAdmissionForm />} />
                  <Route path="/neotro-schedule-visit" element={<NeotroScheduleVisitForm />} />
                  <Route 
                    path="/change-password" 
                    element={isNeotro ? <NeotroChangePassword /> : <ChangePassword />} 
                  />
                  <Route path="/neotro-change-password" element={<NeotroChangePassword />} />
                  <Route path="/parent-intake" element={<PublicParentIntakeForm />} />
                  <Route path="/parent-form" element={<PublicParentIntakeForm />} />

                  <Route path="/system-admin" element={<SystemLayout />}>
                    <Route index element={<SystemOverview />} />
                    <Route path="schools" element={<SystemSchools />} />
                    <Route path="schools/:id" element={<SchoolManagement />} />
                    <Route path="settings" element={<SystemSettings />} />
                  </Route>

                  {/* Protected Dashboard Routes */}
                  <Route path="/dashboard" element={<DashboardLayout />}>
                    <Route index element={<Overview />} />
                    <Route path="settings/school" element={<SchoolConfig />} />
                    <Route path="classes" element={<Classes />} />
                    <Route path="subjects" element={<Subjects />} />
                    <Route path="test-result-sample" element={<ResultSample />} />
                    <Route path="teachers" element={<Teachers />} />
                    <Route path="staff" element={<Teachers />} />
                    <Route path="admin/staff" element={<Teachers />} />
                    <Route path="admin/students" element={<Students />} />
                    <Route path="staff-attendance" element={<StaffAttendanceReport />} />
                    <Route path="gate-scanner" element={<GateScanner />} />
                    <Route path="manual-scan" element={<ManualScan />} />
                    <Route path="scanner-preview" element={<GateScanner />} />
                    <Route path="gate-logs" element={<GateAttendanceLog />} />
                    <Route path="students" element={<Students />} />
                    <Route path="approvals" element={<Approvals />} />
                    <Route path="finance">
                      <Route path="invoices" element={<TermInvoices />} />
                      <Route path="verifications" element={<OnlineVerifications />} />
                      <Route path="pos" element={<PointOfSale />} />
                      <Route path="proxy-upload" element={<ProxyPaymentUpload />} />
                      <Route path="ledger" element={<StudentLedger />} />
                      <Route path="reports" element={<FinancialReportsHub />} />
                      <Route path="receipt/:paymentId" element={<ReceiptViewer />} />
                    </Route>
                    <Route path="finance-setup">
                      <Route path="assets" element={<FinanceAssets />} />
                      <Route path="builder" element={<FinanceFeeBuilder />} />
                      <Route path="class-fees" element={<ClassFees />} />
                    </Route>
                    <Route path="reports">
                      <Route index element={<Reports />} />
                      <Route path="academic-analysis" element={<AcademicAnalysis />} />
                      <Route path="attendance" element={<AttendanceReport />} />
                      <Route path="result/:studentId/:batchId" element={<ResultSheetViewer />} />
                    </Route>
                    <Route path="records">
                      <Route index element={<StudentRecords />} />
                      <Route path="students" element={<StudentRecords />} />
                    </Route>
                    <Route path="operations">
                      <Route path="roles" element={<RoleManagement />} />
                      <Route path="term-setup" element={<TermSetup />} />
                      <Route path="session" element={<SessionOperation />} />
                      <Route path="template-gallery" element={<TemplateGallery />} />
                      <Route path="grading" element={<GradingRules />} />
                      <Route path="gate-scanner" element={<GateScanner />} />
                      <Route path="manual-scan" element={<ManualScan />} />
                      <Route path="gate-logs" element={<GateAttendanceLog />} />
                      <Route path="result-management" element={<ResultManagement />} />
                      <Route path="review-results" element={<AdminReviewResults />} />
                      <Route path="scoresheets" element={<Scoresheets />} />
                      <Route path="manual-clearance" element={<ManualClearance />} />
                      <Route path="promotions" element={<PromotionManagement />} />
                      <Route path="branches" element={<BranchManagement />} />
                    </Route>
                    <Route path="allocations">
                      <Route path="class-allocations" element={<ClassAllocations />} />
                      <Route path="subject-allocations" element={<SubjectAllocations />} />
                    </Route>
                    <Route path="teacher">
                      <Route path="my-class" element={<MyClass />} />
                      <Route path="attendance" element={<AttendanceRegister />} />
                      <Route path="assessment" element={<ContinuousAssessment />} />
                      <Route path="utilities" element={<Utilities />} />
                      <Route path="results" element={<TeacherResults />} />
                    </Route>
                    <Route path="parent-hub" element={<ParentHub />} />
                    <Route path="parent" element={<ParentHub />} />
                    <Route path="parent-manual" element={<ParentUserManual />} />
                    <Route path="vendor-hub" element={<VendorHub />} />
                    <Route path="admissions" element={<AdmissionsHub />} />
                    <Route path="admissions/parent-form" element={<ParentIntakePage />} />
                    <Route path="profile" element={<ProfileSettings />} />
                  </Route>
                </Routes>
                </Suspense>
              </BrowserRouter>
            </DialogProvider>
          </BranchProvider>
          <AiChatbot />
        </AuthProvider>
      </TenantProvider>
      {/* InstallAppPrompt disabled on B2B landing branch */}
    </ThemeProvider>
    </PWAProvider>
  );
}

export default App;

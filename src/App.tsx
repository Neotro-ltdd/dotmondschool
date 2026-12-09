import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { TenantProvider } from './context/TenantContext';
import { DialogProvider } from './context/DialogContext';
import { BranchProvider } from './context/BranchContext';
import { ThemeProvider } from './context/ThemeContext';

import { 
  LandingPage, 
  NeotroLanding, 
  PublicAdmissionForm, 
  NeotroAdmissionForm, 
  PublicScheduleVisitForm, 
  NeotroScheduleVisitForm 
} from './pages/public';
import { DotmondLogin as Login, NeotroLogin, DotmondChangePassword as ChangePassword, NeotroChangePassword, MasterLogin } from './pages/auth';
import DashboardLayout from './components/layout/DashboardLayout';
import Overview from './pages/dashboard/Overview';
import SchoolConfig from './pages/dashboard/settings/SchoolConfig';
import Classes from './pages/dashboard/academics/Classes';
import Subjects from './pages/dashboard/academics/Subjects';
import Teachers from './pages/dashboard/teachers/Teachers';
import Students from './pages/dashboard/students/Students';
import StudentRecords from './pages/dashboard/records/StudentRecords';
import Approvals from './pages/dashboard/approvals/Approvals';
import OnlineVerifications from './pages/dashboard/finance/OnlineVerifications';
import PointOfSale from './pages/dashboard/finance/PointOfSale';
import ProxyPaymentUpload from './pages/dashboard/finance/ProxyPaymentUpload';
import StudentLedger from './pages/dashboard/finance/StudentLedger';
import TermInvoices from './pages/dashboard/finance/TermInvoices';
import FinancialReportsHub from './pages/dashboard/finance/FinancialReportsHub';
import ReceiptViewer from './pages/dashboard/finance/ReceiptViewer';
import FinanceAssets from './pages/dashboard/finance-setup/FinanceAssets';
import FinanceFeeBuilder from './pages/dashboard/finance-setup/FinanceFeeBuilder';
import ClassFees from './pages/dashboard/finance-setup/ClassFees';
import Reports from './pages/dashboard/reports/Reports';
import AcademicAnalysis from './pages/dashboard/reports/AcademicAnalysis';
import AttendanceReport from './pages/dashboard/reports/AttendanceReport';
import ResultSheetViewer from './pages/dashboard/reports/ResultSheetViewer';
import ResultSample from './pages/dashboard/reports/ResultSample';
import ResultManagement from './pages/dashboard/results/ResultManagement';
import AdminReviewResults from './pages/dashboard/results/AdminReviewResults';
import Scoresheets from './pages/dashboard/results/Scoresheets';
import RoleManagement from './pages/dashboard/admin/operations/RoleManagement';
import SubjectAllocations from './pages/dashboard/admin/operations/SubjectAllocations';
import ClassAllocations from './pages/dashboard/admin/operations/ClassAllocations';
import SessionOperation from './pages/dashboard/admin/operations/SessionOperation';
import TermSetup from './pages/dashboard/admin/operations/TermSetup';
import TemplateGallery from './pages/dashboard/admin/operations/TemplateGallery';
import GradingRules from './pages/dashboard/admin/operations/GradingRules';
import GateScanner from './pages/dashboard/admin/GateScanner';
import GateAttendanceLog from './pages/dashboard/admin/GateAttendanceLog';
import ManualClearance from './pages/dashboard/admin/ManualClearance';
import ManualScan from './pages/dashboard/admin/ManualScan';
import SystemLayout from './components/layout/SystemLayout';
import SystemOverview from './pages/dashboard/admin/SystemOverview';
import SystemSchools from './pages/dashboard/admin/SystemSchools';
import SchoolManagement from './pages/dashboard/admin/SchoolManagement';
import SystemSettings from './pages/dashboard/admin/SystemSettings';
import PromotionManagement from './pages/dashboard/operations/PromotionManagement';
import { BranchManagement } from './pages/dashboard/operations/BranchManagement';
import MyClass from './pages/dashboard/teacher/MyClass';
import ContinuousAssessment from './pages/dashboard/teacher/ContinuousAssessment';
import AttendanceRegister from './pages/dashboard/teacher/AttendanceRegister';
import Utilities from './pages/dashboard/teacher/Utilities';
import TeacherResults from './pages/dashboard/teacher/TeacherResults';
import StaffAttendanceReport from './pages/dashboard/attendance/StaffAttendanceReport';
import ParentHub from './pages/dashboard/parent/ParentHub';
import ParentUserManual from './pages/dashboard/parent/ParentUserManual';
import VendorHub from './pages/dashboard/vendor/VendorHub';
import AdmissionsHub from './pages/dashboard/admissions/AdmissionsHub';
import ProfileSettings from './pages/dashboard/ProfileSettings';
import PublicParentIntakeForm from './pages/public/PublicParentIntakeForm';
import ParentIntakePage from './pages/dashboard/admissions/ParentIntakePage';
import { OfflineIndicator } from './components/pwa/OfflineIndicator';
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
                <Routes>
                  <Route 
                    path="/" 
                    element={isNeotro ? <NeotroLanding /> : <LandingPage />} 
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
              </BrowserRouter>
            </DialogProvider>
          </BranchProvider>
          <AiChatbot />
        </AuthProvider>
      </TenantProvider>
      <InstallAppPrompt />
    </ThemeProvider>
    </PWAProvider>
  );
}

export default App;

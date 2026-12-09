import React, { useState, useEffect } from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  UserCheck,
  GraduationCap,
  School,
  BookOpen,
  Award,
  BarChart3,
  Settings,
  User,
  Printer,
  ChevronDown,
  ChevronRight,
  CreditCard,
  CheckCircle,
  FileText,
  Sparkles,
  ShieldCheck,
  LogOut,
  Sliders,
  Calendar,
  Wrench,
  QrCode,
  Archive,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useTenant } from '../../context/TenantContext';
import { api } from '../../services/api';
import './Layout.css';

export default function Sidebar({
  isSidebarOpen,
  setIsSidebarOpen,
}: {
  isSidebarOpen?: boolean;
  setIsSidebarOpen?: (open: boolean) => void;
}) {
  const { logout, userRole, userName } = useAuth();
  const { schoolName, logoUrl, features } = useTenant();
  const navigate = useNavigate();
  const location = useLocation();

  const isSuperAdmin =
    userRole === 'Director' ||
    userRole === 'Chairman' ||
    userRole === 'Principal' ||
    userRole === 'Superadmin' ||
    userRole === 'SuperAdmin';
  const isDeveloperRoot =
    userRole === 'SuperAdmin' || userRole === 'Superadmin' || userRole === 'SystemAdmin';
  const [isFormClassTeacher, setIsFormClassTeacher] = useState<boolean | null>(null);
  const [userPermissions, setUserPermissions] = useState<string[]>([]);

  useEffect(() => {
    api
      .get('/identity/my-permissions')
      .then((res: any) => {
        if (res && Array.isArray(res.permissions)) {
          setUserPermissions(res.permissions);
        }
      })
      .catch(() => {});
  }, []);

  const hasPermission = (permKey: string) => {
    if (isDeveloperRoot || userRole === 'Director' || userRole === 'Admin') return true;
    if (!userPermissions || userPermissions.length === 0) return false;
    return userPermissions.includes(permKey);
  };

  const canAccessFinance =
    features.finance &&
    (userRole === 'Accountant' ||
      isSuperAdmin ||
      (userRole !== 'Chairman' &&
        (userPermissions.includes('finance.overview') ||
          userPermissions.includes('finance.billing') ||
          userPermissions.includes('finance.pos') ||
          userPermissions.includes('finance.ledger'))));
  const canAccessFinancialReports =
    features.finance &&
    (isSuperAdmin ||
      userRole === 'Accountant' ||
      userPermissions.includes('reports.finance'));

  const canViewAcademicAnalysis =
    features.academics &&
    (isSuperAdmin ||
      hasPermission('reports.academic_analysis') ||
      userRole === 'Teacher' ||
      userRole === 'SubjectTeacher' ||
      userRole === 'Principal' ||
      userRole === 'Director' ||
      userRole === 'Chairman' ||
      userRole === 'Admin');

  const canAccessSettings =
    userRole === 'Director' ||
    userRole === 'Principal' ||
    userRole === 'Superadmin' ||
    userRole === 'SuperAdmin' ||
    userRole === 'Accountant';

  useEffect(() => {
    if (userRole === 'Teacher' || userRole === 'SubjectTeacher') {
      api
        .get('/academics/teacher/my-classes')
        .then((classes: any) => {
          const classList = Array.isArray(classes) ? classes : [];
          const isClassT = classList.some((c: any) => c.isClassTeacher);
          setIsFormClassTeacher(isClassT);
        })
        .catch(() => {
          setIsFormClassTeacher(false);
        });
    }
  }, [userRole]);

  // Accordion Group States
  const [isUserRoleOpen, setIsUserRoleOpen] = useState(false);
  const [isClassStudentOpen, setIsClassStudentOpen] = useState(false);
  const [isSubjectOpen, setIsSubjectOpen] = useState(false);
  const [isResultMgmtOpen, setIsResultMgmtOpen] = useState(false);
  const [isApprovalMgmtOpen, setIsApprovalMgmtOpen] = useState(false);
  const [isSetupsOpen, setIsSetupsOpen] = useState(false);
  const [isAttendanceOpen, setIsAttendanceOpen] = useState(false);
  const [isFinanceOpen, setIsFinanceOpen] = useState(false);
  const [isFinanceSetupOpen, setIsFinanceSetupOpen] = useState(false);
  const [isReportsOpen, setIsReportsOpen] = useState(false);
  const [isRecordsOpen, setIsRecordsOpen] = useState(false);

  // Auto-expand accordion if current location is within that group
  useEffect(() => {
    const path = location.pathname;
    if (path.includes('/dashboard/teachers') || path.includes('/dashboard/operations/roles')) {
      setIsUserRoleOpen(true);
    }
    if (
      path.includes('/dashboard/classes') ||
      path.includes('/dashboard/students') ||
      path.includes('/dashboard/allocations/class-allocations')
    ) {
      setIsClassStudentOpen(true);
    }
    if (
      path.includes('/dashboard/subjects') ||
      path.includes('/dashboard/allocations/subject-allocations')
    ) {
      setIsSubjectOpen(true);
    }
    if (
      path.includes('/dashboard/operations/result-management') ||
      path.includes('/dashboard/operations/review-results')
    ) {
      setIsResultMgmtOpen(true);
    }
    if (
      path.includes('/dashboard/approvals') ||
      path.includes('/dashboard/operations/promotions')
    ) {
      setIsApprovalMgmtOpen(true);
    }
    if (
      path.includes('/dashboard/operations/term-setup') ||
      path.includes('/dashboard/operations/session') ||
      path.includes('/dashboard/operations/grading') ||
      path.includes('/dashboard/operations/manual-clearance')
    ) {
      setIsSetupsOpen(true);
    }
    if (
      path.includes('/dashboard/operations/gate-scanner') ||
      path.includes('/dashboard/operations/gate-logs') ||
      path.includes('/dashboard/operations/manual-scan') ||
      path.includes('/dashboard/manual-scan')
    ) {
      setIsAttendanceOpen(true);
    }
    if (path.includes('/dashboard/finance/')) {
      setIsFinanceOpen(true);
    }
    if (path.includes('/dashboard/finance-setup/')) {
      setIsFinanceSetupOpen(true);
    }
    if (path.includes('/dashboard/records')) {
      setIsRecordsOpen(true);
    }
    if (path.includes('/dashboard/reports') || path.includes('/dashboard/finance/reports')) {
      setIsReportsOpen(true);
    }
  }, [location.pathname]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const getUserInitials = () => {
    if (!userName) return 'U';
    const parts = userName.trim().split(' ');
    if (parts.length >= 2) {
      return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    }
    return userName.substring(0, 2).toUpperCase();
  };

  return (
    <aside className={`sidebar glass-panel pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)] ${isSidebarOpen ? 'mobile-open' : ''}`}>
      {/* Mobile Close Button */}
      {isSidebarOpen && setIsSidebarOpen && (
        <button
          className="mobile-close-btn min-h-[44px] min-w-[44px] flex items-center justify-center"
          onClick={() => setIsSidebarOpen(false)}
          aria-label="Close menu"
        >
          ×
        </button>
      )}

      {/* Brand Header */}
      <div className="sidebar-brand">
        <div className="brand-logo-container">
          {logoUrl ? (
            <img src={logoUrl} alt="Logo" className="brand-logo-img" />
          ) : (
            <div className="brand-logo">
              <School size={22} />
            </div>
          )}
        </div>
        <div className="brand-info">
          <span className="brand-name">{schoolName}</span>
          <span className="brand-tag">PORTAL CONTROL HUB</span>
        </div>
      </div>

      <nav
        className="sidebar-nav"
        onClick={(e) => {
          if (e.target instanceof Element && e.target.closest('a')) setIsSidebarOpen?.(false);
        }}
      >
        {userRole === 'Vendor' ? (
          <>
            <div className="sidebar-section-header">VENDOR HUB</div>
            <NavLink
              to="/dashboard/vendor-hub"
              className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
            >
              <span className="nav-icon-box">
                <Printer size={18} />
              </span>
              Printing Hub
            </NavLink>
          </>
        ) : (
          <>
            {/* CORE NAVIGATION */}
            <div className="sidebar-section-header">MAIN NAVIGATION</div>
            <NavLink
              to="/dashboard"
              end
              className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
            >
              <span className="nav-icon-box">
                <LayoutDashboard size={18} />
              </span>
              Overview
            </NavLink>

            {/* DEVELOPER SAMPLE WORKSTATIONS FOR SUPERADMIN */}
            {isDeveloperRoot && (
              <>
                <div className="sidebar-section-header">TEACHER WORKSTATION (SAMPLE)</div>
                <NavLink
                  to="/dashboard/teacher/my-class"
                  className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                >
                  <span className="nav-icon-box">
                    <Users size={18} />
                  </span>
                  My Class / Subjects
                </NavLink>
                <NavLink
                  to="/dashboard/teacher/attendance"
                  className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                >
                  <span className="nav-icon-box">
                    <Calendar size={18} />
                  </span>
                  Class Attendance
                </NavLink>
                <NavLink
                  to="/dashboard/teacher/assessment"
                  className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                >
                  <span className="nav-icon-box">
                    <FileText size={18} />
                  </span>
                  Continuous Assessment
                </NavLink>
                <NavLink
                  to="/dashboard/teacher/results"
                  className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                >
                  <span className="nav-icon-box">
                    <CheckCircle size={18} />
                  </span>
                  Review Results
                </NavLink>
                <NavLink
                  to="/dashboard/teacher/utilities"
                  className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                >
                  <span className="nav-icon-box">
                    <Wrench size={18} />
                  </span>
                  Utilities
                </NavLink>

                <div className="sidebar-section-header">VENDOR HUB (SAMPLE)</div>
                <NavLink
                  to="/dashboard/vendor-hub"
                  className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                >
                  <span className="nav-icon-box">
                    <Printer size={18} />
                  </span>
                  Printing Hub
                </NavLink>

                <div className="sidebar-section-header">PARENT PORTAL (SAMPLE)</div>
                <NavLink
                  to="/dashboard/parent-hub"
                  className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                >
                  <span className="nav-icon-box">
                    <Users size={18} />
                  </span>
                  Parent Portal Hub
                </NavLink>
                <NavLink
                  to="/dashboard/parent-manual"
                  className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                >
                  <span className="nav-icon-box">
                    <BookOpen size={18} />
                  </span>
                  Parent's Guide
                </NavLink>
              </>
            )}

            {(userRole === 'Teacher' || userRole === 'SubjectTeacher') && (
              <>
                {isFormClassTeacher !== false ? (
                  <>
                    <div className="sidebar-section-header">TEACHER WORKSTATION</div>
                    <NavLink
                      to="/dashboard/teacher/my-class"
                      className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                    >
                      <span className="nav-icon-box">
                        <Users size={18} />
                      </span>
                      My Class
                    </NavLink>
                    <NavLink
                      to="/dashboard/teacher/attendance"
                      className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                    >
                      <span className="nav-icon-box">
                        <Calendar size={18} />
                      </span>
                      Attendance Register
                    </NavLink>
                    <NavLink
                      to="/dashboard/teacher/assessment"
                      className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                    >
                      <span className="nav-icon-box">
                        <FileText size={18} />
                      </span>
                      Continuous Assessment
                    </NavLink>
                    <NavLink
                      to="/dashboard/teacher/results"
                      className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                    >
                      <span className="nav-icon-box">
                        <CheckCircle size={18} />
                      </span>
                      Review Results
                    </NavLink>
                    <NavLink
                      to="/dashboard/reports/academic-analysis"
                      className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                    >
                      <span className="nav-icon-box">
                        <BarChart3 size={18} />
                      </span>
                      Academic Analysis
                    </NavLink>
                    <NavLink
                      to="/dashboard/teacher/utilities"
                      className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                    >
                      <span className="nav-icon-box">
                        <Wrench size={18} />
                      </span>
                      Utilities
                    </NavLink>
                  </>
                ) : (
                  <>
                    <div className="sidebar-section-header">SUBJECT WORKSTATION</div>
                    <NavLink
                      to="/dashboard/teacher/my-class"
                      className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                    >
                      <span className="nav-icon-box">
                        <BookOpen size={18} />
                      </span>
                      My Subjects
                    </NavLink>
                    <NavLink
                      to="/dashboard/teacher/assessment"
                      className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                    >
                      <span className="nav-icon-box">
                        <FileText size={18} />
                      </span>
                      Continuous Assessment
                    </NavLink>
                    <NavLink
                      to="/dashboard/teacher/results"
                      className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                    >
                      <span className="nav-icon-box">
                        <CheckCircle size={18} />
                      </span>
                      Review Results
                    </NavLink>
                    <NavLink
                      to="/dashboard/reports/academic-analysis"
                      className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                    >
                      <span className="nav-icon-box">
                        <BarChart3 size={18} />
                      </span>
                      Academic Analysis
                    </NavLink>
                    <NavLink
                      to="/dashboard/teacher/utilities"
                      className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                    >
                      <span className="nav-icon-box">
                        <Wrench size={18} />
                      </span>
                      Utilities
                    </NavLink>
                  </>
                )}
              </>
            )}

            {userRole === 'Parent' && (
              <>
                <div className="sidebar-section-header">PARENT PORTAL</div>
                <NavLink
                  to="/dashboard/parent-hub"
                  className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                >
                  <span className="nav-icon-box">
                    <Users size={18} />
                  </span>
                  My Kids
                </NavLink>
                <NavLink
                  to="/dashboard/parent-manual"
                  className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                >
                  <span className="nav-icon-box">
                    <BookOpen size={18} />
                  </span>
                  Parent's Guide
                </NavLink>
              </>
            )}

            {/* ADMIN & PRINCIPAL FEATURE-BASED NAVIGATION */}
            {userRole !== 'Teacher' && userRole !== 'SubjectTeacher' && userRole !== 'Parent' && (
              <>
                <div className="sidebar-section-header">MANAGEMENT MODULES</div>

                {features.admissions && (hasPermission('admissions.view') || hasPermission('admissions.manage')) && userRole !== 'Chairman' && (
                  <>
                    <NavLink
                      to="/dashboard/admissions"
                      className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                    >
                      <span className="nav-icon-box">
                        <FileText size={18} />
                      </span>
                      Admission Applications
                    </NavLink>
                  </>
                )}

                {/* 1. USER & ROLE MANAGEMENT */}
                {(hasPermission('users.view') || hasPermission('users.manage') || hasPermission('roles.manage')) && userRole !== 'Accountant' && (
                  <div className="nav-group">
                    <button
                      className={`nav-item dropdown-toggle ${isUserRoleOpen ? 'open' : ''}`}
                      onClick={() => setIsUserRoleOpen(!isUserRoleOpen)}
                    >
                      <span className="nav-icon-box">
                        <UserCheck size={18} />
                      </span>
                      User & Role Management
                      <span style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center' }}>
                        {isUserRoleOpen ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                      </span>
                    </button>
                    {isUserRoleOpen && (
                      <div className="submenu">
                        {(hasPermission('users.view') || hasPermission('users.manage')) && (
                          <NavLink
                            to="/dashboard/teachers"
                            className={({ isActive }) =>
                              `nav-item submenu-item ${isActive ? 'active' : ''}`
                            }
                          >
                            Staff Roster
                          </NavLink>
                        )}
                        {hasPermission('roles.manage') && userRole !== 'Chairman' && (
                          <NavLink
                            to="/dashboard/operations/roles"
                            className={({ isActive }) =>
                              `nav-item submenu-item ${isActive ? 'active' : ''}`
                            }
                          >
                            Role Management
                          </NavLink>
                        )}
                      </div>
                    )}
                  </div>
                )}

                {/* 2. CLASS & STUDENT MANAGEMENT */}
                {features.academics && (hasPermission('classes.view') || hasPermission('classes.manage') || hasPermission('allocations.class') || hasPermission('promotions.view')) && userRole !== 'Accountant' && userRole !== 'Principal' && (
                  <div className="nav-group">
                    <button
                      className={`nav-item dropdown-toggle ${isClassStudentOpen ? 'open' : ''}`}
                      onClick={() => setIsClassStudentOpen(!isClassStudentOpen)}
                    >
                      <span className="nav-icon-box">
                        <GraduationCap size={18} />
                      </span>
                      Class & Student Mgmt
                      <span style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center' }}>
                        {isClassStudentOpen ? (
                          <ChevronDown size={16} />
                        ) : (
                          <ChevronRight size={16} />
                        )}
                      </span>
                    </button>
                    {isClassStudentOpen && (
                      <div className="submenu">
                        {(hasPermission('classes.view') || hasPermission('classes.manage')) && (
                          <NavLink
                            to="/dashboard/classes"
                            className={({ isActive }) =>
                              `nav-item submenu-item ${isActive ? 'active' : ''}`
                            }
                          >
                            Classes
                          </NavLink>
                        )}
                        {(hasPermission('classes.view') || hasPermission('classes.manage')) && (
                          <NavLink
                            to="/dashboard/students"
                            className={({ isActive }) =>
                              `nav-item submenu-item ${isActive ? 'active' : ''}`
                            }
                          >
                            Students
                          </NavLink>
                        )}
                        {hasPermission('allocations.class') && userRole !== 'Principal' && (
                          <NavLink
                            to="/dashboard/allocations/class-allocations"
                            className={({ isActive }) =>
                              `nav-item submenu-item ${isActive ? 'active' : ''}`
                            }
                          >
                            Class Allocation
                          </NavLink>
                        )}
                        {(hasPermission('promotions.view') || hasPermission('promotions.approve')) && (
                          <NavLink
                            to="/dashboard/operations/promotions"
                            className={({ isActive }) =>
                              `nav-item submenu-item ${isActive ? 'active' : ''}`
                            }
                          >
                            Student Promotions
                          </NavLink>
                        )}
                      </div>
                    )}
                  </div>
                )}

                {/* 3. SUBJECT MANAGEMENT */}
                {features.academics && (hasPermission('subjects.view') || hasPermission('subjects.manage') || hasPermission('allocations.subject')) && userRole !== 'Accountant' && userRole !== 'Principal' && (
                  <div className="nav-group">
                    <button
                      className={`nav-item dropdown-toggle ${isSubjectOpen ? 'open' : ''}`}
                      onClick={() => setIsSubjectOpen(!isSubjectOpen)}
                    >
                      <span className="nav-icon-box">
                        <BookOpen size={18} />
                      </span>
                      Subject Management
                      <span style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center' }}>
                        {isSubjectOpen ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                      </span>
                    </button>
                    {isSubjectOpen && (
                      <div className="submenu">
                        {(hasPermission('subjects.view') || hasPermission('subjects.manage')) && (
                          <NavLink
                            to="/dashboard/subjects"
                            className={({ isActive }) =>
                              `nav-item submenu-item ${isActive ? 'active' : ''}`
                            }
                          >
                            Subjects
                          </NavLink>
                        )}
                        {hasPermission('allocations.subject') && userRole !== 'Principal' && (
                          <NavLink
                            to="/dashboard/allocations/subject-allocations"
                            className={({ isActive }) =>
                              `nav-item submenu-item ${isActive ? 'active' : ''}`
                            }
                          >
                            Subject Allocations
                          </NavLink>
                        )}
                      </div>
                    )}
                  </div>
                )}

                {/* 4. RESULT MANAGEMENT */}
                {features.academics && (hasPermission('results.entry') || hasPermission('results.compile') || hasPermission('results.approve') || hasPermission('results.unlock')) && userRole !== 'Accountant' && userRole !== 'Parent' && (
                  <div className="nav-group">
                    <button
                      className={`nav-item dropdown-toggle ${isResultMgmtOpen ? 'open' : ''}`}
                      onClick={() => setIsResultMgmtOpen(!isResultMgmtOpen)}
                    >
                      <span className="nav-icon-box">
                        <Award size={18} />
                      </span>
                      Result Management
                      <span style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center' }}>
                        {isResultMgmtOpen ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                      </span>
                    </button>
                    {isResultMgmtOpen && (
                      <div className="submenu">
                        {(hasPermission('results.entry') || hasPermission('results.compile')) && userRole !== 'Principal' && userRole !== 'Chairman' && (
                          <NavLink
                            to="/dashboard/operations/result-management"
                            className={({ isActive }) =>
                              `nav-item submenu-item ${isActive ? 'active' : ''}`
                            }
                          >
                            Compute Result
                          </NavLink>
                        )}
                        {(hasPermission('results.approve') || hasPermission('results.compile') || hasPermission('results.entry')) && (
                          <NavLink
                            to="/dashboard/operations/review-results"
                            className={({ isActive }) =>
                              `nav-item submenu-item ${isActive ? 'active' : ''}`
                            }
                          >
                            {userRole === 'Chairman' ? 'View Results' : 'Review Results'}
                          </NavLink>
                        )}
                        {(hasPermission('results.entry') || hasPermission('results.compile') || hasPermission('results.approve')) && (
                          <NavLink
                            to="/dashboard/operations/scoresheets"
                            className={({ isActive }) =>
                              `nav-item submenu-item ${isActive ? 'active' : ''}`
                            }
                          >
                            Scoresheets
                          </NavLink>
                        )}
                      </div>
                    )}
                  </div>
                )}

                {/* 5. APPROVAL MANAGEMENT (PRINCIPAL / SUPERADMIN) */}
                {features.academics && (hasPermission('results.approve') || hasPermission('promotions.approve')) && (
                  <div className="nav-group">
                    <button
                      className={`nav-item dropdown-toggle ${isApprovalMgmtOpen ? 'open' : ''}`}
                      onClick={() => setIsApprovalMgmtOpen(!isApprovalMgmtOpen)}
                    >
                      <span className="nav-icon-box">
                        <ShieldCheck size={18} />
                      </span>
                      Approval Management
                      <span style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center' }}>
                        {isApprovalMgmtOpen ? (
                          <ChevronDown size={16} />
                        ) : (
                          <ChevronRight size={16} />
                        )}
                      </span>
                    </button>
                    {isApprovalMgmtOpen && (
                      <div className="submenu">
                        {hasPermission('results.approve') && (
                          <NavLink
                            to="/dashboard/approvals"
                            className={({ isActive }) =>
                              `nav-item submenu-item ${isActive ? 'active' : ''}`
                            }
                          >
                            Result Approval
                          </NavLink>
                        )}
                        {hasPermission('promotions.approve') && (
                          <NavLink
                            to="/dashboard/operations/promotions"
                            className={({ isActive }) =>
                              `nav-item submenu-item ${isActive ? 'active' : ''}`
                            }
                          >
                            Promotion Approval
                          </NavLink>
                        )}
                      </div>
                    )}
                  </div>
                )}

                {/* 5. SETUPS */}
                {(hasPermission('setups.term') || hasPermission('setups.grading') || hasPermission('setups.session') || hasPermission('setups.clearance')) && userRole !== 'Accountant' && userRole !== 'Principal' && userRole !== 'Chairman' && (
                  <div className="nav-group">
                    <button
                      className={`nav-item dropdown-toggle ${isSetupsOpen ? 'open' : ''}`}
                      onClick={() => setIsSetupsOpen(!isSetupsOpen)}
                    >
                      <span className="nav-icon-box">
                        <Sliders size={18} />
                      </span>
                      Setups
                      <span style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center' }}>
                        {isSetupsOpen ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                      </span>
                    </button>
                    {isSetupsOpen && (
                      <div className="submenu">
                        {hasPermission('setups.term') && (
                          <NavLink
                            to="/dashboard/operations/term-setup"
                            className={({ isActive }) =>
                              `nav-item submenu-item ${isActive ? 'active' : ''}`
                            }
                          >
                            Term & Session Setup
                          </NavLink>
                        )}
                        {hasPermission('setups.term') && (
                          <NavLink
                            to="/dashboard/operations/branches"
                            className={({ isActive }) =>
                              `nav-item submenu-item ${isActive ? 'active' : ''}`
                            }
                          >
                            Campus Branches
                          </NavLink>
                        )}
                        {hasPermission('setups.session') && (
                          <NavLink
                            to="/dashboard/operations/session"
                            className={({ isActive }) =>
                              `nav-item submenu-item ${isActive ? 'active' : ''}`
                            }
                          >
                            Session Operations
                          </NavLink>
                        )}
                        {hasPermission('setups.grading') && (
                          <NavLink
                            to="/dashboard/operations/grading"
                            className={({ isActive }) =>
                              `nav-item submenu-item ${isActive ? 'active' : ''}`
                            }
                          >
                            Grading Rules
                          </NavLink>
                        )}
                        {hasPermission('setups.clearance') && (
                          <NavLink
                            to="/dashboard/operations/manual-clearance"
                            className={({ isActive }) =>
                              `nav-item submenu-item ${isActive ? 'active' : ''}`
                            }
                          >
                            Manual Clearance
                          </NavLink>
                        )}
                      </div>
                    )}
                  </div>
                )}

                {/* 6. ATTENDANCE MANAGEMENT */}
                {features.attendance && (hasPermission('attendance.student.view') ||
                  hasPermission('attendance.staff.view') ||
                  hasPermission('attendance.view') ||
                  hasPermission('attendance.scan')) && (
                  <div className="nav-group">
                    <button
                      className={`nav-item dropdown-toggle ${isAttendanceOpen ? 'open' : ''}`}
                      onClick={() => setIsAttendanceOpen(!isAttendanceOpen)}
                    >
                      <span className="nav-icon-box">
                        <QrCode size={18} />
                      </span>
                      Attendance Management
                      <span style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center' }}>
                        {isAttendanceOpen ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                      </span>
                    </button>
                    {isAttendanceOpen && (
                      <div className="submenu">
                        {hasPermission('attendance.student.view') && (
                          <NavLink
                            to="/dashboard/teacher/attendance"
                            className={({ isActive }) =>
                              `nav-item submenu-item ${isActive ? 'active' : ''}`
                            }
                          >
                            Student Attendance Log
                          </NavLink>
                        )}
                        {hasPermission('attendance.scan') && (
                          <NavLink
                            to="/dashboard/operations/gate-scanner"
                            className={({ isActive }) =>
                              `nav-item submenu-item ${isActive ? 'active' : ''}`
                            }
                          >
                            Gate Scanner
                          </NavLink>
                        )}
                        {hasPermission('attendance.view') && (
                          <NavLink
                            to="/dashboard/operations/gate-logs"
                            className={({ isActive }) =>
                              `nav-item submenu-item ${isActive ? 'active' : ''}`
                            }
                          >
                            Gate Logs
                          </NavLink>
                        )}
                        {hasPermission('attendance.staff.view') && (
                          <NavLink
                            to="/dashboard/staff-attendance"
                            className={({ isActive }) =>
                              `nav-item submenu-item ${isActive ? 'active' : ''}`
                            }
                          >
                            Staff Attendance Log
                          </NavLink>
                        )}
                        {(hasPermission('attendance.scan') ||
                          hasPermission('attendance.staff.view') ||
                          hasPermission('attendance.view')) && (
                          <NavLink
                            to="/dashboard/operations/manual-scan"
                            className={({ isActive }) =>
                              `nav-item submenu-item ${isActive ? 'active' : ''}`
                            }
                          >
                            Manual Scan
                          </NavLink>
                        )}
                        {hasPermission('reports.attendance') && (
                          <NavLink
                            to="/dashboard/reports/attendance"
                            className={({ isActive }) =>
                              `nav-item submenu-item ${isActive ? 'active' : ''}`
                            }
                          >
                            Attendance Summary Report
                          </NavLink>
                        )}
                      </div>
                    )}
                  </div>
                )}

                {/* ACCOUNTANT / SUPERADMIN FINANCE MODULES */}
                {(userRole === 'Accountant' ||
                  userRole === 'Superadmin' ||
                  userRole === 'SuperAdmin') && (
                  <>
                    <div className="sidebar-section-header">FINANCE & BILLING</div>
                    <NavLink
                      to="/dashboard/students"
                      className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                    >
                      <span className="nav-icon-box">
                        <GraduationCap size={18} />
                      </span>
                      Students
                    </NavLink>
                    <div className="nav-group">
                      <button
                        className={`nav-item dropdown-toggle ${isFinanceOpen ? 'open' : ''}`}
                        onClick={() => setIsFinanceOpen(!isFinanceOpen)}
                      >
                        <span className="nav-icon-box">
                          <CreditCard size={18} />
                        </span>
                        Finance Operations
                        <span style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center' }}>
                          {isFinanceOpen ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                        </span>
                      </button>
                      {isFinanceOpen && (
                        <div className="submenu">
                          <NavLink
                            to="/dashboard/finance/invoices"
                            className={({ isActive }) =>
                              `nav-item submenu-item ${isActive ? 'active' : ''}`
                            }
                          >
                            Term Invoices
                          </NavLink>
                          <NavLink
                            to="/dashboard/finance/verifications"
                            className={({ isActive }) =>
                              `nav-item submenu-item ${isActive ? 'active' : ''}`
                            }
                          >
                            Online Verifications
                          </NavLink>
                          <NavLink
                            to="/dashboard/finance/pos"
                            className={({ isActive }) =>
                              `nav-item submenu-item ${isActive ? 'active' : ''}`
                            }
                          >
                            Point of Sale
                          </NavLink>
                          <NavLink
                            to="/dashboard/finance/proxy-upload"
                            className={({ isActive }) =>
                              `nav-item submenu-item ${isActive ? 'active' : ''}`
                            }
                          >
                            Proxy Upload
                          </NavLink>
                          <NavLink
                            to="/dashboard/finance/ledger"
                            className={({ isActive }) =>
                              `nav-item submenu-item ${isActive ? 'active' : ''}`
                            }
                          >
                            Student Ledger
                          </NavLink>
                          <NavLink
                            to="/dashboard/operations/manual-clearance"
                            className={({ isActive }) =>
                              `nav-item submenu-item ${isActive ? 'active' : ''}`
                            }
                          >
                            Manual Clearance
                          </NavLink>
                        </div>
                      )}
                    </div>

                    <div className="nav-group">
                      <button
                        className={`nav-item dropdown-toggle ${isFinanceSetupOpen ? 'open' : ''}`}
                        onClick={() => setIsFinanceSetupOpen(!isFinanceSetupOpen)}
                      >
                        <span className="nav-icon-box">
                          <Settings size={18} />
                        </span>
                        Finance Setup
                        <span style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center' }}>
                          {isFinanceSetupOpen ? (
                            <ChevronDown size={16} />
                          ) : (
                            <ChevronRight size={16} />
                          )}
                        </span>
                      </button>
                      {isFinanceSetupOpen && (
                        <div className="submenu">
                          <NavLink
                            to="/dashboard/finance-setup/assets"
                            className={({ isActive }) =>
                              `nav-item submenu-item ${isActive ? 'active' : ''}`
                            }
                          >
                            Upload Assets
                          </NavLink>
                          <NavLink
                            to="/dashboard/finance-setup/builder"
                            className={({ isActive }) =>
                              `nav-item submenu-item ${isActive ? 'active' : ''}`
                            }
                          >
                            Fee Builder
                          </NavLink>
                          <NavLink
                            to="/dashboard/finance-setup/class-fees"
                            className={({ isActive }) =>
                              `nav-item submenu-item ${isActive ? 'active' : ''}`
                            }
                          >
                            Class Fees
                          </NavLink>
                        </div>
                      )}
                    </div>
                  </>
                )}

                {/* 6.5. INSTITUTIONAL RECORDS & ARCHIVES */}
                {(hasPermission('classes.view') ||
                  hasPermission('classes.manage') ||
                  isDeveloperRoot ||
                  userRole === 'Principal' ||
                  userRole === 'Admin') && (
                  <div className="nav-group">
                    <button
                      className={`nav-item dropdown-toggle ${isRecordsOpen ? 'open' : ''}`}
                      onClick={() => setIsRecordsOpen(!isRecordsOpen)}
                    >
                      <span className="nav-icon-box">
                        <Archive size={18} />
                      </span>
                      Records
                      <span style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center' }}>
                        {isRecordsOpen ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                      </span>
                    </button>
                    {isRecordsOpen && (
                      <div className="submenu">
                        <NavLink
                          to="/dashboard/records/students"
                          className={({ isActive }) =>
                            `nav-item submenu-item ${isActive ? 'active' : ''}`
                          }
                        >
                          Students
                        </NavLink>
                      </div>
                    )}
                  </div>
                )}

                {/* 7. REPORTS & ANALYTICS */}
                {(hasPermission('reports.academic') ||
                  hasPermission('reports.academic_analysis') ||
                  canViewAcademicAnalysis ||
                  hasPermission('reports.attendance') ||
                  canAccessFinancialReports) && (
                  <>
                    <div className="sidebar-section-header">ANALYTICS & SETTINGS</div>

                    <div className="nav-group">
                      <button
                        className={`nav-item dropdown-toggle ${isReportsOpen ? 'open' : ''}`}
                        onClick={() => setIsReportsOpen(!isReportsOpen)}
                      >
                        <span className="nav-icon-box">
                          <BarChart3 size={18} />
                        </span>
                        Reports & Analytics
                        <span style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center' }}>
                          {isReportsOpen ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                        </span>
                      </button>
                      {isReportsOpen && (
                        <div className="submenu">
                          {hasPermission('reports.academic') && userRole !== 'Accountant' && (
                            <NavLink
                              to="/dashboard/reports"
                              className={({ isActive }) =>
                                `nav-item submenu-item ${isActive ? 'active' : ''}`
                              }
                            >
                              Academic Reports
                            </NavLink>
                          )}
                          {canViewAcademicAnalysis && userRole !== 'Accountant' && (
                            <NavLink
                              to="/dashboard/reports/academic-analysis"
                              className={({ isActive }) =>
                                `nav-item submenu-item ${isActive ? 'active' : ''}`
                              }
                            >
                              Academic Analysis
                            </NavLink>
                          )}
                          {hasPermission('reports.attendance') && (
                            <NavLink
                              to="/dashboard/reports/attendance"
                              className={({ isActive }) =>
                                `nav-item submenu-item ${isActive ? 'active' : ''}`
                              }
                            >
                              Attendance Summary Report
                            </NavLink>
                          )}
                          {canAccessFinancialReports && (
                            <NavLink
                              to="/dashboard/finance/reports"
                              className={({ isActive }) =>
                                `nav-item submenu-item ${isActive ? 'active' : ''}`
                              }
                            >
                              Financial Reports Hub
                            </NavLink>
                          )}
                        </div>
                      )}
                    </div>
                  </>
                )}

                {canAccessSettings && (
                  <NavLink
                    to="/dashboard/settings/school"
                    className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                  >
                    <span className="nav-icon-box">
                      <Settings size={18} />
                    </span>
                    Settings
                  </NavLink>
                )}
              </>
            )}
          </>
        )}
      </nav>

      {/* Sidebar Footer User Card */}
      <div className="sidebar-user-card pb-[env(safe-area-inset-bottom)]">
        <div className="user-profile-box">
          <div className="user-avatar-badge">{getUserInitials()}</div>
          <div className="user-details-text">
            <span className="user-details-name">{userName || 'Administrator'}</span>
            <span className="user-details-role">{userRole || 'Staff User'}</span>
          </div>
          <button onClick={handleLogout} className="btn-sidebar-logout min-h-[44px] min-w-[44px] flex items-center justify-center" title="Sign out of portal">
            <LogOut size={16} />
          </button>
        </div>
      </div>
    </aside>
  );
}

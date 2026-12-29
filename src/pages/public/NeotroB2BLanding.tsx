import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Smartphone,
  BarChart3,
  MessageSquare,
  FileSpreadsheet,
  CreditCard,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Sparkles,
  ExternalLink,
} from 'lucide-react';
import './NeotroB2BLanding.css';

const COMPARISON_ROWS = [
  {
    feature: 'Scanning Hardware',
    competitor: 'Smartphone cameras (no terminals)',
    nas: 'Smartphone cameras (no terminals)',
  },
  {
    feature: 'Teacher Attendance & Daily/Weekly Logs',
    competitor: 'Yes',
    nas: 'Yes + Proprietor Summary Views',
  },
  {
    feature: 'Multi-Channel Parent Alerts',
    competitor: 'SMS / credit-driven',
    nas: 'WhatsApp, SMS & Email',
  },
  {
    feature: 'CA Computation & Broadsheets',
    competitor: 'Limited / basic',
    nas: 'Full CA, Broadsheets & Digital Sign-Off',
  },
  {
    feature: 'Cashless Tuition & Receipts',
    competitor: 'No',
    nas: 'Built-In Payment Gateway & Analytics',
  },
  {
    feature: 'Admissions & Exit Clearances',
    competitor: 'No',
    nas: 'Built-In Lifecycle & Clearance Workflows',
  },
];

const CORE_MODULES = [
  {
    icon: Smartphone,
    title: 'Smartphone Attendance & Teacher Accountability',
    points: [
      'Teachers scan IDs directly from their phones—no biometric machines, gate kiosks, or extra capex.',
      'Tracks check-ins, punctuality, and class-level logs with verifiable records.',
      'Proprietor Daily & Weekly Reports: Spot chronic lateness, missing registers, and weekly attendance trends before parent complaints start.',
    ],
  },
  {
    icon: MessageSquare,
    title: 'Instant Multi-Channel Parent Communication',
    points: [
      'Automated arrival, departure, and absence updates over WhatsApp, SMS, and Email.',
      'Keeps busy parents informed without forcing your front desk to send manual broadcast lists.',
    ],
  },
  {
    icon: FileSpreadsheet,
    title: 'Result & Broadsheet Engine',
    points: [
      'Real-time Continuous Assessment (CA) calculation, term broadsheets, principal digital signature authorization, and exportable PDF report cards.',
    ],
  },
  {
    icon: CreditCard,
    title: 'Cashless Fee Portal & Revenue Visibility',
    points: [
      'Online tuition collection, automated invoicing, instant digital receipts, and per-student revenue tracking for the bursar and proprietor.',
    ],
  },
  {
    icon: ShieldCheck,
    title: 'Admissions, Profiles & Exit Clearances',
    points: [
      'Manage Nursery through SS 3 records, branded ID cards, disciplinary notes, and controlled exit approvals in one place.',
    ],
  },
];

const FAQS = [
  {
    q: 'Do we need to buy scanners or biometric devices?',
    a: 'No. Teachers use smartphones to scan and log attendance from day one.',
  },
  {
    q: 'Can I see both daily roll calls and weekly patterns?',
    a: 'Yes. Proprietors get daily snapshots for immediate action and weekly rollups for staff and policy reviews.',
  },
  {
    q: 'Does this replace our bursar and exams software too?',
    a: 'Yes—that is the core advantage over attendance-only tools. Fees, broadsheets, admissions, and clearances live in the same system.',
  },
  {
    q: "Can we keep our school's brand identity?",
    a: 'Yes. Custom IDs, branded portals, and role-based workflows keep your school front and center.',
  },
];

export const NeotroB2BLanding: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="nas-page">
      {/* Top Navigation */}
      <header className="nas-nav">
        <div className="nas-container nas-nav-inner">
          <div className="nas-brand">
            <img
              src="/images/neotro-logo.jpg"
              alt="Neotro Smart School System"
              className="nas-brand-logo"
            />
            <div>
              <span className="nas-brand-name">Neotro Smart School System</span>
              <span className="nas-brand-sub">Neotro Academic System (NAS)</span>
            </div>
          </div>

          <nav className="nas-nav-links">
            <a href="#comparison">Why NAS</a>
            <a href="#modules">Modules</a>
            <a href="#rollout">Rollout</a>
            <a href="#faq">FAQ</a>
          </nav>

          <div className="nas-nav-actions">
            <a
              href="https://neotro-portal.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="nas-btn nas-btn-ghost"
            >
              Live Demo Portal <ExternalLink size={15} />
            </a>
            <Link to="/neotro-schedule-visit" className="nas-btn nas-btn-primary">
              Book a Proprietor Demo
            </Link>
          </div>
        </div>
      </header>

      {/* 1. Hero Section */}
      <section className="nas-hero">
        <div className="nas-container nas-hero-inner">
          <div className="nas-eyebrow">
            <Sparkles size={14} />
            <span>ZERO-HARDWARE ATTENDANCE + FULL SCHOOL ERP</span>
          </div>

          <h1 className="nas-h1">
            One System for Attendance, Fees, Results &amp; Daily Proprietor Reports.
          </h1>

          <p className="nas-subheadline">
            Stop chasing paper registers and juggling disconnected tools. Teachers scan with
            existing smartphones—zero hardware devices required—while proprietors get instant daily
            and weekly attendance reports, CA broadsheets, and cashless tuition collection in one
            platform.
          </p>

          <div className="nas-hero-ctas">
            <Link to="/neotro-schedule-visit" className="nas-btn nas-btn-primary nas-btn-lg">
              Book a Proprietor Demo <ArrowRight size={18} />
            </Link>
            <a
              href="https://neotro-portal.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="nas-btn nas-btn-outline nas-btn-lg"
            >
              See Live School Portal <ExternalLink size={17} />
            </a>
          </div>

          <div className="nas-proof-strip">
            <div className="nas-proof-item">
              <strong>₦0</strong>
              <span>Extra Scanning Hardware</span>
            </div>
            <div className="nas-proof-item">
              <strong>Daily &amp; Weekly</strong>
              <span>Proprietor Reports</span>
            </div>
            <div className="nas-proof-item">
              <strong>WhatsApp, SMS &amp; Email</strong>
              <span>Parent Alerts</span>
            </div>
            <div className="nas-proof-item">
              <strong>End-to-End</strong>
              <span>Fees, Admissions &amp; Results</span>
            </div>
            <div className="nas-step-card">
              <span className="nas-step-num">₦2,000–₦2,500 / Term</span>
              <h3>Self-Funding Parent Portal &amp; Security Levy</h3>
              <p>
                Frame a modest per-student termly portal &amp; security levy that covers WhatsApp,
                SMS, and cloud hosting while leaving a healthy margin for your school.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Why Proprietors Switch */}
      <section id="comparison" className="nas-section nas-section-alt">
        <div className="nas-container">
          <div className="nas-section-header">
            <h2>Why Buy a Standalone Scanner When You Can Run the Whole School?</h2>
            <p>
              Single-purpose attendance apps only solve half the problem—leaving your bursar in
              spreadsheets, your academics team in manual broadsheets, and your admissions desk on
              WhatsApp. Neotro gives you <strong>smartphone-based teacher &amp; student check-ins</strong>{' '}
              <em>plus</em> the complete enterprise operating system your school actually graduates
              into.
            </p>
          </div>

          <div className="nas-table-wrap">
            <table className="nas-comparison-table">
              <thead>
                <tr>
                  <th>What You Need</th>
                  <th>Standalone Scan Apps (e.g., mSAC)</th>
                  <th className="nas-col-highlight">Neotro Academic System (NAS)</th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.feature}>
                    <td className="nas-feature-cell">{row.feature}</td>
                    <td className="nas-competitor-cell">{row.competitor}</td>
                    <td className="nas-col-highlight nas-nas-cell">
                      <CheckCircle2 size={16} />
                      <span>{row.nas}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="nas-step-card">
              <span className="nas-step-num">₦2,000–₦2,500 / Term</span>
              <h3>Self-Funding Parent Portal &amp; Security Levy</h3>
              <p>
                Frame a modest per-student termly portal &amp; security levy that covers WhatsApp,
                SMS, and cloud hosting while leaving a healthy margin for your school.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Core Modules */}
      <section id="modules" className="nas-section">
        <div className="nas-container">
          <div className="nas-section-header">
            <h2>Everything Your School Needs—Unified</h2>
            <p>
              Built for Nigerian Nursery, Primary, and Secondary schools that want accountability
              without hardware overhead.
            </p>
          </div>

          <div className="nas-modules-grid">
            {CORE_MODULES.map((mod) => {
              const Icon = mod.icon;
              return (
                <div key={mod.title} className="nas-module-card">
                  <div className="nas-module-icon">
                    <Icon size={22} />
                  </div>
                  <h3>{mod.title}</h3>
                  <ul>
                    {mod.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                </div>
              );
            })}
            <div className="nas-step-card">
              <span className="nas-step-num">₦2,000–₦2,500 / Term</span>
              <h3>Self-Funding Parent Portal &amp; Security Levy</h3>
              <p>
                Frame a modest per-student termly portal &amp; security levy that covers WhatsApp,
                SMS, and cloud hosting while leaving a healthy margin for your school.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. How Rollout Works */}
      <section id="rollout" className="nas-section nas-section-alt">
        <div className="nas-container">
          <div className="nas-section-header">
            <h2>How Rollout Works in 3 Simple Steps</h2>
          </div>

          <div className="nas-steps-grid">
            <div className="nas-step-card">
              <span className="nas-step-num">01</span>
              <h3>Onboard Classes &amp; Staff</h3>
              <p>
                Set up divisions (Early Childhood to Senior Secondary), assign teachers, and import
                student rosters.
              </p>
            </div>
            <div className="nas-step-card">
              <span className="nas-step-num">02</span>
              <h3>Scan on Existing Phones</h3>
              <p>
                Teachers start logging attendance immediately using smartphones—zero hardware
                procurement delays.
              </p>
            </div>
            <div className="nas-step-card">
              <span className="nas-step-num">03</span>
              <h3>Review Daily &amp; Weekly Reports</h3>
              <p>
                Proprietors monitor attendance compliance, fee collection, and academic readiness
                from one dashboard.
              </p>
            </div>
            <div className="nas-step-card">
              <span className="nas-step-num">₦2,000–₦2,500 / Term</span>
              <h3>Self-Funding Parent Portal &amp; Security Levy</h3>
              <p>
                Frame a modest per-student termly portal &amp; security levy that covers WhatsApp,
                SMS, and cloud hosting while leaving a healthy margin for your school.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Objection-Handling FAQ */}
      <section id="faq" className="nas-section">
        <div className="nas-container nas-faq-container">
          <div className="nas-section-header">
            <h2>Frequently Asked Questions</h2>
          </div>

          <div className="nas-faq-list">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className={`nas-faq-item ${isOpen ? 'open' : ''}`}>
                  <button
                    type="button"
                    className="nas-faq-question"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                  >
                    <span>{item.q}</span>
                    {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                  </button>
                  {isOpen && <div className="nas-faq-answer">{item.a}</div>}
                </div>
              );
            })}
            <div className="nas-step-card">
              <span className="nas-step-num">₦2,000–₦2,500 / Term</span>
              <h3>Self-Funding Parent Portal &amp; Security Levy</h3>
              <p>
                Frame a modest per-student termly portal &amp; security levy that covers WhatsApp,
                SMS, and cloud hosting while leaving a healthy margin for your school.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Bottom Conversion Block */}
      <section className="nas-cta-banner">
        <div className="nas-container nas-cta-inner">
          <BarChart3 size={36} className="nas-cta-icon" />
          <h2>Replace Paper Registers Without Buying Hardware—or Settling for a Partial Tool.</h2>
          <div className="nas-hero-ctas">
            <Link to="/neotro-schedule-visit" className="nas-btn nas-btn-white nas-btn-lg">
              Schedule a Live Walkthrough <ArrowRight size={18} />
            </Link>
            <a
              href="https://neotro-portal.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="nas-btn nas-btn-outline-white nas-btn-lg"
            >
              Explore Demo Portal <ExternalLink size={17} />
            </a>
            <div className="nas-step-card">
              <span className="nas-step-num">₦2,000–₦2,500 / Term</span>
              <h3>Self-Funding Parent Portal &amp; Security Levy</h3>
              <p>
                Frame a modest per-student termly portal &amp; security levy that covers WhatsApp,
                SMS, and cloud hosting while leaving a healthy margin for your school.
              </p>
            </div>
          </div>
        </div>
      </section>

      <footer className="nas-footer">
        <div className="nas-container nas-footer-inner">
          <span>© {new Date().getFullYear()} Neotro Academic System (NAS). All rights reserved.</span>
          <div className="nas-footer-links">
            <Link to="/neotro-login">School Login</Link>
            <a href="https://neotro-portal.vercel.app/" target="_blank" rel="noopener noreferrer">
              Demo Portal
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default NeotroB2BLanding;

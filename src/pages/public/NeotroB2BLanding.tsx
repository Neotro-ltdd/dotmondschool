import React, { useEffect, useState } from 'react';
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
  ExternalLink,
  QrCode,
  BookOpen,
  GraduationCap,
  Settings,
  ArrowUpRight,
} from 'lucide-react';
import './NeotroB2BLanding.css';

const COMPARISON_ROWS = [
  {
    feature: 'Scanning Hardware',
    competitor: 'Manual logs or costly terminals',
    nas: 'Smartphone QR scanning (zero hardware required)',
  },
  {
    feature: 'Teacher Attendance & Digests',
    competitor: 'Paper sheets & late summaries',
    nas: 'Live logs + Daily & Weekly Proprietor Reports',
  },
  {
    feature: 'Parent Alerts',
    competitor: 'Rigid / forced broadcasts',
    nas: 'Email notifications + parent-selected alert preference',
  },
  {
    feature: 'Fee Verification & Receipts',
    competitor: 'Manual chasing & spreadsheets',
    nas: 'Invoice upload, bursar/accountant clearance & email receipt',
  },
];

const CORE_MODULES = [
  {
    icon: Smartphone,
    title: 'Attendance System',
    points: [
      'Teachers scan IDs directly from existing smartphones—no biometric machines, gate kiosks, or extra capex.',
      'Tracks check-ins, punctuality, and class-level logs with verifiable records.',
    ],
  },
  {
    icon: BarChart3,
    title: 'Reporting System',
    points: [
      'Daily and weekly proprietor digests covering attendance compliance and class activity.',
      'Spot chronic lateness, missing registers, and weekly trends early from one view.',
    ],
  },
  {
    icon: MessageSquare,
    title: 'Notification System',
    points: [
      'Automated updates via email and in-app mobile notifications—parents choose their preferred available option.',
      'Removes the need for manual front-desk broadcast lists.',
    ],
  },
  {
    icon: FileSpreadsheet,
    title: 'Result & Broadsheet Engine',
    points: [
      'Real-time Continuous Assessment (CA) calculation, term broadsheets, and principal digital sign-off.',
      'Exportable PDF report cards ready for immediate parent delivery.',
    ],
  },
  {
    icon: CreditCard,
    title: 'Fee Verification & Fee-Gated Results',
    points: [
      'Invoicing, payment-proof verification by the bursar/accountant, and automated fee reminders as schools need them.',
      'Results are tied to fee clearance: cleared students trigger instant inbox result delivery, while uncleared fees hold result notifications until settled.',
    ],
  },
  {
    icon: ShieldCheck,
    title: 'Admissions, Status & Transfer Records',
    points: [
      'Complete lifecycle from admission flow and branded ID cards to active student status (Nursery to SS 3).',
      'Maintains clean academic and status records to help transferring students settle smoothly into new schools.',
    ],
  },
];

const FAQS = [
  {
    q: 'Do we need to buy scanners or biometric devices?',
    a: 'No. Teachers use smartphones to scan and log attendance from day one, with optional RFID/barcode gate terminals later.',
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

  useEffect(() => {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.getRegistrations().then((registrations) => {
        registrations.forEach((registration) => {
          registration.unregister();
        });
      });
    }
  }, []);

  return (
    <div className="nas-page">
      {/* Top Navigation */}
      <header className="nas-nav">
        <div className="nas-container nas-nav-inner">
          <a href="#" className="nas-brand">
            <img
              src="/images/nas-logo.png"
              alt="Neotro Academic System (NAS)"
              className="nas-brand-logo"
            />
            <div>
              <span className="nas-brand-name">Neotro Academic System</span>
              <span className="nas-brand-sub">NAS</span>
            </div>
          </a>

          <nav className="nas-nav-links">
            <a href="#why-nas">Why NAS</a>
            <a href="#modules">Modules</a>
            <a href="#rollout">Rollout</a>
            <a href="#faq">FAQ</a>
          </nav>

          <div className="nas-nav-actions">
            <a
              href="https://neotro-portal.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="nas-btn nas-btn-outline"
            >
              Live Demo Portal <ExternalLink size={14} />
            </a>
            <Link to="/neotro-schedule-visit" className="nas-btn nas-btn-primary">
              Book a Proprietor Demo
            </Link>
          </div>
        </div>
      </header>

      {/* 1. Glassmorphic Hero Section */}
      <section className="nas-hero-glass">
        <img
          src="/images/nas-campus-hero.jpg"
          alt="Nigerian secondary school students walking across a modern school courtyard"
          className="nas-hero-bg"
          onError={(e) => {
            e.currentTarget.style.display = 'none';
          }}
        />
        <div className="nas-hero-scrim" aria-hidden="true" />

        <div className="nas-glass-card">
          <h1 className="nas-glass-h1">The Complete Operating System for Your School.</h1>

          <p className="nas-glass-sub">
            Manage QR attendance, automated fee collection, CA broadsheets, and daily proprietor
            reports from any phone—no hardware required.
          </p>

          <div className="nas-glass-tiles">
            <a href="#modules" className="nas-glass-tile">
              <GraduationCap size={30} />
              <span>ATTENDANCE &amp; PORTAL</span>
            </a>
            <a href="#modules" className="nas-glass-tile">
              <BookOpen size={30} />
              <span>ACADEMICS &amp; CA</span>
            </a>
            <a href="#modules" className="nas-glass-tile">
              <Settings size={30} />
              <span>PROPRIETOR REPORTS</span>
            </a>
          </div>

          <div className="nas-glass-ctas">
            <Link to="/neotro-schedule-visit" className="nas-btn nas-btn-primary nas-btn-lg">
              Book a Proprietor Demo <ArrowRight size={17} />
            </Link>
            <a
              href="https://neotro-portal.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="nas-btn nas-btn-glass-outline nas-btn-lg"
            >
              See Live School Portal <ArrowUpRight size={17} />
            </a>
          </div>

          <p className="nas-glass-trust">
            Trusted across Nigeria · Multi-campus ready · SMS &amp; Email Alerts
          </p>
        </div>
      </section>

      {/* Product Demo Video */}
      <section className="nas-video-showcase">
        <div className="nas-container">
          <div className="nas-video-frame-wrap">
            <video
              src="/videos/nas-hero-demo.mp4"
              autoPlay
              loop
              muted
              playsInline
              controls
              className="nas-video-player"
            />
          </div>
        </div>
      </section>

      {/* 2. Why Proprietors Switch */}
      <section id="why-nas" className="nas-section nas-section-alt">
        <div className="nas-container">
          <div className="nas-section-header">
            <h2>One Platform. Every School Workflow.</h2>
            <p>
              Parents upload payment invoices on the portal, bursars or accountants verify to clear
              students immediately, and receipts are sent by email—alongside smartphone QR
              attendance and daily proprietor reports.
            </p>
          </div>

          <div className="nas-table-wrap">
            <table className="nas-comparison-table">
              <thead>
                <tr>
                  <th>What You Need</th>
                  <th>Typical / Partial Setups</th>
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
          </div>
        </div>
      </section>

      {/* 3. Core Modules (Blurred Glassmorphic 3x2 Grid) */}
      <section id="modules" className="nas-modules-glass-section">
        <img
          src="/images/nas-campus-hero.jpg"
          alt=""
          aria-hidden="true"
          className="nas-modules-bg"
          onError={(e) => {
            e.currentTarget.style.display = 'none';
          }}
        />
        <div className="nas-modules-scrim" aria-hidden="true" />

        <div className="nas-container">
          <div className="nas-section-header nas-modules-header">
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
          </div>
        </div>
      </section>

      {/* 4. How Rollout Works (5 Simple Steps) */}
      <section id="rollout" className="nas-section nas-section-alt">
        <div className="nas-container">
          <div className="nas-section-header">
            <h2>Get Your School Online in 5 Simple Steps</h2>
            <p>
              From roster setup to fee-gated report delivery—without buying extra hardware.
            </p>
          </div>

          <div className="nas-rollout-list">
            <div className="nas-rollout-row">
              <span className="nas-rollout-num">01</span>
              <div className="nas-rollout-body">
                <h3>Admin Sets Up</h3>
                <p>
                  Register the school, create class levels (Early Childhood to Senior Secondary),
                  assign teachers, and import student rosters.
                </p>
              </div>
            </div>

            <div className="nas-rollout-row">
              <span className="nas-rollout-num">02</span>
              <div className="nas-rollout-body">
                <h3>Students Get QR IDs</h3>
                <p>
                  Issue digital/printable QR identity cards linked to each student&apos;s profile—no
                  physical card-printing bottlenecks or extra hardware.
                </p>
              </div>
            </div>

            <div className="nas-rollout-row">
              <span className="nas-rollout-num">03</span>
              <div className="nas-rollout-body">
                <h3>Attendance Is Automatic</h3>
                <p>
                  Teachers scan QR cards with existing smartphones. Dashboards and daily/weekly
                  proprietor reports update without paper registers.
                </p>
              </div>
            </div>

            <div className="nas-rollout-row">
              <span className="nas-rollout-num">04</span>
              <div className="nas-rollout-body">
                <h3>Grades &amp; Fee Clearance Stay Synced</h3>
                <p>
                  Teachers enter CA and exam scores while bursars/accountants verify uploaded
                  payment invoices to clear balances and send email receipts.
                </p>
              </div>
            </div>

            <div className="nas-rollout-row">
              <span className="nas-rollout-num">05</span>
              <div className="nas-rollout-body">
                <h3>Parents Stay Informed Live</h3>
                <p>
                  Cleared parents receive results directly in their inbox and alerts via email or
                  in-app mobile notifications (per their preference); uncleared fees hold result
                  delivery until settled.
                </p>
              </div>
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
          </div>
        </div>
      </section>

      {/* 6. Bottom Conversion Block */}
      <section className="nas-cta-banner">
        <img
          src="/images/nas-campus-hero.jpg"
          alt=""
          aria-hidden="true"
          className="nas-modules-bg"
          onError={(e) => {
            e.currentTarget.style.display = 'none';
          }}
        />
        <div className="nas-modules-scrim" aria-hidden="true" />

        <div className="nas-container nas-cta-card">
          <div className="nas-cta-metrics">
            <div className="nas-cta-metric">
              <strong>0.5s</strong>
              <span>Average scan time per student</span>
            </div>
            <div className="nas-cta-metric">
              <strong>100%</strong>
              <span>Digital. No paper needed</span>
            </div>
            <div className="nas-cta-metric">
              <strong>₦0</strong>
              <span>Hardware needed per classroom</span>
            </div>
          </div>

          <div className="nas-cta-body">
            <div className="nas-cta-copy">
              <span className="nas-cta-eyebrow">
                ZERO-HARDWARE ATTENDANCE · COMPLETE SCHOOL ERP
              </span>
              <h2>
                Replace Paper Registers.
                <br />
                Run Your School Smarter, Simpler.
              </h2>
              <p>
                Give parents real-time peace of mind and manage QR attendance, automated fees, CA
                broadsheets, and daily proprietor reports—all without buying biometric hardware.
              </p>
              <span className="nas-cta-trust">
                Trusted across Nigeria · Multi-campus ready · SMS &amp; Email Alerts
              </span>
            </div>

            <div className="nas-cta-actions">
              <Link to="/neotro-schedule-visit" className="nas-cta-btn-white">
                Schedule a Live Walkthrough <ArrowRight size={17} />
              </Link>
              <a
                href="https://wa.me/2348030930762"
                target="_blank"
                rel="noopener noreferrer"
                className="nas-cta-btn-whatsapp"
              >
                <MessageSquare size={17} />
                Chat on WhatsApp: +2348030930762
              </a>
              <a
                href="https://neotro-portal.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="nas-cta-portal-link"
              >
                Explore Demo Portal <ExternalLink size={15} />
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="nas-footer">
        <div className="nas-container nas-footer-inner">
          <span>
            © {new Date().getFullYear()} Neotro Academic System (NAS) ·{' '}
            <a href="https://www.neotroltd.com/" target="_blank" rel="noopener noreferrer">
              Neotro Ltd
            </a>
          </span>
        </div>
      </footer>

      {/* Floating WhatsApp Chat Button */}
      <a
        href="https://wa.me/2348030930762"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Neotro on WhatsApp"
        className="nas-whatsapp-float"
      >
        <MessageSquare size={22} />
        <span>Chat on WhatsApp</span>
      </a>
    </div>
  );
};

export default NeotroB2BLanding;

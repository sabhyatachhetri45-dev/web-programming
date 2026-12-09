import { useState } from 'react';
import { BookOpen, Compass, Palette, Presentation, Sparkles, UserCheck, Video } from 'lucide-react';
import { ACCENT_THEMES } from './data/accentThemes.js';
import { LectureSlidesView } from './views/LectureSlidesView.jsx';
import { RegistrationWizardView } from './views/RegistrationWizardView.jsx';
import { ResourceCard } from './views/ResourceCard.jsx';
import { StudentProfileEditorView } from './views/StudentProfileEditorView.jsx';
import { StudyGuideView } from './views/StudyGuideView.jsx';
import { VideoLectureFeedbackView } from './views/VideoLectureFeedbackView.jsx';

const NAV_TABS = [
  {
    id: 'homework',
    sectionId: 'section-student-editor',
    label: '1. Student Profile Editor',
    badge: 'Homework',
    icon: UserCheck,
  },
  {
    id: 'study-guide',
    sectionId: 'section-study-guide',
    label: '2. Study Guide (Ex 1–3)',
    badge: 'Exercises',
    icon: BookOpen,
  },
  {
    id: 'video-lecture',
    sectionId: 'section-video-lecture',
    label: '3. Video Lecture (Feedback)',
    badge: 'Page 13',
    icon: Video,
  },
  {
    id: 'slides',
    sectionId: 'section-lecture-slides',
    label: '4. Lecture Slides (6, 9, 20)',
    badge: 'Ref',
    icon: Presentation,
  },
  {
    id: 'wizard',
    sectionId: 'section-registration-wizard',
    label: '5. Registration Wizard',
    badge: 'New',
    icon: Sparkles,
  },
];

const RESOURCE_CARDS = [
  {
    targetTab: 'homework',
    title: '1. Student Profile Editor',
    weight: 'Main Homework',
    description:
      'Full student management form with 10-digit ID validation, photo preview, keyboard skill tags, and live Digital Student ID card.',
  },
  {
    targetTab: 'study-guide',
    title: '2. Study Guide: Exercises 1–3',
    weight: 'Practice Labs',
    description:
      'Interactive implementations of BioField (auto-disable at 200 chars), ContactForm (validation & reset), and SkillPicker (max 3 warning).',
  },
  {
    targetTab: 'video-lecture',
    title: '3. Video Lecture: Course Feedback',
    weight: 'Page 13 Exercise',
    description:
      'Course Feedback Form featuring 8-digit Student ID validation, star rating cards, optional topic checkboxes, 300-char comments, and derived submit-button disabling.',
  },
  {
    targetTab: 'slides',
    title: '4. Lecture Slides: Controlled Patterns',
    weight: 'Slides 6, 9, 20',
    description:
      'Interactive sandboxes and code references for Controlled SearchBar, Select/Textarea/Checkbox state props, and 4-state async form submission.',
  },
  {
    targetTab: 'wizard',
    title: '5. Registration Wizard',
    weight: 'Three-Step Form',
    description:
      'Step-by-step registration with field validation, password matching, role selection, review details, and completion state.',
  },
];

export function App() {
  const [activeTab, setActiveTab] = useState('homework');
  const [accentKey, setAccentKey] = useState('cyan');

  const handleNavigateSection = (tabId, sectionId) => {
    setActiveTab(tabId);
    // Wait a tick so the newly rendered section's heading exists before scrolling to it.
    setTimeout(() => {
      const headingEl = document.getElementById(sectionId);
      if (headingEl) {
        headingEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        headingEl.focus({ preventScroll: true });
      }
    }, 40);
  };

  return (
    <div data-accent={accentKey} className="studio">
      <a href="#main-workspace" className="skip-link">
        Skip to Main Workspace
      </a>

      <header className="studio-head">
        <div className="studio-head__intro">
          <a className="back-to-diary" href="../../index.html#weekly">
            <span aria-hidden="true">←</span> Portfolio home
          </a>
          <p className="studio-head__kicker">
            <span className="label-tape label-tape--small">Week 13 · K0126_002</span>
            <span className="studio-head__strap">REACT LAB · VALIDATION · LIVE PREVIEWS</span>
          </p>
          <h1 className="studio-head__title">
            Interactive Forms Studio{' '}
            <span className="day" aria-hidden="true">
              금
            </span>
          </h1>
          <p className="intro__topic">
            Friday&apos;s topic is <strong>React forms</strong>: controlled inputs, validation that explains itself, and
            previews that update the moment you save.
          </p>
          <p className="intro__note">every form gets a clipboard, and every good save gets a stamp.</p>
        </div>

        <div className="studio-head__side">
          <div className="name-tag">
            <span className="name-tag__mono" aria-hidden="true">
              SC
            </span>
            <span>
              <span className="name-tag__name">Sabhyata Chhetri</span>
              <span className="name-tag__school">Computer Science · Gachon University</span>
            </span>
          </div>

          <div className="paper-picker" role="group" aria-labelledby="paper-picker-label">
            <Palette className="paper-picker__icon" aria-hidden="true" />
            <span id="paper-picker-label" className="paper-picker__label">
              Theme:
            </span>
            {ACCENT_THEMES.map((t) => (
              <button
                key={t.id}
                type="button"
                title={t.name}
                aria-label={`Switch theme to ${t.name}`}
                aria-pressed={accentKey === t.id}
                onClick={() => setAccentKey(t.id)}
                className={`paper-swatch paper-swatch--${t.id}`}
              />
            ))}
          </div>
        </div>
      </header>

      <nav aria-label="Course Sections and Headings" className="index-tabs">
        <div className="index-tabs__inner">
          <span className="index-tabs__label">
            <Compass aria-hidden="true" />
            Headings:
          </span>
          {NAV_TABS.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                aria-current={activeTab === tab.id ? 'page' : undefined}
                onClick={() => handleNavigateSection(tab.id, tab.sectionId)}
                className="index-tab"
              >
                <Icon className="index-tab__icon" aria-hidden="true" />
                <span>{tab.label}</span>
                <span className="index-tab__badge">{tab.badge}</span>
              </button>
            );
          })}
        </div>
      </nav>

      <main id="main-workspace" className="studio-main">
        <section aria-label="Active Learning Module">
          {activeTab === 'homework' && <StudentProfileEditorView />}
          {activeTab === 'study-guide' && <StudyGuideView />}
          {activeTab === 'video-lecture' && <VideoLectureFeedbackView />}
          {activeTab === 'slides' && <LectureSlidesView />}
          {activeTab === 'wizard' && <RegistrationWizardView />}
        </section>

        <div className="tear-line" aria-hidden="true">
          <span>✂</span>
        </div>

        <section aria-labelledby="heading-quick-switch" className="card-box">
          <div className="card-box__head">
            <div>
              <p className="label-tape label-tape--small">
                <Compass className="label-tape__icon" aria-hidden="true" />
                <span>Course Syllabus &amp; Headings Directory</span>
              </p>
              <h2 id="heading-quick-switch" className="card-box__title">
                5. Quick-Switch Learning Resources
              </h2>
            </div>
            <p className="card-box__hint">Click any module card below to jump directly to its heading and workspace.</p>
          </div>

          <div className="card-box__grid">
            {RESOURCE_CARDS.map((card) => (
              <ResourceCard
                key={card.targetTab}
                card={card}
                isCurrent={activeTab === card.targetTab}
                onOpen={() =>
                  handleNavigateSection(card.targetTab, NAV_TABS.find((t) => t.id === card.targetTab)?.sectionId)
                }
              />
            ))}
          </div>
        </section>

        <nav className="page-turn" aria-label="Week 13 pages">
          <a href="../week13%20mon/rebuild%20portfolio.html">
            <span aria-hidden="true">←&nbsp;</span>Monday&apos;s rebuilt portfolio
          </a>
          <a href="../../index.html#weekly">
            back to the diary<span aria-hidden="true">&nbsp;→</span>
          </a>
        </nav>
      </main>
    </div>
  );
}

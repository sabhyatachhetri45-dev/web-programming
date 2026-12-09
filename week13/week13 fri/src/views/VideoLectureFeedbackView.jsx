import { useState } from 'react';
import { RotateCcw, Send, Sparkles, Video } from 'lucide-react';
import { CODE_SNIPPETS } from '../data/codeSnippets.js';
import { Clipboard } from '../ui/Clipboard.jsx';
import { CodeDrawer } from '../ui/CodeDrawer.jsx';
import { CopyButton } from '../ui/CopyButton.jsx';
import { FieldError } from '../ui/FieldError.jsx';
import { RubberStamp } from '../ui/RubberStamp.jsx';
import { ViewHead } from '../ui/ViewHead.jsx';
import { countTone } from '../ui/countTone.js';
import { OptionGroup } from './OptionGroup.jsx';

const TOPICS = [
  { name: 'HTML', desc: 'Semantic structure & form attributes' },
  { name: 'CSS', desc: 'Responsive layouts & Tailwind styling' },
  { name: 'JavaScript', desc: 'ES6+ array methods & regex validation' },
  { name: 'Git', desc: 'Version control & GitHub workflow' },
  { name: 'React', desc: 'useState, controlled inputs & onSubmit' },
];

const LECTURE_MODULES = [
  'Week 6 · React Controlled Forms & Validation (K0126_002)',
  'Week 5 · React State, Events & Conditional Rendering',
  'Week 4 · Modern JavaScript (ES6+) & DOM APIs',
  'Week 3 · Responsive CSS Grid, Flexbox & Tailwind',
];

const PACE_OPTIONS = ['Too Fast', 'Just Right', 'Too Slow'];

const LECTURE_QUALITY_OPTIONS = [
  'Clear & Engaging',
  'Well-Structured',
  'Needs More Live Demos',
];

const PARTICIPATION_OPTIONS = [
  'Highly Interactive',
  'Balanced Q&A',
  'Needs More Group Practice',
];

const MATERIALS_OPTIONS = [
  'Very Helpful (Slides & Study Guide)',
  'Good Reference Code',
  'Needs More Examples',
];

const RATINGS = [
  { stars: '⭐⭐⭐⭐⭐', label: '5 / 5 — Excellent' },
  { stars: '⭐⭐⭐⭐', label: '4 / 5 — Very Good' },
  { stars: '⭐⭐⭐', label: '3 / 5 — Good' },
];

const MAX_COMMENTS = 300;

export function VideoLectureFeedbackView() {
  const [studentName, setStudentName] = useState('');
  const [studentId, setStudentId] = useState('');
  const [lectureModule, setLectureModule] = useState(LECTURE_MODULES[0]);
  const [rating, setRating] = useState('');
  const [pace, setPace] = useState('Just Right');
  const [lectureQuality, setLectureQuality] = useState(LECTURE_QUALITY_OPTIONS[0]);
  const [classParticipation, setClassParticipation] = useState(PARTICIPATION_OPTIONS[0]);
  const [materialsQuality, setMaterialsQuality] = useState(MATERIALS_OPTIONS[0]);
  const [topics, setTopics] = useState([]);
  const [comments, setComments] = useState('');
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  // Bonus: Disable submit button while any required field is empty
  const isSubmitDisabled = !studentName.trim() || !studentId.trim() || !rating;

  const requiredCompletedCount = [
    studentName.trim().length > 0,
    /^\d{8}$/.test(studentId),
    Boolean(rating),
  ].filter(Boolean).length;

  function handleTopicToggle(topicName, checked) {
    setTopics((prev) =>
      checked ? [...prev, topicName] : prev.filter((t) => t !== topicName)
    );
  }

  function fillDemoFeedback() {
    setStudentName('Sabhyata Chhetri');
    setStudentId('20253947');
    setLectureModule(LECTURE_MODULES[0]);
    setRating('⭐⭐⭐⭐⭐');
    setPace('Just Right');
    setLectureQuality(LECTURE_QUALITY_OPTIONS[0]);
    setClassParticipation(PARTICIPATION_OPTIONS[0]);
    setMaterialsQuality(MATERIALS_OPTIONS[0]);
    setTopics(['HTML', 'CSS', 'JavaScript', 'React']);
    setComments(
      'The lectures were super clear and engaging, class participation kept everyone active, and the study guide + lecture slides provided great hands-on React examples!'
    );
    setErrors({});
  }

  function handleSubmit(e) {
    e.preventDefault();
    const errs = {};

    if (!studentName.trim()) {
      errs.studentName = 'Student Name is required.';
    }
    if (!/^\d{8}$/.test(studentId)) {
      errs.studentId = 'Student ID must be exactly 8 digits.';
    }
    if (!rating) {
      errs.rating = 'Please choose a star rating.';
    }

    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setErrors({});
    setSubmitted(true);
  }

  function handleReset() {
    setStudentName('');
    setStudentId('');
    setLectureModule(LECTURE_MODULES[0]);
    setRating('');
    setPace('Just Right');
    setLectureQuality(LECTURE_QUALITY_OPTIONS[0]);
    setClassParticipation(PARTICIPATION_OPTIONS[0]);
    setMaterialsQuality(MATERIALS_OPTIONS[0]);
    setTopics([]);
    setComments('');
    setErrors({});
    setSubmitted(false);
  }

  const feedbackReceiptJson = JSON.stringify(
    {
      course: 'Week 13 · K0126_002',
      institution: 'Gachon University · Department of Computer Science',
      module: lectureModule,
      studentName,
      studentId,
      rating,
      lectureQuality,
      classParticipation,
      materialsProvided: materialsQuality,
      lecturePace: pace,
      topicsCoveredWell: topics,
      comments: comments || '(No additional comments)',
    },
    null,
    2
  );

  return (
    <div className="view">
      <ViewHead
        icon={Video}
        kicker="Video Lecture · Page 13 Exercise · Week 13 · K0126_002"
        headingId="section-video-lecture"
        title="3. Video Lecture: Course Feedback Form"
        actions={
          <>
            <button type="button" onClick={fillDemoFeedback} className="paper-button">
              <Sparkles aria-hidden="true" />
              Fill Demo (Sabhyata)
            </button>
            <button type="button" onClick={handleReset} className="paper-button paper-button--quiet">
              <RotateCcw aria-hidden="true" />
              Reset
            </button>
          </>
        }
      >
        <p className="view-head__desc">
          Built for <strong>Week 13 · K0126_002 (Gachon University)</strong> to evaluate our React Forms &amp; Frontend
          Architecture lectures. Combines 8-digit Student ID validation, star ratings, optional topic mastery chips, a
          300-character live counter, and a derived boolean (<code className="inline-code">isSubmitDisabled</code>) that
          unlocks submission once required fields are complete.
        </p>

        <div className="stub-row">
          <div className="stub">
            <p className="stub__label">Course &amp; Section</p>
            <p className="stub__value">Week 13 · K0126_002</p>
            <p className="stub__note">Dept. of Computer Science · Gachon Univ.</p>
          </div>
          <div className="stub">
            <p className="stub__label">Core Stack Covered</p>
            <p className="stub__value">HTML5 · CSS3 · ES6+ JS · Git · React</p>
            <p className="stub__note">Controlled inputs, hooks &amp; client validation</p>
          </div>
          <div className="stub">
            <p className="stub__label">Bonus Unlock Gate</p>
            <p className="stub__value">{requiredCompletedCount} / 3 Required Fields Ready</p>
            <p className="stub__note">
              {isSubmitDisabled
                ? 'Submit button locked until Name, ID & Rating are set'
                : 'Unlocked! Ready to submit feedback'}
            </p>
          </div>
        </div>
      </ViewHead>

      <Clipboard paper="canary" className="feedback-board">
        <p className="slip-head" aria-hidden="true">
          <span>Course Feedback · K0126_002</span>
          <span>Form W13-03 · copy 2 of 3</span>
        </p>

        {submitted ? (
          <div className="feedback-done">
            <div className="thanks" role="status">
              <RubberStamp word="Received" className="stamp--big" />
              <h3 className="thanks__title">Thank you, {studentName}!</h3>
              <p className="thanks__text">
                Your evaluation for <strong>Week 13 · K0126_002</strong> has been recorded for Student ID{' '}
                <span className="inline-code">{studentId}</span>.
              </p>
            </div>

            <div className="receipt">
              <div className="receipt__head">
                <span className="receipt__title">Official Course Feedback Receipt</span>
                <CopyButton text={feedbackReceiptJson} label="Copy Feedback JSON" />
              </div>

              <dl className="receipt__grid">
                <div>
                  <dt>Evaluated Lecture Module</dt>
                  <dd>{lectureModule}</dd>
                </div>
                <div>
                  <dt>Overall Rating &amp; Lecture Pace</dt>
                  <dd>
                    {rating} · Pace: {pace}
                  </dd>
                </div>
                <div>
                  <dt>How Were the Lectures?</dt>
                  <dd>{lectureQuality}</dd>
                </div>
                <div>
                  <dt>Class Participation</dt>
                  <dd>{classParticipation}</dd>
                </div>
                <div className="receipt__wide">
                  <dt>Materials Provided (Slides &amp; Study Guide)</dt>
                  <dd>{materialsQuality}</dd>
                </div>
                <div className="receipt__wide">
                  <dt>Topics Covered Well</dt>
                  <dd>
                    {topics.length > 0 ? (
                      <ul className="tag-list">
                        {topics.map((t) => (
                          <li key={t} className="tag tag--small">
                            ✓ {t}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <span className="receipt__empty">None selected (optional)</span>
                    )}
                  </dd>
                </div>
                {comments.trim() && (
                  <div className="receipt__wide">
                    <dt>Student Comments</dt>
                    <dd className="receipt__quote">&ldquo;{comments}&rdquo;</dd>
                  </div>
                )}
              </dl>
            </div>

            <div className="feedback-done__again">
              <button type="button" onClick={handleReset} className="ink-button">
                <RotateCcw aria-hidden="true" /> Submit Another Response
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="paper-form">
            <div className="field">
              <label htmlFor="feedback-module" className="field-label">
                Web Programming Lecture Session
              </label>
              <select
                id="feedback-module"
                value={lectureModule}
                onChange={(e) => setLectureModule(e.target.value)}
                className="paper-input paper-select"
              >
                {LECTURE_MODULES.map((mod) => (
                  <option key={mod} value={mod}>
                    {mod}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-grid form-grid--2">
              <div className="field">
                <label htmlFor="feedback-name" className="field-label">
                  1. Student Name <span className="req">*</span>
                </label>
                <input
                  id="feedback-name"
                  type="text"
                  value={studentName}
                  onChange={(e) => {
                    setStudentName(e.target.value);
                    setErrors((p) => ({ ...p, studentName: '' }));
                  }}
                  placeholder="e.g. Sabhyata Chhetri"
                  autoComplete="name"
                  aria-invalid={Boolean(errors.studentName)}
                  aria-describedby={errors.studentName ? 'feedback-name-error' : undefined}
                  className="paper-input"
                />
                <FieldError id="feedback-name-error">{errors.studentName}</FieldError>
              </div>

              <div className="field">
                <label htmlFor="feedback-student-id" className="field-label">
                  2. Student ID (8 digits) <span className="req">*</span>
                </label>
                <input
                  id="feedback-student-id"
                  type="number"
                  value={studentId}
                  onChange={(e) => {
                    setStudentId(e.target.value);
                    setErrors((p) => ({ ...p, studentId: '' }));
                  }}
                  placeholder="e.g. 20253947"
                  aria-invalid={Boolean(errors.studentId)}
                  aria-describedby={errors.studentId ? 'feedback-student-id-error' : undefined}
                  className="paper-input cells-input cells-input--8"
                />
                <FieldError id="feedback-student-id-error">{errors.studentId}</FieldError>
              </div>
            </div>

            <fieldset
              className="field"
              aria-describedby={errors.rating ? 'feedback-rating-error' : undefined}
            >
              <legend className="field-label">
                3. Video Lecture Rating <span className="req">*</span>
              </legend>
              <div className="choice-row choice-row--3">
                {RATINGS.map((item) => (
                  <label key={item.stars} className="choice choice--card">
                    <input
                      type="radio"
                      name="rating"
                      value={item.stars}
                      checked={rating === item.stars}
                      onChange={(e) => {
                        setRating(e.target.value);
                        setErrors((p) => ({ ...p, rating: '' }));
                      }}
                      className="visually-hidden"
                    />
                    <span className="choice__box choice__box--round" aria-hidden="true" />
                    <span className="choice__stars">{item.stars}</span>
                    <span className="choice__sub">{item.label}</span>
                  </label>
                ))}
              </div>
              <FieldError id="feedback-rating-error">{errors.rating}</FieldError>
            </fieldset>

            <OptionGroup
              id="feedback-pace"
              label="Lecture Pacing & Depth"
              options={PACE_OPTIONS}
              value={pace}
              onChange={setPace}
              columns="3-always"
            />

            <div className="form-box">
              <div className="form-box__head">
                <span className="form-box__title">Classroom Experience &amp; Materials Evaluation</span>
                <span className="form-box__note">K0126_002 Course Quality</span>
              </div>

              <OptionGroup
                id="feedback-quality"
                label="How were the lectures?"
                options={LECTURE_QUALITY_OPTIONS}
                value={lectureQuality}
                onChange={setLectureQuality}
                question
              />
              <OptionGroup
                id="feedback-participation"
                label="How was class participation & student engagement?"
                options={PARTICIPATION_OPTIONS}
                value={classParticipation}
                onChange={setClassParticipation}
                question
              />
              <OptionGroup
                id="feedback-materials"
                label="Were the materials provided (Slides, Study Guide & Starter Code) helpful?"
                options={MATERIALS_OPTIONS}
                value={materialsQuality}
                onChange={setMaterialsQuality}
                question
              />
            </div>

            <fieldset className="field">
              <legend className="field-label">
                4. Web Programming Topics Covered Well <span className="field-hint">(Optional)</span>
              </legend>
              <div className="choice-row choice-row--2">
                {TOPICS.map((topic) => (
                  <label key={topic.name} className="choice choice--top">
                    <input
                      type="checkbox"
                      checked={topics.includes(topic.name)}
                      onChange={(e) => handleTopicToggle(topic.name, e.target.checked)}
                      className="visually-hidden"
                    />
                    <span className="choice__box" aria-hidden="true" />
                    <span>
                      <span className="choice__title">{topic.name}</span>
                      <span className="choice__sub">{topic.desc}</span>
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="field">
              <div className="field__top">
                <label htmlFor="feedback-comments" className="field-label">
                  5. Additional Comments &amp; Questions
                </label>
                <span id="feedback-comments-count" className={`char-count ${countTone(comments.length, 250, MAX_COMMENTS)}`}>
                  {comments.length} / {MAX_COMMENTS}
                </span>
              </div>
              <textarea
                id="feedback-comments"
                value={comments}
                onChange={(e) => setComments(e.target.value.slice(0, MAX_COMMENTS))}
                rows={3}
                placeholder="Share feedback on our Week 13 · K0126_002 video lecture, live coding pace, or React form concepts..."
                aria-describedby="feedback-comments-count"
                className="paper-input ruled-input"
              />
            </div>

            <button type="submit" disabled={isSubmitDisabled} className="ink-button ink-button--wide">
              <Send aria-hidden="true" />
              {isSubmitDisabled
                ? `Fill Required Fields (${requiredCompletedCount}/3 Ready) to Enable Submit`
                : 'Submit Web Programming Feedback'}
            </button>
          </form>
        )}

        <CodeDrawer title="CourseFeedbackForm" code={CODE_SNIPPETS.feedbackForm} />
      </Clipboard>
    </div>
  );
}

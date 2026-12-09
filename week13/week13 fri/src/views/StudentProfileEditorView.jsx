import { useEffect, useRef, useState } from 'react';
import { Award, RotateCcw, Sparkles, Upload, UserCheck, X } from 'lucide-react';
import { CODE_SNIPPETS } from '../data/codeSnippets.js';
import { SABHYATA_AVATAR_SVG } from '../data/avatar.js';
import { Clipboard } from '../ui/Clipboard.jsx';
import { CodeDrawer } from '../ui/CodeDrawer.jsx';
import { FieldError } from '../ui/FieldError.jsx';
import { ViewHead } from '../ui/ViewHead.jsx';
import { countTone } from '../ui/countTone.js';
import { StudentIdCard } from './StudentIdCard.jsx';

const MAJORS = [
  'Computer Engineering',
  'Software',
  'Artificial Intelligence',
  'Design',
];

const YEARS = [1, 2, 3, 4];
const MAX_BIO = 200;
const TICK_BOXES = [0, 1, 2, 3, 4, 5];

const EMPTY_FORM = {
  name: '',
  studentId: '',
  major: MAJORS[0],
  year: '1',
  bio: '',
};

export function StudentProfileEditorView() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [submittedProfile, setSubmittedProfile] = useState(null);
  const fileRef = useRef(null);
  const [photoUrl, setPhotoUrl] = useState('');
  const [skills, setSkills] = useState([]);
  const [skillInput, setSkillInput] = useState('');
  // Bumped on every successful save so the APPROVED stamp thumps again, not just the first time.
  const [stampCount, setStampCount] = useState(0);

  useEffect(() => {
    if (!photoUrl.startsWith('blob:')) return undefined;
    return () => URL.revokeObjectURL(photoUrl);
  }, [photoUrl]);

  const completedSteps = [
    form.name.trim().length > 0,
    /^\d{10}$/.test(form.studentId),
    Boolean(form.major),
    Boolean(form.year),
    form.bio.trim().length > 0 && form.bio.length < MAX_BIO,
    Boolean(photoUrl),
  ].filter(Boolean).length;

  const progressPercent = Math.round((completedSteps / 6) * 100);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
  }

  function handleFileChange() {
    const file = fileRef.current?.files?.[0];
    if (!file) return;
    const previewUrl = URL.createObjectURL(file);
    setPhotoUrl(previewUrl);
    setErrors((prev) => ({ ...prev, photo: '' }));
  }

  function handleSkillKeyDown(e) {
    if (e.key !== 'Enter') return;
    e.preventDefault();
    const trimmed = skillInput.trim();
    if (trimmed && !skills.includes(trimmed)) {
      setSkills((prev) => [...prev, trimmed]);
    }
    setSkillInput('');
  }

  function removeSkill(skillToRemove) {
    setSkills((prev) => prev.filter((s) => s !== skillToRemove));
  }

  function fillDemoSabhyata() {
    const demoData = {
      name: 'Sabhyata Chhetri',
      studentId: '2025394710',
      major: 'Software',
      year: '2',
      bio: 'Computer Science undergraduate at Gachon University passionate about building accessible, colorful, and responsive React web applications.',
    };
    if (fileRef.current) fileRef.current.value = '';
    setForm(demoData);
    setPhotoUrl(SABHYATA_AVATAR_SVG);
    setSkills(['react', 'javascript', 'css', 'python']);
    setErrors({});
    setSubmittedProfile({
      ...demoData,
      photoUrl: SABHYATA_AVATAR_SVG,
      skills: ['react', 'javascript', 'css', 'python'],
    });
    setStampCount((count) => count + 1);
  }

  function handleResetForm() {
    setForm(EMPTY_FORM);
    if (fileRef.current) fileRef.current.value = '';
    setPhotoUrl('');
    setSkills([]);
    setSubmittedProfile(null);
    setErrors({});
  }

  function validate() {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Student name is required.';
    if (!/^\d{10}$/.test(form.studentId)) {
      errs.studentId = 'Student ID must be exactly 10 digits.';
    }
    if (!form.bio.trim()) {
      errs.bio = 'Bio is required.';
    } else if (form.bio.length >= MAX_BIO) {
      errs.bio = 'Bio must be strictly under 200 characters.';
    }
    if (!photoUrl) {
      errs.photo = 'Profile photo is required.';
    }
    return errs;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      setSubmittedProfile(null);
      return;
    }
    setErrors({});
    setSubmittedProfile({ ...form, photoUrl, skills: [...skills] });
    setStampCount((count) => count + 1);
  }

  return (
    <div className="view">
      <ViewHead
        icon={UserCheck}
        kicker="Main Homework · Controlled Form, Validation & Live ID Preview"
        headingId="section-student-editor"
        title="1. Student Profile Editor"
        actions={
          <>
            <button type="button" onClick={fillDemoSabhyata} className="paper-button">
              <Sparkles aria-hidden="true" />
              Fill Demo Data (Sabhyata)
            </button>
            <button type="button" onClick={handleResetForm} className="paper-button paper-button--quiet">
              <RotateCcw aria-hidden="true" />
              Reset
            </button>
          </>
        }
      >
        <p className="view-head__desc">
          Complete the controlled form below for <strong>Gachon University Student Management</strong>. Every field is
          required, Student ID must be <code className="inline-code">10 digits</code>, Bio must stay under{' '}
          <code className="inline-code">200 characters</code>, and pressing <kbd className="inline-kbd">Enter</kbd> adds
          skill tags.
        </p>
      </ViewHead>

      <div className="profile-desk">
        <Clipboard paper="accent">
          <p className="slip-head" aria-hidden="true">
            <span>Gachon Univ. · Student Records</span>
            <span>Form W13-01 · copy 1 of 3</span>
          </p>

          <div className="completion">
            <div className="completion__row">
              <span className="completion__label">Profile Form Completion</span>
              <span className="completion__count">
                {completedSteps} / 6 Required Fields ({progressPercent}%)
              </span>
            </div>
            <ol className="tick-row" aria-hidden="true">
              {TICK_BOXES.map((index) => (
                <li key={index} className={index < completedSteps ? 'tick-row__box is-ticked' : 'tick-row__box'} />
              ))}
            </ol>
          </div>

          <form onSubmit={handleSubmit} noValidate className="paper-form">
            <div className="field">
              <label htmlFor="profile-name" className="field-label">
                Full Name <span className="req">*</span>
              </label>
              <input
                id="profile-name"
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="e.g. Sabhyata Chhetri"
                autoComplete="name"
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'profile-name-error' : undefined}
                className="paper-input"
              />
              <FieldError id="profile-name-error">{errors.name}</FieldError>
            </div>

            <div className="field">
              <label htmlFor="profile-student-id" className="field-label">
                Student ID (10 digits) <span className="req">*</span>
              </label>
              <input
                id="profile-student-id"
                type="text"
                name="studentId"
                inputMode="numeric"
                maxLength={10}
                value={form.studentId}
                onChange={handleChange}
                placeholder="e.g. 2025394710"
                aria-invalid={Boolean(errors.studentId)}
                aria-describedby={errors.studentId ? 'profile-student-id-error' : undefined}
                className="paper-input cells-input cells-input--10"
              />
              <FieldError id="profile-student-id-error">{errors.studentId}</FieldError>
            </div>

            <div className="form-grid form-grid--2">
              <div className="field">
                <label htmlFor="profile-major" className="field-label">
                  Major <span className="req">*</span>
                </label>
                <select
                  id="profile-major"
                  name="major"
                  value={form.major}
                  onChange={handleChange}
                  className="paper-input paper-select"
                >
                  {MAJORS.map((m) => (
                    <option key={m} value={m}>{m}</option>
                  ))}
                </select>
              </div>

              <fieldset className="field">
                <legend className="field-label">
                  Academic Year <span className="req">*</span>
                </legend>
                <div className="choice-row choice-row--4">
                  {YEARS.map((yr) => (
                    <label key={yr} className="choice choice--compact">
                      <input
                        type="radio"
                        name="year"
                        value={String(yr)}
                        checked={form.year === String(yr)}
                        onChange={handleChange}
                        className="visually-hidden"
                      />
                      <span className="choice__box choice__box--round" aria-hidden="true" />
                      Yr {yr}
                    </label>
                  ))}
                </div>
              </fieldset>
            </div>

            <div className="field">
              <div className="field__top">
                <label htmlFor="profile-bio" className="field-label">
                  Short Bio <span className="req">*</span>
                </label>
                <span id="profile-bio-count" className={`char-count ${countTone(form.bio.length, 170, MAX_BIO)}`}>
                  bio: {form.bio.length} / {MAX_BIO}
                </span>
              </div>
              <textarea
                id="profile-bio"
                name="bio"
                value={form.bio}
                onChange={handleChange}
                rows={3}
                placeholder="Write a brief introduction (under 200 characters)..."
                aria-invalid={Boolean(errors.bio)}
                aria-describedby={errors.bio ? 'profile-bio-count profile-bio-error' : 'profile-bio-count'}
                className="paper-input ruled-input"
              />
              <FieldError id="profile-bio-error">{errors.bio}</FieldError>
            </div>

            <div className="field">
              <label htmlFor="profile-photo" className="field-label">
                Profile Photo <span className="req">*</span>
              </label>
              <div className="photo-row">
                <label className="paper-button file-button">
                  <Upload aria-hidden="true" />
                  <span>Choose Image File</span>
                  <input
                    id="profile-photo"
                    type="file"
                    accept="image/*"
                    ref={fileRef}
                    onChange={handleFileChange}
                    aria-invalid={Boolean(errors.photo)}
                    aria-describedby={errors.photo ? 'profile-photo-error' : undefined}
                    className="visually-hidden"
                  />
                </label>

                {photoUrl && <img src={photoUrl} alt="Uploaded preview" width="48" height="48" className="photo-thumb" />}
              </div>
              <FieldError id="profile-photo-error">{errors.photo}</FieldError>
            </div>

            <div className="field">
              <label htmlFor="profile-skill" className="field-label">
                Skills Tags <span className="field-hint">(Press Enter to add, × to remove)</span>
              </label>
              <input
                id="profile-skill"
                type="text"
                value={skillInput}
                onChange={(e) => setSkillInput(e.target.value)}
                onKeyDown={handleSkillKeyDown}
                placeholder="Type a skill (e.g. typescript) and press Enter..."
                className="paper-input"
              />
              {skills.length > 0 && (
                <ul className="tag-list" aria-label="Added skills">
                  {skills.map((skill) => (
                    <li key={skill} className="tag">
                      [{skill}]
                      <button
                        type="button"
                        aria-label={`Remove ${skill}`}
                        onClick={() => removeSkill(skill)}
                        className="tag__remove"
                      >
                        <X aria-hidden="true" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <button type="submit" className="ink-button ink-button--wide">
              <Award aria-hidden="true" />
              Save &amp; Render Profile Preview Card
            </button>
          </form>

          <CodeDrawer title="ProfileEditor" code={CODE_SNIPPETS.studentEditor} />
        </Clipboard>

        <StudentIdCard
          profile={submittedProfile}
          draftYear={form.year}
          draftMajor={form.major}
          stampKey={stampCount}
        />
      </div>
    </div>
  );
}


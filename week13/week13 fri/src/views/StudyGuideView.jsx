import { useState } from 'react';
import { AlertCircle, BookOpen } from 'lucide-react';
import { CODE_SNIPPETS } from '../data/codeSnippets.js';
import { Clipboard } from '../ui/Clipboard.jsx';
import { CodeDrawer } from '../ui/CodeDrawer.jsx';
import { FieldError } from '../ui/FieldError.jsx';
import { RubberStamp } from '../ui/RubberStamp.jsx';
import { SlipTitle } from '../ui/SlipTitle.jsx';
import { ViewHead } from '../ui/ViewHead.jsx';

const MAX_EX1 = 200;
const CONTACT_FIELDS = ['name', 'email', 'message'];
const SKILLS_LIST = ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'Python'];

export function StudyGuideView() {
  // Exercise 1: BioField State
  const [bio, setBio] = useState('');
  const remainingEx1 = MAX_EX1 - bio.length;

  // Exercise 2: ContactForm State
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });
  const [contactErrors, setContactErrors] = useState({});
  const [contactSubmittedName, setContactSubmittedName] = useState('');

  // Exercise 3: SkillPicker State
  const [selectedSkills, setSelectedSkills] = useState(['HTML', 'React']);

  function handleContactChange(e) {
    const { name, value } = e.target;
    setContactForm((p) => ({ ...p, [name]: value }));
    setContactErrors((p) => ({ ...p, [name]: '' }));
  }

  function handleContactSubmit(e) {
    e.preventDefault();
    const errs = {};
    if (!contactForm.name.trim()) errs.name = 'Name is required';
    if (!contactForm.email.trim()) errs.email = 'Email is required';
    if (!contactForm.message.trim()) errs.message = 'Message is required';
    if (Object.keys(errs).length) {
      setContactErrors(errs);
      return;
    }
    setContactSubmittedName(contactForm.name);
    setContactForm({ name: '', email: '', message: '' });
  }

  function toggleSkill(skill, checked) {
    setSelectedSkills((prev) =>
      checked ? [...prev, skill] : prev.filter((s) => s !== skill)
    );
  }

  const tooManySkills = selectedSkills.length > 3;

  return (
    <div className="view">
      <ViewHead
        icon={BookOpen}
        kicker="Study Guide · Interactive Practice Exercises 1–3"
        headingId="section-study-guide"
        title="2. Study Guide: Exercises 1 to 3"
      >
        <p className="view-head__desc">
          Test all three Study Guide components live: character-capped controlled textareas with boundary disabling,
          multi-field form validation with automatic reset, and array-state checkbox selection with live limit warnings.
        </p>
        <nav className="jump-links" aria-label="Exercises">
          <span className="jump-links__label">Jump to Exercise:</span>
          <a href="#ex-1" className="jump-link">Ex 1: BioField</a>
          <a href="#ex-2" className="jump-link">Ex 2: ContactForm</a>
          <a href="#ex-3" className="jump-link">Ex 3: SkillPicker</a>
        </nav>
      </ViewHead>

      <div className="exercise-grid">
        <Clipboard id="ex-1" paper="canary" className="anchor-target">
          <SlipTitle
            tag="Exercise 1"
            title="Controlled <textarea> with 200-Char Limit & Auto-Disable"
            aside={<code className="slip-note">disabled={'{bio.length >= 200}'}</code>}
          />

          <label htmlFor="ex1-bio" className="visually-hidden">Bio</label>
          <textarea
            id="ex1-bio"
            value={bio}
            onChange={(e) => setBio(e.target.value.slice(0, MAX_EX1))}
            disabled={bio.length >= MAX_EX1}
            rows={3}
            placeholder="Type up to 200 characters (textarea disables automatically at 200)..."
            aria-describedby="ex1-count"
            className="paper-input ruled-input"
          />

          <div className="count-row">
            <p id="ex1-count" className={remainingEx1 < 20 ? 'count-line is-low' : 'count-line'}>
              {bio.length} / {MAX_EX1} characters {bio.length >= MAX_EX1 && '(Limit Reached — Disabled)'}
            </p>
            {bio.length > 0 && (
              <button type="button" onClick={() => setBio('')} className="paper-button paper-button--small">
                Reset Bio
              </button>
            )}
          </div>

          <CodeDrawer title="BioField" code={CODE_SNIPPETS.ex1} />
        </Clipboard>

        <Clipboard id="ex-2" paper="pink" className="anchor-target">
          <SlipTitle tag="Exercise 2" title="Contact Form with Inline Validation & Reset" />

          {contactSubmittedName ? (
            <div className="received" role="status">
              <RubberStamp word="Received" className="received__stamp" />
              <p className="received__text">
                Thank you, {contactSubmittedName}! We&apos;ll be in touch.
              </p>
              <button type="button" onClick={() => setContactSubmittedName('')} className="ink-button">
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleContactSubmit} noValidate className="paper-form">
              {CONTACT_FIELDS.map((field) => {
                const inputId = `contact-${field}`;
                const errorId = `${inputId}-error`;
                const fieldProps = {
                  id: inputId,
                  name: field,
                  value: contactForm[field],
                  onChange: handleContactChange,
                  'aria-invalid': Boolean(contactErrors[field]),
                  'aria-describedby': contactErrors[field] ? errorId : undefined,
                };
                return (
                  <div key={field} className="field">
                    <label htmlFor={inputId} className="field-label">
                      {field}
                    </label>
                    {field === 'message' ? (
                      <textarea {...fieldProps} rows={3} placeholder="Your message..." className="paper-input ruled-input" />
                    ) : (
                      <input {...fieldProps} placeholder={`Enter ${field}...`} className="paper-input" />
                    )}
                    <FieldError id={errorId}>{contactErrors[field]}</FieldError>
                  </div>
                );
              })}
              <div>
                <button type="submit" className="ink-button">
                  Send Message
                </button>
              </div>
            </form>
          )}

          <CodeDrawer title="ContactForm" code={CODE_SNIPPETS.ex2} />
        </Clipboard>

        <Clipboard id="ex-3" paper="blue" className="anchor-target exercise-grid__wide">
          <SlipTitle
            tag="Exercise 3"
            title="Programming Skill Picker (Max 3 Warning)"
            aside={
              <span className={tooManySkills ? 'count-chip count-chip--over' : 'count-chip'}>
                Selected: {selectedSkills.length} / 3
              </span>
            }
          />

          <fieldset className="field">
            <legend className="visually-hidden">Programming skills</legend>
            {tooManySkills && (
              <p className="pencil-error pencil-error--note" role="alert">
                <AlertCircle className="pencil-error__icon" aria-hidden="true" />
                <span>Please select at most 3 skills.</span>
              </p>
            )}

            <div className="choice-row choice-row--skills">
              {SKILLS_LIST.map((skill) => (
                <label key={skill} className="choice">
                  <input
                    type="checkbox"
                    checked={selectedSkills.includes(skill)}
                    onChange={(e) => toggleSkill(skill, e.target.checked)}
                    className="visually-hidden"
                  />
                  <span className="choice__box" aria-hidden="true" />
                  <span>{skill}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <CodeDrawer title="SkillPicker" code={CODE_SNIPPETS.ex3} />
        </Clipboard>
      </div>
    </div>
  );
}

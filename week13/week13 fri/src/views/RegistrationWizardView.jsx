import { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { CODE_SNIPPETS } from '../data/codeSnippets.js';
import { Clipboard } from '../ui/Clipboard.jsx';
import { CodeDrawer } from '../ui/CodeDrawer.jsx';
import { RubberStamp } from '../ui/RubberStamp.jsx';
import { ViewHead } from '../ui/ViewHead.jsx';
import { WizardField } from './WizardField.jsx';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const STEPS = ['Basic Info', 'Account Security', 'Role & Review'];
const ROLES = ['student', 'ta', 'instructor'];

const EMPTY_FORM = {
  name: '',
  email: '',
  studentId: '',
  username: '',
  password: '',
  confirm: '',
  role: 'student',
  subscribe: false,
};

export function RegistrationWizardView() {
  const [step, setStep] = useState(1);
  const [done, setDone] = useState(false);
  const [touched, setTouched] = useState({});
  const [form, setForm] = useState(EMPTY_FORM);

  const errors = validateWizardStep(step, form);
  const isStepValid = Object.keys(errors).length === 0;

  function handleChange(event) {
    const { name, value, type, checked } = event.target;
    const nextValue =
      name === 'studentId'
        ? value.replace(/\D/g, '').slice(0, 10)
        : type === 'checkbox'
          ? checked
          : value;
    setForm((previous) => ({ ...previous, [name]: nextValue }));
  }

  function handleBlur(event) {
    setTouched((previous) => ({ ...previous, [event.target.name]: true }));
  }

  function shownError(name) {
    return touched[name] ? errors[name] : undefined;
  }

  function fieldProps(name) {
    return {
      name,
      value: form[name],
      onChange: handleChange,
      onBlur: handleBlur,
      error: shownError(name),
    };
  }

  function handleNext() {
    if (isStepValid) setStep((current) => current + 1);
  }

  function handleSubmit(event) {
    event.preventDefault();
    setDone(true);
  }

  function handleReset() {
    setForm(EMPTY_FORM);
    setTouched({});
    setStep(1);
    setDone(false);
  }

  return (
    <div className="view">
      <ViewHead
        icon={Sparkles}
        kicker="Three-Step Registration"
        headingId="section-registration-wizard"
        title="5. Registration Wizard"
      >
        <p className="view-head__desc">
          Progress through basic information, account security, and role review with step validation.
        </p>
      </ViewHead>

      <div className="wizard-desk">
        <Clipboard paper="white">
          <ol className="stepper">
            {STEPS.map((label, index) => {
              const stepNumber = index + 1;
              const active = step === stepNumber;
              const completed = step > stepNumber || done;
              const stateClass = completed ? 'is-done' : active ? 'is-active' : '';
              return (
                <li key={label} className={`stepper__step ${stateClass}`} aria-current={active && !done ? 'step' : undefined}>
                  <span className="stepper__box">{completed ? '✓' : stepNumber}</span>
                  <span className="stepper__label">{label}</span>
                </li>
              );
            })}
          </ol>

          <progress className="ink-progress" max={3} value={done ? 3 : step} aria-label="Registration progress" />

          {done ? (
            <div className="thanks" role="status">
              <RubberStamp word="Approved" className="stamp--big" />
              <h3 className="thanks__title">Registration Complete</h3>
              <p className="thanks__text">
                Welcome, <strong>{form.name}</strong> ({form.studentId}). Your account is ready.
              </p>
              <button type="button" onClick={handleReset} className="ink-button">
                Start Over
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="paper-form">
              {step === 1 && (
                <>
                  <WizardField label="Full Name" placeholder="Sabhyata Chhetri" {...fieldProps('name')} />
                  <WizardField label="University Email" type="email" placeholder="student@gachon.ac.kr" {...fieldProps('email')} />
                  <WizardField
                    label="Student ID (10 digits)"
                    placeholder="2025394780"
                    inputMode="numeric"
                    maxLength={10}
                    cells={10}
                    {...fieldProps('studentId')}
                  />
                </>
              )}

              {step === 2 && (
                <>
                  <WizardField label="Username" placeholder="sabhyata_dev" {...fieldProps('username')} />
                  <WizardField label="Password (min 8 chars)" type="password" placeholder="••••••••" {...fieldProps('password')} />
                  <WizardField label="Confirm Password" type="password" placeholder="••••••••" {...fieldProps('confirm')} />
                </>
              )}

              {step === 3 && (
                <>
                  <fieldset className="field">
                    <legend className="field-label">Select Role</legend>
                    <div className="choice-row choice-row--3">
                      {ROLES.map((role) => (
                        <label key={role} className="choice choice--compact choice--caps">
                          <input
                            type="radio"
                            name="role"
                            value={role}
                            checked={form.role === role}
                            onChange={handleChange}
                            className="visually-hidden"
                          />
                          <span className="choice__box choice__box--round" aria-hidden="true" />
                          {role}
                        </label>
                      ))}
                    </div>
                  </fieldset>

                  <label className="choice">
                    <input
                      type="checkbox"
                      name="subscribe"
                      checked={form.subscribe}
                      onChange={handleChange}
                      className="visually-hidden"
                    />
                    <span className="choice__box" aria-hidden="true" />
                    Subscribe to Web Programming course updates
                  </label>

                  <div className="review-box">
                    <h4 className="review-box__title">Review Your Details</h4>
                    <ul className="review-box__list">
                      <li><strong>Name:</strong> {form.name}</li>
                      <li><strong>Email:</strong> {form.email}</li>
                      <li><strong>Student ID:</strong> {form.studentId}</li>
                      <li><strong>Username:</strong> {form.username}</li>
                      <li><strong>Role:</strong> {form.role}</li>
                      <li><strong>Updates:</strong> {form.subscribe ? 'Yes' : 'No'}</li>
                    </ul>
                  </div>
                </>
              )}

              <div className="wizard-actions">
                {step > 1 ? (
                  <button type="button" onClick={() => setStep((current) => current - 1)} className="paper-button">
                    Previous
                  </button>
                ) : (
                  <span />
                )}

                {step < 3 ? (
                  <button type="button" onClick={handleNext} disabled={!isStepValid} className="ink-button">
                    Next Step
                  </button>
                ) : (
                  <button type="submit" className="ink-button ink-button--stamp">
                    Complete Registration
                  </button>
                )}
              </div>
            </form>
          )}

          <CodeDrawer title="RegistrationWizard" code={CODE_SNIPPETS.wizard} />
        </Clipboard>

        <aside className="carbon-copy" aria-label="Wizard State">
          <span className="carbon-copy__title">Wizard State</span>
          <dl className="carbon-copy__list">
            <div>
              <dt>Current Step</dt>
              <dd>{done ? 'Complete' : `${step} / 3`}</dd>
            </div>
            <div>
              <dt>Current Section</dt>
              <dd>{STEPS[step - 1] || 'Complete'}</dd>
            </div>
            <div>
              <dt>Role</dt>
              <dd className="carbon-copy__caps">{form.role}</dd>
            </div>
            <div>
              <dt>Course Updates</dt>
              <dd>{form.subscribe ? 'Subscribed' : 'Not Subscribed'}</dd>
            </div>
          </dl>
        </aside>
      </div>
    </div>
  );
}

function validateWizardStep(step, form) {
  const errors = {};
  if (step === 1) {
    if (form.name.trim().length < 2) errors.name = 'At least 2 characters';
    if (!EMAIL_RE.test(form.email)) errors.email = 'Enter a valid email address';
    if (!/^\d{10}$/.test(form.studentId)) errors.studentId = 'Must be exactly 10 digits';
  }
  if (step === 2) {
    if (form.username.length < 3 || /\s/.test(form.username)) {
      errors.username = 'At least 3 characters, no spaces';
    }
    if (form.password.length < 8) errors.password = 'At least 8 characters';
    if (!form.confirm || form.confirm !== form.password) errors.confirm = 'Passwords must match';
  }
  return errors;
}

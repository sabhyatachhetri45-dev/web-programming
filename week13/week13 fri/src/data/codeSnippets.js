// Source shown in each "Inspect … Code" drawer and the lecture-slide panels.
export const CODE_SNIPPETS = {
  studentEditor: `import React, { useEffect, useRef, useState } from 'react';

const MAJORS = [
  'Computer Engineering',
  'Software',
  'Artificial Intelligence',
  'Design',
];

export default function ProfileEditor() {
  const [form, setForm] = useState({
    name: '',
    studentId: '',
    major: MAJORS[0],
    year: '1',
    bio: '',
  });
  const [errors, setErrors] = useState({});
  const [submittedProfile, setSubmittedProfile] = useState(null);
  const fileRef = useRef(null);
  const [photoUrl, setPhotoUrl] = useState('');
  const [skills, setSkills] = useState([]);
  const [skillInput, setSkillInput] = useState('');

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
  }

  useEffect(() => {
    if (!photoUrl.startsWith('blob:')) return undefined;
    return () => URL.revokeObjectURL(photoUrl);
  }, [photoUrl]);

  function handleFileChange() {
    const file = fileRef.current?.files?.[0];
    if (!file) return;
    setPhotoUrl(URL.createObjectURL(file));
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
    setSkills((prev) => prev.filter((skill) => skill !== skillToRemove));
  }

  function validate() {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Name is required';
    if (!/^\\d{10}$/.test(form.studentId)) errs.studentId = 'Student ID must be exactly 10 digits';
    if (!form.bio.trim()) errs.bio = 'Bio is required';
    else if (form.bio.length >= 200) errs.bio = 'Bio must be less than 200 characters';
    if (!photoUrl) errs.photo = 'Profile photo is required';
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
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <label htmlFor="name">Name</label>
      <input id="name" name="name" value={form.name} onChange={handleChange} />
      {errors.name && <p>{errors.name}</p>}

      <label htmlFor="studentId">Student ID (10 digits)</label>
      <input id="studentId" name="studentId" value={form.studentId} onChange={handleChange} />
      {errors.studentId && <p>{errors.studentId}</p>}

      <label htmlFor="major">Major</label>
      <select id="major" name="major" value={form.major} onChange={handleChange}>
        {MAJORS.map((major) => <option key={major} value={major}>{major}</option>)}
      </select>

      <fieldset>
        <legend>Year</legend>
        {['1', '2', '3', '4'].map((year) => (
          <label key={year}>
            <input type="radio" name="year" value={year} checked={form.year === year} onChange={handleChange} />
            {year}
          </label>
        ))}
      </fieldset>

      <label htmlFor="bio">Bio</label>
      <textarea id="bio" name="bio" value={form.bio} onChange={handleChange} />
      <small>{form.bio.length} / 200 characters</small>
      {errors.bio && <p>{errors.bio}</p>}

      <label htmlFor="photo">Profile Photo</label>
      <input id="photo" ref={fileRef} type="file" accept="image/*" onChange={handleFileChange} />
      {errors.photo && <p>{errors.photo}</p>}
      {photoUrl && <img src={photoUrl} alt="Selected preview" width="80" height="80" />}

      <label htmlFor="skill-input">Skills (press Enter to add)</label>
      <input
        id="skill-input"
        value={skillInput}
        onChange={(e) => setSkillInput(e.target.value)}
        onKeyDown={handleSkillKeyDown}
      />
      {skills.map((skill) => (
        <span key={skill}>
          {skill}
          <button type="button" aria-label={\`Remove \${skill}\`} onClick={() => removeSkill(skill)}>x</button>
        </span>
      ))}

      <button type="submit">Save profile</button>
      {submittedProfile && (
        <section>
          <h2>Profile Preview</h2>
          <img src={submittedProfile.photoUrl} alt={submittedProfile.name} width="100" height="100" />
          <p>{submittedProfile.name} · {submittedProfile.studentId}</p>
          <p>{submittedProfile.major} · Year {submittedProfile.year}</p>
          <p>{submittedProfile.bio}</p>
          <p>Skills: {submittedProfile.skills.join(', ') || 'None'}</p>
        </section>
      )}
    </form>
  );
}`,
  ex1: `function BioField() {
  const [bio, setBio] = useState('');
  const MAX = 200;
  const remaining = MAX - bio.length;

  return (
    <div>
      <textarea
        value={bio}
        onChange={e => setBio(e.target.value.slice(0, MAX))}
        disabled={bio.length >= MAX}
        rows={4}
        placeholder="Your bio"
      />
      <p style={{ color: remaining < 20 ? 'red' : 'gray', fontSize: 13 }}>
        {bio.length} / {MAX}
      </p>
      {bio.length >= MAX && (
        <button type="button" onClick={() => setBio('')}>Reset Bio</button>
      )}
    </div>
  );
}`,
  ex2: `function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submittedName, setSubmittedName] = useState('');

  function handleChange(e) {
    const { name, value } = e.target;
    setForm(p => ({ ...p, [name]: value }));
    setErrors(p => ({ ...p, [name]: '' }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const errs = {};
    if (!form.name.trim())    errs.name    = 'Name is required';
    if (!form.email.trim())   errs.email   = 'Email is required';
    if (!form.message.trim()) errs.message = 'Message is required';
    if (Object.keys(errs).length) { setErrors(errs); return; }

    setSubmittedName(form.name);
    setForm({ name: '', email: '', message: '' });
  }

  if (submittedName) return <p>Thank you, {submittedName}! We'll be in touch.</p>;

  return (
    <form onSubmit={handleSubmit}>
      {['name','email','message'].map(field => (
        <div key={field}>
          {field === 'message'
            ? <textarea name={field} value={form[field]} onChange={handleChange} rows={4} />
            : <input name={field} value={form[field]} onChange={handleChange} />
          }
          {errors[field] && <p style={{color:'red',fontSize:13}}>{errors[field]}</p>}
        </div>
      ))}
      <button type="submit">Send</button>
    </form>
  );
}`,
  ex3: `const SKILLS = ['HTML','CSS','JavaScript','React','Node.js','Python'];

function SkillPicker() {
  const [selected, setSelected] = useState([]);

  function toggle(skill, checked) {
    setSelected(prev => checked ? [...prev, skill] : prev.filter(s => s !== skill));
  }

  return (
    <div>
      <p>Selected: {selected.length} / 3</p>
      {selected.length > 3 && <p style={{color:'red'}}>Please select at most 3 skills.</p>}
      {SKILLS.map(skill => (
        <label key={skill}>
          <input
            type="checkbox"
            checked={selected.includes(skill)}
            onChange={e => toggle(skill, e.target.checked)}
          />
          {skill}
        </label>
      ))}
    </div>
  );
}`,
  feedbackForm: `function CourseFeedbackForm() {
  const [studentName, setStudentName] = useState('');
  const [studentId, setStudentId] = useState('');
  const [lectureModule, setLectureModule] = useState('Week 6 · React Controlled Forms & Validation');
  const [rating, setRating] = useState('');
  const [pace, setPace] = useState('Just Right');
  const [lectureQuality, setLectureQuality] = useState('Clear & Engaging');
  const [classParticipation, setClassParticipation] = useState('Highly Interactive');
  const [materialsQuality, setMaterialsQuality] = useState('Very Helpful');
  const [topics, setTopics] = useState([]);
  const [comments, setComments] = useState('');
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const MAX_COMMENTS = 300;
  const isSubmitDisabled = !studentName.trim() || !studentId.trim() || !rating;

  function handleSubmit(e) {
    e.preventDefault();
    const errs = {};
    if (!studentName.trim()) errs.studentName = 'Student Name is required.';
    if (!/^\\d{8}$/.test(studentId)) errs.studentId = 'Student ID must be 8 digits.';
    if (!rating) errs.rating = 'Please select a rating.';
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setSubmitted(true);
  }

  if (submitted) return <h3>Thank you, {studentName}! Your K0126_002 feedback is recorded.</h3>;
  // ... form JSX
}`,
  slide6: `function SearchBar() {
  const [query, setQuery] = useState('');

  return (
    <div>
      <input
        type="text"
        value={query}                               // React controls value
        onChange={e => setQuery(e.target.value)}    // update state on change
        placeholder="Search..."
      />
      <p>Searching for: "{query}"</p>

      {/* Real-time character count: only possible with controlled input */}
      <span>{query.length} / 100 characters</span>

      {/* Clear programmatically */}
      <button onClick={() => setQuery('')}>Clear</button>
    </div>
  );
}`,
  slide9: `function PreferenceForm() {
  const [country, setCountry] = useState('KR');
  const [bio, setBio]         = useState('');
  const [agree, setAgree]     = useState(false);

  return (
    <form>
      {/* Select: value on <select>, NOT on <option> */}
      <select value={country} onChange={e => setCountry(e.target.value)}>
        <option value="KR">South Korea</option>
        <option value="UZ">Uzbekistan</option>
        <option value="US">United States</option>
      </select>

      {/* Textarea: same pattern as <input> */}
      <textarea value={bio} onChange={e => setBio(e.target.value)} rows={4} />

      {/* Checkbox: use checked, not value */}
      <input
        type="checkbox"
        checked={agree}
        onChange={e => setAgree(e.target.checked)}
      />
    </form>
  );
}`,
  slide20: `function LoginForm() {
  const [email, setEmail]       = useState('');
  const [password, setPassword] = useState('');
  const [status, setStatus]     = useState('idle'); // 4 states

  const handleSubmit = async (e) => {
    e.preventDefault(); // <- stop browser's default page reload
    setStatus('loading');
    try {
      const res = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      if (!res.ok) throw new Error('Invalid credentials');
      setStatus('success');
    } catch (err) {
      setStatus('error');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input value={email} onChange={e => setEmail(e.target.value)} />
      <input value={password} onChange={e => setPassword(e.target.value)} />
      <button disabled={status === 'loading'}>
        {status === 'loading' ? 'Logging in...' : 'Log In'}
      </button>
      {status === 'error' && <p>Login failed. Check your credentials.</p>}
    </form>
  );
}`
  ,
  wizard: `const EMAIL_RE = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;

function validateWizardStep(step, form) {
  const errors = {};
  if (step === 1) {
    if (form.name.trim().length < 2) errors.name = 'At least 2 characters';
    if (!EMAIL_RE.test(form.email)) errors.email = 'Enter a valid email address';
    if (!/^\\d{10}$/.test(form.studentId)) errors.studentId = 'Must be exactly 10 digits';
  }
  if (step === 2) {
    if (form.username.length < 3 || /\\s/.test(form.username)) {
      errors.username = 'At least 3 characters, no spaces';
    }
    if (form.password.length < 8) errors.password = 'At least 8 characters';
    if (!form.confirm || form.confirm !== form.password) {
      errors.confirm = 'Passwords must match';
    }
  }
  return errors;
}

function RegistrationWizard() {
  const [step, setStep] = useState(1);
  const [done, setDone] = useState(false);
  const [form, setForm] = useState({
    name: '', email: '', studentId: '',
    username: '', password: '', confirm: '',
    role: 'student', subscribe: false,
  });

  const errors = validateWizardStep(step, form);

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    setForm((previous) => ({
      ...previous,
      [name]: name === 'studentId'
        ? value.replace(/\\D/g, '').slice(0, 10)
        : type === 'checkbox'
          ? checked
          : value,
    }));
  };

  const handleNext = () => {
    if (Object.keys(errors).length === 0) setStep((current) => current + 1);
  };

  return step === 1 ? (
    <form onSubmit={(event) => event.preventDefault()}>
      <input name="name" value={form.name} onChange={handleChange} />
      <input name="email" type="email" value={form.email} onChange={handleChange} />
      <input name="studentId" inputMode="numeric" value={form.studentId} onChange={handleChange} />
      <button type="button" disabled={Object.keys(errors).length > 0} onClick={handleNext}>
        Next Step
      </button>
    </form>
  ) : (
    <p>Wizard review and completion</p>
  );
}`
};

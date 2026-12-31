import { useState } from 'react';
import {
  GraduationCap,
  UserRound,
  BriefcaseBusiness,
  CheckCircle2,
  CircleAlert,
} from 'lucide-react';
import jobs from './data.json';
export const brand = 'Campus',
  Logo = GraduationCap;
const normalize = (s) => {
  const key = s.trim().toLowerCase();
  return (
    {
      js: 'javascript',
      reactjs: 'react',
      'react.js': 'react',
      'data structures and algorithms': 'dsa',
      'data structures & algorithms': 'dsa',
      cpp: 'c++',
      python3: 'python',
    }[key] || key
  );
};
export default function App() {
  const [only, shortlist] = useState(false);

  const [job, select] = useState(0),
    [cgpa, grade] = useState('8.6'),
    [back, change] = useState('0'),
    [skills, edit] = useState('DSA, Python, SQL');
  const { rules: r, name } = jobs[job],
    known = skills.toLowerCase().split(',').map(normalize);
  const missing = r.mandatory_skills.filter((s) => !known.includes(normalize(s)));
  const valid =
    cgpa !== '' &&
    back !== '' &&
    +cgpa >= 0 &&
    +cgpa <= 10 &&
    Math.abs(Math.round(+cgpa * 10) - +cgpa * 10) < 1e-6 &&
    Number.isInteger(+back) &&
    +back >= 0 &&
    +back <= 100;
  const ranked = jobs
    .map(({ name, rules }, i) => {
      const gaps = rules.mandatory_skills.filter((k) => !known.includes(normalize(k)));
      if (+cgpa < rules.min_cgpa) gaps.push(rules.min_cgpa + ' CGPA');
      if (+back > rules.max_backlogs) gaps.push('≤ ' + rules.max_backlogs + ' backlogs');
      const preferred = rules.preferred_skills.filter((k) => known.includes(normalize(k)));
      return { name, gaps, preferred, i };
    })
    .sort((a, b) => a.gaps.length - b.gaps.length || b.preferred.length - a.preferred.length);
  const eligible = ranked.filter((r) => !r.gaps.length);
  const rows = [
    ['Academic score', 'Minimum ' + r.min_cgpa + ' CGPA', +cgpa >= r.min_cgpa, cgpa + ' CGPA'],
    ['Backlogs', 'Maximum ' + r.max_backlogs, +back <= r.max_backlogs, back + ' listed'],
    [
      'Core skills',
      r.mandatory_skills.join(', '),
      !missing.length,
      missing.length ? 'Missing ' + missing.join(', ') : 'All matched',
    ],
  ];
  const passed = rows.filter((row) => row[2]).length;
  return (
    <>
      <div className="hero-title">
        <h1>Placement eligibility</h1>
        <p>Check your profile against all 12 sample roles and see what each one requires.</p>
      </div>
      <div className="grid placement">
        <section className="panel stack">
          <h2 className="flex">
            <UserRound />
            Candidate profile
          </h2>
          <label>
            Example role
            <select
              id="job"
              className="field"
              value={job}
              onChange={(e) => select(+e.target.value)}
            >
              {jobs.map((j, i) => (
                <option key={j.name} value={i}>
                  {j.name}
                </option>
              ))}
            </select>
          </label>
          <div className="grid inputs">
            <label>
              CGPA out of 10
              <input
                id="cgpa"
                className="field"
                type="number"
                min="0"
                max="10"
                step=".1"
                value={cgpa}
                onChange={(e) => grade(e.target.value)}
              />
            </label>
            <label>
              Backlogs
              <input
                id="back"
                className="field"
                type="number"
                min="0"
                max="100"
                value={back}
                onChange={(e) => change(e.target.value)}
              />
            </label>
          </div>
          <label>
            Skills
            <input
              id="skills"
              className="field"
              value={skills}
              onChange={(e) => edit(e.target.value)}
            />
          </label>
          <small>Separate skills with commas, or add a requirement below.</small>
          <div className="skill-list">
            {[...new Set(jobs.flatMap((j) => j.rules.mandatory_skills))].map((k) => (
              <button
                type="button"
                key={k}
                disabled={known.includes(normalize(k))}
                onClick={() =>
                  edit(
                    [
                      ...skills
                        .split(',')
                        .map((s) => s.trim())
                        .filter(Boolean),
                      k,
                    ].join(', ')
                  )
                }
              >
                {known.includes(normalize(k)) ? '✓' : '+'} {k}
              </button>
            ))}
          </div>
          <div className="notice">
            Use fictional details. These rules come from sample listings and do not reflect current
            hiring policies.
          </div>
        </section>
        <section className="panel review" tabIndex={-1} aria-live="polite">
          <div className="between">
            <h2 className="flex">
              <BriefcaseBusiness size={21} />
              {name.split(' · ')[1]}
            </h2>
            <span className="tag">{name.split(' · ')[0]}</span>
          </div>
          {valid ? (
            <>
              <div className={'verdict ' + (passed === 3 ? 'pass' : '')}>
                <div className="meter" style={{ '--ratio': (passed / 3) * 360 + 'deg' }}>
                  <b>{passed}/3</b>
                </div>
                <div>
                  <h2>{passed === 3 ? 'Eligible' : 'Requirements missing'}</h2>
                  <p>{passed} of 3 checks passed</p>
                </div>
              </div>
              {rows.map(([k, h, ok, v]) => (
                <div className="criterion" key={k}>
                  {ok ? (
                    <CheckCircle2 color="#158661" size={20} />
                  ) : (
                    <CircleAlert color="#a6451b" size={20} />
                  )}
                  <div>
                    <b>{k}</b>
                    <small>{h}</small>
                  </div>
                  <span className={ok ? 'yes' : 'no'}>{v}</span>
                </div>
              ))}
            </>
          ) : (
            <p className="notice">
              Enter a CGPA from 0 to 10 with one decimal place and a whole number of backlogs from 0
              to 100.
            </p>
          )}
        </section>
      </div>
      {valid && (
        <section className="panel ranking">
          <div className="between">
            <h2>
              {eligible.length} of {jobs.length} roles eligible
            </h2>
            <button
              className="eligible-toggle"
              aria-pressed={only}
              onClick={() => shortlist(!only)}
            >
              Eligible only
            </button>
          </div>
          <p>
            Fewest missing requirements first. Preferred skills break ties. Select a role for its
            full checklist.
          </p>
          <div className="rank-grid">
            {(only ? eligible : ranked).map(({ name, gaps, preferred, i }) => (
              <button
                key={name}
                aria-pressed={job === i}
                onClick={() => {
                  select(i);
                  document.querySelector('.review').focus({ preventScroll: true });
                  document.querySelector('.review').scrollIntoView({ block: 'center' });
                }}
              >
                <b>{name}</b>
                <span className={gaps.length ? 'no' : 'yes'}>
                  {gaps.length
                    ? 'Needs ' + gaps.join(' · ')
                    : 'Eligible' + (preferred.length ? ' · ' + preferred.join(', ') : '')}
                </span>
              </button>
            ))}
          </div>
          {only && !eligible.length && (
            <p>No eligible roles yet. Turn off the filter to review skill and academic gaps.</p>
          )}
        </section>
      )}
    </>
  );
}

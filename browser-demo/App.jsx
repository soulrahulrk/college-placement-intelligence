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
export default function App() {
  const [job, select] = useState(0),
    [cgpa, grade] = useState('8.6'),
    [back, change] = useState('0'),
    [skills, edit] = useState('DSA, Python, SQL');
  const { rules: r, name } = jobs[job],
    known = skills
      .toLowerCase()
      .split(',')
      .map((s) => s.trim());
  const missing = r.mandatory_skills.filter((s) => !known.includes(s.toLowerCase()));
  const valid =
    cgpa !== '' &&
    back !== '' &&
    +cgpa >= 0 &&
    +cgpa <= 10 &&
    Math.abs(Math.round(+cgpa * 10) - +cgpa * 10) < 1e-6 &&
    Number.isInteger(+back) &&
    +back >= 0 &&
    +back <= 100;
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
        <p>Compare a sample profile with the mandatory requirements for a role.</p>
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
          <small>Separate skills with commas.</small>
          <div className="notice">
            Use fictional details. These rules come from sample listings and do not reflect current
            hiring policies.
          </div>
        </section>
        <section className="panel review" aria-live="polite">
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
    </>
  );
}

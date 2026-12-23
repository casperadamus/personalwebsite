import React from 'react';
import { site, work, education, skills, awards, volunteering, interests } from '../content';
import { pub, ext } from '../lib';

function Dated({ title, date, children }) {
  return (
    <li>
      <div className="item-head">
        <span>{title}</span>
        <span className="item-date">{date}</span>
      </div>
      {children}
    </li>
  );
}

function About() {
  return (
    <>
      <div className="prose">
        <p>{site.aboutIntro}</p>
        {site.resume && (
          <p><a href={pub(site.resume)} {...ext}>download my resume (pdf) →</a></p>
        )}
      </div>

      <h2 className="section">work</h2>
      <ul className="items">
        {work.map((w) => (
          <Dated key={`${w.org}-${w.date}`} date={w.date}
            title={<>{w.role.toLowerCase()} <span className="item-at">at</span> {w.org.toLowerCase()}
              {w.place && <span className="item-at">, {w.place.toLowerCase()}</span>}</>}>
            {w.points && w.points.length > 0 && (
              <ul className="points">
                {w.points.map((pt) => <li key={pt}>{pt}</li>)}
              </ul>
            )}
          </Dated>
        ))}
      </ul>

      <h2 className="section">education</h2>
      <ul className="items">
        {education.map((e) => (
          <Dated key={e.name} date={e.date}
            title={<>{e.name.toLowerCase()}{e.place && <span className="item-at">, {e.place.toLowerCase()}</span>}</>}>
            {e.body && <p>{e.body}</p>}
            {e.note && <p className="sub faint">{e.note}</p>}
          </Dated>
        ))}
      </ul>

      <h2 className="section">skills</h2>
      <ul className="kv">
        {Object.entries(skills).map(([k, v]) => (
          <li key={k}><span className="k">{k}</span><span className="muted">{v.join(', ')}</span></li>
        ))}
      </ul>

      <h2 className="section">awards &amp; certifications</h2>
      <ul className="items">
        {awards.map((a) => (
          <Dated key={a.name} date={a.date} title={a.name.toLowerCase()}>
            {a.body && <p>{a.body}</p>}
          </Dated>
        ))}
      </ul>

      {volunteering.length > 0 && (
        <>
          <h2 className="section">volunteering</h2>
          <p className="muted">{volunteering.join(' · ')}</p>
        </>
      )}

      {interests.length > 0 && (
        <>
          <h2 className="section">outside of work</h2>
          <p className="muted">
            {interests.length > 1
              ? `${interests.slice(0, -1).join(', ')}, and ${interests[interests.length - 1]}.`
              : `${interests[0]}.`}
          </p>
        </>
      )}
    </>
  );
}

export default About;

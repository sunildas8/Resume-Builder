import { useState, useEffect } from 'react'
import '../style/interview.scss'
import { useInterview } from '../hooks/useInterview.js'
import { useParams } from 'react-router'
import LoadingScreen from '../../../components/LoadingScreen.jsx'

const sections = [
  { id: 'technical', label: 'Technical questions', key: 'technicalQuestions' },
  { id: 'behavioral', label: 'Behavioral questions', key: 'behavioralQuestions' },
  { id: 'roadmap', label: 'Road Map', key: 'preparationPlan' },
]

const Interview = () => {
  const [activeSection, setActiveSection] = useState('technical')
  const [activeQuestion, setActiveQuestion] = useState(0)
  const { report, getReportById, loading } = useInterview()
  const { interviewId } = useParams()

  const activeConfig = sections.find((section) => section.id === activeSection)
  const items = Array.isArray(report?.[activeConfig.key]) ? report[activeConfig.key] : []
  const currentItem = items[activeQuestion]
  const skillGaps = Array.isArray(report?.skillGaps) ? report.skillGaps : []

  const changeSection = (sectionId) => {
    setActiveSection(sectionId)
    setActiveQuestion(0)
  }

  useEffect(() => {
    if(interviewId) {
      getReportById(interviewId)
    }
  }, [interviewId])
  
  if (loading || !report) {
    return <LoadingScreen message="Opening your interview plan" />
  }
 
  return (
    <main className="interview-report">
      <header className="report-header">
        <a className="report-brand" href="/" aria-label="Briefly home">
          <span className="report-brand-mark" aria-hidden="true"><span /></span>
          <span>briefly<span>.</span></span>
        </a>
        <div className="report-header-copy">
          <span>{report ? 'DEMO INTERVIEW PREP' : 'YOUR INTERVIEW PREP'}</span>
          <strong>{report ? 'Sample interview report' : 'Personalized interview report'}</strong>
        </div>
      </header>

      <div className="report-frame">
        <nav className="report-nav" aria-label="Interview report sections">
          <div className="report-nav-kicker">YOUR REPORT</div>
          {sections.map((section, index) => (
            <button
              className={`report-nav-item${activeSection === section.id ? ' is-active' : ''}`}
              type="button"
              key={section.id}
              onClick={() => changeSection(section.id)}
              aria-current={activeSection === section.id ? 'page' : undefined}
            >
              <span className="report-nav-index">0{index + 1}</span>
              <span>{section.label}</span>
              <span className="report-nav-arrow" aria-hidden="true">↗</span>
            </button>
          ))}
          <div className="report-nav-note"><span>✳</span><p>A little preparation<br />makes a big difference.</p></div>
        </nav>

        <section className="report-main" aria-live="polite">
          <div className="report-main-heading">
            <div>
              <div className="report-eyebrow"><i /> {activeSection === 'roadmap' ? 'YOUR PREPARATION PLAN' : 'PRACTICE WITH PURPOSE'}</div>
              <h1>{activeSection === 'technical' ? 'Technical questions' : activeSection === 'behavioral' ? 'Behavioral questions' : 'Your road map'}</h1>
            </div>
            {items.length > 0 && activeSection !== 'roadmap' && (
              <span className="question-count">{String(activeQuestion + 1).padStart(2, '0')} <i /> {String(items.length).padStart(2, '0')}</span>
            )}
          </div>

          {currentItem ? (
            activeSection === 'roadmap' ? (
              <div className="roadmap-list">
                {items.map((day, index) => (
                  <article className="roadmap-card" key={day._id ?? `${day.day}-${index}`}>
                    <span className="roadmap-day">DAY {String(day.day ?? index + 1).padStart(2, '0')}</span>
                    <div className="roadmap-content">
                      <h2>{day.focus}</h2>
                      <ul>{(day.tasks ?? []).map((task, taskIndex) => <li key={`${taskIndex}-${task}`}>{task}</li>)}</ul>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <article className="question-card">
                <div className="question-card-top"><span>{activeSection === 'technical' ? 'QUESTION' : 'BEHAVIORAL PROMPT'}</span><span>{String(activeQuestion + 1).padStart(2, '0')}</span></div>
                <h2>{currentItem.question}</h2>
                {currentItem.intention && <div className="question-detail"><span>INTENTION</span><p>{currentItem.intention}</p></div>}
                {currentItem.answer && <div className="answer-panel"><div className="answer-heading"><span className="answer-spark" aria-hidden="true">✳</span><span>ANSWER</span></div><p>{currentItem.answer}</p></div>}
                <div className="question-controls">
                  <span>{activeSection === 'technical' ? 'Take a moment to shape your answer.' : 'Ground your response in a real example.'}</span>
                  <div>
                    <button type="button" onClick={() => setActiveQuestion((index) => Math.max(0, index - 1))} disabled={activeQuestion === 0} aria-label="Previous question">←</button>
                    <button type="button" onClick={() => setActiveQuestion((index) => Math.min(items.length - 1, index + 1))} disabled={activeQuestion >= items.length - 1} aria-label="Next question">→</button>
                  </div>
                </div>
              </article>
            )
          ) : (
            <div className="report-empty">
              <span aria-hidden="true">✳</span>
              <h2>{report ? 'Nothing in this section yet' : 'Your report will appear here'}</h2>
              <p>{report ? 'There is no content for this section in the current report.' : 'Open an interview report with its report data to explore your questions and preparation plan.'}</p>
            </div>
          )}
        </section>

        <aside className="skill-panel" aria-labelledby="skill-panel-title">
          <div className="skill-panel-top"><span>FOCUS AREAS</span><span aria-hidden="true">✳</span></div>
          <div className="match-score-card">
            <div className="match-score-ring" style={{ '--score-end': `${113.1 * (1 - (Number.isFinite(report?.matchScore) ? report.matchScore : 0) / 100)}` }} role="img" aria-label={`Match score ${Number.isFinite(report?.matchScore) ? `${report.matchScore}%` : 'not available'}`}>
              <svg viewBox="0 0 44 44" aria-hidden="true">
                <circle className="match-ring-track" cx="22" cy="22" r="18" />
                <circle className="match-ring-progress" cx="22" cy="22" r="18" />xz
              </svg>
              <strong>{Number.isFinite(report?.matchScore) ? report.matchScore : '—'}<small>{Number.isFinite(report?.matchScore) ? '%' : ''}</small></strong>
            </div>
            <div className="match-score-copy"><span>ROLE MATCH</span><strong>Match score</strong><p>How closely your experience fits this role.</p></div>
          </div>
          <h2 id="skill-panel-title">Skill gaps</h2>
          <p className="skill-panel-intro">A few areas to give extra attention as you prepare.</p>
          {skillGaps.length ? (
            <div className="skill-list">
              {skillGaps.map((gap, index) => (
                <div className={`skill-chip skill-${String(gap.severity ?? 'medium').toLowerCase()}`} key={`${gap.skill}-${index}`}>
                  <span className="skill-dot" />
                  <span>{gap.skill}</span>
                  <small>{gap.severity}</small>
                </div>
              ))}
            </div>
          ) : <p className="skill-empty">No skill gaps listed.</p>}
          <div className="skill-panel-foot"><span>✦</span><p>Progress comes from<br />knowing where to focus.</p></div>
        </aside>
      </div>
    </main>
  )
}

export default Interview

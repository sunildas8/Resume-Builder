import { useState, useRef, useEffect } from 'react'
import '../style/home.scss'
import { useInterview } from '../hooks/useInterview.js'
import { Link, useNavigate } from 'react-router'
import LoadingScreen from '../../../components/LoadingScreen.jsx'
import { useAuth } from '../../auth/hooks/useAuth.js'

const Home = () => {
  const { loading, generateReport, reports, getReports } = useInterview()
  const [jobDescription, setJobDescription] = useState('')
  const [selfDescription, setSelfDescription] = useState('')
  const [accountMenuOpen, setAccountMenuOpen] = useState(false)
  const [logoutError, setLogoutError] = useState('')
  const resumeInputRef = useRef()
  const accountMenuRef = useRef(null)

  const navigate = useNavigate()
  const { user, handleLogout } = useAuth()
  const username = user?.username || 'My account'

  useEffect(() => {
    getReports()
  }, [getReports])

  useEffect(() => {
    if (!accountMenuOpen) return undefined

    const handlePointerDown = (event) => {
      if (!accountMenuRef.current?.contains(event.target)) setAccountMenuOpen(false)
    }
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setAccountMenuOpen(false)
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [accountMenuOpen])

  const handleAccountLogout = async () => {
    setLogoutError('')
    try {
      await handleLogout()
      navigate('/login')
    } catch (error) {
      setLogoutError(error.response?.data?.message || 'Unable to log out. Please try again.')
    }
  }

  const handleGenerateReport = async () => {
    const resumeFile = resumeInputRef.current.files[0]
    const data = await generateReport({ resumeFile, selfDescription, jobDescription })  
    navigate(`/interview/${data._id}`)
  }

  if (loading) {
    return <LoadingScreen message="Preparing your interview report" />
  }

  return (
    <main className="interview-home">
      <header className="topbar">
        <a className="brand" href="/" aria-label="Briefly home">
          <span className="brand-mark" aria-hidden="true"><span /></span>
          <span>briefly<span className="brand-period">.</span></span>
        </a>
        <div className="topbar-note"><span className="status-dot" /> Your next step starts here</div>
        <div className="account-menu" ref={accountMenuRef}>
          <button
            className="profile-chip"
            type="button"
            aria-expanded={accountMenuOpen}
            aria-haspopup="menu"
            aria-label={`Account menu for ${username}`}
            onClick={() => {
              setLogoutError('')
              setAccountMenuOpen((isOpen) => !isOpen)
            }}
          >
            <span className="profile-avatar">{username.charAt(0).toUpperCase()}</span>
            <span className="profile-username">{username}</span>
            <span className={`profile-chevron${accountMenuOpen ? ' is-open' : ''}`} aria-hidden="true">⌄</span>
          </button>
          {accountMenuOpen && (
            <div className="account-dropdown" role="menu" aria-label="Account options">
              <Link role="menuitem" to="/profile" onClick={() => setAccountMenuOpen(false)}>My Profile</Link>
              <button role="menuitem" type="button" onClick={handleAccountLogout}>Logout</button>
              {logoutError && <p className="account-menu-error" role="alert">{logoutError}</p>}
            </div>
          )}
        </div>
      </header>

      <section className="home-hero" aria-labelledby="page-title">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line" /> INTERVIEW PREP, MADE PERSONAL</div>
          <h1 id="page-title">Walk in ready.<br /><em>Leave an impression.</em></h1>
          <p>Bring the role, your experience, and a little context. Weâ€™ll help you turn them into a focused interview practice plan.</p>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="art-orbit art-orbit-one" />
          <div className="art-orbit art-orbit-two" />
          <div className="art-sun" />
          <div className="art-card"><span className="art-card-kicker">YOUR NEXT MOVE</span><span className="art-card-title">Show them<br />what you bring.</span><span className="art-card-rule" /><span className="art-card-foot">A little prep goes a long way <b>â†—</b></span></div>
          <span className="art-spark art-spark-one">âœ³</span>
          <span className="art-spark art-spark-two">âœ³</span>
        </div>
        <div className="hero-index"><span>01</span><i /> LETâ€™S GET YOU SET UP</div>
      </section>

      <section className="setup-section" aria-labelledby="setup-title">
        <div className="section-heading">
          <div>
            <div className="section-kicker">THE DETAILS</div>
            <h2 id="setup-title">Create your custom <em>Interview Plan</em></h2>
          </div>
          <p>Start with what you know. You can always add more later.</p>
        </div>

        <div className="setup-layout">
          <form className="setup-form">
            <div className="form-card role-card">
              <div className="card-heading">
                <span className="step-number">01</span>
                <div><h3>Job Description</h3><p>What are they looking for?</p></div>
                <span className="card-icon" aria-hidden="true">â†—</span>
              </div>
              <textarea onChange={(e)=>{setJobDescription(e.target.value)}} name="jobDescription" id="jobDescription" rows="7" placeholder="Paste the job description here. Include the responsibilities and qualifications so your practice can focus on what matters." />
              <div className="field-hint"><span aria-hidden="true">âœ¦</span> The more detail you share, the more tailored your prep will feel.</div>
            </div>

            <div className="form-side">
              <div className="form-card resume-card">
                <div className="card-heading">
                  <span className="step-number">02</span>
                  <div><h3>Resume</h3><p>Give us your starting point.</p></div>
                </div>
                <label className="upload-zone" htmlFor="resume">
                  <span className="upload-symbol" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M7 3.75h6.2L18 8.6v11.65H7a1.5 1.5 0 0 1-1.5-1.5V5.25A1.5 1.5 0 0 1 7 3.75Z" />
                      <path d="M13 4v4.75h4.75M9 12.5h6M9 15.5h6" />
                    </svg>
                  </span>
                  <span className="upload-copy"><strong>Drop your resume here</strong><span>or click to browse files</span></span>
                  <span className="file-type">PDF</span>
                  <input ref={resumeInputRef} type="file" name="resume" id="resume" accept=".pdf,application/pdf" />
                </label>
                <div className="field-hint upload-hint">PDF files only <span>Â·</span> Helps us connect your experience to the role</div>
              </div>

              <div className="form-card about-card">
                <div className="card-heading">
                  <span className="step-number">03</span>
                  <div><h3>Self Description</h3><p>What should we know about you?</p></div>
                </div>
                {/* <label className="field-label" htmlFor="selfDescription">A LITTLE ABOUT YOU <span>OPTIONAL</span></label> */}
                <textarea onChange={(e)=>{setSelfDescription(e.target.value)}} name="selfDescription" id="selfDescription" rows="5" placeholder="Share your goals, strengths, or anything youâ€™d like to feel more confident talking about." />
              </div>
              <div className="form-footer">
                <span><span className="lock-icon" aria-hidden="true">âŒ‘</span> Your information stays private</span>
                <button type="button" className="generate-btn" onClick={handleGenerateReport}>Generate Interview Report <span aria-hidden="true">â†—</span></button>
              </div>
            </div>
          </form>
        </div>
      </section>

      {reports.length > 0 && (
        <section className="recent-section" aria-labelledby="recent-title">
          <h2 id="recent-title">Recent reports</h2>
          <div className="recent-list">
            {reports.map((report) => (
              <a key={report._id} href={`/interview/${report._id}`} className="recent-card">
                <div className="recent-card-top"><span>INTERVIEW REPORT</span><span>{new Date(report.createdAt).toLocaleDateString()}</span></div>
                <h3>{report.title || report.jobTitle || 'Untitled role'}</h3>
                <p>{report.company || 'No company listed'}</p>
                <p className={`match-score ${report.matchScore ? 'high' : 'low'}`}>{report.matchScore ? `Match: ${report.matchScore}%` : 'Match score not available'}</p>
              </a>
            ))}
          </div>
        </section>
      )}

      <footer className="home-footer"><span>BRIEFLY <b>Â© 2026</b></span><span>MAKE YOUR NEXT MOVE A GOOD ONE <b>âœ³</b></span></footer>
    </main>
  )
}

export default Home


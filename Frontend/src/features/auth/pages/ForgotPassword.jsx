import { useState } from 'react'
import { Link } from 'react-router'
import './auth.form.scss'

const ForgotPassword = () => {
  const [notice, setNotice] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    setNotice('Password reset is unavailable because email recovery is not configured yet.')
  }

  return (
    <main className="login-page">
      <a className="auth-brand" href="/" aria-label="Briefly home">
        <span className="auth-brand__mark" aria-hidden="true"><span /></span>
        <span>briefly<span>.</span></span>
      </a>
      <section className="auth-story" aria-label="About Briefly">
        <div className="auth-story__eyebrow"><i /> MAKE YOUR NEXT MOVE</div>
        <h2>Walk in ready.<br /><em>Leave an impression.</em></h2>
        <p>Thoughtful interview prep, shaped around your experience and the role you want.</p>
        <div className="auth-story__note"><span>✳</span><p>Good prep helps you<br />sound more like yourself.</p></div>
      </section>

      <section className="login-card forgot-password-card" aria-labelledby="forgot-password-title">
        <header className="login-card__header forgot-password-header">
          <span className="forgot-password-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="M12 8v4l2.5 1.5" />
              <path d="M8.5 5.5A7 7 0 1 1 5 12" />
              <path d="M5 7v5h5" />
            </svg>
          </span>
          <div className="auth-card-kicker">ACCOUNT RECOVERY</div>
          <h1 id="forgot-password-title">Forgot Password</h1>
          <p>Enter your email and we&apos;ll send you a reset link.</p>
        </header>

        <form className="login-form forgot-password-form" onSubmit={handleSubmit}>
          <label className="login-field">
            <span>Email</span>
            <input autoComplete="email" name="email" placeholder="Enter your Email" required type="email" />
          </label>

          <button className="login-submit" type="submit">Send Reset Link</button>
          {notice && <p className="login-notice" role="alert">{notice}</p>}
        </form>

        <p className="forgot-password-footer">
          Remember your password? <Link to="/login">Back to Login</Link>
        </p>
      </section>
    </main>
  )
}

export default ForgotPassword

import { useState } from 'react'
import { Link } from 'react-router'
import './auth.form.scss'

const ForgotPassword = () => {
  const [notice, setNotice] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    setNotice('Password reset is not connected yet.')
  }

  return (
    <main className="login-page">
      <svg className="login-page__waves" viewBox="0 0 1440 900" preserveAspectRatio="none" aria-hidden="true">
        <path d="M-70 170C230 170 470 60 850 60s510 90 690 210" />
        <path d="M-70 760C180 520 360 520 620 600s510 290 890 310" />
      </svg>

      <section className="login-card forgot-password-card" aria-labelledby="forgot-password-title">
        <header className="login-card__header forgot-password-header">
          <span className="forgot-password-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="M12 8v4l2.5 1.5" />
              <path d="M8.5 5.5A7 7 0 1 1 5 12" />
              <path d="M5 7v5h5" />
            </svg>
          </span>
          <h1 id="forgot-password-title">Forgot Password</h1>
          <p>Enter your email and we&apos;ll send you a reset link.</p>
        </header>

        <form className="login-form forgot-password-form" onSubmit={handleSubmit}>
          <label className="login-field">
            <span>Email</span>
            <input autoComplete="email" name="email" placeholder="Enter your Email" required type="email" />
          </label>

          <button className="login-submit" type="submit">Send Reset Link</button>
          {notice && <p className="login-notice" role="status">{notice}</p>}
        </form>

        <p className="forgot-password-footer">
          Remember your password? <Link to="/login">Back to Login</Link>
        </p>
      </section>
    </main>
  )
}

export default ForgotPassword

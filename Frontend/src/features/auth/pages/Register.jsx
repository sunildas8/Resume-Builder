import { useState } from 'react'
import { Link } from 'react-router'
import './auth.form.scss'
import { useAuth } from '../hooks/useAuth'
import { useNavigate } from 'react-router'
import LoadingScreen from '../../../components/LoadingScreen.jsx'

const Register = () => {
  const [showPassword, setShowPassword] = useState(false)
  const [notice, setNotice] = useState('')
  const navigate = useNavigate()
  const [username, setUsername] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const { loading, handleRegister } = useAuth()

  const handleSubmit = async (e) => {
    e.preventDefault()
    await handleRegister({ username, email, password })
    navigate('/')
  }

  if (loading) {
    return <LoadingScreen message="Setting up your workspace" />
  }

  return (
    <main className="login-page">
      <svg className="login-page__waves" viewBox="0 0 1440 900" preserveAspectRatio="none" aria-hidden="true">
        <path d="M-70 170C230 170 470 60 850 60s510 90 690 210" />
        <path d="M-70 760C180 520 360 520 620 600s510 290 890 310" />
      </svg>

      <section className="login-card" aria-labelledby="login-title">
        <header className="login-card__header">
          <h1 id="login-title">Login</h1>
          <p>Please enter your details to login.</p>
        </header>

        <div className="login-social">
          <button className="login-social__button" type="button" onClick={() => setNotice('Google sign-in is not configured yet.')}>
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <path fill="#4285F4" d="M18.4 10.2c0-.6-.1-1.2-.2-1.8H10v3.4h4.7a4 4 0 0 1-1.7 2.6v2.2h2.8c1.7-1.6 2.6-3.8 2.6-6.4Z" />
              <path fill="#34A853" d="M10 18.7c2.4 0 4.4-.8 5.8-2.1L13 14.4c-.8.5-1.8.9-3 .9-2.3 0-4.2-1.5-4.9-3.5H2.2v2.2a8.8 8.8 0 0 0 7.8 4.7Z" />
              <path fill="#FBBC05" d="M5.1 11.8a5.3 5.3 0 0 1 0-3.5V6.1H2.2a8.8 8.8 0 0 0 0 7.9l2.9-2.2Z" />
              <path fill="#EA4335" d="M10 4.8c1.3 0 2.4.4 3.3 1.3l2.5-2.5A8.3 8.3 0 0 0 10 1.3a8.8 8.8 0 0 0-7.8 4.8l2.9 2.2C5.8 6.3 7.7 4.8 10 4.8Z" />
            </svg>
            <span>Google</span>
          </button>
          <button className="login-social__button" type="button" onClick={() => setNotice('Apple sign-in is not configured yet.')}>
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <path fill="currentColor" d="M14.8 10.6c0-2 1.6-3 1.7-3.1a3.7 3.7 0 0 0-2.9-1.6c-1.2-.1-2.4.7-3 .7-.7 0-1.6-.7-2.7-.7a4 4 0 0 0-3.3 2c-1.4 2.4-.4 6 1 8 .7 1 1.4 2 2.4 2s1.3-.6 2.5-.6 1.6.6 2.6.6 1.7-.9 2.3-1.9a8 8 0 0 0 1-2.1 3.3 3.3 0 0 1-1.6-3.3ZM12.8 4.6a3.5 3.5 0 0 0 .8-2.5 3.6 3.6 0 0 0-2.3 1.2 3.3 3.3 0 0 0-.8 2.4 3 3 0 0 0 2.3-1.1Z" />
            </svg>
            <span>Apple</span>
          </button>
        </div>

        <div className="login-divider"><span>Or</span></div>

        <form className="login-form" onSubmit={handleSubmit}>
          <label className="login-field">
            <span>Username</span>
            <input
              onChange={(e)=> {setUsername(e.target.value)}}
              autoComplete="username" name="username" placeholder="Enter your Username" required type="text" />
          </label>
                  
          <label className="login-field">
            <span>Email</span>
            <input
              onChange={(e)=> {setEmail(e.target.value)}}
              autoComplete="email" name="email" placeholder="Enter your Email" required type="email" />
          </label>

          <label className="login-field">
            <span>Password</span>
            <span className="login-password">
              <input
                onChange={(e)=> {setPassword(e.target.value)}}
                autoComplete="current-password"
                name="password"
                placeholder="Create a password"
                required
                type={showPassword ? 'text' : 'password'}
              />
              <button
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="login-password__toggle"
                onClick={() => setShowPassword((isVisible) => !isVisible)}
                type="button"
              >
                {showPassword ? (
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3 3 18 18M10.6 10.6a2 2 0 0 0 2.8 2.8M9.9 5.2A10.7 10.7 0 0 1 12 5c5.5 0 9 7 9 7a15.7 15.7 0 0 1-3.2 3.8M6.2 6.2C3.9 7.7 3 12 3 12s3.5 7 9 7c1.1 0 2.1-.3 3-.7" /></svg>
                ) : (
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12s3.5-7 9-7 9 7 9 7-3.5 7-9 7-9-7-9-7Z" /><circle cx="12" cy="12" r="2.5" /></svg>
                )}
              </button>
            </span>
          </label>

          <div className="login-options">
            <label className="login-remember">
              <input name="remember" type="checkbox" />
              <span>I agree to the <span style={{ color: '#2F5AF0', textDecoration: 'underline' }}>Terms &amp; Privacy Policy</span></span>
            </label>
          </div>

          <button className="login-submit" type="submit">Log In</button>
          {notice && <p className="login-notice" role="status">{notice}</p>}
        </form>

        <p className="login-signup">
          Already have an account? <Link to="/login">Sign In</Link>
        </p>
      </section>
    </main>
  )
}

export default Register

import { Link } from 'react-router'
import { useAuth } from '../hooks/useAuth'
import '../../interview/style/home.scss'

const Profile = () => {
  const { user } = useAuth()

  return (
    <main className="interview-home profile-page">
      <header className="topbar">
        <Link className="brand" to="/" aria-label="Briefly home">
          <span className="brand-mark" aria-hidden="true"><span /></span>
          <span>briefly<span className="brand-period">.</span></span>
        </Link>
        <Link className="profile-back-link" to="/">Back to workspace</Link>
      </header>
      <section className="profile-content" aria-labelledby="profile-title">
        <div className="section-kicker">YOUR WORKSPACE</div>
        <h1 id="profile-title">My Profile</h1>
        <div className="profile-details">
          <div className="profile-details-avatar">{user?.username?.charAt(0).toUpperCase() || '?'}</div>
          <dl>
            <div><dt>Username</dt><dd>{user?.username || 'Not available'}</dd></div>
            <div><dt>Email</dt><dd>{user?.email || 'Not available'}</dd></div>
          </dl>
        </div>
      </section>
    </main>
  )
}

export default Profile

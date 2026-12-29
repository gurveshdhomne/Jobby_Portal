import {Link, NavLink, useNavigate} from 'react-router-dom'
import Cookies from 'js-cookie'
import {FiBriefcase, FiLogIn, FiLogOut, FiUserPlus} from 'react-icons/fi'
import './index.css'

const Header = () => {
  const navigate = useNavigate()
  const isLoggedIn = Boolean(Cookies.get('myToken'))

  const logout = () => {
    Cookies.remove('myToken')
    navigate('/', {replace: true})
  }

  return (
    <header className="site-header">
      <nav className="header-inner">
        <NavLink to="/" className="brand-link" aria-label="Jobby home">
          <span className="brand-icon">
            <FiBriefcase />
          </span>
          <span>Jobby</span>
        </NavLink>

        <div className="nav-links">
          <NavLink
            to="/"
            end
            className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`}
          >
            Home
          </NavLink>
          <NavLink
            to="/jobs"
            className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`}
          >
            Jobs
          </NavLink>
        </div>

        {isLoggedIn ? (
          <button className="logout-btn" onClick={logout}>
            <span>Logout</span>
            <FiLogOut />
          </button>
        ) : (
          <div className="auth-links">
            <Link to="/login" className="login-btn">
              <FiLogIn />
              <span>Login</span>
            </Link>
            <Link to="/register" className="signup-btn">
              <FiUserPlus />
              <span>Sign Up</span>
            </Link>
          </div>
        )}
      </nav>
    </header>
  )
}

export default Header

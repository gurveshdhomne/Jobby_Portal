
import {useEffect, useState} from 'react'
import {useNavigate, Link} from 'react-router-dom'
import Cookies from 'js-cookie'
import {FiLock, FiUser, FiArrowRight} from 'react-icons/fi'
import API_BASE_URL from '../../api'
import './index.css'

const Login = () => {
  const navigate = useNavigate()

  const [form, setForm] = useState({
    mail: '',
    password: '',
  })

  const [errorMsg, setErrorMsg] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    if (Cookies.get('myToken')) {
      navigate('/', {replace: true})
    }
  }, [navigate])

  const onLoginUser = async event => {
    event.preventDefault()
    setErrorMsg('')
    setIsSubmitting(true)

    try {
      const response = await fetch(`${API_BASE_URL}/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(form),
      })

      const data = await response.json()

      if (response.ok) {
        Cookies.set('myToken', data.token, {
          expires: 1,
          sameSite: 'Strict',
          secure: window.location.protocol === 'https:',
        })

        navigate('/', {replace: true})
      } else {
        setErrorMsg(data.message || 'Invalid email or password.')
      }
    } catch (error) {
      setErrorMsg(
        'Unable to connect to the server. Make sure Spring Boot is running.',
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main
      className="login-page"
      style={{
        backgroundImage:
          'linear-gradient(90deg, rgba(4,8,18,.88), rgba(4,8,18,.52))',
      }}
    >
      <section className="login-copy">
        <span className="eyebrow">BUILD YOUR CAREER</span>
        <h1>Find work that feels like the right next step.</h1>
        <p>
          Explore opportunities, compare roles and discover
          companies that match your ambition.
        </p>
      </section>

      <form className="login-card" onSubmit={onLoginUser}>
        <div className="brand-mark">J</div>

        <h2>Welcome to Jobby</h2>

        <p className="login-subtitle">
          Sign in to continue your job search.
        </p>

        <label htmlFor="mail">Email Address</label>

        <div className="input-wrap">
          <FiUser />
          <input
            id="mail"
            type="email"
            placeholder="Enter your email"
            value={form.mail}
            onChange={e =>
              setForm({...form, mail: e.target.value})
            }
            autoComplete="email"
            required
          />
        </div>

        <label htmlFor="password">Password</label>

        <div className="input-wrap">
          <FiLock />
          <input
            id="password"
            type="password"
            placeholder="Enter your password"
            value={form.password}
            onChange={e =>
              setForm({...form, password: e.target.value})
            }
            autoComplete="current-password"
            required
          />
        </div>

        {errorMsg && (
          <p className="login-error" role="alert">
            {errorMsg}
          </p>
        )}

        <button
          className="login-button"
          type="submit"
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            'Signing in...'
          ) : (
            <>
              Login <FiArrowRight />
            </>
          )}
        </button>

        <p className="login-register-text">
          Don't have an account?{' '}
          <Link to="/register">Create Account</Link>
        </p>
      </form>
    </main>
  )
}

export default Login

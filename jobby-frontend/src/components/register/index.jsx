
import {useState} from 'react'
import {Link, useNavigate} from 'react-router-dom'
import API_BASE_URL from '../../api'
import './index.css'

const Register = () => {
  const navigate = useNavigate()

  const [name, setName] = useState('')
  const [mail, setMail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [errorMsg, setErrorMsg] = useState('')
  const [successMsg, setSuccessMsg] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const onSubmitForm = async event => {
    event.preventDefault()

    setErrorMsg('')
    setSuccessMsg('')

    if (password !== confirmPassword) {
      setErrorMsg('Passwords do not match')
      return
    }

    if (password.length < 6) {
      setErrorMsg('Password must contain at least 6 characters')
      return
    }

    setIsLoading(true)

    try {
      const response = await fetch(`${API_BASE_URL}/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name,
          mail,
          password,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Registration failed')
      }

      setSuccessMsg(data.message || 'Registration successful!')

      setTimeout(() => {
        navigate('/login')
      }, 1500)
    } catch (error) {
      setErrorMsg(error.message || 'Unable to register. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="register-page">
      <div className="register-container">
        <div className="register-header">
          <h1>Create Account</h1>
          <p>Join Jobby and find your next opportunity.</p>
        </div>

        <form className="register-form" onSubmit={onSubmitForm}>
          <div className="register-input-group">
            <label htmlFor="name">Full Name</label>
            <input
              id="name"
              type="text"
              placeholder="Enter your full name"
              value={name}
              onChange={event => setName(event.target.value)}
              required
            />
          </div>

          <div className="register-input-group">
            <label htmlFor="mail">Email Address</label>
            <input
              id="mail"
              type="email"
              placeholder="Enter your email"
              value={mail}
              onChange={event => setMail(event.target.value)}
              required
            />
          </div>

          <div className="register-input-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              placeholder="Create a password"
              value={password}
              onChange={event => setPassword(event.target.value)}
              required
            />
          </div>

          <div className="register-input-group">
            <label htmlFor="confirmPassword">Confirm Password</label>
            <input
              id="confirmPassword"
              type="password"
              placeholder="Confirm your password"
              value={confirmPassword}
              onChange={event => setConfirmPassword(event.target.value)}
              required
            />
          </div>

          {errorMsg && <p className="register-error">{errorMsg}</p>}
          {successMsg && <p className="register-success">{successMsg}</p>}

          <button
            type="submit"
            className="register-button"
            disabled={isLoading}
          >
            {isLoading ? 'Creating Account...' : 'Create Account'}
          </button>
        </form>

        <p className="register-login-text">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  )
}

export default Register

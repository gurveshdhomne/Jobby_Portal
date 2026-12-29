
import {useEffect, useState} from 'react'
import Cookies from 'js-cookie'
import {
  FiUser,
  FiMail,
  FiMapPin,
  FiBriefcase,
  FiRefreshCw,
} from 'react-icons/fi'
import API_BASE_URL from '../../api'
import './index.css'

const empTypeArr = [
  {id: 'FULLTIME', title: 'Full Time'},
  {id: 'PARTTIME', title: 'Part Time'},
  {id: 'FREELANCE', title: 'Freelance'},
  {id: 'INTERNSHIP', title: 'Internship'},
]

const salaryOptions = [
  {id: '1000000', title: '10 LPA & above'},
  {id: '2000000', title: '20 LPA & above'},
  {id: '3000000', title: '30 LPA & above'},
  {id: '4000000', title: '40 LPA & above'},
]

const FilterSection = ({onGetEmpType, onGetSalary, selectedSalary}) => {
  const [profile, setProfile] = useState(null)
  const [profileStatus, setProfileStatus] = useState('loading')

  const getUserProfile = async () => {
    setProfileStatus('loading')

    try {
      const token = Cookies.get('myToken')

      if (!token) {
        throw new Error('Login token not found')
      }

      const response = await fetch(`${API_BASE_URL}/me`, {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to load profile')
      }

      setProfile(data)
      setProfileStatus('success')
    } catch (error) {
      console.error('Profile API error:', error)
      setProfileStatus('failure')
    }
  }

  const isLoggedIn = Boolean(Cookies.get('myToken'))

  useEffect(() => {
    if (isLoggedIn) {
      getUserProfile()
    }
  }, [])

  const getInitials = name => {
    if (!name) return 'U'

    return name
      .trim()
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map(word => word[0].toUpperCase())
      .join('')
  }

  return (
    <div className="filters-wrap">

      {/* User Profile */}
      {isLoggedIn && (
        <section className="profile-card surface-card">

        {profileStatus === 'loading' && (
          <div className="profile-skeleton">
            <div></div>
            <span></span>
            <span></span>
            <span></span>
          </div>
        )}

        {profileStatus === 'failure' && (
          <div className="profile-failure">
            <FiUser className="failure-icon" />
            <p>Unable to load your profile</p>
            <button onClick={getUserProfile}>
              <FiRefreshCw /> Retry
            </button>
          </div>
        )}

        {profileStatus === 'success' && profile && (
          <div className="profile-details">

            <div className="profile-top">
              <div className="profile-avatar">
                {getInitials(profile.name)}
              </div>

              <div className="profile-heading">
                <span className="profile-label">MY PROFILE</span>
                <span className="profile-status-dot">
                  <span></span> Active account
                </span>
              </div>
            </div>

            <h3 className="profile-name">
              {profile.name || 'User'}
            </h3>

            <div className="profile-info">
              <div className="profile-info-row">
                <span className="profile-info-icon">
                  <FiMail />
                </span>
                <span className="profile-info-text">
                  {profile.mail || 'Email not available'}
                </span>
              </div>

              <div className="profile-info-row">
                <span className="profile-info-icon">
                  <FiBriefcase />
                </span>
                <span className="profile-role">
                  {profile.role || 'USER'}
                </span>
              </div>

              <div className="profile-info-row">
                <span className="profile-info-icon">
                  <FiMapPin />
                </span>
                <span className="profile-info-text">
                  {profile.location || 'Location not added'}
                </span>
              </div>
            </div>

          </div>
        )}
      </section>
      )}

      {/* Employment Type */}
      <section className="filter-card surface-card">
        <h3>Employment type</h3>

        <div className="filter-options">
          {empTypeArr.map(each => (
            <label className="check-row" key={each.id}>
              <input
                type="checkbox"
                value={each.id}
                onChange={e =>
                  onGetEmpType(e.target.value, e.target.checked)
                }
              />
              <span>{each.title}</span>
            </label>
          ))}
        </div>
      </section>

      {/* Salary Range */}
      <section className="filter-card surface-card">
        <div className="filter-title-row">
          <h3>Salary range</h3>

          {selectedSalary && (
            <button onClick={() => onGetSalary('')}>
              Clear
            </button>
          )}
        </div>

        <div className="filter-options">
          {salaryOptions.map(each => (
            <label className="check-row" key={each.id}>
              <input
                name="salary"
                type="radio"
                value={each.id}
                checked={selectedSalary === each.id}
                onChange={e => onGetSalary(e.target.value)}
              />
              <span>{each.title}</span>
            </label>
          ))}
        </div>
      </section>

    </div>
  )
}

export default FilterSection

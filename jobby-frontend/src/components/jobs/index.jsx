
import {useCallback, useEffect, useState} from 'react'
import {FiSearch, FiRefreshCw} from 'react-icons/fi'
import DisplayAllJobs from '../displayAllJobs'
import FilterSection from '../filterSection'
import Header from '../header'
import API_BASE_URL from '../../api'
import './index.css'

const Jobs = () => {
  const [jobs, setJobs] = useState([])
  const [employmentTypes, setEmploymentTypes] = useState([])
  const [minimumPackage, setMinimumPackage] = useState('')
  const [searchInput, setSearchInput] = useState('')
  const [searchQuery, setSearchQuery] = useState('')
  const [status, setStatus] = useState('loading')

  const getAllJobs = useCallback(async () => {
    setStatus('loading')

    try {

      const params = new URLSearchParams()

      if (employmentTypes.length > 0) {
        params.append('employment_type', employmentTypes.join(','))
      }

      if (minimumPackage) {
        params.append('minimum_package', minimumPackage)
      }

      if (searchQuery) {
        params.append('search', searchQuery)
      }

      const queryString = params.toString()

      const url = queryString
        ? `${API_BASE_URL}/api/ccbp/jobs?${queryString}`
        : `${API_BASE_URL}/api/ccbp/jobs`

      const response = await fetch(url, {
        method: 'GET',
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to load jobs')
      }

      setJobs(data.jobs || [])
      setStatus('success')
    } catch (error) {
      console.error('Jobs API error:', error)
      setStatus('failure')
    }
  }, [employmentTypes, minimumPackage, searchQuery])

  useEffect(() => {
    getAllJobs()
  }, [getAllJobs])

  const onGetEmpType = (value, isChecked) => {
    setEmploymentTypes(current =>
      isChecked
        ? current.includes(value)
          ? current
          : [...current, value]
        : current.filter(each => each !== value),
    )
  }

  const onSearch = event => {
    event.preventDefault()
    setSearchQuery(searchInput.trim())
  }

  const renderJobs = () => {
    if (status === 'loading') {
      return (
        <div className="status-panel surface-card">
          <div className="loader"></div>
          <p className="muted">Finding the best opportunities...</p>
        </div>
      )
    }

    if (status === 'failure') {
      return (
        <div className="status-panel surface-card">
          <div className="status-icon">!</div>
          <h3>We couldn’t load jobs</h3>
          <p className="muted">Check your connection and try once more.</p>
          <button className="primary-btn" onClick={getAllJobs}>
            <FiRefreshCw /> Retry
          </button>
        </div>
      )
    }

    if (jobs.length === 0) {
      return (
        <div className="status-panel surface-card">
          <div className="empty-search">⌕</div>
          <h3>No jobs found</h3>
          <p className="muted">Try changing the search term or filters.</p>
        </div>
      )
    }

    return (
      <ul className="jobs-list">
        {jobs.map(job => (
          <DisplayAllJobs key={job.id} jobsItem={job} />
        ))}
      </ul>
    )
  }

  return (
    <>
      <Header />

      <main className="app-page jobs-page">
        <div className="page-container jobs-heading">
          <div>
            <span className="section-kicker">OPPORTUNITIES</span>
            <h1>Discover your next role</h1>
            <p>Search and filter jobs that match your goals.</p>
          </div>
        </div>

        <div className="page-container jobs-layout">
          <aside className="filter-column">
            <FilterSection
              onGetEmpType={onGetEmpType}
              onGetSalary={setMinimumPackage}
              selectedSalary={minimumPackage}
            />
          </aside>

          <section className="results-column">
            <form className="search-bar" onSubmit={onSearch}>
              <FiSearch />
              <input
                value={searchInput}
                onChange={e => setSearchInput(e.target.value)}
                placeholder="Search by role, skill or keyword"
                aria-label="Search jobs"
              />
              <button type="submit">Search</button>
            </form>

            {status === 'success' && jobs.length > 0 && (
              <div className="result-count">
                {jobs.length} job{jobs.length !== 1 ? 's' : ''} found
              </div>
            )}

            {renderJobs()}
          </section>
        </div>
      </main>
    </>
  )
}

export default Jobs

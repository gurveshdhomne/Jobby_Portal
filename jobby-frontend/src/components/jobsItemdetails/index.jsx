
import {useCallback, useEffect, useState} from 'react'
import {useParams} from 'react-router-dom'
import {FaStar} from 'react-icons/fa'
import {FaLocationDot} from 'react-icons/fa6'
import {IoBriefcase} from 'react-icons/io5'
import {FiExternalLink, FiRefreshCw} from 'react-icons/fi'
import Header from '../header'
import SkillCard from '../SkillCard'
import SimilarJobCard from '../SimilarJobCard'
import API_BASE_URL from '../../api'
import './index.css'

const JobsItemDetails = () => {
  const {id} = useParams()
  const [details, setDetails] = useState(null)
  const [skills, setSkills] = useState([])
  const [lifeAtCompany, setLifeAtCompany] = useState(null)
  const [similarJobs, setSimilarJobs] = useState([])
  const [status, setStatus] = useState('loading')

  const getJobDetails = useCallback(async () => {
    setStatus('loading')

    try {

      const response = await fetch(
        `${API_BASE_URL}/api/ccbp/jobs/${id}`,
        {
          method: 'GET',
        },
      )

      const data = await response.json()

      if (!response.ok || !data.job_details) {
        throw new Error(data.message || 'Unable to load job details')
      }

      const job = data.job_details
      const skillsData = job.skills || data.skills || []
      const lifeData = job.life_at_company || data.life_at_company || null
      const similarData = data.similar_jobs || job.similar_jobs || []

      setDetails({
        companyLogoUrl: job.company_logo_url,
        companyWebsiteUrl: job.company_website_url,
        employmentType: job.employment_type,
        id: job.id,
        jobDescription: job.job_description,
        location: job.location,
        packagePerAnnum: job.package_per_annum,
        rating: job.rating,
        title: job.title,
      })

      setSkills(
        skillsData.map(skill => ({
          imageUrl: skill.image_url,
          name: skill.name,
        })),
      )

      setLifeAtCompany(
        lifeData
          ? {
              description: lifeData.description,
              imageUrl: lifeData.image_url,
            }
          : null,
      )

      setSimilarJobs(
        similarData.map(jobItem => ({
          id: jobItem.id,
          companyLogoUrl: jobItem.company_logo_url,
          employmentType: jobItem.employment_type,
          jobDescription: jobItem.job_description,
          location: jobItem.location,
          rating: jobItem.rating,
          title: jobItem.title,
        })),
      )

      setStatus('success')
    } catch (error) {
      console.error('Job details API error:', error)
      setStatus('failure')
    }
  }, [id])

  useEffect(() => {
    getJobDetails()
  }, [getJobDetails])

  if (status === 'loading') {
    return (
      <>
        <Header />
        <main className="app-page detail-page">
          <div className="page-container">
            <div className="status-panel surface-card">
              <div className="loader"></div>
              <p className="muted">Loading job details...</p>
            </div>
          </div>
        </main>
      </>
    )
  }

  if (status === 'failure') {
    return (
      <>
        <Header />
        <main className="app-page detail-page">
          <div className="page-container">
            <div className="status-panel surface-card">
              <div className="detail-error-icon">!</div>
              <h2>Job details unavailable</h2>
              <p className="muted">
                We couldn’t load this job right now.
              </p>
              <button
                className="primary-btn detail-retry"
                onClick={getJobDetails}
              >
                <FiRefreshCw /> Retry
              </button>
            </div>
          </div>
        </main>
      </>
    )
  }

  return (
    <>
      <Header />
      <main className="app-page detail-page">
        <div className="page-container">
          <article className="detail-card surface-card">
            <div className="detail-header">
              <img
                className="detail-logo"
                src={details.companyLogoUrl}
                alt={`${details.title} company logo`}
              />
              <div>
                <span className="detail-label">JOB DETAILS</span>
                <h1>{details.title}</h1>
                <div className="rating detail-rating">
                  <FaStar />
                  <span>{details.rating}</span>
                </div>
              </div>
            </div>

            <div className="detail-meta-row">
              <div className="detail-meta-left">
                <span>
                  <FaLocationDot />
                  {details.location}
                </span>
                <span>
                  <IoBriefcase />
                  {details.employmentType}
                </span>
              </div>
              <strong>{details.packagePerAnnum}</strong>
            </div>

            <div className="detail-section-divider"></div>

            <section className="detail-section">
              <div className="section-heading-row">
                <h2>Description</h2>
                {details.companyWebsiteUrl && (
                  <a
                    href={details.companyWebsiteUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Visit company <FiExternalLink />
                  </a>
                )}
              </div>
              <p>{details.jobDescription}</p>
            </section>

            {skills.length > 0 && (
              <section className="detail-section">
                <h2>Skills</h2>
                <div className="skills-grid">
                  {skills.map(skill => (
                    <SkillCard key={skill.name} skill={skill} />
                  ))}
                </div>
              </section>
            )}

            {lifeAtCompany && (
              <section className="detail-section">
                <h2>Life at Company</h2>
                <div className="life-grid">
                  <p>{lifeAtCompany.description}</p>
                  <img
                    src={lifeAtCompany.imageUrl}
                    alt="Life at company"
                  />
                </div>
              </section>
            )}
          </article>

          {similarJobs.length > 0 && (
            <section className="similar-section">
              <div className="similar-heading">
                <span className="section-kicker">YOU MAY ALSO LIKE</span>
                <h2>Similar Jobs</h2>
              </div>
              <div className="similar-grid">
                {similarJobs.map(job => (
                  <SimilarJobCard key={job.id} job={job} />
                ))}
              </div>
            </section>
          )}
        </div>
      </main>
    </>
  )
}

export default JobsItemDetails

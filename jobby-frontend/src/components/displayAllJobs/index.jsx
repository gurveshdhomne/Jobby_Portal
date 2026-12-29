import {Link} from 'react-router-dom'
import {FaStar} from 'react-icons/fa'
import {IoBriefcase} from 'react-icons/io5'
import {FaLocationDot} from 'react-icons/fa6'
import './index.css'

const DisplayAllJobs = ({jobsItem}) => (
  <li>
    <Link to={`/jobs/${jobsItem.id}`} className="job-link">
      <article className="job-card surface-card">
        <div className="job-top"><img src={jobsItem.company_logo_url} alt={`${jobsItem.title} company logo`} /><div><h2>{jobsItem.title}</h2><div className="rating"><FaStar /> <span>{jobsItem.rating}</span></div></div></div>
        <div className="job-meta"><div className="job-meta-left"><span><FaLocationDot />{jobsItem.location}</span><span><IoBriefcase />{jobsItem.employment_type}</span></div><strong>{jobsItem.package_per_annum}</strong></div>
        <div className="job-divider"></div>
        <h3>Description</h3><p className="job-description">{jobsItem.job_description}</p>
      </article>
    </Link>
  </li>
)
export default DisplayAllJobs

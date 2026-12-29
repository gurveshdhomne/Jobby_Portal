import {Link} from 'react-router-dom'
import {FaStar} from 'react-icons/fa'
import {FaLocationDot} from 'react-icons/fa6'
import {IoBriefcase} from 'react-icons/io5'
import './index.css'

const SimilarJobCard = ({job}) => (
  <Link className="similar-link" to={`/jobs/${job.id}`}>
    <article className="similar-job-card surface-card">
      <div className="similar-top"><img src={job.companyLogoUrl} alt={`${job.title} company logo`} /><div><h3>{job.title}</h3><div className="rating"><FaStar /><span>{job.rating}</span></div></div></div>
      <h4>Description</h4><p>{job.jobDescription}</p>
      <div className="similar-meta"><span><FaLocationDot />{job.location}</span><span><IoBriefcase />{job.employmentType}</span></div>
    </article>
  </Link>
)
export default SimilarJobCard

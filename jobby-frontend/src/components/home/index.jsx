import {useNavigate} from 'react-router-dom'
import {FiArrowRight, FiSearch, FiShield, FiTrendingUp} from 'react-icons/fi'
import Header from '../header'
import './index.css'

const Home = () => {
  const navigate = useNavigate()
  return (
    <>
      <Header />
      <main className="app-page home-page">
        <div className="page-container hero-layout">
          <section className="home-copy">
            <span className="hero-badge"><FiTrendingUp /> Your next opportunity starts here</span>
            <h1>Find the job that <span>fits your life.</span></h1>
            <p>Discover roles from great companies, filter by the way you want to work, and explore everything you need before applying.</p>
            <div className="home-actions"><button className="primary-btn home-cta" onClick={() => navigate('/jobs')}>Find Jobs <FiArrowRight /></button></div>
            <div className="trust-row"><span><FiSearch /> Smart search</span><span><FiShield /> Trusted listings</span></div>
          </section>
          <section className="hero-visual" aria-hidden="true">
            <div className="visual-card main-visual-card"><span className="visual-kicker">FEATURED ROLE</span><div className="visual-company"><div className="company-placeholder">N</div><div><strong>Frontend Engineer</strong><small>Product & Engineering</small></div></div><div className="visual-tags"><span>Remote</span><span>Full Time</span><span>18 LPA</span></div></div>
            <div className="visual-card floating-card top-float"><strong>500+</strong><span>Open positions</span></div>
            <div className="visual-card floating-card bottom-float"><strong>4.8 ★</strong><span>Top companies</span></div>
            <div className="visual-orb"></div>
          </section>
        </div>
      </main>
    </>
  )
}
export default Home

import {useNavigate} from 'react-router-dom'
import {FiArrowLeft} from 'react-icons/fi'
import './index.css'

const NotFound = () => {
  const navigate = useNavigate()
  return <main className="not-found-page"><div className="not-found-code">404</div><span>PAGE NOT FOUND</span><h1>This opportunity doesn’t exist.</h1><p>The page may have moved or the address may be incorrect.</p><button className="primary-btn" onClick={() => navigate('/')}><FiArrowLeft /> Back to Home</button></main>
}
export default NotFound

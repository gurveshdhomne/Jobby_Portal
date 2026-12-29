
import {Routes, Route} from 'react-router-dom'
import Home from './components/home'
import Jobs from './components/jobs'
import Login from './components/login'
import Register from './components/register'
import NotFound from './components/notFoud'
import JobsItemDetals from './components/jobsItemdetails'

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      <Route path="/login" element={<Login />} />

      <Route path="/register" element={<Register />} />

      <Route path="/jobs" element={<Jobs />} />

      <Route path="/jobs/:id" element={<JobsItemDetals />} />

      <Route path="/*" element={<NotFound />} />
    </Routes>
  )
}

export default App

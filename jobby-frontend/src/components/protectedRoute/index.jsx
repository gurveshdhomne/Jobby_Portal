import {Navigate} from 'react-router-dom'
import Cookies from 'js-cookie'

const ProtectedRoute = ({Component}) => {
  const token = Cookies.get('myToken')
  return token ? <Component /> : <Navigate to="/login" replace />
}

export default ProtectedRoute

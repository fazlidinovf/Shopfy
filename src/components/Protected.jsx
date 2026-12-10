import { Navigate, useLocation } from 'react-router-dom'

const Protected = ({ children }) => {
  const isAuth = localStorage.getItem('isAuth')
  const location = useLocation()

  if (!isAuth) {
    return (
      <Navigate
        to="/login"
        state={{ from: location.pathname }}
        replace
      />
    )
  }

  return children
}

export default Protected
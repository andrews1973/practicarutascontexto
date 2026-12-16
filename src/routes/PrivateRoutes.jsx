import { useContext } from 'react'
import { Navigate, Outlet } from 'react-router'
import { AuthContext } from '../auth/context/AuthContext'


export const PrivateRoutes = ({ requiredRole }) => {
  const { user, isLoged } = useContext(AuthContext)

  return (isLoged && user?.role === requiredRole)
    ? <Outlet />
    : <Navigate replace to='/login' />
}
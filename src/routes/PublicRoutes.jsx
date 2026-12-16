import { useContext } from 'react'
import { Navigate, Outlet } from 'react-router'
import { AuthContext } from '../auth/context/AuthContext'


export const PublicRoutes = () => {
  const { isLoged } = useContext(AuthContext)

  return !isLoged ? <Outlet /> : <Navigate replace to='/dashboard' />
}
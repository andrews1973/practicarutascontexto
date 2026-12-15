import { NavLink } from 'react-router'

export const NavBar = () => {
  const getLinkClass = ({ isActive }) =>
    isActive ? 'nav-link active fw-bold text-primary' : 'nav-link'

  return (
    <nav>
      <ul className='nav nav-tabs'>
        {/* Enlaces Zona Pública */}
        <li className='nav-item'>
          <NavLink to='/' className={getLinkClass}>
            Home
          </NavLink>
        </li>
        <li className='nav-item'>
          <NavLink to='/productos' className={getLinkClass}>
            Productos
          </NavLink>
        </li>

        {/* Enlaces Zona Privada */}
        <li className='nav-item'>
          <NavLink to='/dashboard' className={getLinkClass}>
            Dashboard
          </NavLink>
        </li>
        <li className='nav-item'>
          <NavLink to='/perfil' className={getLinkClass}>
            Perfil
          </NavLink>
        </li>

        {/* Acceso */}
        <li className='nav-item'>
          <NavLink to='/login' className={getLinkClass}>
            Login
          </NavLink>
        </li>
      </ul>
    </nav>
  )
}


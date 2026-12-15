import React from 'react'
import { NavBar } from '../../../public/componets/NavBar'
import { Outlet } from 'react-router'

export const AdminLayout = () => {
  return (
     <>
    <header>
        <h1>Esto es PRIVATE layout</h1>
        <NavBar/>
    </header>
    <main>
    <Outlet/>
    </main>
    <footer></footer>
    </>
  )
}

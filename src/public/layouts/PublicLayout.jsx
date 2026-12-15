import { Outlet } from "react-router"
import { NavBar } from "../componets/NavBar"

export const PublicLayout = () => {
  return (
    <>
    <header>
        <h1>Esto es public layout</h1>
        <NavBar/>
    </header>
    <main>
    <Outlet/>
    </main>
    <footer></footer>
    </>
  )
}

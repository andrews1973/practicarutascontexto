import { Outlet } from "react-router"

export const PublicLayout = () => {
  return (
    <>
    <header>
        <h1>Esto es public layout</h1>
        
    </header>
    <main>
    <Outlet/>
    </main>
    <footer></footer>
    </>
  )
}

import { Outlet } from "react-router";
import { NavBar } from "../componets/NavBar";

export const PublicLayout = () => {
    return (
        <>
            <header className="container">
                <h1 className="mb-4 mt-2">ROUTAS APP</h1>
                <NavBar />
            </header>
            <main className="container mt-3">
                <h1>Esto es public layout</h1>
                <Outlet />
            </main>
            <footer className="text-center mt-5">2026</footer>
        </>
    );
};

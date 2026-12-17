import React from "react";
import { NavBar } from "../../../public/componets/NavBar";
import { Outlet } from "react-router";

export const AdminLayout = () => {
    return (
        <>
            <header className="container">
                <h1 className="mb-4 mt-2">ZONA ADMINISTRACION DE ROUTAS APP</h1>
                <NavBar />
            </header>
            <main className="container mt-3">
                <h1>Esto es PRIVATE layout</h1>
                <Outlet />
            </main>
            <footer></footer>
        </>
    );
};

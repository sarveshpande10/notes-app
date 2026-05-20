import Header from "./Header"
import Content from "./Content"
import AddOrEditNote from "./AddOrEditNote"
import { Outlet, Routes, Route } from "react-router-dom"

const Layout = () => {
    return (
        <>
            <Header />
            <Outlet />
        </>
    )
}

export default Layout
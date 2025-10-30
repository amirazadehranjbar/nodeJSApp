import React from 'react'
import Header from "./Header.jsx";
import Footer from "./Footer.jsx";

function Layout({children}) {
    return (
        <div className="h-screen">
            <Header/>
            {children}
            <Footer/>
        </div>
    )
}

export default Layout

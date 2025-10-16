// import React from 'react'
import { useContext } from "react"
import { AuthContext } from "../App"
import AdminHomePage from "./Admin/AdminHomePage"
import AuthHomePage from "../component/HomePage/AuthHomePage"
import UnAuthHomePage from "../component/HomePage/UnAuthHomePage"

function HomePage() {
    const {isAuth, role} = useContext(AuthContext)
  return (
    <div>
      {isAuth ? (
        role === "admin" ? <AdminHomePage/> : <AuthHomePage/>
      ) : (
        <UnAuthHomePage/>
      )}
    </div>
  )
}

export default HomePage;

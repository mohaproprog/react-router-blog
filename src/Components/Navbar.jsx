import React, { useContext } from 'react'
import { Link, Navigate } from 'react-router-dom'
import Login from './Login'
import AuthContext from './authContext'

function Navbar() {
    const {isAuthenticated,Logout}= useContext(AuthContext)
    const handLeLogout =()=>{
        Logout();
        return <Navigate to={"/LogIn"} replace/>

    }
  return (
    <nav className="bg-white border-b-2 border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-5">
            <div className="flex justify-between items-center">
                <Link to={"/"} className="text-3xl font-extrabold text-gray-800">Logo</Link>
                
                <div className="hidden md:flex gap-8 items-center">
                    <Link to={"/"} className="text-gray-600 font-medium hover:text-gray-900 transition">Home</Link>
                    <Link to={"/readPosts"} className="text-gray-600 font-medium hover:text-gray-900 transition">Read Posts</Link>
                    
                </div>

                <div className="flex gap-4 items-center">
                    {isAuthenticated? 
                    <>
                    <Link to={"createPosts"} className="bg-blue-500 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-600 transition shadow-md">+ Create Post</Link>
                    <button className="text-gray-600 font-medium hover:text-red-600 transition" onClick={handLeLogout}>Logout</button>
                    </>:
                    <Link to={"/LogIn"} className="bg-gray-900 text-white px-6 py-2 rounded-lg font-semibold hover:bg-black transition shadow-md">Sign In</Link>
                    }
                </div>
            </div>
        </div>
    </nav>
  )
}

export default Navbar
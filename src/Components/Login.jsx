import React, { useContext, useState } from 'react'
import AuthContext from './authContext'
import { useNavigate, Navigate } from 'react-router-dom';

function Login() {
    const {Login, isAuthenticated} = useContext(AuthContext);
    const navigate = useNavigate()
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')

    if(isAuthenticated){
        return <Navigate to={"/readPosts"} replace/>
    }

    const handleLogin = (e) => {
        e.preventDefault()
        if(!email || !password){
            setError('Please fill in all fields')
            return
        }
        Login();
        navigate("/readPosts")
    }

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100">
            <div className="bg-white shadow-lg rounded-lg p-8 w-full max-w-md">
                <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">Sign In</h2>
                
                {error && <div className="bg-red-100 text-red-700 p-3 rounded mb-4">{error}</div>}
                
                <form onSubmit={handleLogin}>
                    <div className="mb-4">
                        <label className="block text-gray-700 font-medium mb-2">Email</label>
                        <input 
                            type="email" 
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="Enter your email"
                        />
                    </div>

                    <div className="mb-6">
                        <label className="block text-gray-700 font-medium mb-2">Password</label>
                        <input 
                            type="password" 
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="Enter your password"
                        />
                    </div>

                    <button 
                        type="submit" 
                        className="w-full bg-blue-500 text-white py-2 rounded-lg font-semibold hover:bg-blue-600 transition shadow-md"
                    >
                        Login
                    </button>
                </form>

                <p className="text-gray-600 text-center mt-4">Don't have an account? <a href="#" className="text-blue-500 font-medium hover:underline">Sign up</a></p>
            </div>
        </div>
    )
}

export default Login
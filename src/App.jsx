import React, { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from './Components/Navbar'

function App() {
   const [posts,setPosts] = useState([])
  return (
    <div>
      <Navbar/>
      <Outlet context={{ posts, setPosts }} />

    </div>
  )
}

export default App
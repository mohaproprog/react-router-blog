import React, { useContext } from 'react'
import AuthContext from './authContext'
import { Navigate } from 'react-router-dom'

function Protector({element}) {
   const {isAuthenticated} = useContext(AuthContext)
   if(!isAuthenticated){
    return <Navigate to={"/LogIn"} replace/>
   }
  return element
}

export default Protector
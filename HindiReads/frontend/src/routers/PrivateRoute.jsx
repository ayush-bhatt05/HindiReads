import React from 'react'
import { useAuth } from '../context/AuthContext'
import { Navigate, useLocation } from 'react-router-dom'

const PrivateRoute = ({children}) => {
    const {currentUser, loading} = useAuth();
    const location = useLocation();

    if(loading) {
        return <div className="premium-panel p-8 text-center font-bold text-ink dark:text-white">Checking account...</div>
    }
    if(currentUser) {
        return children;
    }
  
    return <Navigate to="/login" state={{ from: location.pathname }} replace/>
}

export default PrivateRoute

import React from 'react'
import Unauthorized from '../../pages/Auth/Unauthorized';
import { Navigate } from 'react-router-dom';

function ProtectedRoute({children,allowedRoles}) {
    const user ={login: true, role: "user"};
if(!user?.login){
    return <Navigate to="/signin" replace />
}

if(user.role !== "admin"){
    return <Unauthorized />
}

  return children
}

export default ProtectedRoute

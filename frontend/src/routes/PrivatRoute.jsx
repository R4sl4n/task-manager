import React from 'react'
import { Outlet } from 'react-router-dom'

const PrivatRoute = ({allowedRoles}) => {
    console.log('Allowed roles:', allowedRoles);
  return <Outlet/>
}

export default PrivatRoute

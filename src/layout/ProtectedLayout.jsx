import React, { useEffect } from 'react'
import { Outlet, useNavigate } from 'react-router'

function ProtectedLayout() {
    const navigate = useNavigate()
    useEffect(() => {
        const isLogin = localStorage.getItem('paw2-auth')
        const udLogin = localStorage.getItem('paw2-user')
        if(!isLogin){
            navigate('/')
        }
    },[])

  return (
    <div>
        <Outlet/>
    </div>
  )
}

export default ProtectedLayout
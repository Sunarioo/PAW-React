import { createBrowserRouter, useNavigate } from "react-router"
import PublicLayout from "../layout/PublicLayout"
import ProtectedLayout from "../layout/ProtectedLayout"
import { useEffect } from "react"


const router = createBrowserRouter([
    {
        path: '/',
        Component: ProtectedLayout,
        children:[
             {
                path: '/home',
                lazy: async () => {
                    const module = await import("../pages/home/home")

                    return{
                        Component: module.default
                    }
                }
            },
        ]
    },
    {
        path: '/',
        Component: PublicLayout,
        children: [
             {
                index: true,
                lazy: async () => {
                    const module = await import("../pages/login/login")

                    return{
                        Component: module.default
                    }
                }
            },
            {
                path: '/about',
                lazy: async () => {
                    const module = await import("../pages/about/about")

                    return{
                        Component: module.default
                    }
                }
            },
            {
                path: '/register',
                lazy: async () => {
                    const module = await import("../pages/register/Register")

                    return{
                        Component: module.default
                    }
                }
            },
        ]
    },
    
])

export default router
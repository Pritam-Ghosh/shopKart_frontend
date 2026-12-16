import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'
import { api, ENDPOINT } from '../lib/api'
import { useDispatch } from 'react-redux';
import { userLoggedInDetails } from "../redux/slice/UserSlice"
import { LoaderCircle, ShoppingBag } from 'lucide-react';
function AuthProvider({ children }) {


    const [loading, setLoading] = useState(false)
    const dispatch = useDispatch();
    useEffect(() => {
        const fecther = async () => {
            try {
                setLoading(true)
                const resp = await api.get(ENDPOINT.profile)
                if (resp.data.status === "success") {
                    console.log("profile: ", resp.data.user)
                    const dis = dispatch(userLoggedInDetails(resp.data.user))
                }
            } catch (err) {
                toast.error(err.response?.data?.message || err.message);
            }
            finally {
                setLoading(false)
            }
        }
        fecther()
    }, [dispatch])

    if (loading)
        return (
            <>
<div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white dark:bg-[#0b0b14]">

      <div className="relative flex items-center justify-center">
        <div className="absolute h-32 w-32 rounded-full bg-purple-400/20 blur-3xl animate-pulse" />

        <div className="animate-shopkart-zoom relative flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-blue-500 shadow-lg shadow-purple-500/25">
          <ShoppingBag
            size={38}
            strokeWidth={1.8}
            className="text-white"
          />
        </div>
      </div>

      <h1 className="mt-7 text-3xl font-bold tracking-tight">
        <span className="bg-gradient-to-r from-violet-600 to-blue-500 bg-clip-text text-transparent">
          ShopKart
        </span>
      </h1>

      <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
        Making shopping easier...
      </p>

      <div className="mt-5 flex items-center gap-1.5">
        {[0, 1, 2].map((dot) => (
          <span
            key={dot}
            className="h-1.5 w-1.5 rounded-full bg-violet-500 animate-bounce"
            style={{ animationDelay: `${dot * 150}ms` }}
          />
        ))}
      </div>
    </div>
            </>
        )

    return (
        <>
            {children}
        </>
    )
}

export default AuthProvider

import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'
import { api, ENDPOINT } from '../lib/api'
import { useDispatch } from 'react-redux';
import {userLoggedInDetails} from "../redux/slice/UserSlice"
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
                  const dis =  dispatch(userLoggedInDetails(resp.data.user))
                }
            } catch (err) {
                toast.error(err.response?.data?.message || err.message);
            }
            finally{
                setLoading(false)
            }
        }
        fecther()
    }, [dispatch])

    if(loading)
        return(
    <>
    loading...
    </>
        )

    return (
        <>
{children}
        </>
    )
}

export default AuthProvider

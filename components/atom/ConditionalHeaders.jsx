import React from 'react'
import Header from "../layout/Header"

import { usePathname } from 'next/navigation'
function ConditionalHeaders() {

const pathname = usePathname();

const hideHeader = pathname.startsWith("/admin") || ["/login","/signup","/forgetPassword"].includes(pathname);

if(hideHeader) return null

  return (
    <>
    
    <Header/>
    </>
  )
}

export default ConditionalHeaders
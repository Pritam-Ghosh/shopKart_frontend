import React from 'react'
import Footer from "../layout/Footer"

import { usePathname } from 'next/navigation'
function ConditionalHeaders() {

const pathname = usePathname();

const hideHeader = pathname.startsWith("/admin") || ["/login","/signup","/forgetPassword"].includes(pathname);

if(hideHeader) return null

  return (
    <>
    
    <Footer/>
    </>
  )
}

export default ConditionalHeaders
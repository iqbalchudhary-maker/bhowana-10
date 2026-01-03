import React from 'react'
import Link from "next/link"
const Navbar = () => {
  return (
    <div className="flex gap-6 bg-green-500">
        <img className="w-24 h-24 md:w-20 md:h-15 md:rounded-null " src="/logo.jpeg" alt="" width="384" height="512"/>
        
        <Link href="/">Home</Link>
        <Link href="/about">About Us</Link>
        <Link href="/contact">Contact us</Link>
        <Link href="/courses">Courses we Offered</Link>



    </div>
  )
}

export default Navbar
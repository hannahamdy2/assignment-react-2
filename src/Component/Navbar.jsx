import React from 'react'
import { NavLink } from 'react-router-dom'

export default function Navbar() {
  return <>
    <nav className='py-10'>
      <div className="container">
        <div className='flex justify-between'>
          <h2 className='text-3xl text-white font-bold ps-20'>START FRAMEWORK</h2>
          <ul className='flex space-x-6 text-white font-medium pe-40 pt-2.5'>
            <li>
              <NavLink to="/about">
                ABOUT
              </NavLink>
            </li>
            <li>
              <NavLink to="/portfolio" >
                PORTFOLIO
              </NavLink>
            </li>
            <li>
              <NavLink to="/contact">
                CONTACT
              </NavLink>
            </li>
          </ul>
        </div>
      </div>

    </nav>






  </>
}

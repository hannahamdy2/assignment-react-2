import React from 'react'

export default function About() {
  return <>
    <div className='about'>
      <div className='text-center text-white pt-36 pb-50'>
        <h2 className='text-4xl font-bold'> ABOUT COMPONENT</h2>
        <div className="diveder flex justify-center align-middle pt-5 gap-2">
          <div className="line"></div>
          <div className=' icon text-white'>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6 ">
              <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005Z" clipRule="evenodd" />
            </svg>
          </div>
          <div className="line"></div>
        </div>
        <div className='flex gap-3 pt-3'>
          <p>
            Freelancer is a free bootstrap theme created by Route. The download
            includes the complete source files including HTML, CSS, and JavaScript
            as well as optional SASS stylesheets for easy customization.
          </p>
          <p>
            Freelancer is a free bootstrap theme created by Route. The download
            includes the complete source files including HTML, CSS, and JavaScript
            as well as optional SASS stylesheets for easy customization.
          </p>
        </div>
      </div>
    </div>


  </>
}

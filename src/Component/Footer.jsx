import React from 'react'

export default function Footer() {
  return <>

    <footer className="footer-section">
      <div className="max-w-8xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between gap-8 mb-8">
          <div className=" text-center pl-15">
            <h3 className="text-3xl font-medium mb-3">LOCATION</h3>
            <p>2215 John Daniel Drive</p>
            <p>Clark, MO 65243</p>
          </div>
          <div className="text-center md:text-center flex-1 pl-27">
            <h3 className="text-3xl font-medium mb-3">AROUND THE WEB</h3>
            <div className="social-icons gap-4">
              <span className=' inline-flex items-center justify-center w-10 h-10 rounded-full border-1 border-white text-white' class="[&>svg]:h-5 [&>svg]:w-5">
                <svg className='size-5' 
                  xmlns="http://www.w3.org/2000/svg"
                  fill="currentColor"
                  viewBox="0 0 320 512">
                  <path
                    d="M80 299.3V512H196V299.3h86.5l18-97.8H196V166.9c0-51.7 20.3-71.5 72.7-71.5c16.3 0 29.4 .4 37 1.2V7.9C291.4 4 256.4 0 236.2 0C129.3 0 80 50.5 80 159.4v42.1H14v97.8H80z" />
                </svg>
              </span>
              <span className=' inline-flex items-center justify-center w-10 h-10 rounded-full border-1 border-white text-white' class="[&>svg]:h-5 [&>svg]:w-5">
                <svg className='size-5'
                  xmlns="http://www.w3.org/2000/svg"
                  fill="currentColor"
                  viewBox="0 0 448 512">

                  <path
                    d="M100.3 448H7.4V148.9h92.9zM53.8 108.1C24.1 108.1 0 83.5 0 53.8a53.8 53.8 0 0 1 107.6 0c0 29.7-24.1 54.3-53.8 54.3zM447.9 448h-92.7V302.4c0-34.7-.7-79.2-48.3-79.2-48.3 0-55.7 37.7-55.7 76.7V448h-92.8V148.9h89.1v40.8h1.3c12.4-23.5 42.7-48.3 87.9-48.3 94 0 111.3 61.9 111.3 142.3V448z" />
                </svg>
              </span>
              <span className='inline-flex items-center justify-center w-10 h-10 rounded-full border-1 border-white text-white' class="[&>svg]:h-5 [&>svg]:w-5">
                <svg className='size-5'
                  xmlns="http://www.w3.org/2000/svg"
                  fill="currentColor"
                  viewBox="0 0 448 512">
                  <path
                    d="M100.3 448H7.4V148.9h92.9zM53.8 108.1C24.1 108.1 0 83.5 0 53.8a53.8 53.8 0 0 1 107.6 0c0 29.7-24.1 54.3-53.8 54.3zM447.9 448h-92.7V302.4c0-34.7-.7-79.2-48.3-79.2-48.3 0-55.7 37.7-55.7 76.7V448h-92.8V148.9h89.1v40.8h1.3c12.4-23.5 42.7-48.3 87.9-48.3 94 0 111.3 61.9 111.3 142.3V448z" />
                </svg>
              </span>
              <span className='inline-flex items-center justify-center w-10 h-10 rounded-full border-1 border-white text-white' class="[&>svg]:h-5 [&>svg]:w-5">
                <svg className='size-5'
                  xmlns="http://www.w3.org/2000/svg"
                  fill="currentColor"
                  viewBox="0 0 448 512">
                  <path
                    d="M100.3 448H7.4V148.9h92.9zM53.8 108.1C24.1 108.1 0 83.5 0 53.8a53.8 53.8 0 0 1 107.6 0c0 29.7-24.1 54.3-53.8 54.3zM447.9 448h-92.7V302.4c0-34.7-.7-79.2-48.3-79.2-48.3 0-55.7 37.7-55.7 76.7V448h-92.8V148.9h89.1v40.8h1.3c12.4-23.5 42.7-48.3 87.9-48.3 94 0 111.3 61.9 111.3 142.3V448z" />
                </svg>
              </span>
            </div>
          </div>

          <div className="text-center md:text-left flex-1">
            <h3 className="text-3xl font-medium mb-3 text-center">ABOUT FREELANCER</h3>
            <p className='text-center'>
              Freelance is a free to use, licensed Bootstrap theme <br className="hidden md:inline" />
              created by Route
            </p>
          </div>

        </div>
        <div class="copyright-bg text-center">
          <p>Copyright © Your Website 2021</p>
        </div>
      </div>
    </footer>

  </>
}

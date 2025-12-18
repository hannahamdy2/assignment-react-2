import React from 'react'
import port1 from '../assets/images/port1.png'
import port2 from '../assets/images/port2.png'
import port3 from '../assets/images/port3.png'
export default function Portfolio() {
  return <>
    <div className="portfolio max-w-6xl mx-auto px-4 py-12">
      <h2 className="text-4xl font-bold text-center mb-6">PORTFOLIO COMPONENT</h2>
      <div className="flex items-center justify-center gap-3 mb-5">
        <div className="linee h-px w-16"></div>
        <div className="iconn">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-5 ">
            <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005Z" clipRule="evenodd" />
          </svg>
        </div>
        <div className="linee h-px"></div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <div className="relative group">
          <div className="flex justify-center items-center">
            <img src={port1} alt="" className="w-80 object-cover rounded-md" />
          </div>
          <div className="overlay">
            <div className="plus">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="size-30">
                <path d="M10.75 4.75a.75.75 0 0 0-1.5 0v4.5h-4.5a.75.75 0 0 0 0 1.5h4.5v4.5a.75.75 0 0 0 1.5 0v-4.5h4.5a.75.75 0 0 0 0-1.5h-4.5v-4.5Z" />
              </svg>
            </div>
          </div>
        </div>

        <div className="relative group">
          <div className="flex justify-center items-center">
            <img src={port2} alt="Cake Slice" className="w-80 object-cover rounded-md" />
          </div>
          <div className="overlay ">
            <div className="plus">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="size-30">
                <path d="M10.75 4.75a.75.75 0 0 0-1.5 0v4.5h-4.5a.75.75 0 0 0 0 1.5h4.5v4.5a.75.75 0 0 0 1.5 0v-4.5h4.5a.75.75 0 0 0 0-1.5h-4.5v-4.5Z" />
              </svg>
            </div>

          </div>
        </div>

        <div className="relative group">
          <div className="flex justify-center items-center">
            <img src={port3} alt="Circus Tent" className="w-80 object-cover rounded-md" />
          </div>
          <div className="overlay">
             <div className="plus">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="size-30">
                <path d="M10.75 4.75a.75.75 0 0 0-1.5 0v4.5h-4.5a.75.75 0 0 0 0 1.5h4.5v4.5a.75.75 0 0 0 1.5 0v-4.5h4.5a.75.75 0 0 0 0-1.5h-4.5v-4.5Z" />
              </svg>
            </div>

          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="row relative group">
          <div className="flex justify-center items-center">
            <img src={port1} alt="Log Cabin 2" className="w-80 object-cover rounded-md" />
          </div>
          <div className="overlay">
             <div className="plus">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="size-30">
                <path d="M10.75 4.75a.75.75 0 0 0-1.5 0v4.5h-4.5a.75.75 0 0 0 0 1.5h4.5v4.5a.75.75 0 0 0 1.5 0v-4.5h4.5a.75.75 0 0 0 0-1.5h-4.5v-4.5Z" />
              </svg>
            </div>

          </div>
        </div>

        <div className=" relative group">
          <div className="flex justify-center items-center">
            <img src={port2} alt="Cake Slice 2" className="w-80 object-cover rounded-md" />
          </div>
          <div className="overlay">
            <div className="plus">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="size-30">
                <path d="M10.75 4.75a.75.75 0 0 0-1.5 0v4.5h-4.5a.75.75 0 0 0 0 1.5h4.5v4.5a.75.75 0 0 0 1.5 0v-4.5h4.5a.75.75 0 0 0 0-1.5h-4.5v-4.5Z" />
              </svg>
            </div>
          </div>
        </div>

        <div className=" relative group">
          <div className="flex justify-center items-center">
            <img src={port3} alt="Circus Tent 2" className="w-80 object-cover rounded-md" />
          </div>
          <div className="overlay">
            <div className="plus">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="size-30">
                <path d="M10.75 4.75a.75.75 0 0 0-1.5 0v4.5h-4.5a.75.75 0 0 0 0 1.5h4.5v4.5a.75.75 0 0 0 1.5 0v-4.5h4.5a.75.75 0 0 0 0-1.5h-4.5v-4.5Z" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>

  </>
}

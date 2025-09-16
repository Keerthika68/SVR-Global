import React from 'react'
import Contactform from "../Form/Contactform";

const form = () => {
  return (
    <div>
         <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-12">
          {/*left image*/}
                <div className="w-full lg:w-1/2">
        <img
          src="/logo/contact.png"
          alt="Team Collaboration"
          className="w-full h-auto max-h-[600px]  object-cover"
        />
      </div>
      {/*Right side form*/}
       <div className="w-full lg:w-1/2">
         
          <Contactform/>
        
        </div>


        </div>
        </div>
    </div>
  )
}

export default form
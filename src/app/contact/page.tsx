import React from 'react'

const page = () => {
  return (
    <div>
      <figure className="md:flex bg-green-100 rounded-xl p-8 md:p-0 dark:bg-slate-800">
  <img className="w-24 h-24 md:w-48 md:h-auto md:rounded-full rounded-full mx-auto" src="/pr.jpg" alt="" width="384" height="512"/>
  <div className="pt-6 md:p-8 text-center md:text-left space-y-4">
    <blockquote>
      <p className="text-lg font-medium">
        “Contact us on follwoing numbers <br />
        03010637955 <br />
        03454776617


      </p>
    </blockquote>
    <figcaption className="font-medium">
      <div className="text-sky-500 dark:text-sky-400">
        Ghulam Abbas Bhatti
      </div>
      <div className="text-slate-700 dark:text-slate-500">
        Principal uswa college 
      </div>
    </figcaption>
  </div>
</figure>





    </div>
  )
}

export default page
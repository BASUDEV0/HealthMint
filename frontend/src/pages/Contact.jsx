import React from 'react'

const Contact = () => {
  return (
    <section className="px-4 md:px-16 lg:px-24 xl:px-32 w-full">
      <p className="text-center font-medium text-green-600 px-10 py-2 rounded-full bg-950/70 border border-blue-800 w-max mx-auto">Contact</p>
      <h3 className="text-3xl font-semibold text-white text-center mx-auto mt-4">Reach out to us</h3>
      <p className="text-gary-400 text-center mt-2 max-w-md mx-auto">We’re here to help you with all your healthcare needs. Whether you have questions about booking an appointment, our support team is ready to assist you.</p>

      <form className="grid sm:grid-cols-2 gap-3 sm:gap-5 max-w-2xl mx-auto mt-16 w-full ">
        <div>
          <p className="mb-2 font-medium">Your name</p>
          <div className="flex items-center pl-3 rounded-lg overflow-hidden border border-slate-700 focus-within:border-blue-500">
           
            <input placeholder="Enter your name" className="w-full p-3 bg-transparent outline-none" type="text" name="name" />
          </div>
        </div>
        <div>
          <p className="mb-2 font-medium">Email id</p>
          <div className="flex items-center pl-3 rounded-lg overflow-hidden border border-slate-700 focus-within:border-blue-500">
            <input placeholder="Enter your email" className="w-full p-3 bg-transparent outline-none" type="email" name="email" />
          </div>
        </div>
        <div className="sm:col-span-2">
          <p className="mb-2 font-medium">Message</p>
          <textarea name="message" rows="8" placeholder="Enter your message" className="focus:border-blue-500 resize-none w-full p-3 bg-transparent outline-none rounded-lg overflow-hidden border border-slate-700"></textarea>
        </div>
        <button className="w-max flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-10 py-3 rounded-full">
          Submit
        </button>
      </form>
    </section>
  )
}

export default Contact
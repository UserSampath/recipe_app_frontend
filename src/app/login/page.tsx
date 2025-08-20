import React from 'react'

const Page = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="w-full max-w-sm px-9 py-12 bg-white shadow-md rounded-2xl">
        <div className="text-3xl font-bold text-center mb-6">Recipe App</div>

        <div className="flex gap-5 justify-center mb-8">
          <div>
            <div className="mx-2 font-semibold ">Login</div>
            <div className="h-1 w-full bg-indigo-900 rounded-2xl scale-y-50 mt-1"></div>
          </div>
          <div>
            <div className="mx-2 font-semibold text-gray-600">Register</div>
          </div>
        </div>

        <form className="flex flex-col gap-4">
          <div>
            <label htmlFor="email" className="block mb-1 font-medium">
              Email
            </label>
            <input
              id="email"
              type="text"
              placeholder="Email"
              className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-1 focus:ring-indigo-900"
            />
          </div>

          <div>
            <label htmlFor="password" className="block mb-1 font-medium">
              Password
            </label>
            <input
              id="password"
              type="password"
              placeholder="Password"
              className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-1 focus:ring-indigo-900"
            />
          </div>

          <button
            type="submit"
            className="bg-indigo-900 text-white rounded-xl p-2 hover:bg-indigo-700 transition duration-300"
          >
            Log in
          </button>
        </form>

        <div className='mt-4 text-center text-gray-800'>
            Don't have an account? <span className='text-violet-600 font-semibold cursor-pointer'>Register</span> 
        </div>
      </div>
    </div>
  )
}

export default Page

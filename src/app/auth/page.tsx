"use client"
import React, { useState, ChangeEvent, FormEvent } from 'react'

interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}

const Page = () => {
  const [isLoginActive, setIsLoginActive] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    firstName: '',
    lastName: '',
    email: '',
    password: ''
  });

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Handle form submission here
    console.log(formData);
  };

  const handleLoginSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Handle login submission here
    console.log('Login data:', { email: formData.email, password: formData.password });
  };

  return (<>
     <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="w-full max-w-md p-9 bg-white shadow-md rounded-2xl">
        <div className="text-3xl font-bold text-center mb-6">Recipe App</div>

        <div className="flex gap-5 justify-center mb-8">
          <div>
            <div 
              className={`mx-2 font-semibold cursor-pointer ${isLoginActive ? 'text-gray-600' : ''}`}
              onClick={() => setIsLoginActive(true)}
            >
              Login
            </div>
            {isLoginActive && (
              <div className="h-1 w-full bg-indigo-900 rounded-2xl scale-y-50 mt-1"></div>
            )}
          </div>
          <div>
            <div 
              className={`mx-2 font-semibold cursor-pointer ${!isLoginActive ? 'text-gray-600' : ''}`}
              onClick={() => setIsLoginActive(false)}
            >
              Register
            </div>
            {!isLoginActive && (
              <div className="h-1 w-full bg-indigo-900 rounded-2xl scale-y-50 mt-1"></div>
            )}
          </div>
        </div>

        {isLoginActive ? (
          // Login Form
          <form className="flex flex-col gap-4" onSubmit={handleLoginSubmit}>
            <div>
              <label htmlFor="login-email" className="block mb-1 font-medium">
                Email
              </label>
              <input
                id="login-email"
                name="email"
                type="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleInputChange}
                className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-1 focus:ring-indigo-900"
                required
              />
            </div>

            <div>
              <label htmlFor="login-password" className="block mb-1 font-medium">
                Password
              </label>
              <input
                id="login-password"
                name="password"
                type="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleInputChange}
                className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-1 focus:ring-indigo-900"
                required
              />
            </div>

            <button
              type="submit"
              className="bg-indigo-900 text-white rounded-xl p-2 hover:bg-indigo-700 transition duration-300"
            >
              Log in
            </button>
          </form>
        ) : (
          // Register Form
          <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
            <div className="flex gap-3">
              <div className="flex-1">
                <label htmlFor="firstName" className="block mb-1 font-medium">
                  First Name
                </label>
                <input
                  id="firstName"
                  name="firstName"
                  type="text"
                  placeholder="First Name"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-1 focus:ring-indigo-900"
                  required
                />
              </div>
              <div className="flex-1">
                <label htmlFor="lastName" className="block mb-1 font-medium">
                  Last Name
                </label>
                <input
                  id="lastName"
                  name="lastName"
                  type="text"
                  placeholder="Last Name"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-1 focus:ring-indigo-900"
                  required
                />
              </div>
            </div>

            <div>
              <label htmlFor="reg-email" className="block mb-1 font-medium">
                Email
              </label>
              <input
                id="reg-email"
                name="email"
                type="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleInputChange}
                className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-1 focus:ring-indigo-900"
                required
              />
            </div>

            <div>
              <label htmlFor="reg-password" className="block mb-1 font-medium">
                Password
              </label>
              <input
                id="reg-password"
                name="password"
                type="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleInputChange}
                className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-1 focus:ring-indigo-900"
                required
              />
            </div>

            <button
              type="submit"
              className="bg-indigo-900 text-white rounded-xl p-2 hover:bg-indigo-700 transition duration-300"
            >
              Register
            </button>
          </form>
        )}

        <div className='mt-4 text-center text-gray-800'>
          {isLoginActive ? (
            <>Don't have an account? <span className='text-violet-600 font-semibold cursor-pointer' onClick={() => setIsLoginActive(false)}>Register</span></>
          ) : (
            <>Already have an account? <span className='text-violet-600 font-semibold cursor-pointer' onClick={() => setIsLoginActive(true)}>Login</span></>
          )}
        </div>
      </div>
    </div>
  </>
 
  )
}

export default Page
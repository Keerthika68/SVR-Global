'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function AuthForm({ type }) {
  const router = useRouter();
  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    email: '',
    password: '',
    phone_no: '',
    otp_type: 'email',
    org_type: 'svr',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    router.push('/otp');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-md sm:max-w-lg bg-white mb-5 p-6 sm:p-10 rounded-lg shadow-md relative">
        <button
          onClick={() => router.push('/')}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 sm:h-6 sm:w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="text-center mb-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
            {type === 'login' ? 'Login' : 'Create account'}
          </h2>
          <p className="mt-2 text-sm sm:text-base text-gray-600">
            {type === 'login' ? 'Access your SVR dashboard' : 'Join SVR Global Solutions'}
          </p>
        </div>

        <form className="space-y-4" onSubmit={handleSubmit}>
          {type === 'register' && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="first_name" className="block text-sm font-medium text-gray-700">First Name</label>
                  <input
                    id="first_name"
                    name="first_name"
                    type="text"
                    required
                    className="mt-1 block w-full px-3 py-2 border text-black border-gray-300 rounded-md"
                    value={formData.first_name}
                    onChange={handleChange}
                  />
                </div>

                <div>
                  <label htmlFor="last_name" className="block text-sm font-medium text-gray-700">Last Name</label>
                  <input
                    id="last_name"
                    name="last_name"
                    type="text"
                    required
                    className="mt-1 block w-full px-3 py-2 border text-black border-gray-300 rounded-md"
                    value={formData.last_name}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="phone_no" className="block text-sm font-medium text-gray-700">Phone Number</label>
                <input
                  id="phone_no"
                  name="phone_no"
                  type="tel"
                  required
                  className="mt-1 block w-full px-3 py-2 border text-black border-gray-300 rounded-md"
                  value={formData.phone_no}
                  onChange={handleChange}
                />
              </div>

              <div>
                <label htmlFor="otp_type" className="block text-sm font-medium text-gray-700">OTP Type</label>
                <select
                  id="otp_type"
                  name="otp_type"
                  value={formData.otp_type}
                  onChange={handleChange}
                  className="mt-1 block w-full px-3 py-2 border text-black border-gray-300 rounded-md"
                >
                  <option value="email">Email</option>
                  <option value="phone_no">Phone Number</option>
                </select>
              </div>
            </>
          )}

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              required
              className="mt-1 block w-full px-3 py-2 border text-black border-gray-300 rounded-md"
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          {type === 'register' && (
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700">Password</label>
              <input
                id="password"
                name="password"
                type="password"
                required
                className="mt-1 block w-full px-3 py-2 border text-black border-gray-300 rounded-md"
                value={formData.password}
                onChange={handleChange}
              />
            </div>
          )}

          <button
            type="submit"
            className="w-full py-2 px-4 text-sm sm:text-base font-medium text-black bg-greeny rounded-md transition duration-150"
          >
            {type === 'login' ? 'Login' : 'Register'}
          </button>
        </form>

        <div className="mt-6 text-center">
          <Link href={type === 'login' ? '/register' : '/login'} className="text-sm text-black hover:text-greeny">
            {type === 'login' ? 'Need an account? Register' : 'Already have an account? Login'}
          </Link>
        </div>
      </div>
    </div>
  );
}

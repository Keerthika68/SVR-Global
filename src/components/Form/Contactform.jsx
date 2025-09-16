'use client';

import React, { useState } from 'react';
import Button from '@/components/button/page';

const Contactform = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [phone, setPhone] = useState('');
  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const validateForm = () => {
    const newErrors = {};
    let isValid = true;

    if (!name) {
      newErrors.name = 'Please fill out the required field';
      isValid = false;
    } else if (!/^[a-zA-Z\s.]+$/.test(name)) {
      newErrors.name = 'Name should accept only alphabets, spaces, and dots';
      isValid = false;
    }

    if (!email) {
      newErrors.email = 'Please fill out the required field';
      isValid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Please Enter the email id with proper format';
      isValid = false;
    } else if (email.split('@')[1]?.length > 50) {
      newErrors.email = "Domain name can't exceed 50 characters";
      isValid = false;
    } else if (email.length > 50) {
      newErrors.email = "Email Address can't exceed 50 Characters";
      isValid = false;
    }

    if (!phone) {
      newErrors.phone = 'Please fill out the required field';
      isValid = false;
    } else if (!/^\+?[0-9\s]*$/.test(phone)) {
      newErrors.phone = 'Invalid phone number';
      isValid = false;
    } else if (!/^\+\d/.test(phone)) {
      newErrors.phone = 'Please enter the phone number with country code';
      isValid = false;
    }

    if (!message) {
      newErrors.message = 'Please fill out the required field';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    const form = {
      name,
      email,
      subject,
      description: message,
      contact_number: phone,
    };

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_BASE_URL_FORM}/blog/contact/form`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Api-Key': process.env.NEXT_PUBLIC_CONTACT_API_KEY,
            'Classification-Id': process.env.NEXT_PUBLIC_CLASSIFICATION_ID,
          },
          body: JSON.stringify(form),
        }
      );

      const data = await response.json();

      if (response.ok) {
        setSuccessMessage(
          data.msg || 'We received your request, we will get in touch with you soon.'
        );
        setName('');
        setEmail('');
        setSubject('');
        setMessage('');
        setPhone('');
        setErrors({});
        setTimeout(() => setSuccessMessage(''), 5000);
      } else {
        setErrorMessage(data.message || 'There was an error submitting the form.');
      }
    } catch (error) {
      console.error('Unexpected error:', error);
      setErrorMessage('An unexpected error occurred.');
    }
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <div className="flex flex-col lg:flex-row bg-gray-50 rounded-2xl shadow-lg overflow-hidden mt-8 w-full">
        <div className="w-full p-8 bg-gray-100">
          <h2 className="text-2xl font-bold mb-6 text-gray-800">Send A Message</h2>
          <form className="space-y-5" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700">Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Full Name"
                className="mt-1 w-full rounded-sm border-l-2 border-orange-300 p-3 text-sm bg-orange-50"
                required
              />
              {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email Address"
                className="mt-1 w-full rounded-sm border-l-2 border-orange-300 p-3 text-sm bg-orange-50"
                required
              />
              {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
            </div>

            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-gray-700">Phone</label>
              <input
                type="text"
                id="contact_number"
                name="contact_number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="phone number"
                className="mt-1 w-full rounded-sm border-l-2 border-orange-300 p-3 text-sm bg-orange-50"
                required
              />
              {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
            </div>

            <div>
              <label htmlFor="subject" className="block text-sm font-medium text-gray-700">Subject</label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Subject"
                className="mt-1 w-full rounded-sm border-l-2 border-orange-300 p-3 text-sm bg-orange-50"
              />
              {errors.subject && <p className="text-red-500 text-sm mt-1">{errors.subject}</p>}
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-700">Message</label>
              <textarea
                id="message"
                name="message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={4}
                placeholder="Your Message"
                className="mt-1 w-full rounded-sm border-l-2 border-orange-300 p-3 text-sm bg-orange-50"
                required
              />
              {errors.message && <p className="text-red-500 text-sm mt-1">{errors.message}</p>}
            </div>

            <div className="w-full pt-3 mt-2 flex justify-center bg-gray-400 rounded-md">
              <Button text="Submit Now" size="medium" />
            </div>
          </form>

          {successMessage && <p className="mt-4 text-green-600 font-medium">{successMessage}</p>}
          {errorMessage && <p className="mt-4 text-red-600 font-medium">{errorMessage}</p>}
        </div>
      </div>
    </div>
  );
};

export default Contactform;

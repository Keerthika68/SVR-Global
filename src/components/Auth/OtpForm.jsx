'use client';
import { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';

export default function OtpForm() {
  const router = useRouter();
  const [otp, setOtp] = useState(Array(6).fill(''));
  const inputRefs = useRef([]);

  const handleChange = (index, value) => {
    if (/^\d?$/.test(value)) {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);

      if (value !== '' && index < 5) {
        inputRefs.current[index + 1]?.focus();
      }
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === 'ArrowLeft' && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === 'ArrowRight' && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    const pasted = e.clipboardData.getData('text').slice(0, 6);
    if (/^\d{6}$/.test(pasted)) {
      setOtp(pasted.split(''));
      inputRefs.current[5]?.focus();
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('OTP Entered:', otp.join(''));
    router.push('/'); // or next step
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="bg-white p-6 sm:p-8 rounded-lg shadow-md w-full max-w-sm text-center">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-3">Enter OTP</h2>
        <p className="text-sm sm:text-base text-gray-600 mb-5">Please enter the 6-digit OTP sent to your email</p>
        <form onSubmit={handleSubmit} onPaste={handlePaste} className="space-y-6">
          <div className="flex justify-between gap-2 sm:gap-3">
            {otp.map((digit, index) => (
              <input
                key={index}
                id={`otp-${index}`}
                type="text"
                inputMode="numeric"
                autoComplete="one-time-code"
                maxLength={1}
                value={digit}
                ref={(el) => (inputRefs.current[index] = el)}
                onChange={(e) => handleChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(e, index)}
                className="w-10 sm:w-12 h-10 sm:h-12 text-center border border-gray-300 rounded text-black text-lg focus:outline-none focus:ring-2 focus:ring-greeny"
                aria-label={`OTP digit ${index + 1}`}
              />
            ))}
          </div>
          <button
            type="submit"
            className="w-full bg-greeny  text-black py-2 rounded font-medium transition"
          >
            Verify OTP
          </button>
        </form>
      </div>
    </div>
  );
}


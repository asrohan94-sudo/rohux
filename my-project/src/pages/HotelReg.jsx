import React, { useState } from 'react';
import { assets, cities } from '../assets/assets';

const HotelReg = ({ setShowReg }) => {
  // State to manage form data
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    city: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Hotel Data Submitted:", formData);
    // Add your API call logic here
  };

  return (
    <div className='fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-sm'>
      <form 
        onSubmit={handleSubmit}
        className='flex bg-white rounded-xl max-w-4xl max-md:mx-4 overflow-hidden shadow-2xl'
      >
        {/* Left Side Image - Hidden on mobile */}
        <img 
          src={assets.regImage} 
          alt="registration" 
          className='w-1/2 object-cover hidden md:block' 
        />

        {/* Right Side Form */}
        <div className='relative flex flex-col items-center md:w-1/2 p-8 md:p-12'>
          {/* Close Button */}
          <img 
            onClick={() => setShowReg(false)}
            src={assets.closeIcon} 
            alt="close" 
            className='absolute top-4 right-4 h-5 w-5 cursor-pointer hover:scale-110 transition-transform' 
          />

          <h2 className='text-2xl font-semibold mt-4 text-gray-800'>Register Your Hotel</h2>
          <p className='text-gray-500 text-sm mb-6'>Join our network and reach more guests.</p>

          <div className='w-full space-y-4'>
            {/* Hotel Name */}
            <div>
              <label htmlFor="name" className='block font-medium text-gray-600 text-sm'>Hotel Name</label>
              <input 
                type="text" 
                id="name"
                placeholder='Grand Plaza' 
                className='border border-gray-300 rounded-lg w-full px-3 py-2 mt-1 focus:ring-2 focus:ring-indigo-500 outline-none transition-all'
                required 
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
            </div>

            {/* Phone */}
            <div>
              <label htmlFor="phone" className='block font-medium text-gray-600 text-sm'>Phone Number</label>
              <input 
                type="tel" 
                id="phone"
                placeholder='+1 (555) 000-0000' 
                className='border border-gray-300 rounded-lg w-full px-3 py-2 mt-1 focus:ring-2 focus:ring-indigo-500 outline-none transition-all'
                required 
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
              />
            </div>

            {/* Address */}
            <div>
              <label htmlFor="address" className='block font-medium text-gray-600 text-sm'>Address</label>
              <input 
                type="text" 
                id="address"
                placeholder='123 Main St' 
                className='border border-gray-300 rounded-lg w-full px-3 py-2 mt-1 focus:ring-2 focus:ring-indigo-500 outline-none transition-all'
                required 
                onChange={(e) => setFormData({...formData, address: e.target.value})}
              />
            </div>

            {/* City Selection */}
            <div className='w-full'>
              <label htmlFor="city" className='block font-medium text-gray-600 text-sm'>City</label>
              <select 
                id="city" 
                className='border border-gray-300 rounded-lg w-full px-3 py-2 mt-1 focus:ring-2 focus:ring-indigo-500 outline-none transition-all cursor-pointer'
                required
                onChange={(e) => setFormData({...formData, city: e.target.value})}
              >
                <option value="">Select City</option>
                {cities.map((city) => (
                  <option key={city} value={city}>{city}</option>
                ))}
              </select>
            </div>
          </div>

          <button 
            type="submit"
            className='w-full mt-8 bg-indigo-600 hover:bg-indigo-700 transition-colors text-white font-medium py-3 rounded-lg shadow-md active:scale-[0.98]'
          >
            Register Now
          </button>
        </div>
      </form>
    </div>
  );
};

export default HotelReg;
import React from 'react'
import Container from './Container'
import { TbLeaf, TbBolt, TbShieldLock } from 'react-icons/tb'

const WhyChooseUs = () => {
  return (
    <div className='bg-white py-16'>
      <Container>
        <div className='grid grid-cols-1 sm:grid-cols-3 gap-10'>

          <div className='flex flex-col items-center text-center group'>
            <div className='w-20 h-20 bg-green-50 rounded-3xl flex items-center justify-center mb-4 group-hover:bg-green-500 transition-colors duration-300'>
              <TbLeaf className='text-4xl text-green-500 group-hover:text-white transition-colors duration-300' />
            </div>
            <h3 className='text-lg font-bold text-gray-900'>Fresh Products</h3>
            <p className='text-gray-500 text-sm mt-2'>Hand-picked from certified organic farms every single morning.</p>
          </div>

          <div className='flex flex-col items-center text-center group'>
            <div className='w-20 h-20 bg-green-50 rounded-3xl flex items-center justify-center mb-4 group-hover:bg-green-500 transition-colors duration-300'>
              <TbBolt className='text-4xl text-green-500 group-hover:text-white transition-colors duration-300' />
            </div>
            <h3 className='text-lg font-bold text-gray-900'>Fast Delivery</h3>
            <p className='text-gray-500 text-sm mt-2'>Express 2-hour delivery available across major cities in Bangladesh.</p>
          </div>

          <div className='flex flex-col items-center text-center group'>
            <div className='w-20 h-20 bg-green-50 rounded-3xl flex items-center justify-center mb-4 group-hover:bg-green-500 transition-colors duration-300'>
              <TbShieldLock className='text-4xl text-green-500 group-hover:text-white transition-colors duration-300' />
            </div>
            <h3 className='text-lg font-bold text-gray-900'>Secure Payment</h3>
            <p className='text-gray-500 text-sm mt-2'>Safe payments via bKash, Nagad, or Credit Cards with SSL encryption.</p>
          </div>

        </div>
      </Container>
    </div>
  )
}

export default WhyChooseUs
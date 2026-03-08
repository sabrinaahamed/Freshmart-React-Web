import React from 'react'
import Container from './Container'
import { IoLocationOutline, IoCallOutline, IoMailOutline } from 'react-icons/io5'
import logo from '../../public/logo.PNG'

const Footer = () => {
  return (
    <footer className='bg-white border-t border-gray-200 pt-16 pb-8'>
      <Container>
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12'>

          <div className='text-center sm:text-left'>
            <img src={logo} alt="logo" className=' w-auto mb-4 mx-auto sm:mx-0' />
            <p className='text-gray-500 text-sm leading-relaxed'>
              Leading organic grocery eCommerce in Bangladesh. We believe in healthy living through high-quality farm-fresh produce.
            </p>
          </div>

          <div className='text-center sm:text-left'>
            <h4 className='font-bold text-gray-900 mb-4'>Quick Links</h4>
            <ul className='space-y-3'>
              <li><a href="#" className='text-gray-500 hover:text-green-500 text-sm transition-colors'>About Us</a></li>
              <li><a href="#" className='text-gray-500 hover:text-green-500 text-sm transition-colors'>Delivery Info</a></li>
              <li><a href="#" className='text-gray-500 hover:text-green-500 text-sm transition-colors'>Privacy Policy</a></li>
              <li><a href="#" className='text-gray-500 hover:text-green-500 text-sm transition-colors'>Terms & Conditions</a></li>
            </ul>
          </div>

          <div className='text-center sm:text-left'>
            <h4 className='font-bold text-gray-900 mb-4'>Support</h4>
            <ul className='space-y-3'>
              <li><a href="#" className='text-gray-500 hover:text-green-500 text-sm transition-colors'>My Account</a></li>
              <li><a href="#" className='text-gray-500 hover:text-green-500 text-sm transition-colors'>Track Order</a></li>
              <li><a href="#" className='text-gray-500 hover:text-green-500 text-sm transition-colors'>Customer Service</a></li>
              <li><a href="#" className='text-gray-500 hover:text-green-500 text-sm transition-colors'>Returns & Refunds</a></li>
            </ul>
          </div>

          <div className='text-center sm:text-left'>
            <h4 className='font-bold text-gray-900 mb-4'>Contact Us</h4>
            <ul className='space-y-3'>
              <li className='flex items-center gap-2 text-gray-500 text-sm justify-center sm:justify-start'>
                <IoLocationOutline className='text-green-500 flex-shrink-0' /> Dhaka, Bangladesh
              </li>
              <li className='flex items-center gap-2 text-gray-500 text-sm justify-center sm:justify-start'>
                <IoCallOutline className='text-green-500 flex-shrink-0' /> +880 1234 567 890
              </li>
              <li className='flex items-center gap-2 text-gray-500 text-sm justify-center sm:justify-start'>
                <IoMailOutline className='text-green-500 flex-shrink-0' /> hello@freshmart.com
              </li>
            </ul>
          </div>

        </div>

        <div className='border-t border-gray-200 pt-6'>
          <p className='text-sm text-gray-400 text-center'>© 2024 FreshMart Bangladesh. All rights reserved.</p>
        </div>
      </Container>
    </footer>
  )
}

export default Footer
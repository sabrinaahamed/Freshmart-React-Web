import React from 'react'
import Container from './Container'

const Newsletter = () => {
  return (
    <div className='bg-gray-50 py-16'>
      <Container>
        <div className='max-w-2xl mx-auto text-center'>
          <h2 className='text-3xl md:text-4xl font-black text-gray-900'>Stay Fresh & Updated</h2>
          <p className='text-gray-500 mt-3 mb-8 text-sm md:text-base'>
            Subscribe to our newsletter for exclusive deals, healthy recipes, and organic living tips delivered to your inbox.
          </p>
          <div className='flex flex-col sm:flex-row gap-3'>
            <input
              type="email"
              placeholder='yourname@example.com'
              className='flex-1 px-6 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-green-300 text-sm'
            />
            <button
              onClick={() => alert('Subscribed successfully!')}
              className='bg-green-500 hover:bg-green-600 active:scale-95 text-white px-8 py-3 rounded-xl font-bold text-sm transition-all'
            >
              Subscribe Now
            </button>
          </div>
          <p className='text-xs text-gray-400 mt-3'>We respect your privacy. Unsubscribe at any time.</p>
        </div>
      </Container>
    </div>
  )
}

export default Newsletter
import React from 'react'
import bannerImg from "../../public/banner.png"
import Container from './Container'

const Banner = () => {
  return (
    <div className='bg-[#f0faf0]'>
      <Container>
        <div className='flex flex-col md:flex-row items-center gap-10 py-12 md:py-16'>

          <div className='flex-1 text-center md:text-left'>
            <div className='inline-flex items-center gap-2 bg-white border border-green-200 rounded-full px-3 py-1 mb-6'>
              <span className='w-4 h-4 bg-green-500 rounded-full flex items-center justify-center text-white text-[10px]'>✓</span>
              <span className='text-green-600 text-xs font-semibold uppercase tracking-wide'>Verified Organic</span>
            </div>
            <h1 className='text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight'>
              Fresh Groceries <br />
              Delivered to <br />
              <span className='text-green-500'>Your Door</span>
            </h1>
            <p className='text-gray-500 text-base mt-5 mb-8 leading-relaxed'>
              High-quality organic produce from local farms in Bangladesh straight to your kitchen. Fast, fresh, and hand-picked.
            </p>
            <div className='flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start'>
              <button className='w-full sm:w-auto bg-green-500 hover:bg-green-600 text-white font-bold px-7 py-3 rounded-md transition-colors'>
                Shop Now
              </button>
              <button className='w-full sm:w-auto border border-gray-300 text-gray-700 font-semibold px-7 py-3 rounded-md bg-white hover:bg-green-500 hover:text-white hover:border-green-500 transition-all duration-300'>
                View Categories
              </button>
            </div>
          </div>

          <div className='flex-1 flex justify-center md:justify-end w-full'>
            <div className='w-full max-w-[440px] h-[280px] md:h-[360px] bg-[#f5c842] rounded-2xl overflow-hidden'>
              <img src={bannerImg} alt="banner" className='w-full h-full object-cover' />
            </div>
          </div>

        </div>
      </Container>
    </div>
  )
}

export default Banner
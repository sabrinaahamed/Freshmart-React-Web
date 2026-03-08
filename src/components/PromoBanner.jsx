import React from 'react'
import Container from './Container'
import promoBg from '../../public/promo-bg.png'

const PromoBanner = () => {
  return (
    <div className='py-12'>
      <Container>
        <div className='relative rounded-3xl overflow-hidden bg-slate-900 min-h-[280px] md:min-h-[300px]'>
          <img src={promoBg} alt="promo" className='absolute inset-0 w-full h-full object-cover opacity-50' />
          <div className='relative z-10 px-8 md:px-12 py-12 md:py-16 max-w-xl'>
            <span className='bg-green-500 text-gray-900 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest'>
              Summer Special
            </span>
            <h2 className='text-4xl md:text-5xl font-black text-white mt-6 mb-4'>
              20% Off <br />
              <span className='text-green-500'>Fresh Fruits</span>
            </h2>
            <p className='text-gray-300 text-sm md:text-base mb-8'>
              Stock up on vitamins with our seasonal fruit collection. Use code{' '}
              <span className='text-white font-bold font-mono'>FRESH20</span> at checkout.
            </p>
            <button
              onClick={() => alert('Promo code: FRESH20')}
              className='bg-white text-gray-900 px-8 py-3 rounded-xl font-bold hover:bg-green-500 hover:text-white transition-colors active:scale-95'
            >
              Claim Offer Now
            </button>
          </div>
        </div>
      </Container>
    </div>
  )
}

export default PromoBanner
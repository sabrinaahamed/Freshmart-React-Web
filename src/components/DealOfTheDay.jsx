import React, { useState } from 'react'
import Container from './Container'
import { BsCart3 } from 'react-icons/bs'
import veggiBasket from '../../public/veggie-basket.png'

const DealOfTheDay = () => {
  const [qty, setQty] = useState(1)

  return (
    <div className='bg-[#f6f8f6] py-16'>
      <Container>
        <div className='flex flex-col md:flex-row items-center gap-10'>

          <div className='w-full md:w-[500px] h-[300px] md:h-[400px] bg-[#e8f5e9] rounded-3xl overflow-hidden flex-shrink-0'>
            <img src={veggiBasket} alt="veggie basket" className='w-full h-full object-cover' />
          </div>

          <div className='flex-1 text-center md:text-left'>
            <p className='text-green-500 text-xs font-bold uppercase tracking-widest'>Deal of the Day</p>
            <h2 className='text-3xl md:text-4xl font-black text-gray-900 mt-2'>
              Organic Farm-Fresh Veggie Basket
            </h2>
            <p className='text-gray-500 text-base mt-4 leading-relaxed'>
              A curated selection of 10+ seasonal organic vegetables. Perfect for a family of four for an entire week.
            </p>

            <div className='flex items-center gap-4 mt-6 justify-center md:justify-start'>
              <span className='text-4xl font-black'>৳1,450</span>
              <span className='text-xl text-gray-400 line-through'>৳1,800</span>
              <span className='bg-green-100 text-green-600 px-3 py-1 rounded-full text-sm font-bold'>-25%</span>
            </div>

            <div className='flex items-center gap-4 mt-6 justify-center md:justify-start'>
              <div className='flex items-center bg-white border border-gray-200 rounded-xl'>
                <button onClick={() => setQty(q => Math.max(1, q - 1))} className='w-10 h-11 flex items-center justify-center font-bold hover:bg-gray-100 rounded-xl'>-</button>
                <span className='w-10 text-center font-bold'>{qty}</span>
                <button onClick={() => setQty(q => q + 1)} className='w-10 h-11 flex items-center justify-center font-bold hover:bg-gray-100 rounded-xl'>+</button>
              </div>
              <button className='w-48 bg-green-500 hover:bg-green-600 text-white h-11 rounded-xl font-bold flex items-center justify-center gap-2 transition-colors'>
                <BsCart3 className='text-xl' />
                Add to Cart
              </button>
            </div>
          </div>

        </div>
      </Container>
    </div>
  )
}

export default DealOfTheDay
import React from 'react'
import Container from './Container'
import vegetables from '../../public/categories/vegetables.png'
import fruits from '../../public/categories/fruits.png'
import rice from '../../public/categories/rice.png'
import meat from '../../public/categories/meat.png'
import dairy from '../../public/categories/dairy.png'
import beverages from '../../public/categories/beverages.png'

const Categories = () => {
  return (
    <Container>
      <div className='py-12'>
        <div className='flex justify-between items-center mb-6'>
          <div>
            <h2 className='text-2xl font-bold text-gray-900'>Shop by Categories</h2>
            <div className='w-10 h-1 bg-green-500 mt-1 hover:w-full transition-all duration-300'></div>
          </div>
          <a href="/categories" className='text-green-500 text-sm font-medium hover:underline'>View All »</a>
        </div>

        <div className='grid grid-cols-3 sm:grid-cols-6 gap-4'>

          <div className='cursor-pointer group'>
            <div className='rounded-xl overflow-hidden h-[120px] md:h-[150px] shadow-md group-hover:shadow-xl transition-shadow duration-200'>
              <img src={vegetables} alt="Vegetables" className='w-full h-full object-cover group-hover:scale-105 transition-transform duration-200' />
            </div>
            <p className='text-center text-sm text-gray-600 mt-2'>Vegetables</p>
          </div>

          <div className='cursor-pointer group'>
            <div className='rounded-xl overflow-hidden h-[120px] md:h-[150px] shadow-md group-hover:shadow-xl transition-shadow duration-200'>
              <img src={fruits} alt="Fruits" className='w-full h-full object-cover group-hover:scale-105 transition-transform duration-200' />
            </div>
            <p className='text-center text-sm text-gray-600 mt-2'>Fruits</p>
          </div>

          <div className='cursor-pointer group'>
            <div className='rounded-xl overflow-hidden h-[120px] md:h-[150px] shadow-md group-hover:shadow-xl transition-shadow duration-200'>
              <img src={rice} alt="Rice" className='w-full h-full object-cover group-hover:scale-105 transition-transform duration-200' />
            </div>
            <p className='text-center text-sm text-gray-600 mt-2'>Rice</p>
          </div>

          <div className='cursor-pointer group'>
            <div className='rounded-xl overflow-hidden h-[120px] md:h-[150px] shadow-md group-hover:shadow-xl transition-shadow duration-200'>
              <img src={meat} alt="Meat" className='w-full h-full object-cover group-hover:scale-105 transition-transform duration-200' />
            </div>
            <p className='text-center text-sm text-gray-600 mt-2'>Meat</p>
          </div>

          <div className='cursor-pointer group'>
            <div className='rounded-xl overflow-hidden h-[120px] md:h-[150px] shadow-md group-hover:shadow-xl transition-shadow duration-200'>
              <img src={dairy} alt="Dairy" className='w-full h-full object-cover group-hover:scale-105 transition-transform duration-200' />
            </div>
            <p className='text-center text-sm text-gray-600 mt-2'>Dairy</p>
          </div>

          <div className='cursor-pointer group'>
            <div className='rounded-xl overflow-hidden h-[120px] md:h-[150px] shadow-md group-hover:shadow-xl transition-shadow duration-200'>
              <img src={beverages} alt="Beverages" className='w-full h-full object-cover group-hover:scale-105 transition-transform duration-200' />
            </div>
            <p className='text-center text-sm text-gray-600 mt-2'>Beverages</p>
          </div>

        </div>
      </div>
    </Container>
  )
}

export default Categories
import React from 'react'
import { BsCartPlus } from 'react-icons/bs'

const ProductCard = ({ product }) => {
  return (
    <div className='border border-gray-100 rounded-2xl p-4 hover:shadow-md transition-shadow duration-200'>
      <div className='relative aspect-square rounded-xl bg-gray-50 mb-4 overflow-hidden'>
        {product.badge && (
          <span className='absolute top-2 left-2 bg-red-500 text-white text-[10px] font-bold px-2 py-1 rounded-full z-10'>
            {product.badge}
          </span>
        )}
        <img src={product.img} alt={product.name} className='w-full h-full object-cover' />
      </div>

      <p className='text-green-500 text-[10px] font-bold uppercase tracking-widest'>{product.category}</p>
      <h3 className='text-gray-900 font-bold text-base mt-0.5'>{product.name}</h3>

      <div className='flex items-center gap-1 mt-1'>
        {'★★★★★'.split('').map((star, i) => (
          <span key={i} className={i < product.rating ? 'text-yellow-400 text-xs' : 'text-gray-300 text-xs'}>{star}</span>
        ))}
        <span className='text-gray-400 text-xs'>({product.reviews})</span>
      </div>

      <div className='flex items-center justify-between mt-3'>
        <div>
          <span className='text-gray-900 font-black text-lg'>৳{product.price}</span>
          <span className='text-gray-400 text-xs ml-1'>/ {product.unit}</span>
          {product.oldPrice && (
            <p className='text-gray-400 text-xs line-through'>৳{product.oldPrice}</p>
          )}
        </div>
        <button
          onClick={() => alert(`${product.name} added to cart!`)}
          className='bg-green-500 hover:bg-green-600 active:scale-95 text-white p-2 rounded-lg transition-all'
        >
          <BsCartPlus className='text-lg' />
        </button>
      </div>
    </div>
  )
}

export default ProductCard
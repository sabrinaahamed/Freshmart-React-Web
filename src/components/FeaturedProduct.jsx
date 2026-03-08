import React from 'react'
import Container from './Container'
import ProductCard from './ProductCard'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'
import carrots from '../../public/products/carrot.png'
import pineapple from '../../public/products/pineapple.png'
import capsicum from '../../public/products/capsicum.png'
import asparagus from '../../public/products/asparagus.png'

const products = [
  { id: 1, category: 'VEGETABLE', name: 'Fresh Red Carrots', price: 120, unit: 'kg', rating: 5, reviews: 42, img: carrots, badge: null },
  { id: 2, category: 'FRUIT', name: 'Honey Pineapple', price: 85, oldPrice: 100, unit: 'pc', rating: 4, reviews: 18, img: pineapple, badge: 'SALE' },
  { id: 3, category: 'VEGETABLE', name: 'Capsicum Mix', price: 240, unit: '500g', rating: 5, reviews: 56, img: capsicum, badge: null },
  { id: 4, category: 'VEGETABLE', name: 'Organic Asparagus', price: 310, unit: 'bunch', rating: 4, reviews: 12, img: asparagus, badge: null },
  { id: 5, category: 'VEGETABLE', name: 'Fresh Red Carrots', price: 120, unit: 'kg', rating: 5, reviews: 42, img: carrots, badge: null },
  { id: 6, category: 'FRUIT', name: 'Honey Pineapple', price: 85, oldPrice: 100, unit: 'pc', rating: 4, reviews: 18, img: pineapple, badge: 'SALE' },
]

const FeaturedProducts = () => {
  return (
    <div className='py-16'>
      <Container>
        <div className='text-center mb-10'>
          <h2 className='text-3xl font-black text-gray-900'>Featured Products</h2>
          <p className='text-gray-400 text-sm mt-2'>Selected organic products from our partner farms, delivered within 24 hours of harvest.</p>
        </div>

        <Swiper
          modules={[Pagination]}
          pagination={{ clickable: true }}
          spaceBetween={24}
          slidesPerView={1}
          breakpoints={{
            640: { slidesPerView: 2 },
            768: { slidesPerView: 3 },
            1024: { slidesPerView: 4 },
          }}
          className='pb-10'
        >
          {products.map((product) => (
            <SwiperSlide key={product.id}>
              <ProductCard product={product} />
            </SwiperSlide>
          ))}
        </Swiper>
      </Container>
    </div>
  )
}

export default FeaturedProducts
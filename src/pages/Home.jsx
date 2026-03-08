import React from 'react'
import Navbar from '../components/Navbar'
import Banner from '../components/Banner'
import Categories from '../components/categories'
import FeaturedProducts from '../components/FeaturedProduct'
import PromoBanner from '../components/PromoBanner'
import DealOfTheDay from '../components/DealOfTheDay'
import WhyChooseUs from '../components/WhyChooseUs'
import Newsletter from '../components/Newsletter'
import Footer from '../components/Footer'

const Home = () => {
  return (
    <div>
      <Navbar/>
      <Banner/>
      <Categories/>
      <FeaturedProducts/>
      <PromoBanner/>
      <DealOfTheDay/>
      <WhyChooseUs/>
      <Newsletter/>
      <Footer/>
    </div>
  )
}

export default Home

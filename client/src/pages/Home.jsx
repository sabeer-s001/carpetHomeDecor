import React from 'react'
import Hero from '@/components/Layout/Hero'
import NewArrivals from '@/components/Products/NewArrivals'
import CategorySection from '@/components/Products/CategorySection'
import FeathredCollections from '@/components/Products/FeathredCollections'
import AboutLocation from '@/components/common/AboutLocation'
import AllProducts from '@/components/Products/AllProducts'

const Home = () => {
  return (
    <div>
      <Hero />
      <CategorySection />
      <AboutLocation />
      <NewArrivals />
      <FeathredCollections />
      <AllProducts />
    </div>
  )
}

export default Home

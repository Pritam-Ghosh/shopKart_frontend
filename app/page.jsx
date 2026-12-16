import React from 'react'
import HeroSection from "@/components/section/HeroSection"
import CategoryList from "@/components/section/CategoryList"
import ProductSlider from "@/components/atom/ProductSlider"
import PromoBanner from "@/components/section/PromoBanner"
import {
  trendingProducts,
  topRatedProducts,
} from "../data/banners";
import { api, ENDPOINT } from '@/lib/api'




async function page() {
  let categories = []

  try {
    const response = await api.get(ENDPOINT.getAllCategory)
    categories = response.data.category || []
  } catch (err) {
    console.error("Category API Error:", error.message);
  }
  return (
    <>
      <HeroSection />


      <CategoryList fetcher={categories} />


      <ProductSlider
        heading="Trending Products"
        subtitle="Discover products everyone is loving"
        products={trendingProducts}
      />
      <PromoBanner />

      <ProductSlider
        heading="Top Rated Products"
        subtitle="Products loved by our customers"
        products={topRatedProducts}
      />
      <ProductSlider
        heading="Top Rated Products"
        subtitle="Products loved by our customers"
        products={topRatedProducts}
      />
      <ProductSlider
        heading="Top Rated Products"
        subtitle="Products loved by our customers"
        products={topRatedProducts}
      />

    </>
  )
}
export default page
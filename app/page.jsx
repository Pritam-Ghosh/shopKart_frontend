import React from 'react'
import HeroSection from "@/components/section/HeroSection"
import CategoryList from "@/components/section/CategoryList"
import ProductSlider from "@/components/atom/ProductSlider"
import PromoBanner from "@/components/section/PromoBanner"
import {
  trendingProducts,
  topRatedProducts,
} from "../data/banners";

function page() {
  return (
    <>
      <HeroSection />

      <CategoryList />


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
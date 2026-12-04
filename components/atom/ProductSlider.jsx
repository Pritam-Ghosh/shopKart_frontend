
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Heart,
  ShoppingCart,
  Star,
} from "lucide-react";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

export default function ProductSlider({ heading, subtitle, products = [], viewAllLink = "/products" }) {
  return (
    <section className="mx-auto w-full max-w-7xl overflow-hidden px-4 py-10 lg:px-6">
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-gray-900 sm:text-3xl">
            {heading}
          </h2>
          <p className="mt-1 text-sm text-gray-500">{subtitle}</p>
        </div>

        <Link
          href={viewAllLink}
          className="flex shrink-0 items-center gap-2 text-sm font-semibold text-violet-600 hover:text-violet-800"
        >
          View All
          <ArrowRight size={17} />
        </Link>
      </div>

      <Carousel
        opts={{ align: "start", loop: products.length > 5 }}
        className="relative"
      >
        <CarouselContent className="-ml-3">
          {products.map((product) => (
            <CarouselItem
              key={product.id}
              className="basis-1/2 pl-3 sm:basis-1/3 lg:basis-1/4 xl:basis-1/5"
            >
              <div className="group h-full overflow-hidden rounded-2xl border border-gray-100 bg-white transition hover:-translate-y-1 hover:shadow-xl">
                <div className="relative aspect-square bg-gray-50 p-5">
                  {product.discount > 0 && (
                    <span className="absolute left-3 top-3 z-10 rounded-md bg-violet-600 px-2.5 py-1 text-xs font-bold text-white">
                      {product.discount}% OFF
                    </span>
                  )}

                  <button
                    type="button"
                    aria-label={`Add ${product.name} to wishlist`}
                    className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white text-gray-600 shadow-sm hover:text-violet-600"
                  >
                    <Heart size={18} />
                  </button>

                  <Link href={`/products/${product.slug}`}>
                    <Image
                      src={product.image}
                      alt={product.name}
                      width={220}
                      height={220}
                      className="h-full w-full object-contain transition duration-500 group-hover:scale-110"
                    />
                  </Link>
                </div>

                <div className="p-4">
                  <p className="text-xs font-medium text-violet-600">
                    {product.category}
                  </p>

                  <h3 className="mt-2 line-clamp-2 text-sm font-bold text-gray-800">
                    {product.name}
                  </h3>

                  <div className="mt-3 flex items-center gap-1">
                    <Star size={14} className="fill-amber-400 text-amber-400" />
                    <span className="text-xs font-semibold">{product.rating}</span>
                    <span className="text-xs text-gray-400">
                      ({product.reviews})
                    </span>
                  </div>

                  <div className="mt-3 flex items-center gap-2">
                    <span className="text-lg font-extrabold text-gray-900">
                      ₹{product.price}
                    </span>
                    {product.originalPrice > product.price && (
                      <span className="text-xs text-gray-400 line-through">
                        ₹{product.originalPrice}
                      </span>
                    )}
                  </div>

                  <button
                    type="button"
                    className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-violet-600 py-2.5 text-sm font-semibold text-white hover:bg-violet-700"
                  >
                    <ShoppingCart size={16} />
                    Add to Cart
                  </button>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>

        <CarouselPrevious className="left-1 hidden border-gray-200 bg-white shadow-md hover:bg-violet-600 hover:text-white sm:flex" />
        <CarouselNext className="right-1 hidden border-gray-200 bg-white shadow-md hover:bg-violet-600 hover:text-white sm:flex" />
      </Carousel>
    </section>
  );
}

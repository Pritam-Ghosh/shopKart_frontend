
"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import Autoplay from "embla-carousel-autoplay";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";

import { Button } from "@/components/ui/button";

const slides = [
  {
    id: 1,
    eyebrow: "End of Season Sale",
    title: "Upgrade Your Lifestyle",
    highlight: "70% Off",
    description: "On Fashion, Electronics, Home & More",
    buttonText: "Shop Now",
    href: "/products",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e",
    background: "from-violet-50 via-purple-50 to-indigo-100",
    imageAlt: "Premium wireless headphones",
  },
  {
    id: 2,
    eyebrow: "New Collection",
    title: "Style That Defines You",
    highlight: "50% Off",
    description: "Discover the latest fashion trends and collections",
    buttonText: "Explore Fashion",
    href: "/categories/fashion",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b",
    background: "from-pink-50 via-orange-50 to-rose-100",
    imageAlt: "Latest fashion collection",
  },
  {
    id: 3,
    eyebrow: "Tech Deals",
    title: "Power Up Your World",
    highlight: "40% Off",
    description: "Explore laptops, gadgets and latest electronics",
    buttonText: "Shop Electronics",
    href: "/categories/electronics",
    image:
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853",
    background: "from-blue-50 via-indigo-50 to-purple-100",
    imageAlt: "Modern laptop",
  },
];

export default function HeroSection() {
  const [api, setApi] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const onSelect = useCallback(() => {
    if (!api) return;
    setActiveIndex(api.selectedScrollSnap());
  }, [api]);

  useEffect(() => {
    if (!api) return;

    onSelect();
    api.on("select", onSelect);

    return () => {
      api.off("select", onSelect);
    };
  }, [api, onSelect]);

  return (
    <section className="w-full">
      <Carousel
        setApi={setApi}
        opts={{
          align: "start",
          loop: true,
        }}
        plugins={[
          Autoplay({
            delay: 5000,
            stopOnInteraction: true,
          }),
        ]}
        className="group relative"
      >
        <CarouselContent className="-ml-0">
          {slides.map((slide) => (
            <CarouselItem key={slide.id} className="pl-0">
              <div
                className={`relative flex min-h-[360px] flex-col overflow-hidden rounded-2xl bg-gradient-to-r ${slide.background} md:min-h-[390px] md:flex-row`}
              >
                <div className="relative z-10 flex w-full flex-col justify-center px-7 py-10 sm:px-12 md:w-1/2 md:px-14 lg:px-16">
                  <div className="mb-5 flex w-fit items-center gap-2 rounded-full border border-violet-200 bg-white/70 px-4 py-2 text-xs font-semibold text-violet-700 shadow-sm">
                    <Sparkles size={15} />
                    {slide.eyebrow}
                  </div>

                  <h1 className="max-w-xl text-4xl font-extrabold leading-tight tracking-tight text-gray-950 sm:text-5xl lg:text-6xl">
                    {slide.title}
                    <span className="mt-1 block bg-gradient-to-r from-violet-700 to-purple-500 bg-clip-text text-transparent">
                      {slide.highlight}
                    </span>
                  </h1>

                  <p className="mt-5 max-w-md text-sm leading-6 text-gray-600 sm:text-base">
                    {slide.description}
                  </p>

                  <Button
                    asChild
                    className="mt-7 w-fit rounded-lg bg-violet-600 px-6 py-6 text-sm font-semibold text-white shadow-lg shadow-violet-200 transition hover:bg-violet-700"
                  >
                    <Link href={slide.href}>
                      {slide.buttonText}
                      <ArrowRight size={18} />
                    </Link>
                  </Button>
                </div>

                <div className="relative min-h-[230px] w-full md:absolute md:inset-y-0 md:right-0 md:w-[55%]">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-violet-200/20" />

                  <img
                    src={`${slide.image}?auto=format&fit=crop&w=1100&q=85`}
                    alt={slide.imageAlt}
                    className="h-full w-full object-cover object-center md:absolute md:inset-0 md:rounded-l-[45%]"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-violet-100/20 to-transparent md:bg-gradient-to-r md:from-transparent md:to-transparent" />
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>

        <button
          type="button"
          onClick={() => api?.scrollPrev()}
          aria-label="Previous slide"
          className="absolute left-4 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-md transition hover:bg-violet-600 hover:text-white"
        >
          <ChevronLeft size={22} />
        </button>

        <button
          type="button"
          onClick={() => api?.scrollNext()}
          aria-label="Next slide"
          className="absolute right-4 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-md transition hover:bg-violet-600 hover:text-white"
        >
          <ChevronRight size={22} />
        </button>

        <div className="absolute bottom-5 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2">
          {slides.map((slide, index) => (
            <button
              key={slide.id}
              type="button"
              aria-label={`Go to slide ${index + 1}`}
              aria-current={activeIndex === index ? "true" : undefined}
              onClick={() => api?.scrollTo(index)}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                activeIndex === index
                  ? "w-7 bg-violet-600"
                  : "w-2.5 bg-gray-400/60 hover:bg-violet-400"
              }`}
            />
          ))}
        </div>
      </Carousel>
    </section>
  );
}

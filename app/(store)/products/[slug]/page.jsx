
import Image from "next/image";
import Link from "next/link";
import {
  Heart,
  Star,
  ShoppingCart,
  Truck,
  ShieldCheck,
  RotateCcw,
  Minus,
  Plus,
  CheckCircle2,
  ChevronRight,
  Share2,
} from "lucide-react";

export default function ProductDetails() {
  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-6 lg:px-6">

      <div className="mb-7 flex flex-wrap items-center gap-2 text-sm text-gray-500">
        <Link href="/" className="hover:text-violet-600">Home</Link>
        <ChevronRight size={15} />
        <Link href="/categories" className="hover:text-violet-600">Fashion</Link>
        <ChevronRight size={15} />
        <Link href="/products" className="hover:text-violet-600">Men</Link>
        <ChevronRight size={15} />
        <span className="font-semibold text-gray-900">Casual Shirt</span>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12">

        <div className="flex flex-col-reverse gap-3 sm:flex-row">

          <div className="flex gap-3 overflow-x-auto sm:w-20 sm:flex-col sm:overflow-visible">
            <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border-2 border-violet-600 bg-gray-50">
              <Image src="/shirt.jpg" alt="Shirt front view" fill className="object-cover" />
            </div>

            <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-gray-200 bg-gray-50">
              <Image src="/shirt2.jpg" alt="Shirt alternate view" fill className="object-cover" />
            </div>

            <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-gray-200 bg-gray-50">
              <Image src="/shirt.jpg" alt="Shirt detail view" fill className="object-cover" />
            </div>

            <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-gray-200 bg-gray-50">
              <Image src="/shirt2.jpg" alt="Shirt back view" fill className="object-cover" />
            </div>
          </div>

          <div className="relative aspect-[4/5] min-w-0 flex-1 overflow-hidden rounded-2xl bg-gray-50">
            <Image
              src="/shirt.jpg"
              alt="Premium casual shirt"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />

            <span className="absolute left-4 top-4 rounded-md bg-violet-600 px-3 py-1.5 text-xs font-bold text-white">
              BEST SELLER
            </span>

            <button className="absolute right-4 top-4 rounded-full bg-white p-3 text-gray-700 shadow-md hover:text-violet-600">
              <Heart size={20} />
            </button>
          </div>
        </div>

        <div className="flex flex-col">

          <div className="border-b border-gray-100 pb-5">
            <p className="text-sm font-semibold text-violet-600">
              PETER ENGLAND
            </p>

            <h1 className="mt-2 text-2xl font-extrabold leading-tight text-gray-900 sm:text-3xl">
              Men Premium Slim Fit Casual Cotton Shirt
            </h1>

            <p className="mt-2 text-sm text-gray-500">
              Modern fit with premium cotton fabric
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-1 rounded-md bg-green-50 px-2.5 py-1.5 text-sm font-bold text-green-700">
                4.8 <Star size={14} className="fill-green-600 text-green-600" />
              </div>

              <span className="text-sm text-gray-500">
                1,240 Ratings & 320 Reviews
              </span>
            </div>
          </div>

          <div className="border-b border-gray-100 py-5">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-3xl font-extrabold text-gray-900">
                ₹799
              </span>

              <span className="text-lg text-gray-400 line-through">
                ₹1,499
              </span>

              <span className="rounded-md bg-green-50 px-2.5 py-1 text-sm font-bold text-green-600">
                47% OFF
              </span>
            </div>

            <p className="mt-2 text-sm text-gray-500">
              Inclusive of all taxes
            </p>

            <p className="mt-3 flex items-center gap-2 text-sm font-semibold text-green-600">
              <CheckCircle2 size={17} />
              In Stock
            </p>
          </div>

          <div className="border-b border-gray-100 py-5">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-gray-900">
                Select Size
              </h3>

              <Link href="#" className="text-xs font-semibold text-violet-600">
                Size Guide
              </Link>
            </div>

            <div className="mt-4 flex flex-wrap gap-3">
              <button className="flex h-11 w-12 items-center justify-center rounded-lg border border-gray-200 text-sm font-semibold hover:border-violet-600 hover:text-violet-600">
                S
              </button>

              <button className="flex h-11 w-12 items-center justify-center rounded-lg border-2 border-violet-600 bg-violet-50 text-sm font-bold text-violet-700">
                M
              </button>

              <button className="flex h-11 w-12 items-center justify-center rounded-lg border border-gray-200 text-sm font-semibold hover:border-violet-600 hover:text-violet-600">
                L
              </button>

              <button className="flex h-11 w-12 items-center justify-center rounded-lg border border-gray-200 text-sm font-semibold hover:border-violet-600 hover:text-violet-600">
                XL
              </button>

              <button className="flex h-11 w-12 items-center justify-center rounded-lg border border-gray-200 text-sm font-semibold hover:border-violet-600 hover:text-violet-600">
                XXL
              </button>
            </div>
          </div>

          <div className="border-b border-gray-100 py-5">
            <h3 className="text-sm font-bold text-gray-900">
              Quantity
            </h3>

            <div className="mt-3 flex h-11 w-fit items-center overflow-hidden rounded-lg border border-gray-200">
              <button className="flex h-full w-11 items-center justify-center text-gray-600 hover:bg-gray-50">
                <Minus size={16} />
              </button>

              <span className="flex h-full w-12 items-center justify-center border-x border-gray-200 text-sm font-semibold">
                1
              </span>

              <button className="flex h-full w-11 items-center justify-center text-gray-600 hover:bg-gray-50">
                <Plus size={16} />
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-3 py-6 sm:flex-row">
            <button className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-violet-600 px-5 py-4 text-sm font-bold text-white shadow-lg shadow-violet-100 transition hover:bg-violet-700">
              <ShoppingCart size={19} />
              Add to Cart
            </button>

            <button className="flex flex-1 items-center justify-center gap-2 rounded-xl border-2 border-violet-600 px-5 py-4 text-sm font-bold text-violet-600 transition hover:bg-violet-50">
              Buy Now
            </button>

            <button className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-gray-200 text-gray-600 hover:text-violet-600 sm:h-auto">
              <Share2 size={19} />
            </button>
          </div>

          <div className="space-y-4 rounded-xl bg-gray-50 p-5">
            <div className="flex items-center gap-3">
              <Truck className="text-violet-600" size={21} />
              <div>
                <p className="text-sm font-semibold text-gray-900">Free Delivery</p>
                <p className="text-xs text-gray-500">On orders above ₹499</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <RotateCcw className="text-violet-600" size={21} />
              <div>
                <p className="text-sm font-semibold text-gray-900">Easy Returns</p>
                <p className="text-xs text-gray-500">7-day return policy</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <ShieldCheck className="text-violet-600" size={21} />
              <div>
                <p className="text-sm font-semibold text-gray-900">Secure Payment</p>
                <p className="text-xs text-gray-500">100% secure checkout</p>
              </div>
            </div>
          </div>

        </div>
      </div>

      <div className="mt-14 grid grid-cols-1 gap-10 border-t border-gray-100 py-10 md:grid-cols-2">

        <div>
          <h2 className="text-xl font-extrabold text-gray-900">
            Product Description
          </h2>

          <p className="mt-4 text-sm leading-7 text-gray-600">
            Upgrade your everyday wardrobe with this premium casual cotton
            shirt. Designed with a modern slim fit, comfortable fabric and
            stylish finish, this shirt is perfect for casual outings and
            everyday wear.
          </p>

          <h3 className="mt-7 text-base font-bold text-gray-900">
            Product Highlights
          </h3>

          <ul className="mt-4 space-y-3 text-sm text-gray-600">
            <li className="flex items-center gap-2">
              <CheckCircle2 size={17} className="text-violet-600" />
              Premium quality cotton fabric
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 size={17} className="text-violet-600" />
              Modern slim fit design
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 size={17} className="text-violet-600" />
              Comfortable for everyday wear
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 size={17} className="text-violet-600" />
              Easy to maintain and wash
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-xl font-extrabold text-gray-900">
            Product Specifications
          </h2>

          <div className="mt-5 divide-y divide-gray-100">
            <div className="flex justify-between gap-4 py-3 text-sm">
              <span className="text-gray-500">Brand</span>
              <span className="font-semibold text-gray-900">Peter England</span>
            </div>

            <div className="flex justify-between gap-4 py-3 text-sm">
              <span className="text-gray-500">Category</span>
              <span className="font-semibold text-gray-900">Men's Clothing</span>
            </div>

            <div className="flex justify-between gap-4 py-3 text-sm">
              <span className="text-gray-500">Fabric</span>
              <span className="font-semibold text-gray-900">Cotton</span>
            </div>

            <div className="flex justify-between gap-4 py-3 text-sm">
              <span className="text-gray-500">Fit</span>
              <span className="font-semibold text-gray-900">Slim Fit</span>
            </div>

            <div className="flex justify-between gap-4 py-3 text-sm">
              <span className="text-gray-500">Sleeve</span>
              <span className="font-semibold text-gray-900">Full Sleeve</span>
            </div>

            <div className="flex justify-between gap-4 py-3 text-sm">
              <span className="text-gray-500">Country of Origin</span>
              <span className="font-semibold text-gray-900">India</span>
            </div>
          </div>
        </div>

      </div>

      <section className="border-t border-gray-100 py-10">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-extrabold text-gray-900">
              Customer Reviews
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              What customers are saying
            </p>
          </div>

          <span className="rounded-lg bg-violet-50 px-3 py-2 text-sm font-bold text-violet-700">
            4.8 / 5
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-gray-100 p-5">
            <div className="flex items-center justify-between">
              <p className="font-bold text-gray-900">Rahul S.</p>
              <span className="text-xs text-gray-400">Verified Buyer</span>
            </div>

            <div className="mt-2 flex gap-1 text-amber-400">
              <Star size={15} fill="currentColor" />
              <Star size={15} fill="currentColor" />
              <Star size={15} fill="currentColor" />
              <Star size={15} fill="currentColor" />
              <Star size={15} fill="currentColor" />
            </div>

            <p className="mt-3 text-sm leading-6 text-gray-600">
              Excellent quality and comfortable fabric. The fitting is
              perfect and the product looks exactly as expected.
            </p>
          </div>

          <div className="rounded-xl border border-gray-100 p-5">
            <div className="flex items-center justify-between">
              <p className="font-bold text-gray-900">Amit K.</p>
              <span className="text-xs text-gray-400">Verified Buyer</span>
            </div>

            <div className="mt-2 flex gap-1 text-amber-400">
              <Star size={15} fill="currentColor" />
              <Star size={15} fill="currentColor" />
              <Star size={15} fill="currentColor" />
              <Star size={15} fill="currentColor" />
              <Star size={15} fill="currentColor" />
            </div>

            <p className="mt-3 text-sm leading-6 text-gray-600">
              Great value for money. The fabric feels premium and delivery
              was quick. Definitely recommended.
            </p>
          </div>
        </div>
      </section>

    </main>
  );
}

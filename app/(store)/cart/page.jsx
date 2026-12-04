
import Image from "next/image";
import Link from "next/link";
import {
  ShoppingBag,
  Trash2,
  Heart,
  Plus,
  Minus,
  ArrowRight,
  Tag,
  Truck,
  ShieldCheck,
  ShoppingCart,
  ChevronRight,
  Gift,
} from "lucide-react";

export default function CartPage() {
  return (
    <main className="mx-auto min-h-screen w-full max-w-7xl px-4 py-8 lg:px-6">

      <div className="mb-8">
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <Link href="/" className="hover:text-violet-600">Home</Link>
          <ChevronRight size={15} />
          <span className="font-semibold text-gray-900">Shopping Cart</span>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-extrabold text-gray-900 sm:text-3xl">
              My Shopping Cart
            </h1>
            <p className="mt-1 text-sm text-gray-500">
              You have 3 items in your cart
            </p>
          </div>

          <Link
            href="/products"
            className="flex items-center gap-2 text-sm font-semibold text-violet-600 hover:text-violet-800"
          >
            Continue Shopping
            <ArrowRight size={17} />
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-3">

        <div className="space-y-4 lg:col-span-2">

          <div className="flex items-center justify-between rounded-xl border border-gray-100 bg-white p-4">
            <div className="flex items-center gap-3">
              <ShoppingBag className="text-violet-600" size={21} />
              <span className="text-sm font-bold text-gray-900">
                Cart Items (3)
              </span>
            </div>
            <button className="text-xs font-semibold text-red-500 hover:text-red-600">
              Clear Cart
            </button>
          </div>

          <div className="rounded-xl border border-gray-100 bg-white p-4 sm:p-5">
            <div className="flex flex-col gap-4 sm:flex-row">

              <div className="relative h-32 w-full shrink-0 overflow-hidden rounded-xl bg-gray-50 sm:h-36 sm:w-32">
                <Image
                  src="/shirt.jpg"
                  alt="Premium casual shirt"
                  fill
                  sizes="128px"
                  className="object-cover"
                />
              </div>

              <div className="flex min-w-0 flex-1 flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-semibold text-violet-600">
                        Peter England
                      </p>
                      <h3 className="mt-1 text-base font-bold text-gray-900">
                        Premium Casual Cotton Shirt
                      </h3>
                      <p className="mt-1 text-xs text-gray-500">
                        Size: M · Color: Blue
                      </p>
                    </div>

                    <button aria-label="Remove product" className="text-gray-400 transition hover:text-red-500">
                      <Trash2 size={18} />
                    </button>
                  </div>

                  <div className="mt-3 flex items-center gap-2">
                    <span className="text-lg font-extrabold text-gray-900">₹799</span>
                    <span className="text-xs text-gray-400 line-through">₹1,499</span>
                    <span className="text-xs font-semibold text-green-600">47% OFF</span>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex h-9 items-center overflow-hidden rounded-lg border border-gray-200">
                    <button aria-label="Decrease quantity" className="flex h-full w-9 items-center justify-center text-gray-600 hover:bg-gray-50">
                      <Minus size={14} />
                    </button>
                    <span className="flex h-full w-9 items-center justify-center border-x border-gray-200 text-sm font-semibold">1</span>
                    <button aria-label="Increase quantity" className="flex h-full w-9 items-center justify-center text-gray-600 hover:bg-gray-50">
                      <Plus size={14} />
                    </button>
                  </div>

                  <button className="flex items-center gap-2 text-xs font-semibold text-gray-500 hover:text-violet-600">
                    <Heart size={15} />
                    Move to Wishlist
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-gray-100 bg-white p-4 sm:p-5">
            <div className="flex flex-col gap-4 sm:flex-row">

              <div className="relative h-32 w-full shrink-0 overflow-hidden rounded-xl bg-gray-50 sm:h-36 sm:w-32">
                <Image
                  src="/shirt2.jpg"
                  alt="Printed casual shirt"
                  fill
                  sizes="128px"
                  className="object-cover"
                />
              </div>

              <div className="flex min-w-0 flex-1 flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-semibold text-violet-600">Roadster</p>
                      <h3 className="mt-1 text-base font-bold text-gray-900">
                        Men Printed Casual Shirt
                      </h3>
                      <p className="mt-1 text-xs text-gray-500">
                        Size: L · Color: White
                      </p>
                    </div>

                    <button aria-label="Remove product" className="text-gray-400 hover:text-red-500">
                      <Trash2 size={18} />
                    </button>
                  </div>

                  <div className="mt-3 flex items-center gap-2">
                    <span className="text-lg font-extrabold text-gray-900">₹999</span>
                    <span className="text-xs text-gray-400 line-through">₹1,499</span>
                    <span className="text-xs font-semibold text-green-600">33% OFF</span>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex h-9 items-center overflow-hidden rounded-lg border border-gray-200">
                    <button aria-label="Decrease quantity" className="flex h-full w-9 items-center justify-center text-gray-600 hover:bg-gray-50">
                      <Minus size={14} />
                    </button>
                    <span className="flex h-full w-9 items-center justify-center border-x border-gray-200 text-sm font-semibold">1</span>
                    <button aria-label="Increase quantity" className="flex h-full w-9 items-center justify-center text-gray-600 hover:bg-gray-50">
                      <Plus size={14} />
                    </button>
                  </div>

                  <button className="flex items-center gap-2 text-xs font-semibold text-gray-500 hover:text-violet-600">
                    <Heart size={15} />
                    Move to Wishlist
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-gray-100 bg-white p-4 sm:p-5">
            <div className="flex flex-col gap-4 sm:flex-row">

              <div className="relative h-32 w-full shrink-0 overflow-hidden rounded-xl bg-gray-50 sm:h-36 sm:w-32">
                <Image
                  src="/cola.jpg"
                  alt="Coca-Cola Original"
                  fill
                  sizes="128px"
                  className="object-contain p-3"
                />
              </div>

              <div className="flex min-w-0 flex-1 flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-semibold text-violet-600">Coca-Cola</p>
                      <h3 className="mt-1 text-base font-bold text-gray-900">
                        Coca-Cola Original Taste
                      </h3>
                      <p className="mt-1 text-xs text-gray-500">
                        Size: 750ml · Color: Original
                      </p>
                    </div>

                    <button aria-label="Remove product" className="text-gray-400 hover:text-red-500">
                      <Trash2 size={18} />
                    </button>
                  </div>

                  <div className="mt-3 flex items-center gap-2">
                    <span className="text-lg font-extrabold text-gray-900">₹40</span>
                    <span className="text-xs text-gray-400 line-through">₹50</span>
                    <span className="text-xs font-semibold text-green-600">20% OFF</span>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex h-9 items-center overflow-hidden rounded-lg border border-gray-200">
                    <button aria-label="Decrease quantity" className="flex h-full w-9 items-center justify-center text-gray-600 hover:bg-gray-50">
                      <Minus size={14} />
                    </button>
                    <span className="flex h-full w-9 items-center justify-center border-x border-gray-200 text-sm font-semibold">1</span>
                    <button aria-label="Increase quantity" className="flex h-full w-9 items-center justify-center text-gray-600 hover:bg-gray-50">
                      <Plus size={14} />
                    </button>
                  </div>

                  <button className="flex items-center gap-2 text-xs font-semibold text-gray-500 hover:text-violet-600">
                    <Heart size={15} />
                    Move to Wishlist
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-violet-100 bg-violet-50/50 p-5">
            <div className="flex items-center gap-3">
              <Gift className="text-violet-600" size={22} />
              <div>
                <h3 className="text-sm font-bold text-gray-900">
                  Special offer for you!
                </h3>
                <p className="mt-1 text-xs text-gray-500">
                  Use code SHOP10 and get 10% off your order.
                </p>
              </div>
            </div>
          </div>

        </div>

        <aside className="space-y-5 lg:sticky lg:top-24">

          <div className="rounded-xl border border-gray-100 bg-white p-5">
            <h2 className="text-lg font-extrabold text-gray-900">
              Order Summary
            </h2>

            <div className="mt-5 flex gap-2">
              <div className="relative flex-1">
                <Tag className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={17} />
                <input
                  type="text"
                  placeholder="Enter coupon code"
                  className="h-11 w-full rounded-lg border border-gray-200 pl-10 pr-3 text-sm outline-none focus:border-violet-500"
                />
              </div>
              <button className="rounded-lg bg-violet-600 px-4 text-sm font-semibold text-white hover:bg-violet-700">
                Apply
              </button>
            </div>

            <div className="mt-6 space-y-4 border-b border-gray-100 pb-5 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">Subtotal (3 items)</span>
                <span className="font-semibold text-gray-900">₹1,838</span>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-500">Discount</span>
                <span className="font-semibold text-green-600">-₹711</span>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-500">Delivery Charges</span>
                <span className="font-semibold text-green-600">FREE</span>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-500">Coupon Discount</span>
                <span className="font-semibold text-green-600">-₹0</span>
              </div>
            </div>

            <div className="flex items-center justify-between py-5">
              <span className="font-bold text-gray-900">Total Amount</span>
              <span className="text-2xl font-extrabold text-violet-700">₹1,127</span>
            </div>

            <p className="mb-5 text-xs font-medium text-green-600">
              You saved ₹711 on this order!
            </p>

            <Link
              href="/checkout"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-violet-600 py-4 text-sm font-bold text-white shadow-lg shadow-violet-100 transition hover:bg-violet-700"
            >
              Proceed to Checkout
              <ArrowRight size={18} />
            </Link>

            <div className="mt-4 flex items-center justify-center gap-2 text-xs text-gray-400">
              <ShieldCheck size={15} />
              Secure and encrypted checkout
            </div>
          </div>

          <div className="rounded-xl border border-gray-100 bg-white p-5">
            <div className="flex items-center gap-3">
              <Truck size={21} className="text-violet-600" />
              <div>
                <p className="text-sm font-bold text-gray-900">Free Delivery</p>
                <p className="mt-1 text-xs text-gray-500">
                  Your order qualifies for free shipping
                </p>
              </div>
            </div>
          </div>

        </aside>
      </div>
    </main>
  );
}

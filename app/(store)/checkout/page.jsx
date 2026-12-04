
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  MapPin,
  Plus,
  CreditCard,
  Wallet,
  Banknote,
  Truck,
  ShieldCheck,
  CheckCircle2,
  LockKeyhole,
  Tag,
  ChevronRight,
  Package,
} from "lucide-react";

export default function CheckoutPage() {
  return (
    <main className="mx-auto min-h-screen w-full max-w-7xl px-4 py-8 lg:px-6">

      <div className="mb-8">
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <Link href="/" className="hover:text-violet-600">Home</Link>
          <ChevronRight size={15} />
          <Link href="/cart" className="hover:text-violet-600">Cart</Link>
          <ChevronRight size={15} />
          <span className="font-semibold text-gray-900">Checkout</span>
        </div>

        <h1 className="mt-5 text-2xl font-extrabold text-gray-900 sm:text-3xl">
          Secure Checkout
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Complete your purchase in a few simple steps.
        </p>
      </div>

      <div className="mb-10 flex items-center justify-center">
        <div className="flex w-full max-w-lg items-center">
          <div className="flex flex-col items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-violet-600 text-white">
              <CheckCircle2 size={20} />
            </div>
            <span className="text-xs font-semibold text-violet-700">Cart</span>
          </div>

          <div className="mx-3 h-0.5 flex-1 bg-violet-600 sm:mx-5" />

          <div className="flex flex-col items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-violet-600 text-white">
              <span className="text-sm font-bold">2</span>
            </div>
            <span className="text-xs font-semibold text-violet-700">Checkout</span>
          </div>

          <div className="mx-3 h-0.5 flex-1 bg-gray-200 sm:mx-5" />

          <div className="flex flex-col items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 text-gray-400">
              <span className="text-sm font-bold">3</span>
            </div>
            <span className="text-xs font-medium text-gray-400">Confirmation</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-3">

        <div className="space-y-6 lg:col-span-2">

          <section className="rounded-2xl border border-gray-100 bg-white p-5 sm:p-6">
            <div className="mb-5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                  <MapPin size={21} />
                </div>
                <div>
                  <h2 className="text-base font-extrabold text-gray-900">
                    Delivery Address
                  </h2>
                  <p className="text-xs text-gray-500">
                    Select where you want your order delivered
                  </p>
                </div>
              </div>

              <button className="flex items-center gap-1 text-sm font-semibold text-violet-600 hover:text-violet-800">
                <Plus size={17} />
                Add New
              </button>
            </div>

            <div className="rounded-xl border-2 border-violet-500 bg-violet-50/40 p-4">
              <div className="flex items-start gap-3">
                <input
                  type="radio"
                  name="address"
                  defaultChecked
                  className="mt-1 h-4 w-4 accent-violet-600"
                />

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-sm font-bold text-gray-900">
                      Pritam Ghosh
                    </h3>
                    <span className="rounded bg-violet-100 px-2 py-0.5 text-[10px] font-bold uppercase text-violet-700">
                      Home
                    </span>
                  </div>

                  <p className="mt-2 text-sm leading-6 text-gray-600">
                    123, Example Street, Kolkata, West Bengal, 700001
                  </p>

                  <p className="mt-2 text-sm font-semibold text-gray-800">
                    +91 98765 43210
                  </p>

                  <div className="mt-4 flex gap-4">
                    <button className="text-xs font-semibold text-violet-600">
                      Edit Address
                    </button>
                    <button className="text-xs font-semibold text-red-500">
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-3 rounded-xl border border-gray-200 p-4">
              <div className="flex items-start gap-3">
                <input
                  type="radio"
                  name="address"
                  className="mt-1 h-4 w-4 accent-violet-600"
                />
                <div>
                  <h3 className="text-sm font-bold text-gray-900">
                    Office Address
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-gray-500">
                    45, Business Park, Kolkata, West Bengal
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section className="rounded-2xl border border-gray-100 bg-white p-5 sm:p-6">
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                <CreditCard size={21} />
              </div>
              <div>
                <h2 className="text-base font-extrabold text-gray-900">
                  Payment Method
                </h2>
                <p className="text-xs text-gray-500">
                  Choose your preferred payment option
                </p>
              </div>
            </div>

            <div className="space-y-3">

              <div className="rounded-xl border-2 border-violet-500 bg-violet-50/40 p-4">
                <div className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="payment"
                    defaultChecked
                    className="h-4 w-4 accent-violet-600"
                  />
                  <CreditCard className="text-violet-600" size={21} />
                  <div className="flex-1">
                    <h3 className="text-sm font-bold text-gray-900">
                      UPI / Online Payment
                    </h3>
                    <p className="mt-1 text-xs text-gray-500">
                      Pay using Google Pay, PhonePe, Paytm or UPI
                    </p>
                  </div>
                  <span className="hidden rounded bg-green-50 px-2 py-1 text-[10px] font-bold text-green-600 sm:block">
                    RECOMMENDED
                  </span>
                </div>
              </div>

              <div className="rounded-xl border border-gray-200 p-4">
                <div className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="payment"
                    className="h-4 w-4 accent-violet-600"
                  />
                  <Wallet className="text-gray-500" size={21} />
                  <div className="flex-1">
                    <h3 className="text-sm font-bold text-gray-900">
                      Credit / Debit Card
                    </h3>
                    <p className="mt-1 text-xs text-gray-500">
                      Visa, Mastercard, RuPay and more
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-gray-200 p-4">
                <div className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="payment"
                    className="h-4 w-4 accent-violet-600"
                  />
                  <Banknote className="text-gray-500" size={21} />
                  <div className="flex-1">
                    <h3 className="text-sm font-bold text-gray-900">
                      Cash on Delivery
                    </h3>
                    <p className="mt-1 text-xs text-gray-500">
                      Pay when your order arrives
                    </p>
                  </div>
                </div>
              </div>

            </div>
          </section>

          <section className="rounded-2xl border border-gray-100 bg-white p-5 sm:p-6">
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                <Package size={21} />
              </div>
              <div>
                <h2 className="text-base font-extrabold text-gray-900">
                  Order Items
                </h2>
                <p className="text-xs text-gray-500">
                  3 products in your order
                </p>
              </div>
            </div>

            <div className="space-y-4">

              <div className="flex items-center gap-4 border-b border-gray-100 pb-4">
                <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-gray-50">
                  <Image src="/shirt.jpg" alt="Casual shirt" fill className="object-cover" />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="line-clamp-2 text-sm font-bold text-gray-900">
                    Premium Casual Cotton Shirt
                  </h3>
                  <p className="mt-1 text-xs text-gray-500">
                    Size: M · Qty: 1
                  </p>
                  <p className="mt-2 text-sm font-extrabold text-gray-900">
                    ₹799
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 border-b border-gray-100 pb-4">
                <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-gray-50">
                  <Image src="/shirt2.jpg" alt="Printed shirt" fill className="object-cover" />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="line-clamp-2 text-sm font-bold text-gray-900">
                    Men Printed Casual Shirt
                  </h3>
                  <p className="mt-1 text-xs text-gray-500">
                    Size: L · Qty: 1
                  </p>
                  <p className="mt-2 text-sm font-extrabold text-gray-900">
                    ₹999
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="relative flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-gray-50">
                  <Image src="/cola.jpg" alt="Coca-Cola" fill className="object-contain p-2" />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="line-clamp-2 text-sm font-bold text-gray-900">
                    Coca-Cola Original Taste
                  </h3>
                  <p className="mt-1 text-xs text-gray-500">
                    750ml · Qty: 1
                  </p>
                  <p className="mt-2 text-sm font-extrabold text-gray-900">
                    ₹40
                  </p>
                </div>
              </div>

            </div>
          </section>

        </div>

        <aside className="space-y-5 lg:sticky lg:top-24">

          <div className="rounded-2xl border border-gray-100 bg-white p-5 sm:p-6">
            <h2 className="text-lg font-extrabold text-gray-900">
              Price Details
            </h2>

            <div className="mt-5 flex gap-2">
              <div className="relative flex-1">
                <Tag className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={17} />
                <input
                  type="text"
                  placeholder="Coupon code"
                  className="h-11 w-full rounded-lg border border-gray-200 pl-10 pr-3 text-sm outline-none focus:border-violet-500"
                />
              </div>
              <button className="rounded-lg bg-violet-600 px-4 text-sm font-semibold text-white hover:bg-violet-700">
                Apply
              </button>
            </div>

            <div className="mt-6 space-y-4 border-b border-gray-100 pb-5 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">Subtotal</span>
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
                <span className="font-semibold text-green-600">₹0</span>
              </div>
            </div>

            <div className="flex items-center justify-between py-5">
              <span className="font-bold text-gray-900">Total Amount</span>
              <span className="text-2xl font-extrabold text-violet-700">
                ₹1,127
              </span>
            </div>

            <p className="mb-5 text-xs font-semibold text-green-600">
              You saved ₹711 on this order!
            </p>

            <button className="flex w-full items-center justify-center gap-2 rounded-xl bg-violet-600 py-4 text-sm font-bold text-white shadow-lg shadow-violet-100 transition hover:bg-violet-700">
              Place Order
              <ArrowRight size={18} />
            </button>

            <div className="mt-4 flex items-center justify-center gap-2 text-xs text-gray-400">
              <LockKeyhole size={14} />
              Secure and encrypted checkout
            </div>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-5">
            <div className="flex items-center gap-3">
              <Truck className="text-violet-600" size={22} />
              <div>
                <h3 className="text-sm font-bold text-gray-900">
                  Free Delivery
                </h3>
                <p className="mt-1 text-xs text-gray-500">
                  Your order qualifies for free delivery
                </p>
              </div>
            </div>

            <div className="my-4 border-t border-gray-100" />

            <div className="flex items-center gap-3">
              <ShieldCheck className="text-violet-600" size={22} />
              <div>
                <h3 className="text-sm font-bold text-gray-900">
                  Safe & Secure Payment
                </h3>
                <p className="mt-1 text-xs text-gray-500">
                  Your payment information is protected
                </p>
              </div>
            </div>
          </div>

          <Link
            href="/cart"
            className="flex items-center justify-center gap-2 text-sm font-semibold text-gray-500 hover:text-violet-600"
          >
            <ArrowLeft size={16} />
            Back to Shopping Cart
          </Link>

        </aside>
      </div>
    </main>
  );
}

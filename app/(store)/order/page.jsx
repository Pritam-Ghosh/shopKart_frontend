
import Image from "next/image";
import Link from "next/link";
import {
  Search,
  Package,
  Truck,
  CheckCircle2,
  Clock,
  XCircle,
  ArrowRight,
  ChevronRight,
  ShoppingBag,
  RotateCcw,
  Eye,
  CalendarDays,
  MapPin,
  CreditCard,
} from "lucide-react";

export default function MyOrdersPage() {
  return (
    <main className="mx-auto min-h-screen w-full max-w-7xl px-4 py-8 lg:px-6">

      <div className="mb-8">
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <Link href="/" className="hover:text-violet-600">Home</Link>
          <ChevronRight size={15} />
          <span className="font-semibold text-gray-900">My Orders</span>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-extrabold text-gray-900 sm:text-3xl">
              My Orders
            </h1>
            <p className="mt-1 text-sm text-gray-500">
              Track, manage and view all your orders in one place.
            </p>
          </div>

          <Link
            href="/products"
            className="flex items-center gap-2 rounded-lg bg-violet-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-violet-700"
          >
            <ShoppingBag size={17} />
            Continue Shopping
          </Link>
        </div>
      </div>

      <div className="mb-7 grid grid-cols-2 gap-3 sm:grid-cols-4">

        <div className="rounded-xl border border-gray-100 bg-white p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
              <Package size={20} />
            </div>
            <div>
              <p className="text-xl font-extrabold text-gray-900">12</p>
              <p className="text-xs text-gray-500">Total Orders</p>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-gray-100 bg-white p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <Truck size={20} />
            </div>
            <div>
              <p className="text-xl font-extrabold text-gray-900">02</p>
              <p className="text-xs text-gray-500">In Transit</p>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-gray-100 bg-white p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-50 text-green-600">
              <CheckCircle2 size={20} />
            </div>
            <div>
              <p className="text-xl font-extrabold text-gray-900">08</p>
              <p className="text-xs text-gray-500">Delivered</p>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-gray-100 bg-white p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 text-red-500">
              <XCircle size={20} />
            </div>
            <div>
              <p className="text-xl font-extrabold text-gray-900">02</p>
              <p className="text-xs text-gray-500">Cancelled</p>
            </div>
          </div>
        </div>

      </div>

      <div className="mb-6 flex flex-col justify-between gap-4 rounded-xl border border-gray-100 bg-white p-4 md:flex-row md:items-center">

        <div className="flex flex-wrap items-center gap-2">
          <button className="rounded-lg bg-violet-600 px-4 py-2 text-sm font-semibold text-white">
            All Orders
          </button>
          <button className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-gray-600 hover:border-violet-500 hover:text-violet-600">
            Processing
          </button>
          <button className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-gray-600 hover:border-violet-500 hover:text-violet-600">
            Shipped
          </button>
          <button className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-gray-600 hover:border-violet-500 hover:text-violet-600">
            Delivered
          </button>
          <button className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-gray-600 hover:border-violet-500 hover:text-violet-600">
            Cancelled
          </button>
        </div>

        <div className="relative w-full md:max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={17} />
          <input
            type="text"
            placeholder="Search by order ID..."
            className="h-10 w-full rounded-lg border border-gray-200 pl-10 pr-3 text-sm outline-none focus:border-violet-500"
          />
        </div>
      </div>

      <div className="space-y-5">

        <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white">

          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-100 bg-gray-50/70 p-4 sm:px-6">
            <div className="flex flex-wrap gap-x-6 gap-y-3">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-wider text-gray-400">Order ID</p>
                <p className="mt-1 text-sm font-bold text-gray-900">#SK202612001</p>
              </div>
              <div>
                <p className="text-[11px] font-medium uppercase tracking-wider text-gray-400">Order Date</p>
                <p className="mt-1 text-sm font-semibold text-gray-700">Dec 02, 2026</p>
              </div>
              <div>
                <p className="text-[11px] font-medium uppercase tracking-wider text-gray-400">Total Amount</p>
                <p className="mt-1 text-sm font-bold text-gray-900">₹1,838</p>
              </div>
            </div>

            <span className="flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-600">
              <Truck size={14} />
              Shipped
            </span>
          </div>

          <div className="p-4 sm:p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <div className="flex items-center gap-4">
                <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-gray-50">
                  <Image src="/shirt.jpg" alt="Casual shirt" fill className="object-cover" />
                </div>
                <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-gray-50">
                  <Image src="/shirt2.jpg" alt="Printed shirt" fill className="object-cover" />
                </div>
                <div className="relative flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-gray-50">
                  <Image src="/cola.jpg" alt="Coca-Cola" fill className="object-contain p-2" />
                </div>
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="text-sm font-bold text-gray-900">
                  Premium Casual Cotton Shirt and 2 more items
                </h3>
                <p className="mt-1 text-xs text-gray-500">
                  3 Items · Payment: Online
                </p>
                <p className="mt-2 flex items-center gap-1 text-xs font-medium text-blue-600">
                  <Truck size={14} />
                  Expected delivery: Dec 06, 2026
                </p>
              </div>

              <div className="flex flex-wrap gap-2 sm:flex-col">
                <Link href="/track-order/SK202612001" className="flex items-center justify-center gap-2 rounded-lg bg-violet-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-violet-700">
                  <Truck size={15} />
                  Track Order
                </Link>
                <Link href="/order-details/SK202612001" className="flex items-center justify-center gap-2 rounded-lg border border-gray-200 px-4 py-2.5 text-xs font-semibold text-gray-700 hover:border-violet-500 hover:text-violet-600">
                  <Eye size={15} />
                  View Details
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white">

          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-100 bg-gray-50/70 p-4 sm:px-6">
            <div className="flex flex-wrap gap-x-6 gap-y-3">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-wider text-gray-400">Order ID</p>
                <p className="mt-1 text-sm font-bold text-gray-900">#SK202611025</p>
              </div>
              <div>
                <p className="text-[11px] font-medium uppercase tracking-wider text-gray-400">Order Date</p>
                <p className="mt-1 text-sm font-semibold text-gray-700">Nov 25, 2026</p>
              </div>
              <div>
                <p className="text-[11px] font-medium uppercase tracking-wider text-gray-400">Total Amount</p>
                <p className="mt-1 text-sm font-bold text-gray-900">₹799</p>
              </div>
            </div>

            <span className="flex items-center gap-1.5 rounded-full bg-green-50 px-3 py-1.5 text-xs font-bold text-green-600">
              <CheckCircle2 size={14} />
              Delivered
            </span>
          </div>

          <div className="p-4 sm:p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-gray-50">
                <Image src="/shirt.jpg" alt="Premium cotton shirt" fill className="object-cover" />
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="text-sm font-bold text-gray-900">
                  Premium Casual Cotton Shirt
                </h3>
                <p className="mt-1 text-xs text-gray-500">
                  Size: M · Color: Blue · Qty: 1
                </p>
                <p className="mt-2 text-sm font-bold text-gray-900">₹799</p>
                <p className="mt-2 flex items-center gap-1 text-xs font-medium text-green-600">
                  <CheckCircle2 size={14} />
                  Delivered on Nov 28, 2026
                </p>
              </div>

              <div className="flex flex-wrap gap-2 sm:flex-col">
                <Link href="/order-details/SK202611025" className="flex items-center justify-center gap-2 rounded-lg border border-gray-200 px-4 py-2.5 text-xs font-semibold text-gray-700 hover:border-violet-500 hover:text-violet-600">
                  <Eye size={15} />
                  View Details
                </Link>
                <Link href="/products/classic-casual-shirt" className="flex items-center justify-center gap-2 rounded-lg bg-violet-50 px-4 py-2.5 text-xs font-semibold text-violet-700 hover:bg-violet-100">
                  Buy Again
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white">

          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-100 bg-gray-50/70 p-4 sm:px-6">
            <div className="flex flex-wrap gap-x-6 gap-y-3">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-wider text-gray-400">Order ID</p>
                <p className="mt-1 text-sm font-bold text-gray-900">#SK202611018</p>
              </div>
              <div>
                <p className="text-[11px] font-medium uppercase tracking-wider text-gray-400">Order Date</p>
                <p className="mt-1 text-sm font-semibold text-gray-700">Nov 18, 2026</p>
              </div>
              <div>
                <p className="text-[11px] font-medium uppercase tracking-wider text-gray-400">Total Amount</p>
                <p className="mt-1 text-sm font-bold text-gray-900">₹1,499</p>
              </div>
            </div>

            <span className="flex items-center gap-1.5 rounded-full bg-red-50 px-3 py-1.5 text-xs font-bold text-red-600">
              <XCircle size={14} />
              Cancelled
            </span>
          </div>

          <div className="p-4 sm:p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-gray-50">
                <Image src="/shirt2.jpg" alt="Printed shirt" fill className="object-cover" />
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="text-sm font-bold text-gray-900">
                  Men Printed Casual Shirt
                </h3>
                <p className="mt-1 text-xs text-gray-500">
                  Size: L · Color: White · Qty: 1
                </p>
                <p className="mt-2 text-sm font-bold text-gray-900">₹1,499</p>
                <p className="mt-2 flex items-center gap-1 text-xs font-medium text-red-500">
                  <XCircle size={14} />
                  Order cancelled
                </p>
              </div>

              <div className="flex flex-wrap gap-2 sm:flex-col">
                <Link href="/order-details/SK202611018" className="flex items-center justify-center gap-2 rounded-lg border border-gray-200 px-4 py-2.5 text-xs font-semibold text-gray-700 hover:border-violet-500 hover:text-violet-600">
                  <Eye size={15} />
                  View Details
                </Link>
                <Link href="/products" className="flex items-center justify-center gap-2 rounded-lg bg-violet-50 px-4 py-2.5 text-xs font-semibold text-violet-700 hover:bg-violet-100">
                  Shop Again
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white">

          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-100 bg-gray-50/70 p-4 sm:px-6">
            <div className="flex flex-wrap gap-x-6 gap-y-3">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-wider text-gray-400">Order ID</p>
                <p className="mt-1 text-sm font-bold text-gray-900">#SK202612003</p>
              </div>
              <div>
                <p className="text-[11px] font-medium uppercase tracking-wider text-gray-400">Order Date</p>
                <p className="mt-1 text-sm font-semibold text-gray-700">Dec 03, 2026</p>
              </div>
              <div>
                <p className="text-[11px] font-medium uppercase tracking-wider text-gray-400">Total Amount</p>
                <p className="mt-1 text-sm font-bold text-gray-900">₹999</p>
              </div>
            </div>

            <span className="flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-600">
              <Clock size={14} />
              Processing
            </span>
          </div>

          <div className="p-4 sm:p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-gray-50">
                <Image src="/shirt2.jpg" alt="Casual shirt" fill className="object-cover" />
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="text-sm font-bold text-gray-900">
                  Men Printed Casual Shirt
                </h3>
                <p className="mt-1 text-xs text-gray-500">
                  Size: L · Color: White · Qty: 1
                </p>
                <p className="mt-2 text-sm font-bold text-gray-900">₹999</p>
                <p className="mt-2 flex items-center gap-1 text-xs font-medium text-amber-600">
                  <Clock size={14} />
                  Preparing your order
                </p>
              </div>

              <div className="flex flex-wrap gap-2 sm:flex-col">
                <Link href="/order-details/SK202612003" className="flex items-center justify-center gap-2 rounded-lg border border-gray-200 px-4 py-2.5 text-xs font-semibold text-gray-700 hover:border-violet-500 hover:text-violet-600">
                  <Eye size={15} />
                  View Details
                </Link>
                <button className="flex items-center justify-center gap-2 rounded-lg border border-red-100 px-4 py-2.5 text-xs font-semibold text-red-500 hover:bg-red-50">
                  Cancel Order
                </button>
              </div>
            </div>
          </div>
        </div>

      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-gray-100 bg-white p-5">
        <div>
          <p className="text-sm font-bold text-gray-900">
            Need help with your order?
          </p>
          <p className="mt-1 text-xs text-gray-500">
            Our support team is here to help you.
          </p>
        </div>

        <Link
          href="/contact"
          className="flex items-center gap-2 rounded-lg border border-violet-600 px-4 py-2.5 text-sm font-semibold text-violet-600 hover:bg-violet-50"
        >
          Contact Support
          <ArrowRight size={16} />
        </Link>
      </div>

    </main>
  );
}

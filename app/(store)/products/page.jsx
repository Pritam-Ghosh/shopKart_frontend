
import Image from "next/image";
import Link from "next/link";
import {
  Search,
  SlidersHorizontal,
  ChevronDown,
  Heart,
  Star,
  ShoppingCart,
  X,
} from "lucide-react";

export default function ProductsPage() {
  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-6 lg:px-6">
      <div className="mb-6">
        <div className="flex flex-wrap items-center gap-2 text-sm text-gray-500">
          <Link href="/" className="hover:text-violet-600">Home</Link>
          <span>/</span>
          <Link href="/categories" className="hover:text-violet-600">Categories</Link>
          <span>/</span>
          <span className="font-semibold text-gray-900">Fashion</span>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-extrabold text-gray-900 sm:text-3xl">
              Fashion Collection
            </h1>
            <p className="mt-1 text-sm text-gray-500">
              Showing <span className="font-semibold text-gray-800">1,240</span> products
            </p>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <button className="flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-sm font-semibold text-gray-700">
              <SlidersHorizontal size={16} />
              Filters
            </button>
          </div>
        </div>
      </div>

      <div className="mb-5 flex flex-col justify-between gap-4 border-y border-gray-100 py-4 md:flex-row md:items-center">
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-2 hidden text-sm font-bold text-gray-900 lg:block">
            FILTERS
          </span>

          <button className="flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-700 hover:border-violet-500">
            Category <ChevronDown size={15} />
          </button>

          <button className="flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-700 hover:border-violet-500">
            Brand <ChevronDown size={15} />
          </button>

          <button className="flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-700 hover:border-violet-500">
            Price <ChevronDown size={15} />
          </button>

          <button className="flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-700 hover:border-violet-500">
            Color <ChevronDown size={15} />
          </button>

          <button className="flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-700 hover:border-violet-500">
            Rating <ChevronDown size={15} />
          </button>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <span className="whitespace-nowrap text-sm text-gray-500">
            Sort by:
          </span>
          <select className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-semibold text-gray-800 outline-none focus:border-violet-500 sm:w-auto">
            <option>Recommended</option>
            <option>Popularity</option>
            <option>Price: Low to High</option>
            <option>Price: High to Low</option>
            <option>Newest First</option>
            <option>Customer Rating</option>
          </select>
        </div>
      </div>

      <div className="flex items-start gap-6">
        <aside className="hidden w-60 shrink-0 border-r border-gray-100 pr-5 lg:block">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="font-bold text-gray-900">Filters</h2>
            <button className="text-xs font-semibold text-violet-600">
              Clear All
            </button>
          </div>

          <div className="border-b border-gray-100 pb-6">
            <h3 className="mb-4 text-sm font-bold text-gray-900">CATEGORY</h3>

            <div className="space-y-3 text-sm text-gray-600">
              <label className="flex items-center gap-3"><input type="checkbox" className="accent-violet-600" /> Men</label>
              <label className="flex items-center gap-3"><input type="checkbox" className="accent-violet-600" /> Women</label>
              <label className="flex items-center gap-3"><input type="checkbox" className="accent-violet-600" /> Boys</label>
              <label className="flex items-center gap-3"><input type="checkbox" className="accent-violet-600" /> Girls</label>
              <label className="flex items-center gap-3"><input type="checkbox" className="accent-violet-600" /> Kids</label>
            </div>
          </div>

          <div className="border-b border-gray-100 py-6">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-sm font-bold text-gray-900">BRAND</h3>
              <Search size={17} className="text-gray-400" />
            </div>

            <div className="space-y-3 text-sm text-gray-600">
              <label className="flex items-center gap-3"><input type="checkbox" className="accent-violet-600" /> Roadster <span className="text-xs text-gray-400">(120)</span></label>
              <label className="flex items-center gap-3"><input type="checkbox" className="accent-violet-600" /> HIGHLANDER</label>
              <label className="flex items-center gap-3"><input type="checkbox" className="accent-violet-600" /> Allen Solly</label>
              <label className="flex items-center gap-3"><input type="checkbox" className="accent-violet-600" /> Peter England</label>
              <label className="flex items-center gap-3"><input type="checkbox" className="accent-violet-600" /> Louis Philippe</label>
              <label className="flex items-center gap-3"><input type="checkbox" className="accent-violet-600" /> HERE&NOW</label>
            </div>
          </div>

          <div className="border-b border-gray-100 py-6">
            <h3 className="mb-4 text-sm font-bold text-gray-900">PRICE</h3>

            <div className="space-y-3 text-sm text-gray-600">
              <label className="flex items-center gap-3"><input type="checkbox" className="accent-violet-600" /> Under ₹500</label>
              <label className="flex items-center gap-3"><input type="checkbox" className="accent-violet-600" /> ₹500 - ₹1,000</label>
              <label className="flex items-center gap-3"><input type="checkbox" className="accent-violet-600" /> ₹1,000 - ₹2,000</label>
              <label className="flex items-center gap-3"><input type="checkbox" className="accent-violet-600" /> ₹2,000 - ₹5,000</label>
              <label className="flex items-center gap-3"><input type="checkbox" className="accent-violet-600" /> Above ₹5,000</label>
            </div>
          </div>

          <div className="border-b border-gray-100 py-6">
            <h3 className="mb-4 text-sm font-bold text-gray-900">COLOR</h3>

            <div className="flex flex-wrap gap-3">
              <span className="h-7 w-7 rounded-full border border-gray-200 bg-black" />
              <span className="h-7 w-7 rounded-full border border-gray-200 bg-white" />
              <span className="h-7 w-7 rounded-full border border-gray-200 bg-blue-600" />
              <span className="h-7 w-7 rounded-full border border-gray-200 bg-red-500" />
              <span className="h-7 w-7 rounded-full border border-gray-200 bg-green-600" />
              <span className="h-7 w-7 rounded-full border border-gray-200 bg-yellow-400" />
              <span className="h-7 w-7 rounded-full border border-gray-200 bg-pink-400" />
              <span className="h-7 w-7 rounded-full border border-gray-200 bg-gray-400" />
            </div>
          </div>

          <div className="py-6">
            <h3 className="mb-4 text-sm font-bold text-gray-900">CUSTOMER RATING</h3>

            <div className="space-y-3 text-sm text-gray-600">
              <label className="flex items-center gap-2"><input type="checkbox" className="accent-violet-600" /> 4★ & above</label>
              <label className="flex items-center gap-2"><input type="checkbox" className="accent-violet-600" /> 3★ & above</label>
              <label className="flex items-center gap-2"><input type="checkbox" className="accent-violet-600" /> 2★ & above</label>
            </div>
          </div>
        </aside>

        <div className="min-w-0 flex-1">
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <span className="text-xs text-gray-500">Active filters:</span>
            <span className="flex items-center gap-1 rounded-full bg-violet-50 px-3 py-1.5 text-xs font-medium text-violet-700">
              Fashion <X size={13} />
            </span>
            <span className="flex items-center gap-1 rounded-full bg-violet-50 px-3 py-1.5 text-xs font-medium text-violet-700">
              Men <X size={13} />
            </span>
          </div>

          <div className="grid grid-cols-2 gap-x-3 gap-y-7 sm:grid-cols-3 sm:gap-x-5 lg:grid-cols-3 xl:grid-cols-4">

            <div className="group min-w-0">
              <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-gray-50">
                <Image src="/shirt.jpg" alt="Blue casual shirt" fill sizes="(max-width: 640px) 50vw, 25vw" className="object-cover transition duration-500 group-hover:scale-105" />
                <span className="absolute left-2 top-2 rounded bg-violet-600 px-2 py-1 text-[10px] font-bold text-white sm:text-xs">20% OFF</span>
                <button className="absolute right-2 top-2 rounded-full bg-white p-2 text-gray-600 shadow-sm hover:text-violet-600"><Heart size={17} /></button>
                <span className="absolute bottom-2 left-2 flex items-center gap-1 rounded bg-white px-2 py-1 text-xs font-semibold text-gray-800"><Star size={12} className="fill-amber-400 text-amber-400" /> 4.8</span>
              </div>
              <div className="pt-3">
                <p className="text-xs font-semibold text-violet-600">Peter England</p>
                <h3 className="mt-1 line-clamp-2 text-sm font-semibold text-gray-900">Slim Fit Casual Cotton Shirt</h3>
                <div className="mt-2 flex flex-wrap items-center gap-2">
                  <span className="text-sm font-bold text-gray-900">₹799</span>
                  <span className="text-xs text-gray-400 line-through">₹999</span>
                  <span className="text-xs font-semibold text-green-600">20% OFF</span>
                </div>
                <button className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg border border-violet-600 py-2 text-xs font-semibold text-violet-600 transition hover:bg-violet-600 hover:text-white sm:text-sm">
                  <ShoppingCart size={15} /> Add to Cart
                </button>
              </div>
            </div>

            <div className="group min-w-0">
              <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-gray-50">
                <Image src="/shirt2.jpg" alt="Printed casual shirt" fill sizes="(max-width: 640px) 50vw, 25vw" className="object-cover transition duration-500 group-hover:scale-105" />
                <span className="absolute left-2 top-2 rounded bg-violet-600 px-2 py-1 text-[10px] font-bold text-white sm:text-xs">30% OFF</span>
                <button className="absolute right-2 top-2 rounded-full bg-white p-2 text-gray-600 shadow-sm hover:text-violet-600"><Heart size={17} /></button>
                <span className="absolute bottom-2 left-2 flex items-center gap-1 rounded bg-white px-2 py-1 text-xs font-semibold text-gray-800"><Star size={12} className="fill-amber-400 text-amber-400" /> 4.7</span>
              </div>
              <div className="pt-3">
                <p className="text-xs font-semibold text-violet-600">Roadster</p>
                <h3 className="mt-1 line-clamp-2 text-sm font-semibold text-gray-900">Men Printed Casual Shirt</h3>
                <div className="mt-2 flex flex-wrap items-center gap-2">
                  <span className="text-sm font-bold text-gray-900">₹999</span>
                  <span className="text-xs text-gray-400 line-through">₹1,499</span>
                  <span className="text-xs font-semibold text-green-600">30% OFF</span>
                </div>
                <button className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg border border-violet-600 py-2 text-xs font-semibold text-violet-600 transition hover:bg-violet-600 hover:text-white sm:text-sm">
                  <ShoppingCart size={15} /> Add to Cart
                </button>
              </div>
            </div>

            <div className="group min-w-0">
              <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-gray-50">
                <Image src="/jeans.jpg" alt="Blue denim jeans" fill sizes="(max-width: 640px) 50vw, 25vw" className="object-cover transition duration-500 group-hover:scale-105" />
                <span className="absolute left-2 top-2 rounded bg-violet-600 px-2 py-1 text-[10px] font-bold text-white sm:text-xs">15% OFF</span>
                <button className="absolute right-2 top-2 rounded-full bg-white p-2 text-gray-600 shadow-sm hover:text-violet-600"><Heart size={17} /></button>
                <span className="absolute bottom-2 left-2 flex items-center gap-1 rounded bg-white px-2 py-1 text-xs font-semibold text-gray-800"><Star size={12} className="fill-amber-400 text-amber-400" /> 4.6</span>
              </div>
              <div className="pt-3">
                <p className="text-xs font-semibold text-violet-600">HIGHLANDER</p>
                <h3 className="mt-1 line-clamp-2 text-sm font-semibold text-gray-900">Men Slim Fit Denim Jeans</h3>
                <div className="mt-2 flex flex-wrap items-center gap-2">
                  <span className="text-sm font-bold text-gray-900">₹1,099</span>
                  <span className="text-xs text-gray-400 line-through">₹1,299</span>
                  <span className="text-xs font-semibold text-green-600">15% OFF</span>
                </div>
                <button className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg border border-violet-600 py-2 text-xs font-semibold text-violet-600 transition hover:bg-violet-600 hover:text-white sm:text-sm">
                  <ShoppingCart size={15} /> Add to Cart
                </button>
              </div>
            </div>

            <div className="group min-w-0">
              <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-gray-50">
                <Image src="/shirt.jpg" alt="White formal shirt" fill sizes="(max-width: 640px) 50vw, 25vw" className="object-cover transition duration-500 group-hover:scale-105" />
                <span className="absolute left-2 top-2 rounded bg-violet-600 px-2 py-1 text-[10px] font-bold text-white sm:text-xs">25% OFF</span>
                <button className="absolute right-2 top-2 rounded-full bg-white p-2 text-gray-600 shadow-sm hover:text-violet-600"><Heart size={17} /></button>
                <span className="absolute bottom-2 left-2 flex items-center gap-1 rounded bg-white px-2 py-1 text-xs font-semibold text-gray-800"><Star size={12} className="fill-amber-400 text-amber-400" /> 4.9</span>
              </div>
              <div className="pt-3">
                <p className="text-xs font-semibold text-violet-600">Allen Solly</p>
                <h3 className="mt-1 line-clamp-2 text-sm font-semibold text-gray-900">Men Premium Formal Shirt</h3>
                <div className="mt-2 flex flex-wrap items-center gap-2">
                  <span className="text-sm font-bold text-gray-900">₹899</span>
                  <span className="text-xs text-gray-400 line-through">₹1,199</span>
                  <span className="text-xs font-semibold text-green-600">25% OFF</span>
                </div>
                <button className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg border border-violet-600 py-2 text-xs font-semibold text-violet-600 transition hover:bg-violet-600 hover:text-white sm:text-sm">
                  <ShoppingCart size={15} /> Add to Cart
                </button>
              </div>
            </div>

          </div>

          <div className="mt-12 flex items-center justify-center gap-2">
            <button className="rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-500">Previous</button>
            <button className="rounded-lg bg-violet-600 px-4 py-2 text-sm font-semibold text-white">1</button>
            <button className="rounded-lg border border-gray-200 px-4 py-2 text-sm text-gray-700 hover:border-violet-600 hover:text-violet-600">2</button>
            <button className="rounded-lg border border-gray-200 px-4 py-2 text-sm text-gray-700 hover:border-violet-600 hover:text-violet-600">3</button>
            <span className="px-1 text-gray-400">...</span>
            <button className="rounded-lg border border-gray-200 px-4 py-2 text-sm text-gray-700 hover:border-violet-600 hover:text-violet-600">10</button>
            <button className="rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-700 hover:border-violet-600 hover:text-violet-600">Next</button>
          </div>
        </div>
      </div>
    </main>
  );
}

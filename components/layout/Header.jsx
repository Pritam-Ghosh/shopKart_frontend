
import Link from "next/link";
import {
  Search,
  MapPin,
  ShoppingBag,
  Heart,
  ShoppingCart,
  UserRound,
  Menu,
  ChevronDown,
  ArrowRight,
  Package,
} from "lucide-react";
import { useState } from "react";
import { useSelector } from "react-redux";

const categories = [
  "Fashion",
  "Electronics",
  "Mobiles",
  "Laptops",
  "Home & Living",
  "Beauty",
  "Sports",
  "Books",
];

export default function Header() {

  const [location, setLocation] = useState({
    latitude: null,
    longitude: null,
    address: "",
  });
  const [loadingLocation, setLoadingLocation] = useState(false);
const user = useSelector((state)=> state.user)
  const handleGetLocation = () => {
    if (!navigator.geolocation) {
      toast.error("Geolocation is not supported");
      return;
    }

    setLoadingLocation(true);

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords;

          const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latitude}&lon=${longitude}`
          );

          if (!response.ok) {
            throw new Error("Unable to fetch address");
          }

          const data = await response.json();

          setLocation({
            latitude,
            longitude,
            address: data.display_name,
          });

          toast.success("Location detected successfully");
        } catch (error) {
          toast.error(error.message);
        } finally {
          setLoadingLocation(false);
        }
      },
      (error) => {
        toast.error(error.message);
        setLoadingLocation(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      }
    );
  };

  return (
    <header className="w-full bg-white">

      {/* <div className="bg-gradient-to-r from-violet-700 to-purple-600 px-4 py-2 text-center text-sm text-white">
        <p>
          🎉 Big Sale: Up to 70% Off on Electronics, Fashion & More!
          <Link
            href="/products"
            className="ml-2 font-semibold underline underline-offset-4"
          >
            Shop Now →
          </Link>
        </p>
      </div> */}

      <div className="border-b border-gray-100">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-5 px-4 py-4 lg:px-6">

          <Link href="/" className="flex shrink-0 items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-600 text-white">
              <ShoppingBag size={23} />
            </div>
            <span className="text-2xl font-extrabold tracking-tight text-gray-900">
              Shop<span className="text-violet-600">Kart</span>
            </span>
          </Link>

          <button
            type="button"
            className="hidden shrink-0 items-center gap-2 text-left lg:flex"
            onClick={handleGetLocation}
          >
            <MapPin size={21} className="text-gray-800" />
            <span>
              <span className="block text-xs text-gray-500">
                Deliver to
              </span>
              <span className="text-sm font-semibold text-gray-900">
                {loadingLocation
                  ? "Detecting location..."
                  : location.address?.split(",")[0] || "Select Location"}

              </span>
            </span>
          </button>


          <form
            action="/search"
            method="GET"
            role="search"
            className="hidden min-w-0 flex-1 md:flex"
          >
            <div className="flex w-full overflow-hidden rounded-lg border border-gray-200 transition focus-within:border-violet-500 focus-within:ring-2 focus-within:ring-violet-100">
              <input
                type="search"
                name="q"
                placeholder="Search for products, brands and more..."
                aria-label="Search products"
                className="w-full bg-white px-4 py-3 text-sm text-gray-900 outline-none placeholder:text-gray-400"
              />
              <button
                type="submit"
                aria-label="Search"
                className="flex items-center justify-center bg-violet-600 px-5 text-white transition hover:bg-violet-700"
              >
                <Search size={20} />
              </button>
            </div>
          </form>


          <div className="flex shrink-0 items-center gap-4 sm:gap-6">

            <Link
              href="/orders"
              className="hidden flex-col items-center gap-1 text-gray-700 transition hover:text-violet-600 sm:flex"
            >
              <Package size={21} />
              <span className="text-xs font-medium">Orders</span>
            </Link>

            <Link
              href="/wishlist"
              className="hidden flex-col items-center gap-1 text-gray-700 transition hover:text-violet-600 sm:flex"
            >
              <Heart size={22} />
              <span className="text-xs font-medium">Wishlist</span>
            </Link>

            <Link
              href="/cart"
              className="relative flex flex-col items-center gap-1 text-gray-700 transition hover:text-violet-600"
            >
              <ShoppingCart size={22} />
              <span className="text-xs font-medium">Cart</span>
              <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-violet-600 text-[10px] text-white">
                0
              </span>
            </Link>

            <Link
              href="/profile"
              className="hidden items-center gap-2 text-gray-800 transition hover:text-violet-600 sm:flex"
            >
              <UserRound size={23} />
              <span className="text-xs font-semibold">

{user.isLoggedIn? user.user.name : <>Login <br/> Sign Up </>}

  
              </span>
            </Link>

          </div>
        </div>


        <div className="px-4 pb-4 md:hidden">
          <form action="/search" method="GET" role="search">
            <div className="flex overflow-hidden rounded-lg border border-gray-200 focus-within:border-violet-500">
              <input
                type="search"
                name="q"
                placeholder="Search products and brands..."
                aria-label="Search products"
                className="w-full px-3 py-3 text-sm outline-none"
              />
              <button
                type="submit"
                aria-label="Search"
                className="bg-violet-600 px-4 text-white"
              >
                <Search size={19} />
              </button>
            </div>
          </form>
        </div>
      </div>


      <nav className="border-b border-gray-100">
        <div className="mx-auto flex max-w-7xl items-center gap-7 overflow-x-auto px-4 py-3 lg:px-6">

          <Link
            href="/categories"
            className="flex shrink-0 items-center gap-2 rounded-lg bg-violet-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-violet-700"
          >
            <Menu size={18} />
            All Categories
          </Link>

          {categories.map((category) => (
            <Link
              key={category}
              href={`/categories/${category.toLowerCase().replaceAll(" ", "-")}`}
              className="shrink-0 text-sm font-medium text-gray-700 transition hover:text-violet-600"
            >
              {category}
            </Link>
          ))}

          <Link
            href="/categories"
            className="flex shrink-0 items-center gap-1 text-sm font-medium text-gray-700 transition hover:text-violet-600"
          >
            More <ChevronDown size={15} />
          </Link>

          <Link
            href="/products"
            className="ml-auto hidden shrink-0 items-center gap-1 text-sm font-semibold text-violet-600 xl:flex"
          >
            View All <ArrowRight size={16} />
          </Link>

        </div>
      </nav>
    </header>
  );
}

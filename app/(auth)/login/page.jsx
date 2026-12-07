"use client"
import Image from "next/image";
import Link from "next/link";
import {
  Mail,
  LockKeyhole,
  Eye,
  ArrowRight,
  ShoppingBag,
  ShieldCheck,
  Truck,
  Headphones,
} from "lucide-react";
import { useState } from "react";
import { api, ENDPOINT } from "../../../lib/api"
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import {userLoggedInDetails} from "../../../redux/slice/UserSlice"
import { useDispatch } from 'react-redux';
export default function LoginPage() {

  const router = useRouter()
  const [formData, setFromData] = useState({
    email: "",
    password: ""
  })
  const dispatch = useDispatch();



  const handleChange = (e) => {
    const { name, value } = e.target
    setFromData((prev) => ({
      ...prev,
      [name]: value
    }))
  }



  const handleLogin = async (e) => {
    e.preventDefault()
    try {

      const resp = await api.post(ENDPOINT.login, formData)

      if (resp.data.status === "success") {
        toast.success("Login successful!");
       const dis =  dispatch(userLoggedInDetails(resp.data.user))
       console.log("dis: ",dis)
        router.push("/");
      }
      console.log(resp)

    } catch (err) {
      toast.error(err.response?.data?.message || err.message);
    }
  }

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="mx-auto grid min-h-screen max-w-7xl grid-cols-1 lg:grid-cols-2">

        <section className="relative hidden overflow-hidden bg-gradient-to-br from-violet-700 via-purple-700 to-indigo-900 p-12 lg:flex lg:flex-col lg:justify-between">
          <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-purple-400/20 blur-3xl" />

          <Link href="/" className="relative z-10 flex items-center gap-2 text-2xl font-extrabold text-white">
            <ShoppingBag size={30} />
            ShopKart
          </Link>

          <div className="relative z-10">
            <span className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-purple-100">
              Welcome to ShopKart
            </span>

            <h1 className="mt-7 max-w-lg text-5xl font-extrabold leading-tight text-white">
              Shopping made
              <span className="block text-purple-200">simple & exciting.</span>
            </h1>

            <p className="mt-5 max-w-md text-base leading-7 text-purple-100">
              Discover amazing products, exclusive deals and a seamless
              shopping experience. Everything you love, all in one place.
            </p>

            <div className="relative mt-10 flex h-64 items-center justify-center overflow-hidden rounded-3xl border border-white/20 bg-white/10">
              <Image
                src="/login-banner.jpg"
                alt="ShopKart shopping collection"
                fill
                sizes="(max-width: 1024px) 0px, 50vw"
                className="object-cover opacity-90"
              />
            </div>
          </div>

          <div className="relative z-10 grid grid-cols-3 gap-4 border-t border-white/20 pt-7">
            <div>
              <Truck className="mb-2 text-purple-200" size={22} />
              <p className="text-xs font-semibold text-white">Fast Delivery</p>
            </div>
            <div>
              <ShieldCheck className="mb-2 text-purple-200" size={22} />
              <p className="text-xs font-semibold text-white">Secure Payment</p>
            </div>
            <div>
              <Headphones className="mb-2 text-purple-200" size={22} />
              <p className="text-xs font-semibold text-white">24/7 Support</p>
            </div>
          </div>
        </section>

        <section className="flex items-center justify-center px-5 py-12 sm:px-10 lg:px-16">
          <div className="w-full max-w-md">

            <Link href="/" className="mb-10 flex items-center gap-2 text-xl font-extrabold text-violet-700 lg:hidden">
              <ShoppingBag size={26} />
              ShopKart
            </Link>

            <div className="mb-8">
              <p className="mb-3 text-sm font-semibold text-violet-600">
                WELCOME BACK!
              </p>

              <h2 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
                Sign in to your account
              </h2>

              <p className="mt-3 text-sm leading-6 text-gray-500">
                Enter your credentials to access your account and continue shopping.
              </p>
            </div>

            <form className="space-y-5">

              <div>
                <label htmlFor="email" className="mb-2 block text-sm font-semibold text-gray-700">
                  Email Address
                </label>

                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={19} />
                  <input
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    type="email"
                    placeholder="you@example.com"
                    className="h-13 w-full rounded-xl border border-gray-200 bg-white pl-12 pr-4 text-sm outline-none transition placeholder:text-gray-400 focus:border-violet-500 focus:ring-4 focus:ring-violet-100"
                  />
                </div>
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label htmlFor="password" className="text-sm font-semibold text-gray-700">
                    Password
                  </label>

                  <Link href="/forgot-password" className="text-xs font-semibold text-violet-600 hover:text-violet-800">
                    Forgot Password?
                  </Link>
                </div>

                <div className="relative">
                  <LockKeyhole className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={19} />
                  <input
                    id="password"
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    className="h-13 w-full rounded-xl border border-gray-200 bg-white pl-12 pr-12 text-sm outline-none transition placeholder:text-gray-400 focus:border-violet-500 focus:ring-4 focus:ring-violet-100"
                  />
                  <Eye className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer text-gray-400" size={19} />
                </div>
              </div>

              <div className="flex items-center gap-2">
                <input
                  id="remember"
                  type="checkbox"
                  className="h-4 w-4 rounded accent-violet-600"
                />
                <label htmlFor="remember" className="text-sm text-gray-600">
                  Remember me
                </label>
              </div>

              <button
                onClick={handleLogin}

                className="flex h-13 w-full items-center justify-center gap-2 rounded-xl bg-violet-600 text-sm font-bold text-white shadow-lg shadow-violet-200 transition hover:bg-violet-700"
              >
                Sign In
                <ArrowRight size={18} />
              </button>

            </form>

            <div className="my-7 flex items-center gap-4">
              <div className="h-px flex-1 bg-gray-200" />
              <span className="text-xs font-medium text-gray-400">
                NEW TO SHOPKART?
              </span>
              <div className="h-px flex-1 bg-gray-200" />
            </div>

            <Link
              href="/signup"
              className="flex h-13 w-full items-center justify-center rounded-xl border-2 border-violet-200 text-sm font-bold text-violet-700 transition hover:border-violet-600 hover:bg-violet-50"
            >
              Create an Account
            </Link>

            <p className="mt-8 text-center text-xs leading-5 text-gray-400">
              By signing in, you agree to our{" "}
              <Link href="/terms" className="font-semibold text-violet-600">
                Terms of Service
              </Link>{" "}
              and{" "}
              <Link href="/privacy" className="font-semibold text-violet-600">
                Privacy Policy
              </Link>.
            </p>

          </div>
        </section>

      </div>
    </main>
  );
}

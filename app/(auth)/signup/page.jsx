"use client"
import Image from "next/image";
import Link from "next/link";
import {
  UserRound,
  Mail,
  LockKeyhole,
  Phone,
  ArrowRight,
  ShoppingBag,
  Gift,
  Truck,
  Sparkles,
} from "lucide-react";
import { useState } from "react";
import { api, ENDPOINT } from "../../../lib/api"
export default function SignupPage() {


  const [formData, setFromData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  })
  const handleChange = (e) => {

    const { name, value } = e.target

    setFromData((prev) => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSignup = async (e) => {
    e.preventDefault()
    try {

      const resp = await api.post(ENDPOINT.signup, formData)

      if(resp.data.status === "sucess"){
        
        console.log(resp.data)
      }

    } catch (err) {
      console.log(err.message)
    }
  }


  return (
    <main className="min-h-screen bg-white">
      <div className="grid min-h-screen lg:grid-cols-2">
        <section className="relative hidden overflow-hidden bg-[#f3edff] lg:flex lg:flex-col lg:justify-between">
          <div className="absolute -left-28 -top-28 h-80 w-80 rounded-full bg-purple-200/50 blur-3xl" />
          <div className="absolute -bottom-20 -right-20 h-80 w-80 rounded-full bg-pink-200/40 blur-3xl" />

          <div className="relative z-10 px-12 pt-12 xl:px-20">
            <Link href="/" className="inline-flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-600 text-white">
                <ShoppingBag size={22} />
              </div>
              <span className="text-2xl font-extrabold tracking-tight text-gray-900">
                Shop<span className="text-violet-600">Kart</span>
              </span>
            </Link>

            <div className="mt-16 max-w-lg">
              <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-violet-700 shadow-sm">
                <Sparkles size={16} />
                Your style, your identity
              </span>

              <h1 className="mt-6 text-4xl font-extrabold leading-tight text-gray-900 xl:text-5xl">
                Discover your
                <span className="block text-violet-600">fashion story.</span>
              </h1>

              <p className="mt-5 max-w-md text-base leading-7 text-gray-600">
                Create your account and explore the latest trends in fashion,
                footwear, accessories, and more.
              </p>
            </div>
          </div>

          <div className="relative mx-auto mt-8 w-full max-w-lg px-8">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
              <Image
                src="/signup-banner.jpg"
                alt="Fashion collection"
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>

          <div className="relative z-10 grid grid-cols-3 gap-5 px-12 pb-12 pt-8 xl:px-20">
            <div>
              <Gift className="mb-3 text-violet-600" size={23} />
              <p className="text-sm font-bold text-gray-900">Exclusive Deals</p>
              <p className="mt-1 text-xs text-gray-500">Member-only offers</p>
            </div>
            <div>
              <Truck className="mb-3 text-violet-600" size={23} />
              <p className="text-sm font-bold text-gray-900">Easy Shopping</p>
              <p className="mt-1 text-xs text-gray-500">Hassle-free orders</p>
            </div>
            <div>
              <Sparkles className="mb-3 text-violet-600" size={23} />
              <p className="text-sm font-bold text-gray-900">Latest Trends</p>
              <p className="mt-1 text-xs text-gray-500">Find your style</p>
            </div>
          </div>
        </section>

        <section className="flex items-center justify-center px-5 py-10 sm:px-10 lg:px-12">
          <div className="w-full max-w-md">
            <div className="mb-10 flex items-center justify-between lg:hidden">
              <Link href="/" className="flex items-center gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-600 text-white">
                  <ShoppingBag size={22} />
                </div>
                <span className="text-xl font-extrabold text-gray-900">
                  Shop<span className="text-violet-600">Kart</span>
                </span>
              </Link>
              <span className="text-sm text-gray-500">Create account</span>
            </div>

            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-violet-600">
                Join ShopKart
              </p>

              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
                Create account
              </h2>

              <p className="mt-3 text-sm leading-6 text-gray-500">
                Sign up to explore the latest fashion and get access to
                exclusive shopping offers.
              </p>
            </div>

            <form className="mt-8 space-y-5">
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Full Name
                </label>
                <div className="flex h-12 items-center gap-3 rounded-xl border border-gray-200 px-4 transition focus-within:border-violet-500 focus-within:ring-2 focus-within:ring-violet-100">
                  <UserRound size={19} className="text-gray-400" />
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    className="h-full w-full bg-transparent text-sm text-gray-900 outline-none placeholder:text-gray-400"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Email Address
                </label>
                <div className="flex h-12 items-center gap-3 rounded-xl border border-gray-200 px-4 transition focus-within:border-violet-500 focus-within:ring-2 focus-within:ring-violet-100">
                  <Mail size={19} className="text-gray-400" />
                  <input
                    type="email"
                            name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    className="h-full w-full bg-transparent text-sm text-gray-900 outline-none placeholder:text-gray-400"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
          passowrd
                </label>
                <div className="flex h-12 items-center gap-3 rounded-xl border border-gray-200 px-4 transition focus-within:border-violet-500 focus-within:ring-2 focus-within:ring-violet-100">
                  <Phone size={19} className="text-gray-400" />
                  <input
                    type="password"
                            name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter your passowrd"
                    className="h-full w-full bg-transparent text-sm text-gray-900 outline-none placeholder:text-gray-400"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                 Confirm Password
                </label>
                <div className="flex h-12 items-center gap-3 rounded-xl border border-gray-200 px-4 transition focus-within:border-violet-500 focus-within:ring-2 focus-within:ring-violet-100">
                  <LockKeyhole size={19} className="text-gray-400" />
                  <input
                             name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    type="password"
                    placeholder="write confirm password"
                    className="h-full w-full bg-transparent text-sm text-gray-900 outline-none placeholder:text-gray-400"
                  />
                </div>
              </div>

              <p className="text-xs leading-5 text-gray-500">
                By creating an account, you agree to our{" "}
                <Link href="/terms" className="font-semibold text-violet-600 hover:underline">
                  Terms of Service
                </Link>{" "}
                and{" "}
                <Link href="/privacy" className="font-semibold text-violet-600 hover:underline">
                  Privacy Policy
                </Link>.
              </p>

              <button
                type="submit"
                onClick={handleSignup}
                className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-violet-600 text-sm font-bold text-white shadow-lg shadow-violet-200 transition hover:bg-violet-700"
              >
                Create Account
                <ArrowRight size={18} />
              </button>
            </form>

            <div className="mt-8 text-center text-sm text-gray-500">
              Already have an account?{" "}
              <Link
                href="/login"
                className="font-bold text-violet-600 hover:text-violet-700"
              >
                Sign in
              </Link>
            </div>

            <p className="mt-10 text-center text-xs text-gray-400">
              © {new Date().getFullYear()} ShopKart. All rights reserved.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}

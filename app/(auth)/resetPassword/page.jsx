
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  LockKeyhole,
  Mail,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  X,
  KeyRound,
  Eye,
  EyeOff,
} from "lucide-react";
import { api, ENDPOINT } from "../../../lib/api";
import { toast } from "sonner";

export default function ForgotPasswordPage() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
const [loading,setLoading] = useState(false)
  const [formData, setFromData] = useState({
    email: "",
    otp: "",
    password: "",
    confirmPassword: ""
  })

  const handleChange = (e) => {
    const {name, value} = e.target
    
    setFromData((prev) => ({
      ...prev,
      [name]: value

    }))
  }

  const handleFoegetPassowrd =async () => {
    try{
      setLoading(true)
      const resp =await api.patch(ENDPOINT.forgetPassword,{  email: formData.email})
      if(resp.data.status === "success"){
        toast.success("otp send successfully");
        setLoading(false)
      }
    }catch(err){
    toast.error(err.response?.data?.message || err.message);
    }
  }
  const handleResetPassowrd =async () => {
    try{
      setLoading(true)
      const resp =await api.patch(ENDPOINT.resetPassword,formData)
      if(resp.data.status === "success"){
        toast.success("password change sucessfully");
        setLoading(false)
      }
    }catch(err){
    toast.error(err.response?.data?.message || err.message);
    }
  }

  const handleSendResetLink = (e) => {
    e.preventDefault();
    setIsDialogOpen(true);
  };

  const handleResetPassword = (e) => {
    e.preventDefault();
  };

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

            <div className="mt-20 max-w-lg">
              <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-violet-700 shadow-sm">
                <Sparkles size={16} />
                Your style awaits
              </span>

              <h1 className="mt-6 text-4xl font-extrabold leading-tight text-gray-900 xl:text-5xl">
                A fresh start to
                <span className="block text-violet-600">your fashion journey.</span>
              </h1>

              <p className="mt-5 max-w-md text-base leading-7 text-gray-600">
                Don't worry! Reset your password and get back to discovering
                the latest styles and trends.
              </p>
            </div>
          </div>

          <div className="relative mx-auto mt-8 w-full max-w-lg px-8">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
              <Image
                src="/forgot-password-banner.jpg"
                alt="Fashion collection"
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>

          <div className="relative z-10 flex items-center gap-3 px-12 pb-12 pt-8 xl:px-20">
            <ShieldCheck size={22} className="text-violet-600" />
            <p className="text-sm text-gray-600">
              Your account security is important to us.
            </p>
          </div>
        </section>

        <section className="flex items-center justify-center px-5 py-12 sm:px-10 lg:px-12">
          <div className="w-full max-w-md">
            <div className="mb-12 flex items-center justify-between lg:hidden">
              <Link href="/" className="flex items-center gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-600 text-white">
                  <ShoppingBag size={22} />
                </div>
                <span className="text-xl font-extrabold text-gray-900">
                  Shop<span className="text-violet-600">Kart</span>
                </span>
              </Link>
            </div>

            <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-100 text-violet-600">
              <LockKeyhole size={27} />
            </div>

            <p className="text-sm font-semibold uppercase tracking-widest text-violet-600">
              Account Recovery
            </p>

            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
              Forgot password?
            </h2>

            <p className="mt-4 text-sm leading-6 text-gray-500">
              No worries! Enter the email address associated with your
              account and we'll send you a password reset link.
            </p>

            <form onSubmit={handleSendResetLink} className="mt-9 space-y-6">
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
                    required
                    placeholder="Enter your registered email"
                    className="h-full w-full bg-transparent text-sm text-gray-900 outline-none placeholder:text-gray-400"
                  />
                </div>
              </div>

              <button
                type="submit"
                onClick={handleFoegetPassowrd}
                className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-violet-600 text-sm font-bold text-white shadow-lg shadow-violet-200 transition hover:bg-violet-700"
              >
                Send Reset Link
                <ArrowRight size={18} />
              </button>
            </form>

            <div className="mt-8 text-center">
              <Link
                href="/login"
                className="inline-flex items-center gap-2 text-sm font-bold text-violet-600 transition hover:text-violet-700"
              >
                <ArrowLeft size={17} />
                Back to Login
              </Link>
            </div>

            <p className="mt-12 text-center text-xs text-gray-400">
              © {new Date().getFullYear()} ShopKart. All rights reserved.
            </p>
          </div>
        </section>
      </div>

      {isDialogOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4 py-6 backdrop-blur-sm">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="reset-dialog-title"
            className="relative w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl sm:p-8"
          >
            <button
              type="button"
              onClick={() => setIsDialogOpen(false)}
              className="absolute right-5 top-5 rounded-lg p-2 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
              aria-label="Close dialog"
            >
              <X size={20} />
            </button>

            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-100 text-violet-600">
              <KeyRound size={26} />
            </div>

            <h2
              id="reset-dialog-title"
              className="text-2xl font-extrabold text-gray-900"
            >
              Reset your password
            </h2>

            <p className="mt-2 text-sm leading-6 text-gray-500">
              Enter the OTP sent to your email and create your new password.
            </p>

            <form onSubmit={handleResetPassword} className="mt-7 space-y-5">
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Enter OTP
                </label>
                <input
                  type="text"
                       name="otp"
                    value={formData.otp}
                    onChange={handleChange}
                  inputMode="numeric"
                  maxLength={6}
                  required
                  placeholder="Enter 6-digit OTP"
                  className="h-12 w-full rounded-xl border border-gray-200 px-4 text-sm tracking-widest outline-none transition placeholder:tracking-normal placeholder:text-gray-400 focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  New Password
                </label>
                <div className="flex h-12 items-center rounded-xl border border-gray-200 px-4 transition focus-within:border-violet-500 focus-within:ring-2 focus-within:ring-violet-100">
                  <LockKeyhole size={18} className="shrink-0 text-gray-400" />
                  <input
                    type={showPassword ? "text" : "password"}
                         name="password"
                    value={formData.password}
                    onChange={handleChange}
                    required
           
                    placeholder="Enter new password"
                    className="h-full w-full bg-transparent px-3 text-sm outline-none placeholder:text-gray-400"
                  />
                  <button
                    type="button" 
                    onClick={() => setShowPassword(!showPassword)}
                    className="text-gray-400 hover:text-gray-700"
                    aria-label="Toggle password visibility"
                  >
                    {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                  </button>
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Confirm Password
                </label>
                <div className="flex h-12 items-center rounded-xl border border-gray-200 px-4 transition focus-within:border-violet-500 focus-within:ring-2 focus-within:ring-violet-100">
                  <LockKeyhole size={18} className="shrink-0 text-gray-400" />
                  <input
                                      name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    type={showConfirmPassword ? "text" : "password"}
                    required
              
                    placeholder="Confirm new password"
                    className="h-full w-full bg-transparent px-3 text-sm outline-none placeholder:text-gray-400"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setShowConfirmPassword(!showConfirmPassword)
                    }
                    className="text-gray-400 hover:text-gray-700"
                    aria-label="Toggle confirm password visibility"
                  >
                    {showConfirmPassword ? (
                      <EyeOff size={19} />
                    ) : (
                      <Eye size={19} />
                    )}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                onClick={handleResetPassowrd}
                className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-violet-600 text-sm font-bold text-white shadow-lg shadow-violet-200 transition hover:bg-violet-700"
              >
                Reset Password
                <ArrowRight size={18} />
              </button>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}

"use client"
import {
  UserRound,
  MapPin,
  Package,
  Heart,
  Settings,
  LogOut,
  Pencil,
  Mail,
  Phone,
  CalendarDays,
  ShieldCheck,
  ChevronRight,
  Camera,
  LockKeyhole,
} from "lucide-react";
import { api, ENDPOINT } from "../../../lib/api";
import { useEffect, useState } from "react";

export default function ProfilePage() {
  const menuItems = [
    { label: "My Profile", icon: UserRound, active: true },
    { label: "My Orders", icon: Package },
    { label: "My Wishlist", icon: Heart },
    { label: "Saved Addresses", icon: MapPin },
    { label: "Account Settings", icon: Settings },
  ];
const [user,setUser] = useState("")


useEffect(()=>{
    const handleProfile = async () => {

    try {

      const resp = await api.get(ENDPOINT.profile)

      if (resp.data.status === "success") {

    setUser(resp.data.user)
     
      }
      console.log(resp)

    } catch (err) {
      toast.error(err.response?.data?.message || err.message);
    }
  }
  handleProfile()
},[])


  return (
    <main className="min-h-screen bg-gray-50 py-8 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 lg:px-6">

        <div className="mb-8">
          <p className="text-sm text-gray-500">
            Home / My Account / Profile
          </p>
          <h1 className="mt-2 text-3xl font-bold text-gray-900">
            My Account
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            Manage your profile, orders and account settings.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">

          <aside className="lg:col-span-3">
            <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">

              <div className="bg-gradient-to-r from-violet-700 to-purple-600 p-6 text-white">
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-xl font-bold text-violet-700">
                    PG
                  </div>
                  <div>
                    <h2 className="font-bold">{user.name}</h2>
                    <p className="mt-1 text-xs text-purple-100">
                  {user.email}
                    </p>
                  </div>
                </div>
              </div>

              <nav className="space-y-1 p-3">
                {menuItems.map((item) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.label}
                      className={`flex cursor-pointer items-center justify-between rounded-xl px-4 py-3 text-sm font-medium ${
                        item.active
                          ? "bg-violet-50 text-violet-700"
                          : "text-gray-600 hover:bg-gray-50"
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <Icon size={19} />
                        {item.label}
                      </span>
                      <ChevronRight size={16} />
                    </div>
                  );
                })}

                <div className="flex cursor-pointer items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-red-500 hover:bg-red-50">
                  <LogOut size={19} />
                  Logout
                </div>
              </nav>
            </div>
          </aside>

          <section className="space-y-6 lg:col-span-9">

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {[
                { label: "Total Orders", value: "12", icon: Package },
                { label: "Wishlist Items", value: "08", icon: Heart },
                { label: "Saved Addresses", value: "02", icon: MapPin },
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.label}
                    className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-500">{item.label}</p>
                        <h3 className="mt-2 text-2xl font-bold text-gray-900">
                          {item.value}
                        </h3>
                      </div>
                      <div className="rounded-xl bg-violet-50 p-3 text-violet-600">
                        <Icon size={23} />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="rounded-2xl border border-gray-100 bg-white shadow-sm">

              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-100 p-6">
                <div>
                  <h2 className="text-lg font-bold text-gray-900">
                    Personal Information
                  </h2>
                  <p className="mt-1 text-sm text-gray-500">
                    Your personal account details.
                  </p>
                </div>

                <button className="flex items-center gap-2 rounded-lg border border-violet-200 px-4 py-2 text-sm font-semibold text-violet-600 hover:bg-violet-50">
                  <Pencil size={16} />
                  Edit Profile
                </button>
              </div>

              <div className="grid grid-cols-1 gap-6 p-6 md:grid-cols-2">

                {[
                  { label: "Full Name", value: "Pritam Ghosh", icon: UserRound },
                  { label: "Email Address", value: "pritam@example.com", icon: Mail },
                  { label: "Mobile Number", value: "+91 9876543210", icon: Phone },
                  { label: "Date of Birth", value: "06 October 2003", icon: CalendarDays },
                  { label: "Gender", value: "Male", icon: UserRound },
                ].map((item) => {
                  const Icon = item.icon;

                  return (
                    <div key={item.label}>
                      <p className="mb-2 text-sm font-medium text-gray-500">
                        {item.label}
                      </p>
                      <div className="flex items-center gap-3 rounded-xl border border-gray-100 bg-gray-50 px-4 py-3">
                        <Icon size={18} className="text-gray-400" />
                        <span className="text-sm font-medium text-gray-800">
                          {item.value}
                        </span>
                      </div>
                    </div>
                  );
                })}

              </div>
            </div>

            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">

              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-bold text-gray-900">
                    Saved Addresses
                  </h2>
                  <p className="mt-1 text-sm text-gray-500">
                    Your saved delivery locations.
                  </p>
                </div>

                <button className="text-sm font-semibold text-violet-600 hover:text-violet-700">
                  + Add New Address
                </button>
              </div>

              <div className="rounded-xl border border-violet-100 bg-violet-50/40 p-5">
                <div className="mb-3 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <MapPin size={19} className="text-violet-600" />
                    <span className="font-semibold text-gray-900">Home</span>
                  </div>

                  <span className="rounded-full bg-violet-100 px-3 py-1 text-xs font-semibold text-violet-700">
                    Default
                  </span>
                </div>

                <p className="text-sm leading-6 text-gray-600">
                  Pritam Ghosh
                  <br />
                  Hindmotor, Hooghly, West Bengal
                  <br />
                  India - 712233
                </p>

                <p className="mt-3 text-sm text-gray-600">
                  +91 9876543210
                </p>

                <div className="mt-4 flex gap-4 text-sm font-semibold">
                  <button className="text-violet-600">Edit</button>
                  <button className="text-red-500">Remove</button>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
              <h2 className="mb-5 text-lg font-bold text-gray-900">
                Account Security
              </h2>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-green-50 p-3 text-green-600">
                    <ShieldCheck size={22} />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">
                      Password
                    </p>
                    <p className="mt-1 text-sm text-gray-500">
                      Keep your account protected.
                    </p>
                  </div>
                </div>

                <button className="flex items-center gap-2 rounded-lg border border-gray-200 px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50">
                  <LockKeyhole size={16} />
                  Change Password
                </button>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-2xl border border-green-100 bg-green-50 p-5">
              <ShieldCheck size={22} className="mt-0.5 shrink-0 text-green-600" />
              <div>
                <h3 className="font-semibold text-gray-900">
                  Your account is secure
                </h3>
                <p className="mt-1 text-sm text-gray-600">
                  Keep your contact information updated to receive order
                  updates and important notifications.
                </p>
              </div>
            </div>

          </section>
        </div>
      </div>
    </main>
  );
}

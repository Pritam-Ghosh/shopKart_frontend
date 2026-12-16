"use client"
import {
  LayoutDashboard,
  Package,
  Tags,
  ShoppingCart,
  Users,
  Image,
  Settings,
  Search,
  Bell,
  Menu,
  LogOut,
  Plus,
  Pencil,
  Trash2,
  Shirt,
  Smartphone,
  Laptop,
  Sofa,
  Sparkles,
  Dumbbell,
  Headphones,
  MoreHorizontal,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import CreateCategoryDialog from "../../../components/admin/CreateCategoryDialog";



import { useState, useEffect } from "react";

import { api, ENDPOINT } from "../../../lib/api";
import UpdateCategoryDialog from "../../../components/admin/UpdateCategoryDialog";



export default function CategoriesPage() {
  const [category, setCategory] = useState([])


  useEffect(() => {
    const categoryFecther = async () => {
      try {
        const response = await api.get(ENDPOINT.getAllCategory)
        console.log("response: ", response)
        setCategory(response.data.category || [])
      } catch (err) {
        console.error("Category API Error:", err.message);
      }
    }

    categoryFecther()
  }, [])



const handleDeleteCategory = async (id) => {
      try {
    const response = await api.delete(ENDPOINT.deleteCategory(id))
        console.log("response: ", response)
  setCategory((prev) => prev.filter((item) => item._id !== id))
      } catch (err) {
        console.error("Category API Error:", err.message);
      }
    }

  return (
    <div className="min-h-screen bg-[#f8f8fc] text-gray-900">

      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col bg-gradient-to-b from-[#1b1038] to-[#160d2d] text-white lg:flex">
        <div className="flex h-20 items-center gap-3 px-7">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-purple-700">
            <ShoppingCart size={23} />
          </div>
          <span className="text-xl font-bold">ShopKart</span>
          <span className="rounded-full bg-purple-600 px-2.5 py-1 text-xs font-semibold">
            Admin
          </span>
        </div>



        <div className="border-t border-white/10 p-5">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-violet-400 to-purple-600 font-bold">
              PG
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold">Admin User</p>
              <p className="text-xs text-purple-200">Administrator</p>
            </div>
            <LogOut size={20} className="text-purple-200" />
          </div>
        </div>
      </aside>

      <main className="">

        <header className="sticky top-0 z-20 flex h-20 items-center justify-between border-b border-gray-100 bg-white/90 px-5 backdrop-blur-md sm:px-8">
          <div className="flex flex-1 items-center gap-5">
            <button aria-label="Open menu" className="text-gray-600 lg:hidden">
              <Menu size={24} />
            </button>

            <div className="flex w-full max-w-xl items-center gap-3 rounded-xl border border-gray-200 bg-gray-50 px-4 py-3">
              <Search size={19} className="text-gray-400" />
              <input
                type="search"
                placeholder="Search products, orders, customers..."
                className="w-full bg-transparent text-sm outline-none placeholder:text-gray-400"
              />
            </div>
          </div>

          <div className="ml-4 flex items-center gap-5">
            <button aria-label="Notifications" className="relative text-gray-600">
              <Bell size={22} />
              <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full border-2 border-white bg-purple-600" />
            </button>

            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-purple-100 font-bold text-purple-700">
              PG
            </div>
          </div>
        </header>

        <div className="p-5 sm:p-8">

          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                Categories
              </h1>
              <p className="mt-1 text-sm text-gray-500">
                Organize and manage your store categories.
              </p>
            </div>

            <CreateCategoryDialog />
          </div>

          <section className="mb-6 grid grid-cols-1 gap-5 sm:grid-cols-3">
            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <p className="text-sm text-gray-500">Total Categories</p>
              <h2 className="mt-2 text-3xl font-bold">07</h2>
              <p className="mt-2 text-xs text-gray-400">Across your store</p>
            </div>

            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <p className="text-sm text-gray-500">Active Categories</p>
              <h2 className="mt-2 text-3xl font-bold text-green-600">06</h2>
              <p className="mt-2 text-xs text-gray-400">Currently visible</p>
            </div>

            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <p className="text-sm text-gray-500">Inactive Categories</p>
              <h2 className="mt-2 text-3xl font-bold text-orange-500">01</h2>
              <p className="mt-2 text-xs text-gray-400">Currently hidden</p>
            </div>
          </section>

          <section className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">

            <div className="flex flex-col justify-between gap-4 border-b border-gray-100 p-5 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-lg font-bold">All Categories</h2>
                <p className="mt-1 text-sm text-gray-500">
                  Manage all your product categories here.
                </p>
              </div>

              <div className="flex items-center gap-3 rounded-xl border border-gray-200 px-3 py-2.5 sm:w-72">
                <Search size={18} className="text-gray-400" />
                <input
                  type="search"
                  placeholder="Search categories..."
                  className="w-full text-sm outline-none"
                />
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[750px] text-left">
                <thead>
                  <tr className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
                    <th className="px-6 py-4 font-semibold">Category</th>
                    <th className="px-6 py-4 font-semibold">Slug</th>
                    {/* <th className="px-6 py-4 font-semibold">Products</th> */}
                    {/* <th className="px-6 py-4 font-semibold">Status</th> */}
                    <th className="px-6 py-4 text-right font-semibold">Actions</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                  {category.map((category) => {
                    return (
                      <tr key={category._id} className="transition hover:bg-purple-50/30">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <span className="text-sm font-semibold">
                              {category.name}
                            </span>
                          </div>
                        </td>

                        <td className="px-6 py-4 text-sm text-gray-500">
                          {category.slug}
                        </td>


                        <td className="px-6 py-4">
                          <div className="flex items-center justify-end gap-2">
           
                            <UpdateCategoryDialog category={category}/>
                            <button aria-label="Delete category"
                            onClick={() => handleDeleteCategory(category._id)}
                             className="rounded-lg p-2 text-gray-500 transition hover:bg-red-100 hover:text-red-600">
                              <Trash2 size={17} />
                            </button>
                 
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="flex flex-col items-center justify-between gap-4 border-t border-gray-100 px-5 py-4 sm:flex-row">
              <p className="text-sm text-gray-500">
                Showing <span className="font-semibold text-gray-900">1–7</span> of{" "}
                <span className="font-semibold text-gray-900">7</span> categories
              </p>

              <div className="flex items-center gap-2">
                <button disabled className="rounded-lg border border-gray-200 p-2 text-gray-400 disabled:opacity-50">
                  <ChevronLeft size={18} />
                </button>
                <button className="h-9 w-9 rounded-lg bg-purple-600 text-sm font-semibold text-white">
                  1
                </button>
                <button disabled className="rounded-lg border border-gray-200 p-2 text-gray-400 disabled:opacity-50">
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>

          </section>
        </div>
      </main>
    </div>
  );
}

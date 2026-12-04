
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function PromoBanner() {
  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-10 lg:px-6">
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <div className="group relative flex min-h-[220px] overflow-hidden rounded-2xl bg-gradient-to-r from-orange-100 via-rose-100 to-pink-200 sm:min-h-[250px]">
          <div className="relative z-10 flex w-full flex-col justify-center p-6 sm:w-3/5 sm:p-8">
            <span className="mb-3 w-fit rounded-full bg-white/80 px-3 py-1 text-xs font-bold uppercase tracking-wider text-orange-600">
              New Collection
            </span>

            <h2 className="text-2xl font-extrabold leading-tight text-gray-950 sm:text-3xl">
              Latest Fashion
              <span className="block">Arrivals</span>
            </h2>

            <p className="mt-2 text-sm text-gray-600">
              Discover the latest trends from top brands
            </p>

            <Link
              href="/categories/fashion"
              className="mt-5 flex w-fit items-center gap-2 rounded-lg bg-violet-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-violet-700"
            >
              Shop Fashion
              <ArrowRight size={17} />
            </Link>
          </div>

          <div className="absolute inset-y-0 right-0 w-1/2 sm:w-2/5">
            <Image
              src="/cola.jpg"
              alt="Latest fashion collection"
              fill
              sizes="(max-width: 768px) 50vw, 20vw"
              className="object-cover object-center transition duration-500 group-hover:scale-105"
            />
          </div>
        </div>

        <div className="group relative flex min-h-[220px] overflow-hidden rounded-2xl bg-gradient-to-r from-blue-100 via-indigo-100 to-purple-200 sm:min-h-[250px]">
          <div className="relative z-10 flex w-full flex-col justify-center p-6 sm:w-3/5 sm:p-8">
            <span className="mb-3 w-fit rounded-full bg-white/80 px-3 py-1 text-xs font-bold uppercase tracking-wider text-indigo-600">
              Top Electronics
            </span>

            <h2 className="text-2xl font-extrabold leading-tight text-gray-950 sm:text-3xl">
              Upgrade Your
              <span className="block">Tech</span>
            </h2>

            <p className="mt-2 text-sm text-gray-600">
              Laptops, headphones, wearables & more
            </p>

            <Link
              href="/categories/electronics"
              className="mt-5 flex w-fit items-center gap-2 rounded-lg bg-violet-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-violet-700"
            >
              Shop Electronics
              <ArrowRight size={17} />
            </Link>
          </div>

          <div className="absolute inset-y-0 right-0 w-1/2 sm:w-2/5">
            <Image
              src="/jeans.jpg"
              alt="Latest electronics collection"
              fill
              sizes="(max-width: 768px) 50vw, 20vw"
              className="object-cover object-center transition duration-500 group-hover:scale-105"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

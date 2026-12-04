
import Link from "next/link";

const categories = [
  {
    name: "Fashion",
    slug: "fashion",
    bg: "bg-pink-50",
  },
  {
    name: "Electronics",
    slug: "electronics",
    bg: "bg-blue-50",
  },
  {
    name: "Mobiles",
    slug: "mobiles",
    bg: "bg-purple-50",
  },
  {
    name: "Laptops",
    slug: "laptops",
    bg: "bg-indigo-50",
  },
  {
    name: "Home & Living",
    slug: "home-living",
    bg: "bg-amber-50",
  },
  {
    name: "Beauty",
    slug: "beauty",
    bg: "bg-rose-50",
  },
  {
    name: "Sports",
    slug: "sports",
    bg: "bg-green-50",
  },
  {
    name: "Books",
    slug: "books",
    bg: "bg-orange-50",
  },
];

export default function CategoryList() {
  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-10 lg:px-6">
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl">
            Shop by Category
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Explore our wide range of collections
          </p>
        </div>

        <Link
          href="/categories"
          className="flex shrink-0 items-center gap-2 text-sm font-semibold text-violet-600 transition hover:text-violet-800"
        >
          View All
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-8">
        {categories.map((category) => (
          <Link
            key={category.slug}
            href={`/categories/${category.slug}`}
            className={`group flex min-h-[125px] items-center justify-center rounded-2xl ${category.bg} p-4 transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-gray-200/70 sm:min-h-[140px]`}
          >
            <span className="text-center text-sm font-bold text-gray-800 transition group-hover:text-violet-700">
              {category.name}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

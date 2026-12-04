
import Link from "next/link";
import {
  ShoppingBag,
  MapPin,
  Phone,
  Mail,
  ArrowRight,
  ShieldCheck,
  Truck,
  RotateCcw,
  CreditCard,
} from "lucide-react";

const footerLinks = {
  "Quick Links": [
    { name: "Home", href: "/" },
    { name: "Shop All", href: "/products" },
    { name: "Categories", href: "/categories" },
    { name: "New Arrivals", href: "/products?sort=newest" },
    { name: "Best Sellers", href: "/products?sort=popular" },
  ],
  "Customer Service": [
    { name: "My Account", href: "/profile" },
    { name: "My Orders", href: "/orders" },
    { name: "Wishlist", href: "/wishlist" },
    { name: "Shipping Policy", href: "/shipping-policy" },
    { name: "Return Policy", href: "/return-policy" },
    { name: "FAQs", href: "/faq" },
  ],
  "About ShopKart": [
    { name: "About Us", href: "/about" },
    { name: "Contact Us", href: "/contact" },
    { name: "Privacy Policy", href: "/privacy-policy" },
    { name: "Terms & Conditions", href: "/terms" },
  ],
};

const benefits = [
  {
    icon: Truck,
    title: "Free Delivery",
    description: "On orders above ₹499",
  },
  {
    icon: ShieldCheck,
    title: "Secure Payments",
    description: "100% safe & secure",
  },
  {
    icon: RotateCcw,
    title: "Easy Returns",
    description: "7-day return policy",
  },
  {
    icon: CreditCard,
    title: "Flexible Payments",
    description: "Multiple payment options",
  },
];

export default function Footer() {
  return (
    <footer className="mt-16 bg-gray-50">
      <div className="border-y border-gray-200 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-8 md:grid-cols-4 lg:px-6">
          {benefits.map(({ icon: Icon, title, description }) => (
            <div key={title} className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-100 text-violet-600">
                <Icon size={22} />
              </div>
              <div>
                <h3 className="text-sm font-bold text-gray-900">
                  {title}
                </h3>
                <p className="mt-1 text-xs text-gray-500">
                  {description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-12 lg:px-6">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-8">
          <div className="lg:col-span-2">
            <Link href="/" className="inline-flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-600 text-white">
                <ShoppingBag size={23} />
              </div>
              <span className="text-2xl font-extrabold text-gray-900">
                Shop<span className="text-violet-600">Kart</span>
              </span>
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-7 text-gray-500">
              Your one-stop destination for fashion, electronics,
              lifestyle and more. Discover amazing products at
              unbeatable prices.
            </p>

            <div className="mt-6 space-y-3">
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <MapPin size={17} className="shrink-0 text-violet-600" />
                Kolkata, West Bengal, India
              </div>
              <a
                href="tel:+911234567890"
                className="flex items-center gap-3 text-sm text-gray-600 transition hover:text-violet-600"
              >
                <Phone size={17} className="text-violet-600" />
                +91 12345 67890
              </a>
              <a
                href="mailto:support@shopkart.com"
                className="flex items-center gap-3 text-sm text-gray-600 transition hover:text-violet-600"
              >
                <Mail size={17} className="text-violet-600" />
                support@shopkart.com
              </a>
            </div>

      <div className="mt-6 flex items-center gap-3">
  {[
    { name: "f", label: "Facebook", href: "https://facebook.com" },
    { name: "ig", label: "Instagram", href: "https://instagram.com" },
    { name: "X", label: "Twitter", href: "https://x.com" },
    { name: "▶", label: "YouTube", href: "https://youtube.com" },
  ].map((social) => (
    <a
      key={social.label}
      href={social.href}
      aria-label={social.label}
      target="_blank"
      rel="noreferrer"
      className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white text-sm font-bold text-gray-600 transition hover:border-violet-600 hover:bg-violet-600 hover:text-white"
    >
      {social.name}
    </a>
  ))}
</div>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="mb-5 text-base font-bold text-gray-900">
                {title}
              </h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm text-gray-500 transition hover:translate-x-1 hover:text-violet-600"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 rounded-2xl bg-gradient-to-r from-violet-700 to-purple-600 p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div>
              <h3 className="text-xl font-bold text-white">
                Get the latest deals in your inbox!
              </h3>
              <p className="mt-2 text-sm text-violet-100">
                Subscribe to receive updates about new products and exclusive offers.
              </p>
            </div>

            <form
              action="/newsletter"
              method="POST"
              className="flex w-full max-w-md overflow-hidden rounded-lg bg-white p-1"
            >
              <input
                type="email"
                name="email"
                required
                placeholder="Enter your email address"
                aria-label="Email address"
                className="min-w-0 flex-1 px-3 py-2 text-sm text-gray-900 outline-none"
              />
              <button
                type="submit"
                className="flex shrink-0 items-center gap-2 rounded-md bg-violet-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-violet-800"
              >
                Subscribe <ArrowRight size={16} />
              </button>
            </form>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-gray-200 pt-6 text-center sm:flex-row sm:text-left">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} ShopKart. All rights reserved.
          </p>

          <div className="flex flex-wrap justify-center gap-5 text-sm text-gray-500">
            <Link href="/privacy-policy" className="hover:text-violet-600">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-violet-600">
              Terms
            </Link>
            <Link href="/contact" className="hover:text-violet-600">
              Support
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

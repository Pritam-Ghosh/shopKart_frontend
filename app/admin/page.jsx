
import Link from "next/link";
import {
  ShoppingCart,
  Users,
  Package,
  IndianRupee,
  ArrowUpRight,
  Clock,
  CheckCircle2,
  Truck,
} from "lucide-react";

const stats = [
  { title: "Total Revenue", value: "₹4,82,300", change: "+12.5%", icon: IndianRupee },
  { title: "Total Orders", value: "1,842", change: "+8.2%", icon: ShoppingCart },
  { title: "Customers", value: "1,320", change: "+6.7%", icon: Users },
  { title: "Products", value: "458", change: "+4.1%", icon: Package },
];

const orders = [
  { id: "#ORD9842", customer: "Rahul Sharma", product: "Wireless Headphones", amount: "₹2,499", status: "Delivered" },
  { id: "#ORD9841", customer: "Priya Das", product: "Smart Watch", amount: "₹3,999", status: "Processing" },
  { id: "#ORD9840", customer: "Amit Roy", product: "Men's Jacket", amount: "₹1,999", status: "Shipped" },
  { id: "#ORD9839", customer: "Sneha Paul", product: "Running Shoes", amount: "₹2,799", status: "Delivered" },
];

const orderStatus = [
  { title: "Pending", count: 24, icon: Clock },
  { title: "Shipped", count: 18, icon: Truck },
  { title: "Delivered", count: 156, icon: CheckCircle2 },
];

const actions = [
  { title: "Add Product", href: "/admin/products", icon: Package },
  { title: "Add Category", href: "/admin/categories", icon: Package },
  { title: "Manage Orders", href: "/admin/orders", icon: ShoppingCart },
  { title: "Customers", href: "/admin/customers", icon: Users },
];

function StatusBadge({ status }) {
  const styles = {
    Delivered: "bg-green-50 text-green-700",
    Processing: "bg-yellow-50 text-yellow-700",
    Shipped: "bg-blue-50 text-blue-700",
  };

  return (
    <span className={`rounded-md px-2.5 py-1 text-xs font-medium ${styles[status]}`}>
      {status}
    </span>
  );
}

export default function AdminDashboard() {
  return (
    <div className="space-y-7">
      <div>
        <h1 className="text-2xl font-semibold text-gray-900">Dashboard</h1>
        <p className="mt-1 text-sm text-gray-500">
          Here's what's happening with your store today.
        </p>
      </div>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div key={stat.title} className="rounded-lg border border-gray-200 bg-white p-5">
              <div className="flex items-center justify-between">
                <p className="text-sm text-gray-500">{stat.title}</p>
                <Icon size={19} className="text-gray-400" />
              </div>

              <h2 className="mt-4 text-2xl font-semibold text-gray-900">
                {stat.value}
              </h2>


            </div>
          );
        })}
      </section>

      <section className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        <div className="overflow-hidden rounded-lg border border-gray-200 bg-white xl:col-span-2">
          <div className="flex items-center justify-between border-b border-gray-200 px-5 py-4">
            <div>
              <h2 className="font-semibold text-gray-900">Recent Orders</h2>
              <p className="mt-1 text-sm text-gray-500">Latest customer orders</p>
            </div>

            <Link href="/admin/orders" className="text-sm font-medium text-purple-600 hover:text-purple-700">
              View all
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] text-left">
              <thead>
                <tr className="border-b border-gray-100 bg-gray-50 text-xs text-gray-500">
                  <th className="px-5 py-3 font-medium">Order ID</th>
                  <th className="px-5 py-3 font-medium">Customer</th>
                  <th className="px-5 py-3 font-medium">Product</th>
                  <th className="px-5 py-3 font-medium">Amount</th>
                  <th className="px-5 py-3 font-medium">Status</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {orders.map((order) => (
                  <tr key={order.id} className="text-sm">
                    <td className="px-5 py-4 font-medium text-gray-900">{order.id}</td>
                    <td className="px-5 py-4 text-gray-600">{order.customer}</td>
                    <td className="px-5 py-4 text-gray-600">{order.product}</td>
                    <td className="px-5 py-4 font-medium text-gray-900">{order.amount}</td>
                    <td className="px-5 py-4">
                      <StatusBadge status={order.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="rounded-lg border border-gray-200 bg-white">
          <div className="border-b border-gray-200 px-5 py-4">
            <h2 className="font-semibold text-gray-900">Order Status</h2>
            <p className="mt-1 text-sm text-gray-500">Current order summary</p>
          </div>

          <div className="divide-y divide-gray-100 px-5">
            {orderStatus.map((item) => {
              const Icon = item.icon;

              return (
                <div key={item.title} className="flex items-center justify-between py-5">
                  <div className="flex items-center gap-3">
                    <Icon size={19} className="text-gray-500" />
                    <span className="text-sm text-gray-600">{item.title}</span>
                  </div>
                  <span className="text-sm font-semibold text-gray-900">{item.count}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section>
        <h2 className="mb-4 font-semibold text-gray-900">Quick Actions</h2>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {actions.map((action) => {
            const Icon = action.icon;

            return (
              <Link
                key={action.title}
                href={action.href}
                className="flex items-center gap-3 rounded-lg border border-gray-200 bg-white p-4 transition hover:border-purple-300"
              >
                <Icon size={19} className="text-gray-500" />
                <span className="text-sm font-medium text-gray-700">{action.title}</span>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}

import UserLayout from "@/layouts/user-layout";
import { Link } from "lucide-react";

const getStatusBadgeClass = (status: string) => {
    switch (status) {
        case 'completed':
            return 'bg-green-100 text-green-800';
        case 'shipped':
            return 'bg-yellow-100 text-yellow-800';
        case 'pending':
            return 'bg-yellow-100 text-yellow-800';
        case 'cancelled':
            return 'bg-red-100 text-red-800';
        default:
            return 'bg-gray-100 text-gray-800';
    }
};

export default function Dashboard({dashboardData}: {dashboardData: any}) {
    return(
        <UserLayout>
            <div className="bg-white rounded-lg shadow-sm overflow-hidden mb-6">
            <div className="p-6 border-b">
              <h2 className="text-lg font-semibold">Dashboard</h2>
              <p className="text-gray-600 mt-1">
                Hello ({dashboardData.user?.name} (not {dashboardData.user?.name}?)
                <a href="#" className="text-indigo-600 hover:text-indigo-800"
                  >Log out</a>
                  )
              </p>
            </div>
            <div className="p-6">
              <p className="mb-4">
                From your account dashboard you can view your
                <a href="#" className="text-indigo-600 hover:text-indigo-800"
                  >recent orders</a>, manage your
                <a href="#" className="text-indigo-600 hover:text-indigo-800"
                  >shipping and billing addresses</a>, and
                <a href="#" className="text-indigo-600 hover:text-indigo-800"
                  >edit your password and account details</a>.
              </p>

              {/* <!-- Dashboard Cards --> */}
              <div
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6"
              >
                <div
                  className="border rounded-lg overflow-hidden hover:shadow-md transition-shadow"
                >
                  <div className="p-5 border-b bg-gray-50">
                    <div className="flex justify-between items-center">
                      <h3 className="font-medium">Orders</h3>
                      <span
                        className="bg-indigo-100 text-indigo-800 text-xs font-medium px-2.5 py-0.5 rounded-full"
                        >{dashboardData.orderCount}</span>
                    </div>
                  </div>
                  <div className="p-5">
                    <p className="text-gray-600 text-sm mb-4">
                      View and track your orders, download invoices
                    </p>
                    <a
                      href="#"
                      className="text-indigo-600 hover:text-indigo-800 text-sm font-medium flex items-center"
                    >
                      View Orders
                      <i className="fas fa-arrow-right ml-2"></i>
                    </a>
                  </div>
                </div>

                <div
                  className="border rounded-lg overflow-hidden hover:shadow-md transition-shadow"
                >
                  <div className="p-5 border-b bg-gray-50">
                    <div className="flex justify-between items-center">
                      <h3 className="font-medium">Wishlist</h3>
                      <span
                        className="bg-indigo-100 text-indigo-800 text-xs font-medium px-2.5 py-0.5 rounded-full"
                        >{dashboardData.wishlistCount}</span>
                    </div>
                  </div>
                  <div className="p-5">
                    <p className="text-gray-600 text-sm mb-4">
                      View saved items and add to cart
                    </p>
                    <a
                      href="#"
                      className="text-indigo-600 hover:text-indigo-800 text-sm font-medium flex items-center"
                    >
                      View Wishlist
                      <i className="fas fa-arrow-right ml-2"></i>
                    </a>
                  </div>
                </div>

                <div
                  className="border rounded-lg overflow-hidden hover:shadow-md transition-shadow"
                >
                  <div className="p-5 border-b bg-gray-50">
                    <div className="flex justify-between items-center">
                      <h3 className="font-medium">Addresses</h3>
                      <i className="fas fa-map-marker-alt text-indigo-600"></i>
                    </div>
                  </div>
                  <div className="p-5">
                    <p className="text-gray-600 text-sm mb-4">
                      Manage your shipping and billing addresses
                    </p>
                    <a
                      href="#"
                      className="text-indigo-600 hover:text-indigo-800 text-sm font-medium flex items-center"
                    >
                      Manage Addresses
                      <i className="fas fa-arrow-right ml-2"></i>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* <!-- Recent Orders --> */}
          <div className="bg-white rounded-lg shadow-sm overflow-hidden mb-6">
            <div className="p-6 border-b">
              <h2 className="text-lg font-semibold">Recent Orders</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th
                      scope="col"
                      className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                    >
                      Order
                    </th>
                    <th
                      scope="col"
                      className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                    >
                      Date
                    </th>
                    <th
                      scope="col"
                      className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                    >
                      Status
                    </th>
                    <th
                      scope="col"
                      className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                    >
                      Total
                    </th>
                    <th
                      scope="col"
                      className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                    >
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {dashboardData.recentOrders.length === 0 ? (
                  <tr>
                   <td colSpan={5} className="px-6 py-4 text-center text-gray-500">
                      No recent orders found.
                   </td>
                    
                  </tr>
                  ) : (
                    dashboardData.recentOrders.map((order) => (
                      <tr key={order.id}>
                        <td className="px-6 py-4 whitespace-nowrap">
                          {order.order_number}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          {order.created_at}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`rounded-full px-2 py-1 text-xs font-medium ${getStatusBadgeClass(order.status)}`}>
                            {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          ${order.total_price}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <Link href={`/users/orders/${order.id}`} className="text-indigo-600 hover:text-indigo-800">
                            View Details
                          </Link>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
            <div className="p-4 border-t">
              <a
                href="#"
                className="text-indigo-600 hover:text-indigo-800 text-sm font-medium flex items-center justify-center"
              >
                View All Orders
                <i className="fas fa-arrow-right ml-2"></i>
              </a>
            </div>
          </div>

          {/* <!-- Account Details --> */}
          <div className="bg-white rounded-lg shadow-sm overflow-hidden mb-6">
            <div className="p-6 border-b">
              <h2 className="text-lg font-semibold">Account Details</h2>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-sm font-medium text-gray-500 mb-2">
                    CONTACT INFORMATION
                  </h3>
                  <p className="text-gray-800">{dashboardData.userAddress?.name}</p>
                  <p className="text-gray-800">{dashboardData.userAddress?.email}</p>
                  <p className="text-gray-800">{dashboardData.userAddress?.phone}</p>
                  <Link
                    href="/user/profile/edit"
                    className="text-indigo-600 hover:text-indigo-800 text-sm mt-2 inline-block"
                  >
                    Edit
                  </Link>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-gray-500 mb-2">
                    BILLING ADDRESS
                  </h3>
                  <p className="text-gray-800">{dashboardData.userAddress?.name}</p>
                  <p className="text-gray-800">{dashboardData.userAddress?.address || 'N/A'}</p>
                  <Link href="/user/addresses" className="text-indigo-600 hover:text-indigo-800 text-sm mt-2 inline-block">
                    Manage Addresses
                  </Link>
                </div>
              </div>
              <div className="mt-6">
                <h3 className="text-sm font-medium text-gray-500 mb-2">
                  NEWSLETTERS
                </h3>
                <p className="text-gray-800">
                  You are currently subscribed to our newsletter.
                </p>
                <a
                  href="#"
                  className="text-indigo-600 hover:text-indigo-800 text-sm mt-2 inline-block"
                  >Unsubscribe</a>
              </div>
            </div>
          </div>

          {/* <!-- Recently Viewed --> */}
          <div className="bg-white rounded-lg shadow-sm overflow-hidden">
            <div className="p-6 border-b">
              <h2 className="text-lg font-semibold">Recently Viewed Products</h2>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* <!-- Product 1 --> */}
                <div
                  className="border rounded-lg overflow-hidden group hover:shadow-md transition-shadow"
                >
                  <div className="relative">
                    <img
                      src="/api/placeholder/300/300"
                      alt="Smart Watch"
                      className="w-full h-48 object-cover"
                    />
                    <div className="absolute top-2 right-2">
                      <button
                        className="w-8 h-8 rounded-full bg-white shadow flex items-center justify-center hover:bg-indigo-50"
                      >
                        <i
                          className="far fa-heart text-gray-500 group-hover:text-indigo-600"
                        ></i>
                      </button>
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-medium text-gray-800 mb-1">Smart Watch</h3>
                    <div className="flex items-center mb-2">
                      <div className="flex text-yellow-400">
                        <i className="fas fa-star text-xs"></i>
                        <i className="fas fa-star text-xs"></i>
                        <i className="fas fa-star text-xs"></i>
                        <i className="fas fa-star text-xs"></i>
                        <i className="fas fa-star-half-alt text-xs"></i>
                      </div>
                      <span className="text-xs text-gray-500 ml-1">(24)</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-indigo-600">$129.99</span>
                      <button
                        className="text-xs bg-indigo-600 hover:bg-indigo-700 text-white py-1 px-3 rounded"
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </div>

                {/* <!-- Product 2 --> */}
                <div
                  className="border rounded-lg overflow-hidden group hover:shadow-md transition-shadow"
                >
                  <div className="relative">
                    <img
                      src="/api/placeholder/300/300"
                      alt="Wireless Headphones"
                      className="w-full h-48 object-cover"
                    />
                    <div className="absolute top-2 right-2">
                      <button
                        className="w-8 h-8 rounded-full bg-white shadow flex items-center justify-center hover:bg-indigo-50"
                      >
                        <i
                          className="far fa-heart text-gray-500 group-hover:text-indigo-600"
                        ></i>
                      </button>
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-medium text-gray-800 mb-1">
                      Wireless Headphones
                    </h3>
                    <div className="flex items-center mb-2">
                      <div className="flex text-yellow-400">
                        <i className="fas fa-star text-xs"></i>
                        <i className="fas fa-star text-xs"></i>
                        <i className="fas fa-star text-xs"></i>
                        <i className="fas fa-star text-xs"></i>
                        <i className="far fa-star text-xs"></i>
                      </div>
                      <span className="text-xs text-gray-500 ml-1">(18)</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-indigo-600">$89.99</span>
                      <button
                        className="text-xs bg-indigo-600 hover:bg-indigo-700 text-white py-1 px-3 rounded"
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </div>

                {/* <!-- Product 3 --> */}
                <div
                  className="border rounded-lg overflow-hidden group hover:shadow-md transition-shadow"
                >
                  <div className="relative">
                    <img
                      src="/api/placeholder/300/300"
                      alt="Bluetooth Speaker"
                      className="w-full h-48 object-cover"
                    />
                    <div className="absolute top-2 right-2">
                      <button
                        className="w-8 h-8 rounded-full bg-white shadow flex items-center justify-center hover:bg-indigo-50"
                      >
                        <i
                          className="far fa-heart text-gray-500 group-hover:text-indigo-600"
                        ></i>
                      </button>
                    </div>
                    <div className="absolute top-2 left-2">
                      <span
                        className="bg-red-500 text-white text-xs px-2 py-1 rounded"
                        >Sale</span>
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-medium text-gray-800 mb-1">
                      Bluetooth Speaker
                    </h3>
                    <div className="flex items-center mb-2">
                      <div className="flex text-yellow-400">
                        <i className="fas fa-star text-xs"></i>
                        <i className="fas fa-star text-xs"></i>
                        <i className="fas fa-star text-xs"></i>
                        <i className="fas fa-star text-xs"></i>
                        <i className="fas fa-star text-xs"></i>
                      </div>
                      <span className="text-xs text-gray-500 ml-1">(32)</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="font-bold text-indigo-600 mr-2"
                          >$49.99</span>
                        <span className="text-xs text-gray-500 line-through"
                          >$69.99</span>
                      </div>
                      <button
                        className="text-xs bg-indigo-600 hover:bg-indigo-700 text-white py-1 px-3 rounded"
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </UserLayout>
    )
}
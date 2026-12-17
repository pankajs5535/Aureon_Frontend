import React from "react";

function AdminPannel() {
  return (
    <div className="min-h-screen bg-gray-100 flex">
      {/* Sidebar */}
      <div className="w-64 bg-gray-900 text-white p-5">
        <h1 className="text-2xl font-bold mb-8">Admin Panel</h1>

        <nav className="space-y-4">
          <button className="block w-full text-left hover:text-blue-400">
            Dashboard
          </button>
          <button className="block w-full text-left hover:text-blue-400">
            Users
          </button>
          <button className="block w-full text-left hover:text-blue-400">
            Products
          </button>
          <button className="block w-full text-left hover:text-blue-400">
            Orders
          </button>
          <button className="block w-full text-left hover:text-blue-400">
            Settings
          </button>
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-8">
        <h2 className="text-3xl font-bold mb-6">Dashboard Overview</h2>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="text-gray-500">Total Users</h3>
            <p className="text-3xl font-bold text-blue-600">1,245</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="text-gray-500">Total Orders</h3>
            <p className="text-3xl font-bold text-green-600">542</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="text-gray-500">Revenue</h3>
            <p className="text-3xl font-bold text-purple-600">$12,450</p>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white mt-8 p-6 rounded-xl shadow">
          <h3 className="text-xl font-semibold mb-4">Recent Activity</h3>

          <ul className="space-y-3">
            <li className="border-b pb-2">
              New user registered - John Doe
            </li>
            <li className="border-b pb-2">
              Order #1024 completed
            </li>
            <li className="border-b pb-2">
              Product "Laptop" updated
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default AdminPannel;
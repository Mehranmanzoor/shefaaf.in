import React, { useEffect, useState } from "react";
import {
  ShoppingCart,
  DollarSign,
  Package,
  Users,
  TrendingUp,
  AlertTriangle
} from "lucide-react";

interface DashboardStats {
  overview: {
    totalOrders: number;
    totalRevenue: number;
    totalProducts: number;
    totalUsers: number;
    lowStockCount: number;
  };
  orderStatus: {
    pending: number;
    processing: number;
    shipped: number;
    delivered: number;
    cancelled: number;
  };
  today: {
    orders: number;
    revenue: number;
  };
  thisMonth: {
    orders: number;
    revenue: number;
  };
  lowStockProducts: Array<{
    productId: string;
    name: string;
    stock: number;
    category: string;
  }>;
}

const Dashboard: React.FC = () => {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchDashboardStats();
  }, []);

  const fetchDashboardStats = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch("http://localhost:5099/v1/Admin/Dashboard/Stats", {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      const data = await res.json();

      if (data.success) {
        setStats({
          overview: data.overview,
          orderStatus: data.orderStatus,
          today: data.today,
          thisMonth: data.thisMonth,
          lowStockProducts: data.lowStockProducts
        });
      } else {
        setError("Failed to load dashboard statistics");
      }
    } catch (err) {
      setError("Unable to connect to server");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-[#FF9900]"></div>
      </div>
    );
  }

  if (error || !stats) {
    return (
      <div className="bg-white rounded-lg shadow-sm border border-[#D5D9D9] p-8 text-center">
        <AlertTriangle className="mx-auto text-[#CC0C39] mb-4" size={48} />
        <p className="text-[#CC0C39] font-semibold">{error || "No data available"}</p>
      </div>
    );
  }

  const statCards = [
    {
      title: "Total Orders",
      value: stats.overview.totalOrders.toLocaleString(),
      icon: ShoppingCart,
      color: "from-blue-500 to-blue-600",
      textColor: "text-blue-600"
    },
    {
      title: "Total Revenue",
      value: `₹${stats.overview.totalRevenue.toLocaleString()}`,
      icon: DollarSign,
      color: "from-green-500 to-green-600",
      textColor: "text-green-600"
    },
    {
      title: "Total Products",
      value: stats.overview.totalProducts.toLocaleString(),
      icon: Package,
      color: "from-purple-500 to-purple-600",
      textColor: "text-purple-600"
    },
    {
      title: "Total Users",
      value: stats.overview.totalUsers.toLocaleString(),
      icon: Users,
      color: "from-orange-500 to-orange-600",
      textColor: "text-orange-600"
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-[#0F1111]">Dashboard</h1>
        <p className="text-[#565959] mt-1">Welcome to Shefaaf Admin Panel</p>
      </div>

        {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((card, idx) => (
          <div
            key={idx}
            className="bg-white rounded-lg shadow-md border border-[#D5D9D9] p-6 hover:shadow-lg transition-shadow"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#565959] font-medium">{card.title}</p>
                <p className={`text-3xl font-bold mt-2 ${card.textColor}`}>
                  {card.value}
                </p>
              </div>
              <div className={`p-3 rounded-lg bg-gradient-to-br ${card.color}`}>
                ard.icon className="text-white" size={24} /{">"}
              </div>
            </div>
          </div>
        ))}
      </div>


      {/* Today & This Month Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-md border border-[#D5D9D9] p-6">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="text-[#FF9900]" size={24} />
            <h2 className="text-xl font-bold text-[#0F1111]">Today's Stats</h2>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-[#565959]">Orders:</span>
              <span className="font-semibold text-[#0F1111]">
                {stats.today.orders}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#565959]">Revenue:</span>
              <span className="font-semibold text-green-600">
                ₹{stats.today.revenue.toLocaleString()}
              </span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md border border-[#D5D9D9] p-6">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="text-[#FF9900]" size={24} />
            <h2 className="text-xl font-bold text-[#0F1111]">This Month</h2>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-[#565959]">Orders:</span>
              <span className="font-semibold text-[#0F1111]">
                {stats.thisMonth.orders}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#565959]">Revenue:</span>
              <span className="font-semibold text-green-600">
                ₹{stats.thisMonth.revenue.toLocaleString()}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Order Status */}
      <div className="bg-white rounded-lg shadow-md border border-[#D5D9D9] p-6">
        <h2 className="text-xl font-bold text-[#0F1111] mb-4">Order Status</h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <div className="text-center p-4 bg-yellow-50 rounded-lg">
            <p className="text-2xl font-bold text-yellow-600">
              {stats.orderStatus.pending}
            </p>
            <p className="text-sm text-[#565959] mt-1">Pending</p>
          </div>
          <div className="text-center p-4 bg-blue-50 rounded-lg">
            <p className="text-2xl font-bold text-blue-600">
              {stats.orderStatus.processing}
            </p>
            <p className="text-sm text-[#565959] mt-1">Processing</p>
          </div>
          <div className="text-center p-4 bg-purple-50 rounded-lg">
            <p className="text-2xl font-bold text-purple-600">
              {stats.orderStatus.shipped}
            </p>
            <p className="text-sm text-[#565959] mt-1">Shipped</p>
          </div>
          <div className="text-center p-4 bg-green-50 rounded-lg">
            <p className="text-2xl font-bold text-green-600">
              {stats.orderStatus.delivered}
            </p>
            <p className="text-sm text-[#565959] mt-1">Delivered</p>
          </div>
          <div className="text-center p-4 bg-red-50 rounded-lg">
            <p className="text-2xl font-bold text-red-600">
              {stats.orderStatus.cancelled}
            </p>
            <p className="text-sm text-[#565959] mt-1">Cancelled</p>
          </div>
        </div>
      </div>

      {/* Low Stock Products */}
      {stats.lowStockProducts && stats.lowStockProducts.length > 0 && (
        <div className="bg-white rounded-lg shadow-md border border-[#D5D9D9] p-6">
          <div className="flex items-center gap-2 mb-4">
            <AlertTriangle className="text-[#CC0C39]" size={24} />
            <h2 className="text-xl font-bold text-[#0F1111]">
              Low Stock Alert ({stats.overview.lowStockCount})
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-[#F7F7F7]">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-[#0F1111]">
                    Product Name
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-[#0F1111]">
                    Category
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-[#0F1111]">
                    Stock
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#D5D9D9]">
                {stats.lowStockProducts.map((product) => (
                  <tr key={product.productId} className="hover:bg-[#F7F7F7]">
                    <td className="px-4 py-3 text-sm text-[#0F1111]">
                      {product.name}
                    </td>
                    <td className="px-4 py-3 text-sm text-[#565959]">
                      {product.category}
                    </td>
                    <td className="px-4 py-3">
                      <span className="px-3 py-1 text-xs font-semibold bg-[#FFF5F5] text-[#CC0C39] rounded-full">
                        {product.stock} left
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;

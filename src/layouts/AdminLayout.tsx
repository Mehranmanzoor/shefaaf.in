import { Link, Outlet } from "react-router-dom";
import { Menu, LayoutDashboard, Package, PlusCircle, Users, ShoppingCart, LogOut } from "lucide-react";
import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const AdminLayout = () => {
  const [open, setOpen] = useState(true);
  const { logout, username } = useContext(AuthContext);

  return (
    <div className="flex h-screen bg-gray-100">

      <aside className={`bg-white shadow-lg h-full p-4 transition-all duration-300 ${open ? "w-64" : "w-16"}`}>
        <h1 className={`text-xl font-bold text-amber-600 ${open ? "block" : "hidden"}`}>
          Shefaaf Admin
        </h1>

        <button className="mt-4 mb-6" onClick={() => setOpen(!open)}>
          <Menu size={24} />
        </button>

        <nav className="space-y-3">
          <NavItem to="/admin/dashboard" label="Dashboard" icon={<LayoutDashboard />} open={open} />
          <NavItem to="/admin/products" label="Products" icon={<Package />} open={open} />
          <NavItem to="/admin/products/create" label="Add Product" icon={<PlusCircle />} open={open} />
          <NavItem to="/admin/users" label="Users" icon={<Users />} open={open} />
          <NavItem to="/admin/orders" label="Orders" icon={<ShoppingCart />} open={open} />
        </nav>

        <button onClick={logout} className="mt-10 flex items-center gap-3 text-red-600 hover:bg-red-100 p-3 rounded-lg">
          <LogOut />
          {open && "Logout"}
        </button>

        {open && <p className="mt-2 text-sm text-gray-600">Logged in: {username}</p>}
      </aside>

      <main className="flex-1 p-6 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
};

const NavItem = ({ to, label, icon, open }) => (
  <Link to={to} className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-200">
    {icon}
    {open && <span>{label}</span>}
  </Link>
);

export default AdminLayout;

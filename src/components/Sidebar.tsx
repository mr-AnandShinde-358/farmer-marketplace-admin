import { Link } from "@tanstack/react-router";
import { removeUser } from "@/store/auth";
import { useRouter } from "@tanstack/react-router";

const navItems = [
  { label: "Dashboard", to: "/dashboard", icon: "📊" },
  { label: "Orders", to: "/orders", icon: "📦" },
  { label: "Farmers", to: "/farmers", icon: "🧑‍🌾" },
  { label: "Buyers", to: "/buyers", icon: "🛒" },
];

export function Sidebar() {
  const router = useRouter();

  const handleLogout = () => {
    removeUser();
    router.navigate({ to: "/login" });
  };

  return (
    <aside className="w-56 min-h-screen bg-white border-r flex flex-col">
      <div className="px-6 py-5 border-b">
        <h1 className="font-bold text-lg">FarmerConnect</h1>
        <p className="text-xs text-muted-foreground">Admin Panel</p>
      </div>
      <nav className="flex-1 p-4 space-y-1">
        {navItems.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            className="flex items-center gap-3 px-3 py-2 rounded-md text-sm hover:bg-gray-100 transition-colors"
            activeProps={{ className: "bg-gray-100 font-medium" }}
          >
            <span>{item.icon}</span>
            {item.label}
          </Link>
        ))}
      </nav>
      <div className="p-4 border-t">
        <button
          onClick={handleLogout}
          className="w-full text-left px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-md"
        >
          🚪 Logout
        </button>
      </div>
    </aside>
  );
}
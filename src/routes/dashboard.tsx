import { createFileRoute, redirect, useRouter } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { getAdminDashboard } from "@/api/admin.api";
import { isAuthenticated, removeUser } from "@/store/auth";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Sidebar } from "@/components/Sidebar";

export const Route = createFileRoute("/dashboard")({
  beforeLoad: () => {
    if (!isAuthenticated()) throw redirect({ to: "/login" });
  },
  component: DashboardPage,
});

function StatCard({ title, value, color }: { title: string; value: number; color?: string }) {
  return (
    <Card>
      <CardContent className="pt-6">
        <p className="text-sm text-muted-foreground">{title}</p>
        <p className={`text-3xl font-bold mt-1 ${color ?? "text-foreground"}`}>{value}</p>
      </CardContent>
    </Card>
  );
}

function DashboardPage() {
  const router = useRouter();
  const { data, isLoading } = useQuery({
    queryKey: ["adminDashboard"],
    queryFn: getAdminDashboard,
  });

  const handleLogout = () => {
    removeUser();
    router.navigate({ to: "/login" });
  };

  if (isLoading) return <div className="p-8 text-center">Loading...</div>;

  const { users, products, orders } = data;

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1">
      <header className="bg-white border-b px-6 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold">FarmerConnect Admin</h1>
        <Button variant="outline" onClick={handleLogout}>Logout</Button>
      </header>

      <main className="p-6 space-y-8">
        {/* Revenue */}
        <Card className="bg-green-600 text-white">
          <CardContent className="pt-6">
            <p className="text-green-100 text-sm">Total Revenue</p>
            <p className="text-4xl font-bold mt-1">₹{orders.totalRevenue}</p>
          </CardContent>
        </Card>

        {/* Users */}
        <section>
          <h2 className="text-lg font-semibold mb-3">Users <Badge>{users.total}</Badge></h2>
          <div className="grid grid-cols-3 gap-4">
            <StatCard title="Farmers" value={users.farmers} color="text-green-600" />
            <StatCard title="Buyers" value={users.buyers} color="text-blue-600" />
            <StatCard title="Admins" value={users.admins} color="text-purple-600" />
          </div>
        </section>

        {/* Products */}
        <section>
          <h2 className="text-lg font-semibold mb-3">Products <Badge>{products.total}</Badge></h2>
          <div className="grid grid-cols-3 gap-4">
            <StatCard title="Active" value={products.active} color="text-green-600" />
            <StatCard title="Sold Out" value={products.sold_out} color="text-yellow-600" />
            <StatCard title="Inactive" value={products.inactive} color="text-gray-500" />
          </div>
        </section>

        {/* Orders */}
        <section>
          <h2 className="text-lg font-semibold mb-3">Orders <Badge>{orders.total}</Badge></h2>
          <div className="grid grid-cols-3 gap-4">
            <StatCard title="Pending" value={orders.pending} color="text-yellow-600" />
            <StatCard title="Accepted" value={orders.accepted} color="text-green-600" />
            <StatCard title="Completed" value={orders.completed} color="text-blue-600" />
            <StatCard title="Rejected" value={orders.rejected} color="text-red-600" />
            <StatCard title="Cancelled" value={orders.cancelled} color="text-gray-500" />
          </div>
        </section>
      </main>
      </div>
    </div>
  );
}
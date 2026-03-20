import { createFileRoute, redirect } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getAllFarmers, blockUser } from "@/api/admin.api";
import { isAuthenticated } from "@/store/auth";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Sidebar } from "@/components/Sidebar";

export const Route = createFileRoute("/farmers")({
  beforeLoad: () => {
    if (!isAuthenticated()) throw redirect({ to: "/login" });
  },
  component: FarmersPage,
});

function FarmersPage() {
  const qc = useQueryClient();
  const { data, isLoading } = useQuery({
    queryKey: ["allFarmers"],
    queryFn: getAllFarmers,
  });

  console.log("farmer data",data)

  const { mutate: toggleBlock, isPending } = useMutation({
    mutationFn: blockUser,
    onSuccess: () => qc.invalidateQueries({ queryKey: ["allFarmers"] }),
  });

  const farmers = data?.docs ?? [];

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1 p-6">
        <Card>
          <CardHeader>
            <CardTitle>Farmers ({data?.totalDocs ?? 0})</CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <p className="text-center py-8">Loading...</p>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Phone</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {farmers.map((farmer: any) => (
                    <TableRow key={farmer.userId}>
                      <TableCell className="font-medium">{farmer.fullName}</TableCell>
                      <TableCell>{farmer.email}</TableCell>
                      <TableCell>{farmer.phone}</TableCell>
                      <TableCell>
                        {farmer.address?.district}, {farmer.address?.state}
                      </TableCell>
                      <TableCell>
                        <Badge variant={farmer.isBlocked ? "destructive" : "default"}>
                          {farmer.isBlocked ? "Blocked" : "Active"}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Button
                          size="sm"
                          variant={farmer.isBlocked ? "outline" : "destructive"}
                          disabled={isPending}
                          onClick={() =>
                            toggleBlock({ userId: farmer.userId, isBlocked: !farmer.isBlocked })
                          }
                        >
                          {farmer.isBlocked ? "Unblock" : "Block"}
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
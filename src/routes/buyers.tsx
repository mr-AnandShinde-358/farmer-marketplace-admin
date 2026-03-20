import { createFileRoute, redirect } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getAllBuyers, blockUser } from "@/api/admin.api";
import { isAuthenticated } from "@/store/auth";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Sidebar } from "@/components/Sidebar";

export const Route = createFileRoute("/buyers")({
  beforeLoad: () => {
    if (!isAuthenticated()) throw redirect({ to: "/login" });
  },
  component: BuyersPage,
});

function BuyersPage() {
  const qc = useQueryClient();
  const { data, isLoading } = useQuery({
    queryKey: ["allBuyers"],
    queryFn: getAllBuyers,
  });

  const { mutate: toggleBlock, isPending } = useMutation({
    mutationFn: blockUser,
    onSuccess: () => qc.invalidateQueries({ queryKey: ["allBuyers"] }),
  });

  const buyers = data?.docs ?? [];
   
  console.table(buyers)

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1 p-6">
        <Card>
          <CardHeader>
            <CardTitle>Buyers ({data?.totalDocs ?? 0})</CardTitle>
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
                    <TableHead>Type</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {buyers.map((buyer: any) => (
                    <TableRow key={buyer._id}>
                      <TableCell className="font-medium">{buyer.fullName}</TableCell>
                      <TableCell>{buyer.email}</TableCell>
                      <TableCell>{buyer.phone}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{buyer.buyerType}</Badge>
                      </TableCell>
                      <TableCell>
                        {buyer.address?.district}, {buyer.address?.state}
                      </TableCell>
                      <TableCell>
                        <Badge variant={buyer.isBlocked ? "destructive" : "default"}>
                          {buyer.isBlocked ? "Blocked" : "Active"}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Button
                          size="sm"
                          variant={buyer.isBlocked ? "outline" : "destructive"}
                          disabled={isPending}
                          onClick={() =>
                            toggleBlock({ userId: buyer.userId, isBlocked: !buyer.isBlocked })
                          }
                        >
                          {buyer.isBlocked ? "Unblock" : "Block"}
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
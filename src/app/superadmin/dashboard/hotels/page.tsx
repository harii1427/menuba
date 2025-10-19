'use client';
import Image from "next/image";
import { MoreHorizontal, PlusCircle } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useCollection, useMemoFirebase } from "@/firebase";
import { useFirestore } from "@/firebase/provider";
import { collection, query } from "firebase/firestore";

type Hotel = {
  id: string;
  name: string;
  location: string;
  logoUrl: string;
  status: 'active' | 'inactive' | 'pending';
  subscriptionPlan: 'basic' | 'premium' | 'enterprise';
  createdAt: { seconds: number, nanoseconds: number };
};

export default function HotelsPage() {
  const firestore = useFirestore();
  const hotelsQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(collection(firestore, 'hotels'));
  }, [firestore]);

  const { data: hotels, isLoading } = useCollection<Hotel>(hotelsQuery);

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
            <div>
                <CardTitle>Hotels</CardTitle>
                <CardDescription>
                Manage all hotel profiles on the platform.
                </CardDescription>
            </div>
            <Button size="sm" className="gap-1">
                <PlusCircle className="h-3.5 w-3.5" />
                <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                    Add Hotel
                </span>
            </Button>
        </div>
      </CardHeader>
      <CardContent>
        {isLoading && <p>Loading hotels...</p>}
        {!isLoading && hotels && (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="hidden w-[100px] sm:table-cell">
                  <span className="sr-only">Logo</span>
                </TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="hidden md:table-cell">
                  Subscription
                </TableHead>
                <TableHead className="hidden md:table-cell">
                  Created at
                </TableHead>
                <TableHead>
                  <span className="sr-only">Actions</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {hotels.map((hotel) => (
                <TableRow key={hotel.id}>
                  <TableCell className="hidden sm:table-cell">
                    <Image
                      alt={`${hotel.name} logo`}
                      className="aspect-square rounded-md object-cover"
                      height="64"
                      src={hotel.logoUrl}
                      width="64"
                      data-ai-hint="hotel logo"
                    />
                  </TableCell>
                  <TableCell className="font-medium">{hotel.name}</TableCell>
                  <TableCell>
                    <Badge 
                      variant={hotel.status === 'active' ? 'default' : hotel.status === 'pending' ? 'secondary' : 'destructive'}
                      className="capitalize"
                    >
                      {hotel.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="hidden md:table-cell capitalize">
                    {hotel.subscriptionPlan}
                  </TableCell>
                  <TableCell className="hidden md:table-cell">
                    {new Date(hotel.createdAt.seconds * 1000).toLocaleDateString()}
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button aria-haspopup="true" size="icon" variant="ghost">
                          <MoreHorizontal className="h-4 w-4" />
                          <span className="sr-only">Toggle menu</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuItem>Edit</DropdownMenuItem>
                        <DropdownMenuItem>View Analytics</DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive">
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </CardContent>
    </Card>
  );
}

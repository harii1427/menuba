'use client';
import Image from "next/image";
import { Suspense } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Logo from "@/components/logo";
import { Skeleton } from "@/components/ui/skeleton";
import Link from 'next/link';
import { useCollection, useDoc, useFirestore, useMemoFirebase } from "@/firebase";
import { collection, doc, query } from "firebase/firestore";

type FoodItem = {
  id: string;
  name:string;
  description: string;
  price: number;
  category: 'Starters' | 'Mains' | 'Desserts' | 'Beverages';
  imageUrl: string;
  imageHint: string;
  videoUrl?: string;
  hotelId: string;
};

type Hotel = {
  name: string;
  logoUrl: string;
};


function MenuSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
      {Array.from({ length: 6 }).map((_, i) => (
        <Card key={i}>
          <Skeleton className="h-48 w-full" />
          <CardHeader>
            <Skeleton className="h-6 w-3/4" />
            <Skeleton className="h-4 w-full mt-2" />
            <Skeleton className="h-4 w-1/2 mt-1" />
          </CardHeader>
          <CardFooter className="flex justify-between">
            <Skeleton className="h-8 w-1/4" />
            <Skeleton className="h-10 w-1/3" />
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}

function MenuContent({ hotelId }: { hotelId: string }) {
  const firestore = useFirestore();

  const hotelRef = useMemoFirebase(() => {
    if (!firestore) return null;
    return doc(firestore, 'hotels', hotelId);
  }, [firestore, hotelId]);
  const { data: hotel } = useDoc<Hotel>(hotelRef);

  const menuItemsQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(collection(firestore, 'hotels', hotelId, 'food_items'));
  }, [firestore, hotelId]);
  const { data: menuItems, isLoading } = useCollection<FoodItem>(menuItemsQuery);


  if (isLoading) {
    return <MenuSkeleton />;
  }

  if (!hotel || !menuItems) {
    return <p>Menu not found.</p>;
  }

  const categories = Array.from(new Set(menuItems.map((item) => item.category)));

  return (
    <>
      <header className="py-8 text-center bg-card border-b">
        <div className="container mx-auto">
          {hotel.logoUrl && (
            <Image
              src={hotel.logoUrl}
              alt={`${hotel.name} Logo`}
              width={80}
              height={80}
              className="mx-auto rounded-full mb-4"
              data-ai-hint="hotel logo"
            />
          )}
          <h1 className="font-headline text-4xl font-bold">{hotel.name}</h1>
          <p className="text-muted-foreground mt-2">Welcome! Please select your items below.</p>
        </div>
      </header>

      <div className="container mx-auto px-4 md:px-6 py-8">
        <Tabs defaultValue={categories[0]} className="w-full">
          <TabsList className="grid w-full grid-cols-2 md:grid-cols-4">
            {categories.map((category) => (
              <TabsTrigger key={category} value={category}>
                {category}
              </TabsTrigger>
            ))}
          </TabsList>
          {categories.map((category) => (
            <TabsContent key={category} value={category}>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
                {menuItems
                  .filter((item) => item.category === category)
                  .map((item) => (
                    <Card key={item.id} className="flex flex-col">
                      <CardHeader className="p-0">
                        <Image
                          src={item.imageUrl}
                          alt={item.name}
                          width={400}
                          height={200}
                          className="w-full h-48 object-cover"
                          data-ai-hint={item.imageHint}
                        />
                      </CardHeader>
                      <CardContent className="p-4 flex-grow">
                        <CardTitle className="text-xl font-semibold mb-2 font-headline">{item.name}</CardTitle>
                        <CardDescription>{item.description}</CardDescription>
                      </CardContent>
                      <CardFooter className="p-4 pt-0 flex justify-between items-center">
                        <p className="text-xl font-bold text-primary">${item.price.toFixed(2)}</p>
                        <Button>Add to Order</Button>
                      </CardFooter>
                    </Card>
                  ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>

      <footer className="sticky bottom-0 bg-background/95 backdrop-blur-sm border-t">
          <div className="container mx-auto p-4 flex items-center justify-between">
              <div>
                  <p className="font-semibold">Your Order</p>
                  <p className="text-sm text-muted-foreground">0 items</p>
              </div>
              <Button size="lg" disabled>
                  Place Order - $0.00
              </Button>
          </div>
      </footer>
    </>
  );
}

export default function MenuPage({
  searchParams,
}: {
  searchParams: { [key: string]: string | string[] | undefined };
}) {
  const hotelId = searchParams?.hotelId as string;
  const tableId = searchParams?.tableId as string;

  if (!hotelId || !tableId) {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen text-center">
            <Logo />
            <h1 className="mt-8 font-headline text-2xl font-bold">Invalid QR Code</h1>
            <p className="text-muted-foreground mt-2">Please scan a valid MenuHub QR code to see the menu.</p>
            <Button asChild className="mt-6">
                <Link href="/">Return to Homepage</Link>
            </Button>
        </div>
    )
  }

  return (
    <Suspense fallback={<MenuSkeleton />}>
      <MenuContent hotelId={hotelId} />
    </Suspense>
  );
}

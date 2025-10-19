'use client';

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PlusCircle, MoreVertical } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useCollection, useMemoFirebase } from "@/firebase";
import { collection, query } from "firebase/firestore";
import { useFirestore } from "@/firebase/provider";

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

const MenuItemCard = ({ item }: { item: FoodItem }) => (
  <Card className="overflow-hidden">
    <CardHeader className="p-0">
      <Image src={item.imageUrl} alt={item.name} width={400} height={300} className="w-full h-48 object-cover" data-ai-hint={item.imageHint} />
    </CardHeader>
    <CardContent className="p-4">
      <div className="flex justify-between items-start">
        <CardTitle className="text-lg font-semibold mb-2">{item.name}</CardTitle>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="h-8 w-8 -mt-2 -mr-2">
              <MoreVertical className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem>Edit</DropdownMenuItem>
            <DropdownMenuItem className="text-destructive">Delete</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      <CardDescription className="text-sm h-10">{item.description}</CardDescription>
    </CardContent>
    <CardFooter className="p-4 pt-0 flex justify-between items-center">
      <p className="text-lg font-bold text-primary">${item.price.toFixed(2)}</p>
      <Button variant="outline">Edit</Button>
    </CardFooter>
  </Card>
);

export default function MenuManagementPage({ params }: { params: { hotelId: string } }) {
  const firestore = useFirestore();
  const foodItemsQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(collection(firestore, 'hotels', params.hotelId, 'food_items'));
  }, [firestore, params.hotelId]);
  
  const { data: menuItems, isLoading } = useCollection<FoodItem>(foodItemsQuery);
  
  const categories = ['Starters', 'Mains', 'Desserts', 'Beverages'];
  
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="font-headline text-3xl font-bold tracking-tight">Menu Management</h1>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" /> Add Item
        </Button>
      </div>
      <Tabs defaultValue="Starters" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          {categories.map(category => (
            <TabsTrigger key={category} value={category}>{category}</TabsTrigger>
          ))}
        </TabsList>
        {isLoading && <p>Loading menu...</p>}
        {!isLoading && menuItems && categories.map(category => (
          <TabsContent key={category} value={category}>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-6">
              {menuItems
                .filter(item => item.category === category)
                .map(item => (
                  <MenuItemCard key={item.id} item={item} />
              ))}
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
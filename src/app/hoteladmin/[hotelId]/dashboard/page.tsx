'use client';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Clock, ChefHat, CheckCircle2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useCollection, useMemoFirebase } from "@/firebase";
import { useFirestore } from "@/firebase/provider";
import { collection, query, where } from "firebase/firestore";

type OrderItem = {
  menuItemId: string;
  quantity: number;
};

type Order = {
  id: string;
  tableId: string;
  hotelId: string;
  items: OrderItem[];
  status: 'new' | 'preparing' | 'ready' | 'completed';
  total: number;
  createdAt: { seconds: number, nanoseconds: number };
};

type FoodItem = {
    id: string;
    name: string;
};

const OrderCard = ({ order, menuItems }: { order: Order; menuItems: FoodItem[] | null }) => {
  const getMenuItem = (id: string) => menuItems?.find(item => item.id === id);
  
  const orderDate = new Date(order.createdAt.seconds * 1000);

  return (
    <Card className="mb-4">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-base font-bold">Table {order.tableId}</CardTitle>
        <span className="text-xs text-muted-foreground">
          {orderDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </span>
      </CardHeader>
      <CardContent>
        <ul className="space-y-2 text-sm">
          {order.items.map(item => {
            const menuItem = getMenuItem(item.menuItemId);
            return (
              <li key={item.menuItemId} className="flex justify-between">
                <span>{menuItem?.name || 'Unknown Item'} <Badge variant="secondary" className="ml-2">x{item.quantity}</Badge></span>
              </li>
            )
          })}
        </ul>
        <div className="mt-4 pt-4 border-t">
          <p className="text-right font-semibold">Total: ${order.total.toFixed(2)}</p>
        </div>
      </CardContent>
    </Card>
  )
};


const OrderColumn = ({ title, icon, orders, menuItems }: { title: string; icon: React.ReactNode; orders: Order[] | null; menuItems: FoodItem[] | null }) => {
  return (
    <div className="flex flex-col">
      <h2 className="text-lg font-semibold flex items-center mb-4"><span className="mr-2">{icon}</span>{title} ({orders?.length || 0})</h2>
      <div className="bg-muted/50 rounded-lg p-4 h-full">
        {orders && orders.length > 0 ? (
          orders.map(order => <OrderCard key={order.id} order={order} menuItems={menuItems} />)
        ) : (
          <div className="flex items-center justify-center h-full text-muted-foreground">
            <p>No orders</p>
          </div>
        )}
      </div>
    </div>
  )
};


export default function LiveOrdersPage({ params }: { params: { hotelId: string } }) {
  const firestore = useFirestore();

  const menuItemsQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(collection(firestore, 'hotels', params.hotelId, 'food_items'));
  }, [firestore, params.hotelId]);
  const { data: menuItems } = useCollection<FoodItem>(menuItemsQuery);

  const newOrdersQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(collection(firestore, 'hotels', params.hotelId, 'orders'), where('status', '==', 'new'));
  }, [firestore, params.hotelId]);
  const { data: newOrders } = useCollection<Order>(newOrdersQuery);
  
  const preparingOrdersQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(collection(firestore, 'hotels', params.hotelId, 'orders'), where('status', '==', 'preparing'));
  }, [firestore, params.hotelId]);
  const { data: preparingOrders } = useCollection<Order>(preparingOrdersQuery);

  const readyOrdersQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(collection(firestore, 'hotels', params.hotelId, 'orders'), where('status', '==', 'ready'));
  }, [firestore, params.hotelId]);
  const { data: readyOrders } = useCollection<Order>(readyOrdersQuery);
  
  return (
    <div className="space-y-6">
      <h1 className="font-headline text-3xl font-bold tracking-tight">Live Orders</h1>
      <div className="grid md:grid-cols-3 gap-6 items-start">
        <OrderColumn title="New" icon={<Clock className="text-blue-500"/>} orders={newOrders} menuItems={menuItems} />
        <OrderColumn title="Preparing" icon={<ChefHat className="text-amber-500"/>} orders={preparingOrders} menuItems={menuItems} />
        <OrderColumn title="Ready for Pickup" icon={<CheckCircle2 className="text-green-500"/>} orders={readyOrders} menuItems={menuItems} />
      </div>
    </div>
  );
}
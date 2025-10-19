'use client';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PlusCircle, QrCode } from "lucide-react";
import QrCodeModal from "./components/qr-code-modal";
import { useCollection, useMemoFirebase } from "@/firebase";
import { useFirestore } from "@/firebase/provider";
import { collection, query } from "firebase/firestore";

type Table = {
  id: string;
  number: number;
};

const TableCard = ({ number, hotelId, tableId }: { number: number; hotelId: string, tableId: string }) => {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-lg font-semibold">Table {number}</CardTitle>
        <QrCode className="h-6 w-6 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <p className="text-xs text-muted-foreground mb-4">Unique ID: {tableId}</p>
        <QrCodeModal hotelId={hotelId} tableId={tableId} tableNumber={number} />
      </CardContent>
    </Card>
  );
};


export default function TableManagementPage({ params }: { params: { hotelId: string } }) {
  const firestore = useFirestore();
  const tablesQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(collection(firestore, 'hotels', params.hotelId, 'tables'));
  }, [firestore, params.hotelId]);

  const { data: tables, isLoading } = useCollection<Table>(tablesQuery);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="font-headline text-3xl font-bold tracking-tight">Table Management</h1>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" /> Add Table
        </Button>
      </div>
      {isLoading && <p>Loading tables...</p>}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
        {tables?.map(table => (
          <TableCard key={table.id} number={table.number} hotelId={params.hotelId} tableId={table.id} />
        ))}
      </div>
    </div>
  );
}
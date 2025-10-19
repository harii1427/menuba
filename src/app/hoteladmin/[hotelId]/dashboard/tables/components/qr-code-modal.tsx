"use client"

import { useState, useEffect, useRef } from 'react';
import QRCode from 'qrcode';
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { Download, Printer } from 'lucide-react';

export default function QrCodeModal({ hotelId, tableId, tableNumber }: { hotelId: string, tableId: string, tableNumber: number }) {
  const [qrCodeUrl, setQrCodeUrl] = useState('');
  const qrRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    // This needs to run on the client as window is not available on the server
    const fullUrl = `${window.location.origin}/menu?hotelId=${hotelId}&tableId=${tableId}`;
    
    QRCode.toDataURL(fullUrl, { width: 300, margin: 2 }, (err, url) => {
      if (err) {
        console.error(err);
        return;
      }
      setQrCodeUrl(url);
    });

    if(qrRef.current) {
        QRCode.toCanvas(qrRef.current, fullUrl, { width: 300, margin: 2 }, (err) => {
            if (err) console.error(err);
        })
    }

  }, [hotelId, tableId]);

  const handleDownload = () => {
    if (!qrCodeUrl) return;
    const link = document.createElement('a');
    link.href = qrCodeUrl;
    link.download = `table-${tableNumber}-qrcode.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
  
  const handlePrint = () => {
    const canvas = qrRef.current;
    if (!canvas) return;

    const printWindow = window.open('', '', 'height=500,width=500');
    if (printWindow) {
      printWindow.document.write('<html><head><title>Print QR Code</title>');
      printWindow.document.write('<style>body { text-align: center; margin-top: 50px; } h1 { font-family: sans-serif; }</style>');
      printWindow.document.write('</head><body>');
      printWindow.document.write(`<h1>Table ${tableNumber}</h1>`);
      printWindow.document.write('<img src="' + canvas.toDataURL() + '"/>');
      printWindow.document.write('</body></html>');
      printWindow.document.close();
      printWindow.focus();
      printWindow.print();
      printWindow.close();
    }
  };


  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" className="w-full">View QR Code</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>QR Code for Table {tableNumber}</DialogTitle>
          <DialogDescription>
            Customers can scan this code to view the menu and place an order.
          </DialogDescription>
        </DialogHeader>
        <div className="flex items-center justify-center py-4">
          {qrCodeUrl ? (
            <img src={qrCodeUrl} alt={`QR Code for Table ${tableNumber}`} />
          ) : (
            <p>Generating QR code...</p>
          )}
          <canvas ref={qrRef} style={{ display: 'none' }} />
        </div>
        <DialogFooter>
          <Button variant="secondary" onClick={handlePrint}>
            <Printer className="mr-2 h-4 w-4" /> Print
          </Button>
          <Button onClick={handleDownload}>
            <Download className="mr-2 h-4 w-4" /> Download
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

'use client'
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
  SidebarTrigger,
  SidebarFooter
} from '@/components/ui/sidebar';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  BellRing,
  UtensilsCrossed,
  QrCode,
  BarChart3,
  Settings,
  LogOut,
  ChevronDown
} from 'lucide-react';
import Logo from '@/components/logo';
import { Button } from '@/components/ui/button';
import { useAuth, useDoc, useFirestore, useMemoFirebase, useUser } from '@/firebase';
import { doc } from 'firebase/firestore';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { signOut } from 'firebase/auth';

type Hotel = {
  name: string;
  logoUrl: string;
};

// This can't be a dynamic metadata function anymore as it needs client hooks
// export async function generateMetadata({ params }: { params: { hotelId: string } }): Promise<Metadata> {
//   const hotel = getHotelById(params.hotelId);
//   const hotelName = hotel?.name || 'Hotel';
//   return {
//     title: `${hotelName} Admin | MenuHub`,
//     description: `Admin dashboard for ${hotelName}`,
//   };
// }

export default function HotelAdminLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { hotelId: string };
}) {
  const router = useRouter();
  const auth = useAuth();
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();

  const hotelRef = useMemoFirebase(() => {
    if (!firestore) return null;
    return doc(firestore, "hotels", params.hotelId);
  }, [firestore, params.hotelId]);
  const { data: hotel } = useDoc<Hotel>(hotelRef);
  
  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/login');
    }
  }, [user, isUserLoading, router]);


  const handleLogout = () => {
    signOut(auth);
  };

  const menuItems = [
    { href: `/hoteladmin/${params.hotelId}/dashboard`, icon: BellRing, label: "Live Orders" },
    { href: `/hoteladmin/${params.hotelId}/dashboard/menu`, icon: UtensilsCrossed, label: "Menu" },
    { href: `/hoteladmin/${params.hotelId}/dashboard/tables`, icon: QrCode, label: "Tables" },
    { href: `/hoteladmin/${params.hotelId}/dashboard/analytics`, icon: BarChart3, label: "Analytics" },
  ];

  if (isUserLoading || !user) {
    return <div>Loading...</div>
  }

  return (
    <SidebarProvider>
      <div className="min-h-screen bg-background">
        <Sidebar>
          <SidebarHeader>
            <Logo />
          </SidebarHeader>
          <SidebarContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.label}>
                  <SidebarMenuButton asChild>
                    <Link href={item.href}>
                      <item.icon />
                      {item.label}
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarContent>
          <SidebarFooter>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton>
                  <Settings />
                  Settings
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarFooter>
        </Sidebar>
        <SidebarInset>
          <header className="flex h-16 items-center justify-between border-b bg-card px-4 md:px-6">
            <SidebarTrigger className="lg:hidden" />
            <div className="flex items-center gap-4 ml-auto">
              <div className="text-right">
                <p className="font-semibold text-sm">{hotel?.name}</p>
                <p className="text-xs text-muted-foreground">Hotel Admin</p>
              </div>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={hotel?.logoUrl} alt={hotel?.name} />
                      <AvatarFallback>{hotel?.name?.charAt(0)}</AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56" align="end" forceMount>
                  <DropdownMenuLabel className="font-normal">
                    <div className="flex flex-col space-y-1">
                      <p className="text-sm font-medium leading-none">{user?.displayName || "Admin"}</p>
                      <p className="text-xs leading-none text-muted-foreground">
                        {user?.email}
                      </p>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout}>
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Log out</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </header>
          <main className="p-4 md:p-6">{children}</main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}

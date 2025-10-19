'use client';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, UtensilsCrossed, ShieldCheck, ConciergeBell } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Logo from '@/components/logo';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { useCollection, useMemoFirebase } from '@/firebase';
import { collection, limit, query } from 'firebase/firestore';
import { useFirestore } from '@/firebase/provider';

type Hotel = {
  id: string;
};

export default function Home() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-background');
  const firestore = useFirestore();

  const hotelsQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(collection(firestore, 'hotels'), limit(1));
  }, [firestore]);

  const { data: hotels, isLoading } = useCollection<Hotel>(hotelsQuery);
  const demoHotelId = hotels?.[0]?.id;

  return (
    <div className="flex min-h-screen flex-col">
      <header className="container mx-auto flex h-20 items-center justify-between px-4 md:px-6">
        <Logo />
        <nav className="flex items-center gap-4">
          <Button variant="ghost" asChild>
            <Link href="/login?role=superadmin">Superadmin</Link>
          </Button>
          <Button asChild>
            <Link href="/login?role=hoteladmin">Hotel Admin Login</Link>
          </Button>
        </nav>
      </header>

      <main className="flex-1">
        <section className="relative w-full py-20 md:py-32 lg:py-40">
          {heroImage && (
             <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              fill
              className="object-cover"
              data-ai-hint={heroImage.imageHint}
              priority
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/20 to-transparent" />
          <div className="container relative mx-auto px-4 text-center md:px-6">
            <div className="max-w-3xl mx-auto">
              <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
                Elevate Your Dining Experience with MenuHub
              </h1>
              <p className="mt-6 text-lg leading-8 text-foreground/80">
                A seamless, modern, and elegant food ordering system for restaurants and hotels.
              </p>
              <div className="mt-10 flex items-center justify-center gap-x-6">
                {!isLoading && demoHotelId && (
                  <Button size="lg" asChild>
                    <Link href={`/menu?hotelId=${demoHotelId}&tableId=1`}>
                      View Demo Menu
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                  </Button>
                )}
              </div>
            </div>
          </div>
        </section>

        <section className="bg-background py-12 sm:py-24">
          <div className="container mx-auto px-4 md:px-6">
            <div className="mx-auto max-w-2xl lg:text-center">
              <p className="font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Everything you need to manage your menu
              </p>
              <p className="mt-6 text-lg leading-8 text-foreground/80">
                MenuHub provides a comprehensive suite of tools for superadmins, hotel managers, and customers to interact seamlessly.
              </p>
            </div>
            <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
              <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
                <div className="flex flex-col">
                  <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-foreground">
                    <ShieldCheck className="h-5 w-5 flex-none text-primary" aria-hidden="true" />
                    Superadmin Control
                  </dt>
                  <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-foreground/80">
                    <p className="flex-auto">Full oversight of all hotels, subscriptions, and platform-wide analytics. Add, edit, and manage hotel profiles with ease.</p>
                  </dd>
                </div>
                <div className="flex flex-col">
                  <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-foreground">
                    <ConciergeBell className="h-5 w-5 flex-none text-primary" aria-hidden="true" />
                    Hotel Admin Dashboard
                  </dt>
                  <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-foreground/80">
                    <p className="flex-auto">Manage tables with unique QR codes, customize your menu with images and videos, and track orders in real-time.</p>
                  </dd>
                </div>
                <div className="flex flex-col">
                  <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-foreground">
                    <UtensilsCrossed className="h-5 w-5 flex-none text-primary" aria-hidden="true" />
                    Customer Interface
                  </dt>
                  <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-foreground/80">
                    <p className="flex-auto">A beautiful, intuitive menu accessible via a simple QR scan. Customers can browse, order, and pay directly from their table.</p>
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-secondary">
        <div className="container mx-auto py-6 px-4 md:px-6">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <Logo />
            <p className="text-sm text-muted-foreground">&copy; {new Date().getFullYear()} MenuHub. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

import { UtensilsCrossed } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

type LogoProps = {
  className?: string;
};

export default function Logo({ className }: LogoProps) {
  return (
    <Link href="/" className={cn("flex items-center gap-2 text-xl font-bold font-headline text-primary", className)}>
      <UtensilsCrossed className="h-6 w-6" />
      <span>MenuHub</span>
    </Link>
  );
}

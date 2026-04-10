import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { GraduationCap, Search } from 'lucide-react';

export function Navbar() {
  return (
    <nav className="fixed top-0 z-50 w-full border-b border-border/70 bg-background/92 backdrop-blur-xl">
      <div className="section-shell flex h-18 items-center gap-4 py-3">
        <Link href="/" className="flex shrink-0 items-center gap-2">
          <GraduationCap className="h-8 w-8 text-primary" />
          <span className="font-headline text-xl font-bold tracking-tight">LerniX</span>
        </Link>

        <div className="hidden min-w-0 flex-1 lg:block">
          <div className="relative mx-auto max-w-xl">
            <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              aria-label="Search courses"
              className="h-11 w-full rounded-full border border-border bg-muted/50 pl-11 pr-4 text-sm outline-none transition focus:border-primary focus:bg-white"
              placeholder="Search for development, aptitude, interviews..."
              type="search"
            />
          </div>
        </div>

        <div className="hidden items-center gap-6 text-sm font-medium md:flex">
          <Link href="#features" className="transition-colors hover:text-primary">Categories</Link>
          <Link href="#about" className="transition-colors hover:text-primary">For teams</Link>
          <Link href="#journey" className="transition-colors hover:text-primary">My learning</Link>
        </div>

        <div className="ml-auto flex items-center gap-3">
          <Link href="/login">
            <Button variant="ghost" className="rounded-full px-5">Log in</Button>
          </Link>
          <Link href="/signup">
            <Button className="rounded-full bg-primary px-5 text-primary-foreground hover:bg-primary/90">Sign up</Button>
          </Link>
        </div>
      </div>
    </nav>
  );
}

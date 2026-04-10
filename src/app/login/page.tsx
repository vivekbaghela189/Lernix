"use client";

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { GraduationCap, Loader2, Star } from 'lucide-react';
import { Role } from '@/lib/mock-data';

const roles: { value: Role; label: string; helper: string }[] = [
  { value: 'student', label: 'Student', helper: 'Continue learning and track progress' },
  { value: 'instructor', label: 'Instructor', helper: 'Manage teaching and uploads' },
  { value: 'admin', label: 'Admin', helper: 'Review operations and reports' },
];

export default function LoginPage() {
  const router = useRouter();
  const [role, setRole] = useState<Role>('student');
  const [loading, setLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      router.push(`/dashboard/${role}`);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-[#f7f9fa]">
      <div className="section-shell grid min-h-screen items-center gap-10 py-10 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="hidden rounded-[32px] bg-[#1c1d1f] p-10 text-white lg:block">
          <Link href="/" className="flex items-center gap-2">
            <GraduationCap className="h-8 w-8 text-primary" />
            <span className="font-headline text-2xl font-bold">LerniX</span>
          </Link>
          <div className="mt-12 max-w-xl">
            <p className="eyebrow text-white/60">Welcome back</p>
            <h1 className="mt-3 font-headline text-5xl font-bold leading-tight">
              Pick up your semester plan exactly where you left it.
            </h1>
            <p className="mt-5 text-white/72">
              Access your learning dashboard, review your roadmap, and continue with a cleaner interface built around focus and momentum.
            </p>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl bg-white/8 p-5">
              <p className="text-sm text-white/70">Average learner rating</p>
              <p className="mt-2 flex items-center gap-2 text-2xl font-bold">
                4.8
                <Star className="h-5 w-5 fill-[#f69c08] text-[#f69c08]" />
              </p>
            </div>
            <div className="rounded-3xl bg-white/8 p-5">
              <p className="text-sm text-white/70">This week inside LerniX</p>
              <p className="mt-2 text-2xl font-bold">18,000+ sessions</p>
            </div>
          </div>
        </div>

        <div className="surface-panel mx-auto w-full max-w-xl p-6 sm:p-8">
          <Link href="/" className="mb-8 flex items-center gap-2 lg:hidden">
            <GraduationCap className="h-8 w-8 text-primary" />
            <span className="font-headline text-2xl font-bold">LerniX</span>
          </Link>

          <div className="space-y-2">
            <p className="eyebrow">Log in</p>
            <h2 className="font-headline text-3xl font-bold">Continue your learning</h2>
            <p className="text-muted-foreground">Use any demo credentials and choose the workspace you want to open.</p>
          </div>

          <form onSubmit={handleLogin} className="mt-8 space-y-6">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="student@university.edu" required className="h-12 rounded-2xl bg-muted/35" />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="password">Password</Label>
                <Link href="#" className="text-sm font-medium text-primary hover:underline">
                  Forgot password?
                </Link>
              </div>
              <Input id="password" type="password" required className="h-12 rounded-2xl bg-muted/35" />
            </div>

            <div className="space-y-3">
              <Label>Open workspace as</Label>
              <RadioGroup value={role} onValueChange={(value) => setRole(value as Role)} className="grid gap-3">
                {roles.map((item) => (
                  <Label
                    key={item.value}
                    htmlFor={item.value}
                    className="flex cursor-pointer items-start gap-3 rounded-2xl border border-border/80 p-4 transition hover:border-primary/40 hover:bg-muted/35"
                  >
                    <RadioGroupItem id={item.value} value={item.value} className="mt-1" />
                    <div>
                      <p className="font-medium">{item.label}</p>
                      <p className="text-sm text-muted-foreground">{item.helper}</p>
                    </div>
                  </Label>
                ))}
              </RadioGroup>
            </div>

            <Button type="submit" className="h-12 w-full rounded-full bg-primary text-primary-foreground hover:bg-primary/90" disabled={loading}>
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Sign in'}
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            New here?{' '}
            <Link href="/signup" className="font-semibold text-primary hover:underline">
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

"use client";

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { GraduationCap, Loader2 } from 'lucide-react';
import { BRANCHES, DEPARTMENTS, Role } from '@/lib/mock-data';

export default function SignupPage() {
  const router = useRouter();
  const [role, setRole] = useState<Role>('student');
  const [department, setDepartment] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      router.push(`/dashboard/${role}`);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="section-shell grid min-h-screen items-center gap-10 py-10 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="surface-panel order-2 p-6 sm:p-8 lg:order-1">
          <Link href="/" className="mb-8 flex items-center gap-2">
            <GraduationCap className="h-8 w-8 text-primary" />
            <span className="font-headline text-2xl font-bold">LerniX</span>
          </Link>

          <div className="space-y-2">
            <p className="eyebrow">Create account</p>
            <h1 className="font-headline text-3xl font-bold">Join a cleaner learning workspace</h1>
            <p className="text-muted-foreground">Set up your profile and we’ll send you straight into the right dashboard flow.</p>
          </div>

          <form onSubmit={handleSignup} className="mt-8 space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="firstName">First name</Label>
                <Input id="firstName" required className="h-12 rounded-2xl bg-muted/35" placeholder="Vivek" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName">Last name</Label>
                <Input id="lastName" required className="h-12 rounded-2xl bg-muted/35" placeholder="Singh" />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">University email</Label>
              <Input id="email" type="email" required className="h-12 rounded-2xl bg-muted/35" placeholder="vivek@university.edu" />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <Label>Join as</Label>
                <Select defaultValue="student" onValueChange={(value) => setRole(value as Role)}>
                  <SelectTrigger className="h-12 rounded-2xl bg-muted/35">
                    <SelectValue placeholder="Select role" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="student">Student</SelectItem>
                    <SelectItem value="instructor">Instructor</SelectItem>
                    <SelectItem value="admin">Administrator</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input id="password" type="password" required className="h-12 rounded-2xl bg-muted/35" />
              </div>
            </div>

            {role === 'student' && (
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label>Department</Label>
                  <Select onValueChange={setDepartment}>
                    <SelectTrigger className="h-12 rounded-2xl bg-muted/35">
                      <SelectValue placeholder="Choose department" />
                    </SelectTrigger>
                    <SelectContent>
                      {DEPARTMENTS.map((dept) => (
                        <SelectItem key={dept} value={dept}>
                          {dept}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Branch</Label>
                  <Select disabled={!department}>
                    <SelectTrigger className="h-12 rounded-2xl bg-muted/35">
                      <SelectValue placeholder="Choose branch" />
                    </SelectTrigger>
                    <SelectContent>
                      {department &&
                        BRANCHES[department]?.map((branch) => (
                          <SelectItem key={branch} value={branch}>
                            {branch}
                          </SelectItem>
                        ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            )}

            <Button type="submit" disabled={loading} className="h-12 w-full rounded-full bg-primary text-primary-foreground hover:bg-primary/90">
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Create account'}
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            Already have an account?{' '}
            <Link href="/login" className="font-semibold text-primary hover:underline">
              Log in
            </Link>
          </p>
        </div>

        <div className="order-1 rounded-[32px] bg-[#fff7f0] p-8 lg:order-2 lg:p-10">
          <p className="eyebrow">Why this feels better</p>
          <h2 className="mt-3 font-headline text-4xl font-bold leading-tight">
            Cleaner onboarding, stronger hierarchy, and an experience closer to a real learning platform.
          </h2>
          <div className="mt-8 grid gap-4">
            <div className="rounded-3xl bg-white p-5 shadow-sm">
              <p className="font-semibold">Marketplace-style trust</p>
              <p className="mt-2 text-sm text-muted-foreground">Sharper sections, better spacing, and more structured entry points.</p>
            </div>
            <div className="rounded-3xl bg-white p-5 shadow-sm">
              <p className="font-semibold">Still built for students</p>
              <p className="mt-2 text-sm text-muted-foreground">Semester context, resources, mentorship, and placement prep remain part of the flow.</p>
            </div>
            <div className="rounded-3xl bg-white p-5 shadow-sm">
              <p className="font-semibold">Works across roles</p>
              <p className="mt-2 text-sm text-muted-foreground">Students, instructors, and admins all land in a more polished shared system.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

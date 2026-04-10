"use client";

import { createContext, useContext, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  BookOpen,
  ChevronRight,
  FileText,
  GraduationCap,
  LayoutDashboard,
  LogOut,
  Map,
  Menu,
  MessageSquare,
  PlusCircle,
  Search,
  Settings,
  ShieldCheck,
  Sparkles,
  User,
  X,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { cn } from '@/lib/utils';
import { Role, SEMESTERS } from '@/lib/mock-data';

interface SidebarItem {
  title: string;
  href: string;
  icon: React.ElementType;
}

const SIDEBAR_ITEMS: Record<Role, SidebarItem[]> = {
  student: [
    { title: 'Overview', href: '/dashboard/student', icon: LayoutDashboard },
    { title: 'Syllabus', href: '/dashboard/student/syllabus', icon: BookOpen },
    { title: 'Resources', href: '/dashboard/student/resources', icon: FileText },
    { title: 'Roadmap', href: '/dashboard/student/roadmap', icon: Sparkles },
    { title: 'Community', href: '/dashboard/student/connect', icon: MessageSquare },
    { title: 'Placement Prep', href: '/dashboard/student/placement', icon: Map },
  ],
  instructor: [
    { title: 'Overview', href: '/dashboard/instructor', icon: LayoutDashboard },
    { title: 'My Courses', href: '/dashboard/instructor/courses', icon: BookOpen },
    { title: 'Upload Resources', href: '/dashboard/instructor/upload', icon: PlusCircle },
    { title: 'Student Progress', href: '/dashboard/instructor/students', icon: User },
  ],
  admin: [
    { title: 'Dashboard', href: '/dashboard/admin', icon: ShieldCheck },
    { title: 'User Management', href: '/dashboard/admin/users', icon: User },
    { title: 'Course Settings', href: '/dashboard/admin/settings', icon: Settings },
    { title: 'Reports', href: '/dashboard/admin/reports', icon: FileText },
  ],
};

const SemesterContext = createContext<{
  semester: number;
  setSemester: (semester: number) => void;
}>({
  semester: 3,
  setSemester: () => {},
});

export const useSemester = () => useContext(SemesterContext);

export function DashboardLayout({ children, role }: { children: React.ReactNode; role: Role }) {
  const pathname = usePathname();
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const [semester, setSemester] = useState(3);
  const items = SIDEBAR_ITEMS[role];

  return (
    <SemesterContext.Provider value={{ semester, setSemester }}>
      <div className="min-h-screen bg-[#fbfbfc]">
        <Button
          variant="outline"
          size="icon"
          className="fixed left-4 top-4 z-50 rounded-full bg-white md:hidden"
          onClick={() => setSidebarOpen((current) => !current)}
        >
          {isSidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </Button>

        <div className="flex min-h-screen">
          <aside
            className={cn(
              'fixed inset-y-0 left-0 z-40 flex w-72 flex-col border-r border-border/60 bg-[#fcfcfd] transition-transform duration-300 md:translate-x-0',
              isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
            )}
          >
            <div className="border-b border-border/70 px-6 py-7">
              <Link href="/" className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <GraduationCap className="h-7 w-7" />
                </div>
                <div>
                  <p className="font-headline text-lg font-bold">LerniX</p>
                  <p className="text-sm text-muted-foreground">Learning workspace</p>
                </div>
              </Link>
            </div>

            <div className="px-4 py-5">
              <div className="rounded-[28px] border border-primary/10 bg-[linear-gradient(180deg,rgba(249,115,22,0.10),rgba(249,115,22,0.03))] p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary/80">Workspace</p>
                <div className="mt-3 flex items-center justify-between rounded-2xl bg-white/90 px-4 py-3">
                  <div>
                    <p className="text-sm text-muted-foreground">Active view</p>
                    <p className="font-semibold capitalize text-foreground">{role}</p>
                  </div>
                  <div className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                    Live
                  </div>
                </div>
              </div>
            </div>

            <nav className="flex-1 space-y-1.5 px-4">
              {items.map((item) => {
                const isActive = pathname === item.href;

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      'group flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition-all duration-200',
                      isActive
                        ? 'bg-primary text-primary-foreground shadow-[0_14px_30px_-18px_rgba(249,115,22,0.85)]'
                        : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                    )}
                  >
                    <item.icon className={cn('h-5 w-5', isActive ? 'text-primary-foreground' : 'text-muted-foreground group-hover:text-foreground')} />
                    <span className="flex-1">{item.title}</span>
                    {isActive && <ChevronRight className="h-4 w-4 text-primary-foreground/90" />}
                  </Link>
                );
              })}
            </nav>

            <div className="border-t border-border/70 p-4">
              <Link href="/">
                <Button variant="ghost" className="w-full justify-start rounded-2xl px-4 py-6 text-muted-foreground hover:bg-muted hover:text-foreground">
                  <div className="mr-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#1f1f21] text-white">
                    <span className="text-sm font-semibold">N</span>
                  </div>
                  Logout
                </Button>
              </Link>
            </div>
          </aside>

          <div className="flex min-h-screen flex-1 flex-col md:ml-72">
            <header className="sticky top-0 z-30 border-b border-border/60 bg-white/92 backdrop-blur-xl">
              <div className="section-shell flex min-h-[76px] flex-col gap-4 py-4 md:flex-row md:items-center md:justify-between">
                <div className="min-w-0 flex-1 pl-12 md:pl-0">
                  <div className="relative max-w-xl">
                    <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input placeholder="Search courses, notes, or roadmap items" className="h-11 rounded-full border-border/60 bg-[#f6f7f9] pl-11 shadow-none" />
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  {role === 'student' && (
                    <Select value={String(semester)} onValueChange={(value) => setSemester(Number(value))}>
                      <SelectTrigger className="h-11 w-[160px] rounded-full border-border/60 bg-white shadow-none">
                        <SelectValue placeholder="Semester" />
                      </SelectTrigger>
                      <SelectContent>
                        {SEMESTERS.map((item) => (
                          <SelectItem key={item} value={String(item)}>
                            Semester {item}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}

                  <Button variant="outline" className="h-11 rounded-full border-border/60 px-4 shadow-none">
                    <Settings className="mr-2 h-4 w-4" />
                    Settings
                  </Button>
                </div>
              </div>
            </header>

            <main className="flex-1">
              <div className="section-shell py-8">{children}</div>
            </main>
          </div>
        </div>
      </div>
    </SemesterContext.Provider>
  );
}
